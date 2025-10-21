import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'English Tracker Game',
  description: 'Микрообучение английскому языку для русскоговорящих (A2 → B2)',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold text-primary-600">
                    English Tracker
                  </h1>
                </div>
                <div className="flex items-center space-x-4">
                  <a href="/" className="text-gray-600 hover:text-gray-900">
                    Главная
                  </a>
                  <a href="/test" className="text-gray-600 hover:text-gray-900">
                    Тест
                  </a>
                  <a href="/minilex" className="text-gray-600 hover:text-gray-900">
                    Минилекс
                  </a>
                  <a href="/lessons" className="text-gray-600 hover:text-gray-900">
                    Уроки
                  </a>
                  <a href="/progress" className="text-gray-600 hover:text-gray-900">
                    Прогресс
                  </a>
                  <a href="/videos" className="text-gray-600 hover:text-gray-900">
                    Видео
                  </a>
                </div>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}