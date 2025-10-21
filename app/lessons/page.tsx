'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Lesson {
  id: string
  title: string
  description?: string
  order: number
  isActive: boolean
  wordsCount: number
  completed: boolean
  score?: number
}

// Mock data - in real app this would come from database
const mockLessons: Lesson[] = [
  {
    id: '1',
    title: 'Урок 1: Основы английского',
    description: 'Изучаем базовые слова и фразы для начинающих',
    order: 1,
    isActive: true,
    wordsCount: 20,
    completed: false
  },
  {
    id: '2',
    title: 'Урок 2: Семья и друзья',
    description: 'Слова, связанные с семьёй, друзьями и отношениями',
    order: 2,
    isActive: true,
    wordsCount: 25,
    completed: false
  },
  {
    id: '3',
    title: 'Урок 3: Дом и быт',
    description: 'Слова о доме, мебели и повседневной жизни',
    order: 3,
    isActive: true,
    wordsCount: 30,
    completed: false
  },
  {
    id: '4',
    title: 'Урок 4: Еда и напитки',
    description: 'Слова о еде, напитках и ресторанах',
    order: 4,
    isActive: true,
    wordsCount: 28,
    completed: false
  },
  {
    id: '5',
    title: 'Урок 5: Работа и карьера',
    description: 'Профессии, офис, деловая лексика',
    order: 5,
    isActive: true,
    wordsCount: 35,
    completed: false
  },
  {
    id: '6',
    title: 'Урок 6: Путешествия',
    description: 'Аэропорт, отель, достопримечательности',
    order: 6,
    isActive: true,
    wordsCount: 32,
    completed: false
  },
  {
    id: '7',
    title: 'Урок 7: Здоровье и медицина',
    description: 'Части тела, болезни, визит к врачу',
    order: 7,
    isActive: true,
    wordsCount: 40,
    completed: false
  },
  {
    id: '8',
    title: 'Урок 8: Образование',
    description: 'Школа, университет, обучение',
    order: 8,
    isActive: true,
    wordsCount: 38,
    completed: false
  },
  {
    id: '9',
    title: 'Урок 9: Технологии',
    description: 'Компьютеры, интернет, гаджеты',
    order: 9,
    isActive: true,
    wordsCount: 45,
    completed: false
  },
  {
    id: '10',
    title: 'Урок 10: Природа и экология',
    description: 'Животные, растения, окружающая среда',
    order: 10,
    isActive: true,
    wordsCount: 42,
    completed: false
  },
  {
    id: '11',
    title: 'Урок 11: Спорт и фитнес',
    description: 'Виды спорта, упражнения, здоровый образ жизни',
    order: 11,
    isActive: true,
    wordsCount: 36,
    completed: false
  },
  {
    id: '12',
    title: 'Урок 12: Искусство и культура',
    description: 'Музеи, театры, музыка, литература',
    order: 12,
    isActive: true,
    wordsCount: 48,
    completed: false
  },
  {
    id: '13',
    title: 'Урок 13: Эмоции и чувства',
    description: 'Описание эмоций, настроений, переживаний',
    order: 13,
    isActive: true,
    wordsCount: 33,
    completed: false
  },
  {
    id: '14',
    title: 'Урок 14: Время и календарь',
    description: 'Времена года, месяцы, дни недели, праздники',
    order: 14,
    isActive: true,
    wordsCount: 29,
    completed: false
  },
  {
    id: '15',
    title: 'Урок 15: Покупки и деньги',
    description: 'Магазины, цены, валюта, банковские услуги',
    order: 15,
    isActive: true,
    wordsCount: 41,
    completed: false
  },
  {
    id: '16',
    title: 'Урок 16: Свободное время',
    description: 'Хобби, развлечения, отдых, досуг',
    order: 16,
    isActive: true,
    wordsCount: 37,
    completed: false
  }
]

export default function LessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    setLessons(mockLessons)
    setCompletedCount(mockLessons.filter(l => l.completed).length)
  }, [])

  const totalWords = lessons.reduce((sum, lesson) => sum + lesson.wordsCount, 0)
  const progress = lessons.length > 0 ? (completedCount / lessons.length) * 100 : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          16 уроков Петрова
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Структурированное изучение английского языка
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-primary-50 rounded-lg p-6">
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-600">{completedCount}</div>
            <div className="text-gray-600">Уроков пройдено</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{lessons.length - completedCount}</div>
            <div className="text-gray-600">Осталось</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{totalWords}</div>
            <div className="text-gray-600">Всего слов</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">{Math.round(progress)}%</div>
            <div className="text-gray-600">Прогресс</div>
          </div>
        </div>
        <div className="mt-6">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div className="text-sm font-medium text-primary-600">
                Урок {lesson.order}
              </div>
              {lesson.completed && (
                <div className="text-green-600 text-sm font-medium">
                  ✓ Завершён
                </div>
              )}
            </div>
            
            <h3 className="text-lg font-semibold mb-2">{lesson.title}</h3>
            
            {lesson.description && (
              <p className="text-gray-600 text-sm mb-4">{lesson.description}</p>
            )}
            
            <div className="flex justify-between items-center mb-4">
              <div className="text-sm text-gray-500">
                {lesson.wordsCount} слов
              </div>
              {lesson.score && (
                <div className="text-sm font-medium text-primary-600">
                  {lesson.score}% правильных ответов
                </div>
              )}
            </div>
            
            <Link 
              href={`/lessons/${lesson.id}`}
              className={`w-full text-center py-2 px-4 rounded-lg transition-colors ${
                lesson.completed 
                  ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                  : 'btn-primary'
              }`}
            >
              {lesson.completed ? 'Повторить урок' : 'Начать урок'}
            </Link>
          </div>
        ))}
      </div>

      {/* Motivational Message */}
      {completedCount > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <div className="text-2xl mb-2">🎉</div>
          <h3 className="text-lg font-semibold text-green-800 mb-2">
            Отличная работа!
          </h3>
          <p className="text-green-700">
            Вы уже прошли {completedCount} уроков. Продолжайте в том же духе!
          </p>
        </div>
      )}
    </div>
  )
}