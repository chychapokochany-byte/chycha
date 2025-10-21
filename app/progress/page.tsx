'use client';

import Link from 'next/link';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Примерные данные для графика (в реальном приложении будут из БД)
const progressData = [
  { date: '1 нояб', words: 50 },
  { date: '2 нояб', words: 75 },
  { date: '3 нояб', words: 120 },
  { date: '4 нояб', words: 180 },
  { date: '5 нояб', words: 250 },
  { date: '6 нояб', words: 320 },
  { date: 'Сегодня', words: 400 },
];

const stats = {
  currentLevel: 'A2',
  knownWords: 400,
  wordsToB2: 3600,
  progressPercent: 10,
  dueToday: 15,
  streak: 7,
  totalReviews: 850,
  lessonsCompleted: 3,
};

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-primary-600 hover:text-primary-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Прогресс и статистика
          </h1>
          <p className="text-gray-600">
            Отслеживайте свой путь к уровню B2
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Текущий уровень</span>
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="text-3xl font-bold text-primary-600">
              {stats.currentLevel}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Изучено слов</span>
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {stats.knownWords}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Повторений сегодня</span>
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {stats.dueToday}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Серия дней</span>
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              </svg>
            </div>
            <div className="text-3xl font-bold text-gray-800">
              {stats.streak} 🔥
            </div>
          </div>
        </div>

        {/* Progress to B2 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Прогресс до уровня B2
          </h2>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Изучено: {stats.knownWords} слов</span>
              <span>Осталось: {stats.wordsToB2} слов</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 rounded-full transition-all"
                style={{ width: `${stats.progressPercent}%` }}
              />
            </div>
            <div className="text-right text-sm text-gray-600 mt-1">
              {stats.progressPercent}%
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-primary-500 p-4">
            <p className="text-gray-700">
              <strong>Отличный прогресс!</strong> При текущем темпе вы достигнете уровня B2 примерно через{' '}
              <span className="font-semibold text-primary-600">
                {Math.ceil(stats.wordsToB2 / 50)} дней
              </span>.
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            График изучения слов
          </h2>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="words" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  dot={{ fill: '#2563eb', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Общая статистика
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Всего повторений</span>
                <span className="font-semibold text-gray-800">{stats.totalReviews}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Уроков пройдено</span>
                <span className="font-semibold text-gray-800">{stats.lessonsCompleted} / 16</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Средняя точность</span>
                <span className="font-semibold text-green-600">87%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Достижения
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <div className="font-semibold text-gray-800">Первые 100</div>
                  <div className="text-sm text-gray-600">Выучено 100+ слов</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔥</span>
                <div>
                  <div className="font-semibold text-gray-800">Неделя подряд</div>
                  <div className="text-sm text-gray-600">7 дней ежедневных занятий</div>
                </div>
              </div>
              <div className="flex items-center gap-3 opacity-50">
                <span className="text-2xl">⭐</span>
                <div>
                  <div className="font-semibold text-gray-800">Месяц подряд</div>
                  <div className="text-sm text-gray-600">Занимайтесь 30 дней подряд</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
