'use client'

import { useState, useEffect } from 'react'
import { SpacedRepetition } from '@/lib/spacedRepetition'

interface Word {
  id: string
  english: string
  russian: string
  phonetic?: string
  category?: string
  difficulty: number
}

interface WordProgress {
  wordId: string
  correctCount: number
  incorrectCount: number
  lastReviewed?: Date
  nextReview?: Date
  repetitions: number
}

// Mock data - in real app this would come from database
const mockWords: Word[] = [
  { id: '1', english: 'house', russian: 'дом', phonetic: '/haʊs/', category: 'noun', difficulty: 1 },
  { id: '2', english: 'book', russian: 'книга', phonetic: '/bʊk/', category: 'noun', difficulty: 1 },
  { id: '3', english: 'water', russian: 'вода', phonetic: '/ˈwɔːtər/', category: 'noun', difficulty: 1 },
  { id: '4', english: 'hello', russian: 'привет', phonetic: '/həˈloʊ/', category: 'interjection', difficulty: 1 },
  { id: '5', english: 'good', russian: 'хороший', phonetic: '/ɡʊd/', category: 'adjective', difficulty: 1 },
  { id: '6', english: 'time', russian: 'время', phonetic: '/taɪm/', category: 'noun', difficulty: 2 },
  { id: '7', english: 'work', russian: 'работа', phonetic: '/wɜːrk/', category: 'noun', difficulty: 2 },
  { id: '8', english: 'learn', russian: 'учить', phonetic: '/lɜːrn/', category: 'verb', difficulty: 2 },
  { id: '9', english: 'beautiful', russian: 'красивый', phonetic: '/ˈbjuːtɪfəl/', category: 'adjective', difficulty: 3 },
  { id: '10', english: 'understand', russian: 'понимать', phonetic: '/ˌʌndərˈstænd/', category: 'verb', difficulty: 3 },
]

