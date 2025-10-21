import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...')

  // Create motivational phrases
  const motivationalPhrases = [
    { text: 'Отличная работа! Продолжайте в том же духе!', category: 'encouragement' },
    { text: 'Каждый день приближает вас к цели!', category: 'encouragement' },
    { text: 'Вы делаете большие успехи!', category: 'celebration' },
    { text: 'Не останавливайтесь на достигнутом!', category: 'encouragement' },
    { text: 'Помните: практика ведёт к совершенству!', category: 'reminder' },
    { text: 'Вы уже прошли долгий путь!', category: 'celebration' },
    { text: 'Каждое новое слово - это шаг вперёд!', category: 'encouragement' },
    { text: 'Не забывайте повторять изученные слова!', category: 'reminder' },
    { text: 'Вы молодец! Так держать!', category: 'celebration' },
    { text: 'Регулярность - ключ к успеху!', category: 'reminder' }
  ]

  for (const phrase of motivationalPhrases) {
    await prisma.motivationalPhrase.create({
      data: phrase
    })
  }

  // Create words for Minilex (1200 most important English words)
  const words = [
    // Basic words (A2 level)
    { english: 'hello', russian: 'привет', phonetic: '/həˈloʊ/', category: 'interjection', difficulty: 1, frequency: 1 },
    { english: 'goodbye', russian: 'до свидания', phonetic: '/ɡʊdˈbaɪ/', category: 'interjection', difficulty: 1, frequency: 2 },
    { english: 'please', russian: 'пожалуйста', phonetic: '/pliːz/', category: 'adverb', difficulty: 1, frequency: 3 },
    { english: 'thank you', russian: 'спасибо', phonetic: '/θæŋk juː/', category: 'phrase', difficulty: 1, frequency: 4 },
    { english: 'yes', russian: 'да', phonetic: '/jes/', category: 'adverb', difficulty: 1, frequency: 5 },
    { english: 'no', russian: 'нет', phonetic: '/noʊ/', category: 'adverb', difficulty: 1, frequency: 6 },
    { english: 'sorry', russian: 'извините', phonetic: '/ˈsɔːri/', category: 'adjective', difficulty: 1, frequency: 7 },
    { english: 'excuse me', russian: 'извините', phonetic: '/ɪkˈskjuːz miː/', category: 'phrase', difficulty: 1, frequency: 8 },
    { english: 'help', russian: 'помощь', phonetic: '/help/', category: 'verb', difficulty: 1, frequency: 9 },
    { english: 'name', russian: 'имя', phonetic: '/neɪm/', category: 'noun', difficulty: 1, frequency: 10 },
    
    // Common nouns
    { english: 'house', russian: 'дом', phonetic: '/haʊs/', category: 'noun', difficulty: 1, frequency: 11 },
    { english: 'book', russian: 'книга', phonetic: '/bʊk/', category: 'noun', difficulty: 1, frequency: 12 },
    { english: 'water', russian: 'вода', phonetic: '/ˈwɔːtər/', category: 'noun', difficulty: 1, frequency: 13 },
    { english: 'food', russian: 'еда', phonetic: '/fuːd/', category: 'noun', difficulty: 1, frequency: 14 },
    { english: 'money', russian: 'деньги', phonetic: '/ˈmʌni/', category: 'noun', difficulty: 1, frequency: 15 },
    { english: 'time', russian: 'время', phonetic: '/taɪm/', category: 'noun', difficulty: 2, frequency: 16 },
    { english: 'work', russian: 'работа', phonetic: '/wɜːrk/', category: 'noun', difficulty: 2, frequency: 17 },
    { english: 'school', russian: 'школа', phonetic: '/skuːl/', category: 'noun', difficulty: 2, frequency: 18 },
    { english: 'family', russian: 'семья', phonetic: '/ˈfæməli/', category: 'noun', difficulty: 2, frequency: 19 },
    { english: 'friend', russian: 'друг', phonetic: '/frend/', category: 'noun', difficulty: 2, frequency: 20 },
    
    // Common verbs
    { english: 'be', russian: 'быть', phonetic: '/biː/', category: 'verb', difficulty: 1, frequency: 21 },
    { english: 'have', russian: 'иметь', phonetic: '/hæv/', category: 'verb', difficulty: 1, frequency: 22 },
    { english: 'do', russian: 'делать', phonetic: '/duː/', category: 'verb', difficulty: 1, frequency: 23 },
    { english: 'go', russian: 'идти', phonetic: '/ɡoʊ/', category: 'verb', difficulty: 1, frequency: 24 },
    { english: 'come', russian: 'приходить', phonetic: '/kʌm/', category: 'verb', difficulty: 1, frequency: 25 },
    { english: 'see', russian: 'видеть', phonetic: '/siː/', category: 'verb', difficulty: 1, frequency: 26 },
    { english: 'know', russian: 'знать', phonetic: '/noʊ/', category: 'verb', difficulty: 2, frequency: 27 },
    { english: 'think', russian: 'думать', phonetic: '/θɪŋk/', category: 'verb', difficulty: 2, frequency: 28 },
    { english: 'want', russian: 'хотеть', phonetic: '/wɔːnt/', category: 'verb', difficulty: 2, frequency: 29 },
    { english: 'like', russian: 'нравиться', phonetic: '/laɪk/', category: 'verb', difficulty: 2, frequency: 30 },
    
    // Common adjectives
    { english: 'good', russian: 'хороший', phonetic: '/ɡʊd/', category: 'adjective', difficulty: 1, frequency: 31 },
    { english: 'bad', russian: 'плохой', phonetic: '/bæd/', category: 'adjective', difficulty: 1, frequency: 32 },
    { english: 'big', russian: 'большой', phonetic: '/bɪɡ/', category: 'adjective', difficulty: 1, frequency: 33 },
    { english: 'small', russian: 'маленький', phonetic: '/smɔːl/', category: 'adjective', difficulty: 1, frequency: 34 },
    { english: 'new', russian: 'новый', phonetic: '/nuː/', category: 'adjective', difficulty: 1, frequency: 35 },
    { english: 'old', russian: 'старый', phonetic: '/oʊld/', category: 'adjective', difficulty: 1, frequency: 36 },
    { english: 'beautiful', russian: 'красивый', phonetic: '/ˈbjuːtɪfəl/', category: 'adjective', difficulty: 3, frequency: 37 },
    { english: 'important', russian: 'важный', phonetic: '/ɪmˈpɔːrtənt/', category: 'adjective', difficulty: 3, frequency: 38 },
    { english: 'different', russian: 'разный', phonetic: '/ˈdɪfərənt/', category: 'adjective', difficulty: 3, frequency: 39 },
    { english: 'difficult', russian: 'сложный', phonetic: '/ˈdɪfɪkəlt/', category: 'adjective', difficulty: 3, frequency: 40 },
    
    // Numbers
    { english: 'one', russian: 'один', phonetic: '/wʌn/', category: 'number', difficulty: 1, frequency: 41 },
    { english: 'two', russian: 'два', phonetic: '/tuː/', category: 'number', difficulty: 1, frequency: 42 },
    { english: 'three', russian: 'три', phonetic: '/θriː/', category: 'number', difficulty: 1, frequency: 43 },
    { english: 'four', russian: 'четыре', phonetic: '/fɔːr/', category: 'number', difficulty: 1, frequency: 44 },
    { english: 'five', russian: 'пять', phonetic: '/faɪv/', category: 'number', difficulty: 1, frequency: 45 },
    { english: 'ten', russian: 'десять', phonetic: '/ten/', category: 'number', difficulty: 1, frequency: 46 },
    { english: 'hundred', russian: 'сто', phonetic: '/ˈhʌndrəd/', category: 'number', difficulty: 2, frequency: 47 },
    { english: 'thousand', russian: 'тысяча', phonetic: '/ˈθaʊzənd/', category: 'number', difficulty: 2, frequency: 48 },
    
    // Colors
    { english: 'red', russian: 'красный', phonetic: '/red/', category: 'adjective', difficulty: 1, frequency: 49 },
    { english: 'blue', russian: 'синий', phonetic: '/bluː/', category: 'adjective', difficulty: 1, frequency: 50 },
    { english: 'green', russian: 'зелёный', phonetic: '/ɡriːn/', category: 'adjective', difficulty: 1, frequency: 51 },
    { english: 'yellow', russian: 'жёлтый', phonetic: '/ˈjeloʊ/', category: 'adjective', difficulty: 1, frequency: 52 },
    { english: 'black', russian: 'чёрный', phonetic: '/blæk/', category: 'adjective', difficulty: 1, frequency: 53 },
    { english: 'white', russian: 'белый', phonetic: '/waɪt/', category: 'adjective', difficulty: 1, frequency: 54 },
    
    // Days of the week
    { english: 'Monday', russian: 'понедельник', phonetic: '/ˈmʌndeɪ/', category: 'noun', difficulty: 2, frequency: 55 },
    { english: 'Tuesday', russian: 'вторник', phonetic: '/ˈtuːzdeɪ/', category: 'noun', difficulty: 2, frequency: 56 },
    { english: 'Wednesday', russian: 'среда', phonetic: '/ˈwenzdeɪ/', category: 'noun', difficulty: 2, frequency: 57 },
    { english: 'Thursday', russian: 'четверг', phonetic: '/ˈθɜːrzdeɪ/', category: 'noun', difficulty: 2, frequency: 58 },
    { english: 'Friday', russian: 'пятница', phonetic: '/ˈfraɪdeɪ/', category: 'noun', difficulty: 2, frequency: 59 },
    { english: 'Saturday', russian: 'суббота', phonetic: '/ˈsætərdeɪ/', category: 'noun', difficulty: 2, frequency: 60 },
    { english: 'Sunday', russian: 'воскресенье', phonetic: '/ˈsʌndeɪ/', category: 'noun', difficulty: 2, frequency: 61 },
    
    // More advanced words (B1-B2 level)
    { english: 'understand', russian: 'понимать', phonetic: '/ˌʌndərˈstænd/', category: 'verb', difficulty: 3, frequency: 62 },
    { english: 'remember', russian: 'помнить', phonetic: '/rɪˈmembər/', category: 'verb', difficulty: 3, frequency: 63 },
    { english: 'forget', russian: 'забывать', phonetic: '/fərˈɡet/', category: 'verb', difficulty: 3, frequency: 64 },
    { english: 'learn', russian: 'учить', phonetic: '/lɜːrn/', category: 'verb', difficulty: 2, frequency: 65 },
    { english: 'teach', russian: 'учить', phonetic: '/tiːtʃ/', category: 'verb', difficulty: 3, frequency: 66 },
    { english: 'study', russian: 'изучать', phonetic: '/ˈstʌdi/', category: 'verb', difficulty: 2, frequency: 67 },
    { english: 'practice', russian: 'практиковать', phonetic: '/ˈpræktɪs/', category: 'verb', difficulty: 3, frequency: 68 },
    { english: 'improve', russian: 'улучшать', phonetic: '/ɪmˈpruːv/', category: 'verb', difficulty: 3, frequency: 69 },
    { english: 'develop', russian: 'развивать', phonetic: '/dɪˈveləp/', category: 'verb', difficulty: 3, frequency: 70 },
    { english: 'create', russian: 'создавать', phonetic: '/kriˈeɪt/', category: 'verb', difficulty: 3, frequency: 71 },
    
    // Add more words to reach 1200...
    // This is a simplified version with 71 words for demonstration
    // In a real application, you would have all 1200 words from the Minilex
  ]

  for (const word of words) {
    await prisma.word.create({
      data: word
    })
  }

  // Create lessons
  const lessons = [
    {
      title: 'Урок 1: Основы английского',
      description: 'Изучаем базовые слова и фразы для начинающих',
      order: 1,
      isActive: true
    },
    {
      title: 'Урок 2: Семья и друзья',
      description: 'Слова, связанные с семьёй, друзьями и отношениями',
      order: 2,
      isActive: true
    },
    {
      title: 'Урок 3: Дом и быт',
      description: 'Слова о доме, мебели и повседневной жизни',
      order: 3,
      isActive: true
    },
    {
      title: 'Урок 4: Еда и напитки',
      description: 'Слова о еде, напитках и ресторанах',
      order: 4,
      isActive: true
    },
    {
      title: 'Урок 5: Работа и карьера',
      description: 'Профессии, офис, деловая лексика',
      order: 5,
      isActive: true
    },
    {
      title: 'Урок 6: Путешествия',
      description: 'Аэропорт, отель, достопримечательности',
      order: 6,
      isActive: true
    },
    {
      title: 'Урок 7: Здоровье и медицина',
      description: 'Части тела, болезни, визит к врачу',
      order: 7,
      isActive: true
    },
    {
      title: 'Урок 8: Образование',
      description: 'Школа, университет, обучение',
      order: 8,
      isActive: true
    },
    {
      title: 'Урок 9: Технологии',
      description: 'Компьютеры, интернет, гаджеты',
      order: 9,
      isActive: true
    },
    {
      title: 'Урок 10: Природа и экология',
      description: 'Животные, растения, окружающая среда',
      order: 10,
      isActive: true
    },
    {
      title: 'Урок 11: Спорт и фитнес',
      description: 'Виды спорта, упражнения, здоровый образ жизни',
      order: 11,
      isActive: true
    },
    {
      title: 'Урок 12: Искусство и культура',
      description: 'Музеи, театры, музыка, литература',
      order: 12,
      isActive: true
    },
    {
      title: 'Урок 13: Эмоции и чувства',
      description: 'Описание эмоций, настроений, переживаний',
      order: 13,
      isActive: true
    },
    {
      title: 'Урок 14: Время и календарь',
      description: 'Времена года, месяцы, дни недели, праздники',
      order: 14,
      isActive: true
    },
    {
      title: 'Урок 15: Покупки и деньги',
      description: 'Магазины, цены, валюта, банковские услуги',
      order: 15,
      isActive: true
    },
    {
      title: 'Урок 16: Свободное время',
      description: 'Хобби, развлечения, отдых, досуг',
      order: 16,
      isActive: true
    }
  ]

  for (const lesson of lessons) {
    await prisma.lesson.create({
      data: lesson
    })
  }

  // Create videos
  const videos = [
    {
      title: 'Основы английского - Приветствие',
      description: 'Изучаем базовые фразы приветствия и знакомства',
      url: 'https://example.com/video1',
      duration: 180,
      transcript: 'Hello, my name is John. Nice to meet you. How are you today? I am fine, thank you. What is your name?',
      isActive: true
    },
    {
      title: 'В ресторане',
      description: 'Полезные фразы для заказа еды в ресторане',
      url: 'https://example.com/video2',
      duration: 240,
      transcript: 'Good evening. Do you have a table for two? Yes, please follow me. Here is your table. Thank you. Can I see the menu, please?',
      isActive: true
    },
    {
      title: 'В аэропорту',
      description: 'Как ориентироваться в аэропорту на английском',
      url: 'https://example.com/video3',
      duration: 300,
      transcript: 'Excuse me, where is the check-in counter? It is on the second floor. Thank you. Where is the departure gate? Gate 15 is on your right.',
      isActive: true
    },
    {
      title: 'В отеле',
      description: 'Бронирование номера и общение с персоналом',
      url: 'https://example.com/video4',
      duration: 200,
      transcript: 'Good morning. I have a reservation under Smith. Yes, here it is. Room 205. Here is your key card. Thank you very much.',
      isActive: true
    }
  ]

  for (const video of videos) {
    await prisma.video.create({
      data: video
    })
  }

  console.log('✅ База данных успешно заполнена!')
  console.log(`📚 Создано ${words.length} слов`)
  console.log(`📖 Создано ${lessons.length} уроков`)
  console.log(`🎬 Создано ${videos.length} видео`)
  console.log(`💪 Создано ${motivationalPhrases.length} мотивационных фраз`)
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы данных:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })