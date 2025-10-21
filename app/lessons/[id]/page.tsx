'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

interface LessonWord {
  id: string
  english: string
  russian: string
  phonetic?: string
  example?: string
  translation?: string
}

interface Lesson {
  id: string
  title: string
  description?: string
  words: LessonWord[]
}

// Mock data - in real app this would come from database
const mockLessons: Record<string, Lesson> = {
  '1': {
    id: '1',
    title: 'Урок 1: Основы английского',
    description: 'Изучаем базовые слова и фразы для начинающих',
    words: [
      { id: '1', english: 'hello', russian: 'привет', phonetic: '/həˈloʊ/', example: 'Hello, how are you?', translation: 'Привет, как дела?' },
      { id: '2', english: 'goodbye', russian: 'до свидания', phonetic: '/ɡʊdˈbaɪ/', example: 'Goodbye, see you later!', translation: 'До свидания, увидимся позже!' },
      { id: '3', english: 'please', russian: 'пожалуйста', phonetic: '/pliːz/', example: 'Please help me.', translation: 'Пожалуйста, помогите мне.' },
      { id: '4', english: 'thank you', russian: 'спасибо', phonetic: '/θæŋk juː/', example: 'Thank you very much!', translation: 'Большое спасибо!' },
      { id: '5', english: 'yes', russian: 'да', phonetic: '/jes/', example: 'Yes, I understand.', translation: 'Да, я понимаю.' },
      { id: '6', english: 'no', russian: 'нет', phonetic: '/noʊ/', example: 'No, thank you.', translation: 'Нет, спасибо.' },
      { id: '7', english: 'sorry', russian: 'извините', phonetic: '/ˈsɔːri/', example: 'Sorry, I am late.', translation: 'Извините, я опоздал.' },
      { id: '8', english: 'excuse me', russian: 'извините', phonetic: '/ɪkˈskjuːz miː/', example: 'Excuse me, where is the bathroom?', translation: 'Извините, где туалет?' },
      { id: '9', english: 'help', russian: 'помощь', phonetic: '/help/', example: 'Can you help me?', translation: 'Можете ли вы мне помочь?' },
      { id: '10', english: 'name', russian: 'имя', phonetic: '/neɪm/', example: 'My name is John.', translation: 'Меня зовут Джон.' }
    ]
  }
}

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)
  const [studyMode, setStudyMode] = useState<'learn' | 'test'>('learn')
  const [testAnswers, setTestAnswers] = useState<string[]>([])
  const [testCompleted, setTestCompleted] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const lessonId = params.id as string
    const foundLesson = mockLessons[lessonId]
    if (foundLesson) {
      setLesson(foundLesson)
    }
  }, [params.id])

  const handleNext = () => {
    if (currentWordIndex < lesson!.words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1)
      setShowTranslation(false)
    } else {
      if (studyMode === 'learn') {
        setStudyMode('test')
        setCurrentWordIndex(0)
      } else {
        setTestCompleted(true)
        calculateScore()
      }
    }
  }

  const handlePrevious = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1)
      setShowTranslation(false)
    }
  }

  const handleTestAnswer = (answer: string) => {
    const newAnswers = [...testAnswers]
    newAnswers[currentWordIndex] = answer
    setTestAnswers(newAnswers)
  }

  const calculateScore = () => {
    let correct = 0
    lesson!.words.forEach((word, index) => {
      if (testAnswers[index] === word.russian) {
        correct++
      }
    })
    setScore(Math.round((correct / lesson!.words.length) * 100))
  }

  const resetLesson = () => {
    setCurrentWordIndex(0)
    setShowTranslation(false)
    setStudyMode('learn')
    setTestAnswers([])
    setTestCompleted(false)
    setScore(0)
  }

  if (!lesson) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <h1 className="text-2xl font-bold mb-4">Урок не найден</h1>
          <Link href="/lessons" className="btn-primary">
            Вернуться к урокам
          </Link>
        </div>
      </div>
    )
  }

  if (testCompleted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold mb-4">Урок завершён!</h1>
          <div className="text-4xl font-bold text-primary-600 mb-2">{score}%</div>
          <div className="text-lg text-gray-600 mb-6">
            {score >= 80 ? 'Отлично!' : score >= 60 ? 'Хорошо!' : 'Попробуйте ещё раз!'}
          </div>
          <div className="space-y-4">
            <button 
              onClick={resetLesson}
              className="btn-primary text-lg px-8 py-3 w-full"
            >
              Пройти урок снова
            </button>
            <Link 
              href="/lessons"
              className="btn-secondary text-lg px-8 py-3 w-full block"
            >
              Вернуться к урокам
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const currentWord = lesson.words[currentWordIndex]
  const progress = ((currentWordIndex + 1) / lesson.words.length) * 100

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <Link href="/lessons" className="btn-secondary">
            ← Назад к урокам
          </Link>
        </div>
        {lesson.description && (
          <p className="text-gray-600 mb-4">{lesson.description}</p>
        )}
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>
            {studyMode === 'learn' ? 'Изучение' : 'Тест'} - {currentWordIndex + 1} из {lesson.words.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {studyMode === 'learn' ? (
        /* Learning Mode */
        <div className="card">
          <div className="text-center mb-8">
            <div className="text-4xl font-bold text-primary-600 mb-2">
              {currentWord.english}
            </div>
            {currentWord.phonetic && (
              <div className="text-lg text-gray-500 mb-4">
                {currentWord.phonetic}
              </div>
            )}
            
            {showTranslation ? (
              <div className="space-y-4">
                <div className="text-2xl text-gray-800 mb-4">
                  {currentWord.russian}
                </div>
                {currentWord.example && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-lg font-medium text-gray-800 mb-2">
                      Пример:
                    </div>
                    <div className="text-gray-700 mb-2">
                      {currentWord.example}
                    </div>
                    {currentWord.translation && (
                      <div className="text-gray-600">
                        {currentWord.translation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowTranslation(true)}
                className="btn-primary text-lg px-8 py-3"
              >
                Показать перевод
              </button>
            )}
          </div>

          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentWordIndex === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Назад
            </button>
            <button
              onClick={handleNext}
              disabled={!showTranslation}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentWordIndex === lesson.words.length - 1 ? 'Начать тест' : 'Далее'}
            </button>
          </div>
        </div>
      ) : (
        /* Test Mode */
        <div className="card">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold mb-4">
              Как переводится слово "{currentWord.english}"?
            </h2>
            <div className="text-lg text-gray-500 mb-6">
              {currentWord.phonetic && `[${currentWord.phonetic}]`}
            </div>
            
            <div className="space-y-3">
              {[
                currentWord.russian,
                ...lesson.words
                  .filter((_, index) => index !== currentWordIndex)
                  .slice(0, 3)
                  .map(w => w.russian)
              ].sort(() => Math.random() - 0.5).map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleTestAnswer(option)}
                  className={`w-full p-4 text-left rounded-lg border transition-colors ${
                    testAnswers[currentWordIndex] === option
                      ? 'bg-primary-50 border-primary-300 text-primary-800'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentWordIndex === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Назад
            </button>
            <button
              onClick={handleNext}
              disabled={!testAnswers[currentWordIndex]}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentWordIndex === lesson.words.length - 1 ? 'Завершить тест' : 'Далее'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}