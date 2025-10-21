'use client';

import { useState } from 'react';
import Link from 'next/link';

interface TranscriptLine {
  time: number;
  text: string;
  translation?: string;
}

const sampleVideo = {
  id: '1',
  title: 'Everyday Conversation - At the Coffee Shop',
  url: 'https://example.com/video.mp4',
  duration: 180,
  level: 'A2',
  transcript: [
    { time: 0, text: 'Good morning!', translation: 'Доброе утро!' },
    { time: 2, text: 'What can I get for you today?', translation: 'Что я могу для вас приготовить сегодня?' },
    { time: 5, text: 'I\'d like a cappuccino, please.', translation: 'Я бы хотел капучино, пожалуйста.' },
    { time: 8, text: 'Would you like it large or medium?', translation: 'Вы хотите большой или средний?' },
    { time: 11, text: 'Medium, please.', translation: 'Средний, пожалуйста.' },
  ] as TranscriptLine[],
};

export default function VideosPage() {
  const [selectedLine, setSelectedLine] = useState<number | null>(null);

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
            Видео с «жестовым переводом»
          </h1>
          <p className="text-gray-600">
            Кликните по любому тексту для мгновенного перевода
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Video Placeholder */}
              <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-primary-600 rounded-full p-6 inline-block mb-4">
                    <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-white text-lg">
                    Здесь будет видеоплеер
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    (После интеграции с видео-сервисом)
                  </p>
                </div>
              </div>

              {/* Video Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {sampleVideo.title}
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {Math.floor(sampleVideo.duration / 60)}:{String(sampleVideo.duration % 60).padStart(2, '0')}
                      </span>
                      <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded font-semibold">
                        {sampleVideo.level}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-primary-500 p-4">
                  <p className="text-sm text-gray-700">
                    <strong>💡 Как пользоваться:</strong> Нажмите на любую фразу в расшифровке справа, 
                    чтобы увидеть перевод и услышать произношение.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Transcript with Gesture Translation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Расшифровка
              </h3>

              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {sampleVideo.transcript.map((line, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedLine(selectedLine === index ? null : index)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedLine === index
                        ? 'bg-primary-100 border-2 border-primary-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-xs text-gray-500 mt-1 min-w-[40px]">
                        {Math.floor(line.time / 60)}:{String(line.time % 60).padStart(2, '0')}
                      </span>
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium mb-1">
                          {line.text}
                        </p>
                        {selectedLine === index && line.translation && (
                          <p className="text-gray-600 text-sm animate-fade-in">
                            → {line.translation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-gray-500">
                  Нажмите на фразу для перевода
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Video Library */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Библиотека видео
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-semibold">
                      A2
                    </span>
                    <span className="text-xs text-gray-500">3:20</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Видео {i}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Диалог на повседневную тему
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
