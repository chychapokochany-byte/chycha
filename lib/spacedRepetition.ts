export interface SpacedRepetitionCard {
  repetitions: number;
  interval: number; // in days
  easeFactor: number;
  lastReviewed?: Date;
}

export interface ReviewResult {
  newInterval: number;
  newEaseFactor: number;
  newRepetitions: number;
  nextReview: Date;
}

/**
 * Spaced Repetition System based on SM-2 algorithm
 * Adapted for English learning with Russian interface
 */
export class SpacedRepetition {
  private static readonly MIN_EASE_FACTOR = 1.3;
  private static readonly INITIAL_EASE_FACTOR = 2.5;
  private static readonly QUALITY_WEIGHTS = {
    0: 0, // Complete failure
    1: 0, // Incorrect response; correct one remembered
    2: 0, // Incorrect response; where the correct one seemed easy to recall
    3: 0.5, // Correct response after a hesitation
    4: 0.8, // Correct response with some difficulty
    5: 1, // Perfect response
  };

  /**
   * Calculate next review parameters based on user's performance
   */
  static calculateNextReview(
    card: SpacedRepetitionCard,
    quality: number // 0-5 scale
  ): ReviewResult {
    if (quality < 3) {
      // Failed - reset repetitions but keep some interval
      return {
        newInterval: 1,
        newEaseFactor: Math.max(
          this.MIN_EASE_FACTOR,
          card.easeFactor - 0.2
        ),
        newRepetitions: 0,
        nextReview: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
      };
    }

    // Successful recall
    const newRepetitions = card.repetitions + 1;
    let newInterval: number;
    let newEaseFactor: number;

    if (newRepetitions === 1) {
      newInterval = 1;
    } else if (newRepetitions === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(card.interval * card.easeFactor);
    }

    // Update ease factor
    newEaseFactor = card.easeFactor + 
      (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

    // Ensure minimum ease factor
    newEaseFactor = Math.max(this.MIN_EASE_FACTOR, newEaseFactor);

    // Calculate next review date
    const nextReview = new Date(Date.now() + newInterval * 24 * 60 * 60 * 1000);

    return {
      newInterval,
      newEaseFactor,
      newRepetitions,
      nextReview,
    };
  }

  /**
   * Get words that are due for review
   */
  static getWordsForReview(
    wordProgress: Array<{
      wordId: string;
      nextReview: Date | null;
      repetitions: number;
    }>
  ): string[] {
    const now = new Date();
    return wordProgress
      .filter(wp => {
        if (!wp.nextReview) return true; // Never reviewed
        return new Date(wp.nextReview) <= now;
      })
      .map(wp => wp.wordId);
  }

  /**
   * Get words for new learning (not yet started)
   */
  static getNewWords(
    allWords: string[],
    learnedWords: string[]
  ): string[] {
    return allWords.filter(wordId => !learnedWords.includes(wordId));
  }

  /**
   * Calculate learning progress percentage
   */
  static calculateProgress(
    totalWords: number,
    learnedWords: number,
    reviewingWords: number
  ): {
    learnedPercentage: number;
    reviewingPercentage: number;
    totalProgress: number;
  } {
    const learnedPercentage = (learnedWords / totalWords) * 100;
    const reviewingPercentage = (reviewingWords / totalWords) * 100;
    const totalProgress = ((learnedWords + reviewingWords) / totalWords) * 100;

    return {
      learnedPercentage: Math.round(learnedPercentage),
      reviewingPercentage: Math.round(reviewingPercentage),
      totalProgress: Math.round(totalProgress),
    };
  }

  /**
   * Estimate time to reach B2 level
   */
  static estimateTimeToB2(
    currentProgress: number,
    wordsPerDay: number = 20
  ): {
    daysRemaining: number;
    weeksRemaining: number;
    monthsRemaining: number;
  } {
    const b2Target = 80; // Assume 80% completion = B2 level
    const remainingProgress = Math.max(0, b2Target - currentProgress);
    const daysRemaining = Math.ceil(remainingProgress / (wordsPerDay * 100 / 1200)); // 1200 total words
    
    return {
      daysRemaining,
      weeksRemaining: Math.ceil(daysRemaining / 7),
      monthsRemaining: Math.ceil(daysRemaining / 30),
    };
  }

  /**
   * Get motivational message based on progress
   */
  static getMotivationalMessage(progress: number): string {
    if (progress >= 80) {
      return "🎉 Поздравляем! Вы достигли уровня B2!";
    } else if (progress >= 60) {
      return "🔥 Отличная работа! Вы почти у цели!";
    } else if (progress >= 40) {
      return "💪 Хороший прогресс! Продолжайте в том же духе!";
    } else if (progress >= 20) {
      return "🌟 Вы на правильном пути! Не останавливайтесь!";
    } else {
      return "🚀 Отличное начало! Каждый день приближает вас к цели!";
    }
  }
}