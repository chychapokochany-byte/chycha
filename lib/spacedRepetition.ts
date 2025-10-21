/**
 * Алгоритм интервальных повторений на основе SM-2 (SuperMemo 2)
 * Адаптирован для изучения английских слов
 */

export interface ReviewData {
  interval: number;      // Интервал в днях до следующего повторения
  easeFactor: number;    // Фактор лёгкости (2.5 по умолчанию)
  repetitions: number;   // Количество успешных повторений подряд
  nextReview: Date;      // Дата следующего повторения
}

export type Quality = 0 | 1 | 2 | 3 | 4 | 5;
// 0 - полный провал
// 1 - неправильно, но вспомнил при повторном показе
// 2 - неправильно, но легко вспомнил
// 3 - правильно, но с трудом
// 4 - правильно, после раздумий
// 5 - правильно, легко

/**
 * Вычисляет следующий интервал повторения на основе качества ответа
 */
export function calculateNextReview(
  currentData: ReviewData,
  quality: Quality
): ReviewData {
  let { interval, easeFactor, repetitions } = currentData;

  // Если качество < 3, начинаем заново
  if (quality < 3) {
    return {
      interval: 1,
      easeFactor: Math.max(1.3, easeFactor - 0.2),
      repetitions: 0,
      nextReview: addDays(new Date(), 1),
    };
  }

  // Обновляем фактор лёгкости
  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  // Вычисляем новый интервал
  if (repetitions === 0) {
    interval = 1;
  } else if (repetitions === 1) {
    interval = 6;
  } else {
    interval = Math.round(interval * easeFactor);
  }

  repetitions += 1;

  return {
    interval,
    easeFactor,
    repetitions,
    nextReview: addDays(new Date(), interval),
  };
}

/**
 * Инициализирует данные для нового слова
 */
export function initializeReview(): ReviewData {
  return {
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReview: new Date(), // Доступно для повторения сразу
  };
}

/**
 * Проверяет, нужно ли повторять слово сегодня
 */
export function isDueForReview(nextReview: Date): boolean {
  return nextReview <= new Date();
}

/**
 * Добавляет дни к дате
 */
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Вычисляет примерное количество слов для достижения уровня B2
 * A2: ~1000 слов
 * B1: ~2000 слов
 * B2: ~4000 слов
 */
export function getWordsToB2(currentLevel: string, knownWords: number): number {
  const targetWords = 4000;
  
  if (currentLevel === 'B2') return 0;
  
  return Math.max(0, targetWords - knownWords);
}

/**
 * Вычисляет процент прогресса до B2
 */
export function getProgressToB2(currentLevel: string, knownWords: number): number {
  const targetWords = 4000;
  
  if (currentLevel === 'B2') return 100;
  
  return Math.min(100, Math.round((knownWords / targetWords) * 100));
}
