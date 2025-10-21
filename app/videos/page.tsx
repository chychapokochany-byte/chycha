'use client'

import { useState } from 'react'

interface Video {
  id: string
  title: string
  description: string
  url: string
  duration: number // in seconds
  transcript: string
  isActive: boolean
}

// Mock data - in real app this would come from database
const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Основы английского - Приветствие',
    description: 'Изучаем базовые фразы приветствия и знакомства',
    url: 'https://example.com/video1',
    duration: 180, // 3 minutes
    transcript: 'Hello, my name is John. Nice to meet you. How are you today? I am fine, thank you. What is your name?',
    isActive: true
  },
  {
    id: '2',
    title: 'В ресторане',
    description: 'Полезные фразы для заказа еды в ресторане',
    url: 'https://example.com/video2',
    duration: 240, // 4 minutes
    transcript: 'Good evening. Do you have a table for two? Yes, please follow me. Here is your table. Thank you. Can I see the menu, please?',
    isActive: true
  },
  {
    id: '3',
    title: 'В аэропорту',
    description: 'Как ориентироваться в аэропорту на английском',
    url: 'https://example.com/video3',
    duration: 300, // 5 minutes
    transcript: 'Excuse me, where is the check-in counter? It is on the second floor. Thank you. Where is the departure gate? Gate 15 is on your right.',
    isActive: true
  },
  {
    id: '4',
    title: 'В отеле',
    description: 'Бронирование номера и общение с персоналом',
    url: 'https://example.com/video4',
    duration: 200, // 3 minutes 20 seconds
    transcript: 'Good morning. I have a reservation under Smith. Yes, here it is. Room 205. Here is your key card. Thank you very much.',
    isActive: true
  }
]

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>(mockVideos)
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [selectedText, setSelectedText] = useState<string>('')
  const [showTranslation, setShowTranslation] = useState(false)

  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleTextSelection = (text: string) => {
    setSelectedText(text)
    setShowTranslation(true)
  }

  const getTranslation = (text: string): string => {
    // Mock translation - in real app this would use a translation API
    const translations: Record<string, string> = {
      'Hello': 'Привет',
      'my name is': 'меня зовут',
      'Nice to meet you': 'Приятно познакомиться',
      'How are you': 'Как дела',
      'I am fine': 'У меня всё хорошо',
      'thank you': 'спасибо',
      'What is your name': 'Как вас зовут',
      'Good evening': 'Добрый вечер',
      'Do you have': 'У вас есть',
      'table for two': 'стол на двоих',
      'Yes, please': 'Да, пожалуйста',
      'follow me': 'следуйте за мной',
      'Here is your table': 'Вот ваш стол',
      'Can I see': 'Могу ли я посмотреть',
      'the menu': 'меню',
      'Excuse me': 'Извините',
      'where is': 'где находится',
      'check-in counter': 'стойка регистрации',
      'second floor': 'второй этаж',
      'departure gate': 'выход на посадку',
      'Gate 15': 'Выход 15',
      'on your right': 'справа от вас',
      'Good morning': 'Доброе утро',
      'I have a reservation': 'У меня есть бронь',
      'under': 'на имя',
      'Room 205': 'Номер 205',
      'Here is your key card': 'Вот ваша карта-ключ',
      'Thank you very much': 'Большое спасибо'
    }

    return translations[text] || 'Перевод не найден'
  }

  const splitTranscript = (transcript: string): string[] => {
    return transcript.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0)
  }

  if (selectedVideo) {
    const sentences = splitTranscript(selectedVideo.transcript)
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button 
            onClick={() => setSelectedVideo(null)}
            className="btn-secondary mb-4"
          >
            ← Назад к видео
          </button>
          <h1 className="text-2xl font-bold">{selectedVideo.title}</h1>
          <p className="text-gray-600 mt-2">{selectedVideo.description}</p>
        </div>

        {/* Video Player Placeholder */}
        <div className="bg-gray-900 rounded-lg mb-6 aspect-video flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-6xl mb-4">🎬</div>
            <div className="text-xl">Видеоплеер</div>
            <div className="text-sm text-gray-400 mt-2">
              Длительность: {formatDuration(selectedVideo.duration)}
            </div>
          </div>
        </div>

        {/* Interactive Transcript */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Интерактивная расшифровка</h2>
          <p className="text-gray-600 mb-6">
            Кликните на любое предложение, чтобы увидеть перевод
          </p>
          
          <div className="space-y-3">
            {sentences.map((sentence, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <button
                  onClick={() => handleTextSelection(sentence.trim())}
                  className="text-left w-full hover:bg-gray-100 p-2 rounded transition-colors"
                >
                  {sentence.trim()}
                </button>
              </div>
            ))}
          </div>

          {/* Translation Display */}
          {showTranslation && selectedText && (
            <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <h3 className="font-semibold text-primary-800 mb-2">Перевод:</h3>
              <div className="text-primary-700">
                <strong>"{selectedText}"</strong> → {getTranslation(selectedText)}
              </div>
              <button
                onClick={() => setShowTranslation(false)}
                className="mt-2 text-sm text-primary-600 hover:text-primary-800"
              >
                Скрыть перевод
              </button>
            </div>
          )}
        </div>

        {/* Study Tips */}
        <div className="card mt-6">
          <h3 className="text-lg font-semibold mb-4">Советы для изучения</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="text-primary-600 text-xl">👂</div>
              <div>
                <div className="font-medium">Слушайте внимательно</div>
                <div className="text-sm text-gray-600">
                  Сначала посмотрите видео полностью, не читая расшифровку
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-primary-600 text-xl">🖱️</div>
              <div>
                <div className="font-medium">Кликайте по тексту</div>
                <div className="text-sm text-gray-600">
                  Кликайте на предложения, чтобы увидеть перевод и лучше понять контекст
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-primary-600 text-xl">🔄</div>
              <div>
                <div className="font-medium">Повторяйте</div>
                <div className="text-sm text-gray-600">
                  Смотрите видео несколько раз, пока не запомните новые фразы
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Видео с переводами
        </h1>
        <p className="text-lg text-gray-600">
          Изучайте английский через видео с интерактивными переводами
        </p>
      </div>

      {/* Videos Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="card">
            {/* Video Thumbnail */}
            <div className="bg-gray-900 rounded-lg mb-4 aspect-video flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-4xl mb-2">🎬</div>
                <div className="text-sm">{formatDuration(video.duration)}</div>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{video.description}</p>
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                {formatDuration(video.duration)}
              </div>
              <button
                onClick={() => setSelectedVideo(video)}
                className="btn-primary"
              >
                Смотреть
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon */}
      <div className="card bg-gray-50">
        <div className="text-center">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-lg font-semibold mb-2">Больше видео скоро!</h3>
          <p className="text-gray-600">
            Мы работаем над добавлением новых видео с интерактивными переводами
          </p>
        </div>
      </div>
    </div>
  )
}