'use client';

import { useState } from 'react';
import Link from 'next/link';

const testQuestions = [
  {
    id: 1,
    question: 'I ___ to school every day.',
    options: ['go', 'goes', 'going', 'went'],
    correct: 0,
    level: 'A2',
  },
  {
    id: 2,
    question: 'She ___ her homework now.',
    options: ['do', 'does', 'is doing', 'did'],
    correct: 2,
    level: 'A2',
  },
  {
    id: 3,
    question: 'If I ___ rich, I would travel the world.',
    options: ['am', 'was', 'were', 'be'],
    correct: 2,
    level: 'B1',
  },
  {
    id: 4,
    question: 'The meeting ___ for 3 hours by the time we arrived.',
    options: ['has been going', 'had been going', 'was going', 'went'],
    correct: 1,
    level: 'B2',
  },
  {
    id: 5,
    question: 'I wish I ___ more time to study.',
    options: ['have', 'had', 'would have', 'will have'],
    correct: 1,
    level: 'B1',
  },
];

export default function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswer = () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === testQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setIsComplete(true);
    }
  };

  const getLevel = () => {
    const percentage = (score / testQuestions.length) * 100;
    if (percentage >= 80) return 'B2';
    if (percentage >= 60) return 'B1';
    return 'A2';
  };

  if (isComplete) {
    const level = getLevel();
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center">
            <div className="mb-6">
              <div className="inline-block bg-primary-100 rounded-full p-4">
                <svg className="w-16 h-16 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Тест завершён!
            </h1>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-2">Ваш результат:</p>
              <p className="text-5xl font-bold text-primary-600 mb-2">
                {score} / {testQuestions.length}
              </p>
              <p className="text-xl text-gray-700">
                Определённый уровень: <span className="font-bold text-primary-600">{level}</span>
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-primary-500 p-4 mb-6">
              <p className="text-gray-700">
                {level === 'A2' && 'Отличное начало! Рекомендуем начать с базового словаря Minilex и первых уроков Петрова.'}
                {level === 'B1' && 'Хороший результат! Продолжайте расширять словарный запас и практиковать грамматику.'}
                {level === 'B2' && 'Превосходно! Вы на пороге продвинутого уровня. Сосредоточьтесь на сложных структурах и идиомах.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                На главную
              </Link>
              <Link
                href="/minilex"
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Начать изучение
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = testQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-primary-600 hover:text-primary-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Первичный тест</h2>
              <span className="text-sm text-gray-600">
                Вопрос {currentQuestion + 1} из {testQuestions.length}
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / testQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xl text-gray-800 mb-6">{question.question}</p>
            
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedAnswer(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswer === index && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className="text-gray-800">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAnswer}
            disabled={selectedAnswer === null}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              selectedAnswer === null
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            {currentQuestion < testQuestions.length - 1 ? 'Следующий вопрос' : 'Завершить тест'}
          </button>
        </div>
      </div>
    </div>
  );
}
