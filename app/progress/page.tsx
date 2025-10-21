'use client'

import { useState, useEffect } from 'react'
import { SpacedRepetition } from '@/lib/spacedRepetition'

interface ProgressData {
  totalWords: number
  learnedWords: number
  reviewingWords: number
  newWords: number
  correctAnswers: number
  incorrectAnswers: number
  streak: number
  lastStudyDate?: Date
}

interface WeeklyProgress {
  week: string
  wordsLearned: number
  accuracy: number
}

export default function ProgressPage() {
  const [progressData, setProgressData] = useState<ProgressData>({
    totalWords: 1200,
    learnedWords: 0,
    reviewingWords: 0,
    newWords: 1200,
    correctAnswers: 0,
    incorrectAnswers: 0,
    streak: 0,
    lastStudyDate: undefined
  })

  const [weeklyProgress, setWeeklyProgress] = useState<WeeklyProgress[]>([
    { week: 'Неделя 1', wordsLearned: 0, accuracy: 0 },
    { week: 'Неделя 2', wordsLearned: 0, accuracy: 0 },
    { week: 'Неделя 3', wordsLearned: 0, accuracy: 0 },
    { week: 'Неделя 4', wordsLearned: 0, accuracy: 0 },
  ])

  useEffect(() => {
    // In real app, this would fetch data from database
    // For now, we'll use mock data
    setProgressData({
      totalWords: 1200,
      learnedWords: 45,
      reviewingWords: 23,
      newWords: 1132,
      correctAnswers: 156,
      incorrectAnswers: 34,
      streak: 7,
      lastStudyDate: new Date()
    })

    setWeeklyProgress([
      { week: 'Неделя 1', wordsLearned: 12, accuracy: 78 },
      { week: 'Неделя 2', wordsLearned: 18, accuracy: 82 },
      { week: 'Неделя 3', wordsLearned: 15, accuracy: 85 },
      { week: 'Неделя 4', wordsLearned: 0, accuracy: 0 },
    ])
  }, [])

  const progress = SpacedRepetition.calculateProgress(
    progressData.totalWords,
    progressData.learnedWords,
    progressData.reviewingWords
  )

  const timeToB2 = SpacedRepetition.estimateTimeToB2(progress.totalProgress, 20)
  const motivationalMessage = SpacedRepetition.getMotivationalMessage(progress.totalProgress)

  const accuracy = progressData.correctAnswers + progressData.incorrectAnswers > 0 
    ? Math.round((progressData.correctAnswers / (progressData.correctAnswers + progressData.incorrectAnswers)) * 100)
    : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Ваш прогресс
        </h1>
        <p className="text-lg text-gray-600">
          Отслеживайте свой путь к уровню B2
        </p>
      </div>

      {/* Main Progress Card */}
      <div className="bg-primary-50 rounded-lg p-8">
        <div className="text-center mb-8">
          <div className="text-5xl font-bold text-primary-600 mb-2">
            {progress.totalProgress}%
          </div>
          <div className="text-xl text-gray-600 mb-4">
            Общий прогресс к уровню B2
          </div>
          <div className="progress-bar max-w-md mx-auto">
            <div 
              className="progress-fill" 
              style={{ width: `${progress.totalProgress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-600">{progressData.learnedWords}</div>
            <div className="text-gray-600">Выучено слов</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{progressData.reviewingWords}</div>
            <div className="text-gray-600">На повторении</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{progressData.newWords}</div>
            <div className="text-gray-600">Новых слов</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{progressData.streak}</div>
            <div className="text-gray-600">Дней подряд</div>
          </div>
        </div>
      </div>

      {/* Time to B2 */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Время до уровня B2</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-600">{timeToB2.daysRemaining}</div>
            <div className="text-gray-600">Дней</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{timeToB2.weeksRemaining}</div>
            <div className="text-gray-600">Недель</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{timeToB2.monthsRemaining}</div>
            <div className="text-gray-600">Месяцев</div>
          </div>
        </div>
        <div className="mt-4 text-center text-gray-600">
          При изучении 20 слов в день
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Точность ответов</h3>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">{accuracy}%</div>
            <div className="text-gray-600 mb-4">
              {progressData.correctAnswers} правильных из {progressData.correctAnswers + progressData.incorrectAnswers}
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${accuracy}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Еженедельный прогресс</h3>
          <div className="space-y-3">
            {weeklyProgress.map((week, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="text-sm font-medium">{week.week}</div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-600">
                    {week.wordsLearned} слов
                  </div>
                  <div className="text-sm text-gray-600">
                    {week.accuracy}% точность
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-2xl mb-2">💪</div>
        <h3 className="text-lg font-semibold text-green-800 mb-2">
          {motivationalMessage}
        </h3>
        <p className="text-green-700">
          Продолжайте регулярно заниматься для достижения лучших результатов!
        </p>
      </div>

      {/* Study Recommendations */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Рекомендации для изучения</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="text-primary-600 text-xl">📚</div>
            <div>
              <div className="font-medium">Изучайте новые слова</div>
              <div className="text-sm text-gray-600">
                У вас {progressData.newWords} новых слов для изучения
              </div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="text-primary-600 text-xl">🔄</div>
            <div>
              <div className="font-medium">Повторяйте изученные слова</div>
              <div className="text-sm text-gray-600">
                {progressData.reviewingWords} слов готовы для повторения
              </div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="text-primary-600 text-xl">🎯</div>
            <div>
              <div className="font-medium">Поддерживайте серию</div>
              <div className="text-sm text-gray-600">
                Ваша текущая серия: {progressData.streak} дней
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}