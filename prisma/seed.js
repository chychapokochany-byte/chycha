const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create a default user
  const user = await prisma.user.upsert({
    where: { id: 'default-user' },
    update: {},
    create: {
      id: 'default-user',
      name: 'Студент',
      currentLevel: 'A2',
      testCompleted: false,
    },
  });

  console.log('Created user:', user);

  // Add motivational phrases
  const phrases = [
    { text: 'Изучение языка открывает новые миры.', author: 'Народная мудрость' },
    { text: 'Не бойтесь ошибаться — так мы учимся.', author: null },
    { text: 'Каждое новое слово — это шаг к свободе общения.', author: null },
    { text: 'Регулярность важнее интенсивности.', author: null },
    { text: 'Вы уже говорите на двух языках — это невероятно!', author: null },
  ];

  for (const phrase of phrases) {
    await prisma.motivationalPhrase.create({
      data: phrase,
    });
  }

  console.log(`Created ${phrases.length} motivational phrases`);

  // Add sample words from Minilex
  const words = [
    { english: 'hello', russian: 'привет', transcription: '[həˈləʊ]', frequency: 1, category: 'greeting', example: 'Hello, how are you?' },
    { english: 'world', russian: 'мир', transcription: '[wɜːld]', frequency: 2, category: 'noun', example: 'The world is beautiful.' },
    { english: 'learn', russian: 'учить', transcription: '[lɜːn]', frequency: 3, category: 'verb', example: 'I learn English every day.' },
    { english: 'speak', russian: 'говорить', transcription: '[spiːk]', frequency: 4, category: 'verb', example: 'Do you speak English?' },
    { english: 'understand', russian: 'понимать', transcription: '[ˌʌndəˈstænd]', frequency: 5, category: 'verb', example: 'I understand you.' },
    { english: 'time', russian: 'время', transcription: '[taɪm]', frequency: 6, category: 'noun', example: 'What time is it?' },
    { english: 'good', russian: 'хороший', transcription: '[ɡʊd]', frequency: 7, category: 'adjective', example: 'Have a good day!' },
    { english: 'know', russian: 'знать', transcription: '[nəʊ]', frequency: 8, category: 'verb', example: 'I know the answer.' },
    { english: 'think', russian: 'думать', transcription: '[θɪŋk]', frequency: 9, category: 'verb', example: 'I think so.' },
    { english: 'make', russian: 'делать', transcription: '[meɪk]', frequency: 10, category: 'verb', example: 'Make yourself at home.' },
  ];

  for (const word of words) {
    await prisma.word.create({
      data: word,
    });
  }

  console.log(`Created ${words.length} words`);

  // Add lessons from Petrov's method
  const lessons = [
    {
      number: 1,
      title: 'Основные глаголы и личные местоимения',
      description: 'Знакомство с базовой структурой английского предложения',
      content: JSON.stringify({
        phrases: [
          { en: 'I am', ru: 'Я (есть)' },
          { en: 'You are', ru: 'Ты/Вы (есть)' },
          { en: 'He/She is', ru: 'Он/Она (есть)' },
          { en: 'We are', ru: 'Мы (есть)' },
          { en: 'They are', ru: 'Они (есть)' },
        ],
        exercises: [
          { ru: 'Я студент', en: 'I am a student' },
          { ru: 'Ты врач', en: 'You are a doctor' },
          { ru: 'Она учитель', en: 'She is a teacher' },
        ],
      }),
    },
    {
      number: 2,
      title: 'Простое настоящее время',
      description: 'Изучение Present Simple для описания привычек и фактов',
      content: JSON.stringify({
        phrases: [
          { en: 'I work', ru: 'Я работаю' },
          { en: 'You live', ru: 'Ты живёшь' },
          { en: 'He speaks', ru: 'Он говорит' },
          { en: 'We study', ru: 'Мы учимся' },
          { en: 'They play', ru: 'Они играют' },
        ],
        exercises: [
          { ru: 'Я работаю каждый день', en: 'I work every day' },
          { ru: 'Он говорит по-английски', en: 'He speaks English' },
          { ru: 'Мы живём в Москве', en: 'We live in Moscow' },
        ],
      }),
    },
    {
      number: 3,
      title: 'Вопросительные предложения',
      description: 'Учимся задавать вопросы на английском',
      content: JSON.stringify({
        phrases: [
          { en: 'Do you speak English?', ru: 'Ты говоришь по-английски?' },
          { en: 'Does he work?', ru: 'Он работает?' },
          { en: 'Where do you live?', ru: 'Где ты живёшь?' },
          { en: 'What do you do?', ru: 'Чем ты занимаешься?' },
        ],
        exercises: [
          { ru: 'Ты говоришь по-русски?', en: 'Do you speak Russian?' },
          { ru: 'Где она работает?', en: 'Where does she work?' },
        ],
      }),
    },
  ];

  for (const lesson of lessons) {
    await prisma.lesson.create({
      data: lesson,
    });
  }

  console.log(`Created ${lessons.length} lessons`);

  // Add video clips
  const videos = [
    {
      title: 'В кофейне — диалог',
      url: 'https://example.com/video1.mp4',
      duration: 180,
      level: 'A2',
      transcript: JSON.stringify([
        { time: 0, text: 'Good morning!', translation: 'Доброе утро!' },
        { time: 2, text: 'What can I get for you today?', translation: 'Что я могу для вас приготовить сегодня?' },
        { time: 5, text: "I'd like a cappuccino, please.", translation: 'Я бы хотел капучино, пожалуйста.' },
      ]),
    },
    {
      title: 'Знакомство на английском',
      url: 'https://example.com/video2.mp4',
      duration: 120,
      level: 'A2',
      transcript: JSON.stringify([
        { time: 0, text: 'Hi, my name is John.', translation: 'Привет, меня зовут Джон.' },
        { time: 3, text: 'Nice to meet you!', translation: 'Приятно познакомиться!' },
      ]),
    },
  ];

  for (const video of videos) {
    await prisma.videoClip.create({
      data: video,
    });
  }

  console.log(`Created ${videos.length} video clips`);

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
