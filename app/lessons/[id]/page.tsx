import Link from 'next/link';
import { prisma } from '@/lib/prisma';

async function getLesson(id: string) {
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { number: parseInt(id) },
    });
    return lesson;
  } catch (error) {
    return null;
  }
}

async function getAllLessons() {
  try {
    const lessons = await prisma.lesson.findMany({
      orderBy: { number: 'asc' },
    });
    return lessons;
  } catch (error) {
    return [];
  }
}

export default async function LessonPage({ params }: { params: { id: string } }) {
  const lesson = await getLesson(params.id);
  const allLessons = await getAllLessons();
  
  const currentNumber = parseInt(params.id);
  const prevLesson = currentNumber > 1 ? currentNumber - 1 : null;
  const nextLesson = currentNumber < 16 ? currentNumber + 1 : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/" className="text-primary-600 hover:text-primary-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar with lesson list */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
              <h3 className="font-semibold text-gray-800 mb-4">16 уроков Петрова</h3>
              <div className="space-y-2">
                {allLessons.length > 0 ? (
                  allLessons.map((l) => (
                    <Link
                      key={l.id}
                      href={`/lessons/${l.number}`}
                      className={`block p-2 rounded transition-colors ${
                        l.number === currentNumber
                          ? 'bg-primary-100 text-primary-700 font-semibold'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      Урок {l.number}
                    </Link>
                  ))
                ) : (
                  Array.from({ length: 16 }, (_, i) => i + 1).map((num) => (
                    <Link
                      key={num}
                      href={`/lessons/${num}`}
                      className={`block p-2 rounded transition-colors ${
                        num === currentNumber
                          ? 'bg-primary-100 text-primary-700 font-semibold'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      Урок {num}
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-8">
              {lesson ? (
                <>
                  <div className="mb-6">
                    <div className="text-sm text-primary-600 font-semibold mb-2">
                      УРОК {lesson.number}
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">
                      {lesson.title}
                    </h1>
                    {lesson.description && (
                      <p className="text-gray-600">{lesson.description}</p>
                    )}
                  </div>

                  <div className="prose max-w-none">
                    <div className="bg-blue-50 border-l-4 border-primary-500 p-6 mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Ключевые фразы урока
                      </h3>
                      <div className="space-y-3">
                        {/* Здесь будут фразы из JSON content */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-gray-700">I am...</div>
                          <div className="text-gray-600">Я...</div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-gray-700">You are...</div>
                          <div className="text-gray-600">Ты...</div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-gray-700">He/She is...</div>
                          <div className="text-gray-600">Он/Она...</div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-800 mb-4">
                        Практические упражнения
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-6">
                        <p className="text-gray-600 mb-4">
                          Переведите следующие предложения:
                        </p>
                        <ol className="list-decimal list-inside space-y-3 text-gray-700">
                          <li>Я студент.</li>
                          <li>Ты врач.</li>
                          <li>Он учитель.</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-8 pt-6 border-t">
                    {prevLesson ? (
                      <Link
                        href={`/lessons/${prevLesson}`}
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Предыдущий урок
                      </Link>
                    ) : (
                      <div></div>
                    )}

                    {nextLesson && (
                      <Link
                        href={`/lessons/${nextLesson}`}
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                      >
                        Следующий урок
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    )}
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="mb-6">
                    <div className="inline-block bg-gray-100 rounded-full p-4">
                      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Урок {currentNumber}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Этот урок пока не заполнен. Пожалуйста, запустите seed-скрипт для загрузки уроков.
                  </p>
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 inline-block text-left">
                    <p className="text-sm text-gray-700">
                      <strong>Совет:</strong> Запустите команду<br />
                      <code className="bg-gray-800 text-white px-2 py-1 rounded">node prisma/seed.js</code>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
