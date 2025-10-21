'use client'

import { useState } from 'react'
import Link from 'next/link'

interface TestQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

const testQuestions: TestQuestion[] = [
  {
    id: '1',
    question: 'Выберите правильный перевод слова "house":',
    options: ['дом', 'кот', 'машина', 'книга'],
    correctAnswer: 0,
    explanation: 'House переводится как "дом"'
  },
  {
    id: '2',
    question: 'Как сказать "Привет" по-английски?',
    options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
    correctAnswer: 1,
    explanation: 'Hello - это "Привет" на английском'
  },
  {
    id: '3',
    question: 'Выберите правильную форму глагола "to be" для "I":',
    options: ['am', 'is', 'are', 'be'],
    correctAnswer: 0,
    explanation: 'I am - правильная форма для первого лица единственного числа'
  },
  {
    id: '4',
    question: 'Как переводится "book"?',
    options: ['ручка', 'книга', 'стол', 'окно'],
    correctAnswer: 1,
    explanation: 'Book переводится как "книга"'
  },
  {
    id: '5',
    question: 'Выберите правильный артикль: "___ apple"',
    options: ['a', 'an', 'the', 'без артикля'],
    correctAnswer: 1,
    explanation: 'Перед словами, начинающимися с гласной, используется артикль "an"'
  }
]

export default function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [testCompleted, setTestCompleted] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    let correct = 0
    selectedAnswers.forEach((answer, index) => {
      if (answer === testQuestions[index].correctAnswer) {
        correct++
      }
    })
    return Math.round((correct / testQuestions.length) * 100)
  }

  const getLevel = (score: number) => {
    if (score >= 80) return 'B2'
    if (score >= 60) return 'B1'
    return 'A2'
  }

  const handleCompleteTest = () => {
    setTestCompleted(true)
  }

  if (testCompleted) {
    const score = calculateScore()
    const level = getLevel(score)
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold mb-4">Тест завершён!</h1>
          <div className="text-4xl font-bold text-primary-600 mb-2">{score}%</div>
          <div className="text-xl text-gray-600 mb-6">Ваш уровень: {level}</div>
          <div className="space-y-4">
            <Link href="/minilex" className="btn-primary text-lg px-8 py-3 block">
              Начать изучение слов
            </Link>
            <Link href="/lessons" className="btn-secondary text-lg px-8 py-3 block">
              Перейти к урокам
            </Link>
            <Link href="/progress" className="btn-secondary text-lg px-8 py-3 block">
              Посмотреть прогресс
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (showResults) {
    const score = calculateScore()
    const level = getLevel(score)
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card">
          <h1 className="text-2xl font-bold mb-6">Результаты теста</h1>
          <div className="text-center mb-8">
            <div className="text-4xl font-bold text-primary-600 mb-2">{score}%</div>
            <div className="text-xl text-gray-600 mb-4">Ваш уровень: {level}</div>
            <div className="progress-bar mb-4">
              <div 
                className="progress-fill" 
                style={{ width: `${score}%` }}
              ></div>
            </div>
          </div>
          
          <div className="space-y-4 mb-8">
            {testQuestions.map((question, index) => {
              const userAnswer = selectedAnswers[index]
              const isCorrect = userAnswer === question.correctAnswer
              
              return (
                <div key={question.id} className={`p-4 rounded-lg border ${
                  isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}>
                  <div className="font-medium mb-2">
                    {index + 1}. {question.question}
                  </div>
                  <div className="space-y-2">
                    {question.options.map((option, optionIndex) => {
                      let className = 'p-2 rounded border '
                      if (optionIndex === question.correctAnswer) {
                        className += 'bg-green-100 border-green-300 text-green-800'
                      } else if (optionIndex === userAnswer && !isCorrect) {
                        className += 'bg-red-100 border-red-300 text-red-800'
                      } else {
                        className += 'bg-gray-50 border-gray-200'
                      }
                      
                      return (
                        <div key={optionIndex} className={className}>
                          {option}
                        </div>
                      )
                    })}
                  </div>
                  {question.explanation && (
                    <div className="mt-2 text-sm text-gray-600">
                      {question.explanation}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          
          <div className="text-center">
            <button 
              onClick={handleCompleteTest}
              className="btn-primary text-lg px-8 py-3"
            >
              Продолжить обучение
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = testQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / testQuestions.length) * 100

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Вопрос {currentQuestion + 1} из {testQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-6">{currentQ.question}</h2>
        
        <div className="space-y-3 mb-8">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full p-4 text-left rounded-lg border transition-colors ${
                selectedAnswers[currentQuestion] === index
                  ? 'bg-primary-50 border-primary-300 text-primary-800'
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Назад
          </button>
          <button
            onClick={handleNext}
            disabled={selectedAnswers[currentQuestion] === undefined}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === testQuestions.length - 1 ? 'Завершить' : 'Далее'}
          </button>
        </div>
      </div>
    </div>
  )
}