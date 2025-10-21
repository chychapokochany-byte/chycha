'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Word {
  id: string;
  english: string;
  russian: string;
  transcription?: string;
  example?: string;
}

// Примеры слов (в реальном приложении будут загружаться из БД)
const sampleWords: Word[] = [
  {
    id: '1',
    english: 'hello',
    russian: 'привет',
    transcription: '[həˈləʊ]',
    example: 'Hello, how are you?',
  },
  {
    id: '2',
    english: 'world',
    russian: 'мир',
    transcription: '[wɜːld]',
    example: 'The world is beautiful.',
  },
  {
    id: '3',
    english: 'learn',
    russian: 'учить',
    transcription: '[lɜːn]',
    example: 'I learn English every day.',
  },
];

type ReviewQuality = 0 | 1 | 2 | 3 | 4 | 5;

export default function MinilexPage() {
  const [words] = useState<Word[]>(sampleWords);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const currentWord = words[currentIndex];

  const handleNext = () => {
    setShowTranslation(false);
    setCurrentIndex((prev) => (prev + 1) % words.length);
  };

  const handleReview = (quality: ReviewQuality) => {
    // Здесь будет логика сохранения результата повторения
    console.log('Review quality:', quality);
    handleNext();
  };

  if (!currentWord) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Нет доступных слов для изучения</p>
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <Link href="/" className="text-primary-600 hover:text-primary-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад
          </Link>
          <div className="text-sm text-gray-600">
            {currentIndex + 1} / {words.length}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Minilex — 1200 слов
            </h1>
            <p className="text-gray-600">Словарь частотных слов по методу Gunemark</p>
          </div>

          <div className="mb-8">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
              />
            </div>

            <div
              className="bg-blue-50 rounded-lg p-12 cursor-pointer hover:bg-blue-100 transition-colors min-h-[300px] flex flex-col items-center justify-center"
              onClick={() => setShowTranslation(!showTranslation)}
            >
              <div className="text-center">
                <h2 className="text-5xl font-bold text-primary-600 mb-4">
                  {currentWord.english}
                </h2>
                
                {currentWord.transcription && (
                  <p className="text-xl text-gray-500 mb-6">
                    {currentWord.transcription}
                  </p>
                )}

                {showTranslation ? (
                  <div className="animate-fade-in">
                    <p className="text-3xl text-gray-800 mb-4">
                      {currentWord.russian}
                    </p>
                    {currentWord.example && (
                      <p className="text-lg text-gray-600 italic">
                        "{currentWord.example}"
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-400">
                    Нажмите, чтобы увидеть перевод
                  </p>
                )}
              </div>
            </div>
          </div>

          {showTranslation && (
            <div className="space-y-4">
              <p className="text-center text-sm text-gray-600 mb-4">
                Насколько легко вы вспомнили это слово?
              </p>
              
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleReview(1)}
                  className="p-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                >
                  😰 Трудно
                </button>
                <button
                  onClick={() => handleReview(3)}
                  className="p-3 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors"
                >
                  🤔 Средне
                </button>
                <button
                  onClick={() => handleReview(5)}
                  className="p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                >
                  😊 Легко
                </button>
              </div>
            </div>
          )}

          {!showTranslation && (
            <button
              onClick={handleNext}
              className="w-full py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Пропустить
            </button>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-semibold text-gray-800 mb-3">
            💡 Как работает Minilex?
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• 1200 самых частотных английских слов</li>
            <li>• Интервальные повторения по алгоритму Эббингауза</li>
            <li>• Оценивайте сложность для оптимального запоминания</li>
            <li>• Прогресс автоматически сохраняется</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
