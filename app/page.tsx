import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Добро пожаловать в English Tracker Game
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Микрообучение английскому языку для русскоговорящих (A2 → B2)
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/test" className="btn-primary text-lg px-8 py-3">
            Начать с теста
          </Link>
          <Link href="/minilex" className="btn-secondary text-lg px-8 py-3">
            Изучить слова
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card">
          <div className="text-center">
            <div className="text-3xl mb-4">📚</div>
            <h3 className="text-lg font-semibold mb-2">Минилекс 1200 слов</h3>
            <p className="text-gray-600">
              Изучайте самые важные английские слова с системой интервальных повторений
            </p>
          </div>
        </div>

        <div className="card">
          <div className="text-center">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-lg font-semibold mb-2">16 уроков Петрова</h3>
            <p className="text-gray-600">
              Структурированные уроки для быстрого освоения основ английского
            </p>
          </div>
        </div>

        <div className="card">
          <div className="text-center">
            <div className="text-3xl mb-4">🧠</div>
            <h3 className="text-lg font-semibold mb-2">SRS алгоритм</h3>
            <p className="text-gray-600">
              Научно обоснованная система повторений для эффективного запоминания
            </p>
          </div>
        </div>

        <div className="card">
          <div className="text-center">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-lg font-semibold mb-2">Отслеживание прогресса</h3>
            <p className="text-gray-600">
              Визуализация вашего прогресса и отсчёт до уровня B2
            </p>
          </div>
        </div>

        <div className="card">
          <div className="text-center">
            <div className="text-3xl mb-4">🎬</div>
            <h3 className="text-lg font-semibold mb-2">Видео с переводами</h3>
            <p className="text-gray-600">
              Кликабельные переводы в видео для "жестового перевода"
            </p>
          </div>
        </div>

        <div className="card">
          <div className="text-center">
            <div className="text-3xl mb-4">💪</div>
            <h3 className="text-lg font-semibold mb-2">Мотивация</h3>
            <p className="text-gray-600">
              Персональные фразы поддержки и напоминания о занятиях
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-primary-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6">
          Ваш прогресс к уровню B2
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-600">0%</div>
            <div className="text-gray-600">Выучено слов</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">0</div>
            <div className="text-gray-600">Дней до B2</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">0</div>
            <div className="text-gray-600">Уроков пройдено</div>
          </div>
        </div>
        <div className="mt-6">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '0%' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}