export default function MinilexPage() {
  const [words, setWords] = useState<Word[]>([])
  const [wordProgress, setWordProgress] = useState<WordProgress[]>([])
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)
  const [studyMode, setStudyMode] = useState<'new' | 'review'>('new')
  const [sessionComplete, setSessionComplete] = useState(false)

  useEffect(() => {
    // Load words and progress from database
    setWords(mockWords)
    // Mock progress data
    setWordProgress([
      { wordId: '1', correctCount: 2, incorrectCount: 1, repetitions: 3, nextReview: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      { wordId: '2', correctCount: 1, incorrectCount: 0, repetitions: 1, nextReview: new Date(Date.now() + 24 * 60 * 60 * 1000) },
    ])
  }, [])

  const wordsForReview = SpacedRepetition.getWordsForReview(
    wordProgress.map(wp => ({
      wordId: wp.wordId,
      nextReview: wp.nextReview,
      repetitions: wp.repetitions
    }))
  )

  const newWords = SpacedRepetition.getNewWords(
    words.map(w => w.id),
    wordProgress.map(wp => wp.wordId)
  )

  const currentWords = studyMode === 'new' ? newWords : wordsForReview
  const currentWord = words.find(w => w.id === currentWords[currentWordIndex])

  const handleAnswer = (quality: number) => {
    if (!currentWord) return

    const existingProgress = wordProgress.find(wp => wp.wordId === currentWord.id)
    const card: SpacedRepetitionCard = existingProgress ? {
      repetitions: existingProgress.repetitions,
      interval: 1, // This would come from database
      easeFactor: 2.5, // This would come from database
      lastReviewed: existingProgress.lastReviewed
    } : {
      repetitions: 0,
      interval: 1,
      easeFactor: 2.5
    }

    const result = SpacedRepetition.calculateNextReview(card, quality)
    
    // Update progress (in real app, this would be saved to database)
    const updatedProgress = wordProgress.filter(wp => wp.wordId !== currentWord.id)
    updatedProgress.push({
      wordId: currentWord.id,
      correctCount: existingProgress ? existingProgress.correctCount + (quality >= 3 ? 1 : 0) : (quality >= 3 ? 1 : 0),
      incorrectCount: existingProgress ? existingProgress.incorrectCount + (quality < 3 ? 1 : 0) : (quality < 3 ? 1 : 0),
      lastReviewed: new Date(),
      nextReview: result.nextReview,
      repetitions: result.newRepetitions
    })
    
    setWordProgress(updatedProgress)
    setShowTranslation(false)
    
    if (currentWordIndex < currentWords.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1)
    } else {
      setSessionComplete(true)
    }
  }

  const resetSession = () => {
    setCurrentWordIndex(0)
    setShowTranslation(false)
    setSessionComplete(false)
  }

  if (sessionComplete) {
    const progress = SpacedRepetition.calculateProgress(
      words.length,
      wordProgress.filter(wp => wp.repetitions > 0).length,
      wordProgress.filter(wp => wp.repetitions > 0).length
    )
    
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold mb-4">Сессия завершена!</h1>
          <div className="space-y-4 mb-8">
            <div className="text-3xl font-bold text-primary-600">{progress.totalProgress}%</div>
            <div className="text-gray-600">Общий прогресс</div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress.totalProgress}%` }}
              ></div>
            </div>
          </div>
          <div className="space-y-4">
            <button 
              onClick={resetSession}
              className="btn-primary text-lg px-8 py-3 w-full"
            >
              Продолжить изучение
            </button>
            <button 
              onClick={() => setStudyMode(studyMode === 'new' ? 'review' : 'new')}
              className="btn-secondary text-lg px-8 py-3 w-full"
            >
              {studyMode === 'new' ? 'Повторить слова' : 'Изучить новые'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!currentWord) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <h1 className="text-2xl font-bold mb-4">Нет слов для изучения</h1>
          <p className="text-gray-600 mb-6">
            {studyMode === 'new' ? 'Все слова изучены!' : 'Нет слов для повторения'}
          </p>
          <button 
            onClick={() => setStudyMode(studyMode === 'new' ? 'review' : 'new')}
            className="btn-primary text-lg px-8 py-3"
          >
            {studyMode === 'new' ? 'Повторить слова' : 'Изучить новые'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Минилекс</h1>
            <div className="text-sm text-gray-600">
              {currentWordIndex + 1} из {currentWords.length}
            </div>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentWordIndex + 1) / currentWords.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="text-4xl font-bold text-primary-600 mb-2">
            {currentWord.english}
          </div>
          {currentWord.phonetic && (
            <div className="text-lg text-gray-500 mb-4">
              {currentWord.phonetic}
            </div>
          )}
          {currentWord.category && (
            <div className="text-sm text-gray-400 mb-4">
              {currentWord.category}
            </div>
          )}
          
          {showTranslation ? (
            <div className="text-2xl text-gray-800">
              {currentWord.russian}
            </div>
          ) : (
            <button
              onClick={() => setShowTranslation(true)}
              className="btn-secondary text-lg px-8 py-3"
            >
              Показать перевод
            </button>
          )}
        </div>

        {showTranslation && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-center">Как хорошо вы знаете это слово?</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleAnswer(0)}
                className="p-4 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg transition-colors"
              >
                <div className="font-medium">Забыл</div>
                <div className="text-sm">0 - Полностью забыл</div>
              </button>
              <button
                onClick={() => handleAnswer(1)}
                className="p-4 bg-orange-100 hover:bg-orange-200 text-orange-800 rounded-lg transition-colors"
              >
                <div className="font-medium">С трудом</div>
                <div className="text-sm">1 - Очень сложно</div>
              </button>
              <button
                onClick={() => handleAnswer(2)}
                className="p-4 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-lg transition-colors"
              >
                <div className="font-medium">Сложно</div>
                <div className="text-sm">2 - Сложно</div>
              </button>
              <button
                onClick={() => handleAnswer(3)}
                className="p-4 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-colors"
              >
                <div className="font-medium">Нормально</div>
                <div className="text-sm">3 - С задержкой</div>
              </button>
              <button
                onClick={() => handleAnswer(4)}
                className="p-4 bg-green-100 hover:bg-green-200 text-green-800 rounded-lg transition-colors"
              >
                <div className="font-medium">Хорошо</div>
                <div className="text-sm">4 - Легко</div>
              </button>
              <button
                onClick={() => handleAnswer(5)}
                className="p-4 bg-green-200 hover:bg-green-300 text-green-900 rounded-lg transition-colors"
              >
                <div className="font-medium">Отлично</div>
                <div className="text-sm">5 - Мгновенно</div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}