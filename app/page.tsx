import Link from 'next/link';
import { prisma } from '@/lib/prisma';

async function getMotivationalPhrase() {
  try {
    const count = await prisma.motivationalPhrase.count();
    if (count === 0) return null;
    
    const random = Math.floor(Math.random() * count);
    const phrase = await prisma.motivationalPhrase.findMany({
      skip: random,
      take: 1,
    });
    
    return phrase[0];
  } catch (error) {
    return null;
  }
}

async function getUserProgress() {
  try {
    // В реальном приложении здесь будет ID текущего пользователя
    const user = await prisma.user.findFirst();
    
    if (!user) return null;
    
    const reviewsCount = await prisma.review.count({
      where: { userId: user.id },
    });
    
    const dueReviews = await prisma.review.count({
      where: {
        userId: user.id,
        nextReview: {
          lte: new Date(),
        },
      },
    });
    
    return {
      level: user.currentLevel,
      knownWords: reviewsCount,
      dueReviews,
    };
  } catch (error) {
    return null;
  }
}

export default async function HomePage() {
  const phrase = await getMotivationalPhrase();
  const progress = await getUserProgress();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary-600">
            English Tracker Game
          </h1>
          <p className="text-gray-600 mt-1">
            Твой путь к уровню B2
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        {/* Motivational Phrase */}
        {phrase && (
          <div className="bg-primary-50 border-l-4 border-primary-500 p-4 mb-8 rounded">
            <p className="text-lg italic text-gray-800">"{phrase.text}"</p>
            {phrase.author && (
              <p className="text-sm text-gray-600 mt-2">— {phrase.author}</p>
            )}
          </div>
        )}

        {/* Progress Overview */}
        {progress && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Твой прогресс
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded">
                <div className="text-3xl font-bold text-primary-600">
                  {progress.level}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Текущий уровень
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded">
                <div className="text-3xl font-bold text-primary-600">
                  {progress.knownWords}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Изученных слов
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded">
                <div className="text-3xl font-bold text-primary-600">
                  {progress.dueReviews}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Слов на повторение
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Menu */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/test"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary-500"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Первичный тест
                </h3>
                <p className="text-sm text-gray-600">
                  Определи свой уровень
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/minilex"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary-500"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Minilex — 1200 слов
                </h3>
                <p className="text-sm text-gray-600">
                  Словарь по Gunemark
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/lessons/1"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary-500"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  16 уроков Петрова
                </h3>
                <p className="text-sm text-gray-600">
                  Структурированное обучение
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/progress"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary-500"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Прогресс и статистика
                </h3>
                <p className="text-sm text-gray-600">
                  График и отчёты
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/videos"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary-500 md:col-span-2"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Видео с «жестовым переводом»
                </h3>
                <p className="text-sm text-gray-600">
                  Клик по тексту для перевода
                </p>
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p>English Tracker Game — микрообучение для достижения B2</p>
        </div>
      </footer>
    </div>
  );
}
