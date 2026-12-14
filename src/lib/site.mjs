// Site-wide facts. Every value here comes from the original autoshkola.com.ua.
export const SITE = {
  name: 'Автошкола «Карат»',
  short: 'Карат',
  domain: 'https://autoshkola.com.ua',
  basePath: '/ua/', // where the site is meant to live in production
  since: 1999,
  years: 27, // «Нам 27 років» — banner, листопад 2026
  phone: { label: '+38 (098) 27 97 777', tel: '+380982797777' },
  director: { label: '(044) 592-0-592', tel: '+380445920592' },
  email: 'karat.autoschool@gmail.com',
  skype: 'karat_auto',
  hours: [
    { d: 'Пн–Пт', t: '10:00–20:00' },
    { d: 'Сб–Нд', t: '10:00–18:00' },
  ],
  hoursShort: 'Пн–Пт 10–20, Сб–Нд 10–18',
  lessonHours: 'Практика щодня 8:00–19:00',
  telegram: 'https://t.me/AvtoshkolaKarat',
  instagram: 'https://www.instagram.com/avtoshkolakarat/',
  facebook: 'https://www.facebook.com/avtoshkolakiev/',
  youtube: 'https://www.youtube.com/user/avtoshkolakarat',
  googlePlay: 'https://play.google.com/store/apps/details?id=ua.karat.client',
  appStore: 'https://apps.apple.com/ua/app/%D0%BA%D0%B0%D1%80%D0%B0%D1%82/id6761430020?l=uk',
  promo: {
    short: '27 років «Карату»: 5 уроків водіння в подарунок',
    text: 'На честь 27-річчя «Карату» — до 30 грудня 2026 р. 5 уроків водіння в подарунок до повного курсу категорії B.',
    until: '30 грудня',
  },
  // Lead form: the original site posts leads here (same-origin). On any other
  // host (preview/demo) the form works in demo mode and sends nothing.
  lead: {
    endpoint: '/assets/forms/ajaxSendOnline.php',
    hosts: ['autoshkola.com.ua', 'www.autoshkola.com.ua'],
    mailto: 'Leads4school@gmail.com',
  },
  stats: [
    { n: '103', l: 'навчальних авто 2006–2023 р.в., механіка та автомат' },
    { n: '97', l: 'інструктори з досвідом навчання від 7 років' },
    { n: '25', l: 'філій у різних районах Києва' },
    { n: '29 400', s: '+', l: 'водіїв уже навчили за роки роботи' },
  ],
};

// Course catalogue: order, grouping, icons and the URL of each course page.
export const GROUPS = [
  { id: 'b', title: 'Категорія B', sub: 'Легковий автомобіль', icon: 'car' },
  { id: 'moto', title: 'Мотошкола', sub: 'Категорії A, A1, A + B', icon: 'moto' },
  { id: 'skills', title: 'Для водіїв з правами', sub: 'Практика й майстерність', icon: 'wheel' },
  { id: 'pro', title: 'Професійні курси', sub: 'Інструктори, компанії', icon: 'briefcase' },
];

export const COURSE_META = {
  'category-b': { order: 1, icon: 'car', short: 'Права категорії B' },
  premium: { order: 2, icon: 'star', short: 'Формат «Преміум»', featured: true },
  'premium-light': { order: 3, icon: 'clock', short: 'Формат «Преміум Лайт»', featured: true },
  standard: { order: 4, icon: 'users', short: 'Формат «Стандарт»', featured: true },
  online: { order: 5, icon: 'monitor', short: 'Автошкола онлайн', featured: true },
  vip: { order: 6, icon: 'award', short: 'VIP-автошкола' },
  english: { order: 7, icon: 'globe', short: 'Курс англійською' },
  'category-a': { order: 1, icon: 'moto', short: 'Мотоцикл, категорія A' },
  'moped-a1': { order: 2, icon: 'moto', short: 'Мопед, категорія A1' },
  'auto-moto': { order: 3, icon: 'zap', short: 'Категорії A + B разом' },
  'extra-lessons': { order: 1, icon: 'plus', short: 'Додаткові уроки водіння' },
  recall: { order: 2, icon: 'refresh', short: '«Згадати все»: відновлення навичок' },
  individual: { order: 3, icon: 'users', short: 'Індивідуальні уроки' },
  mechanic: { order: 4, icon: 'gear', short: 'Водіння на механіці' },
  automatic: { order: 5, icon: 'auto', short: 'Водіння на автоматі' },
  winter: { order: 6, icon: 'snow', short: 'Зимове водіння' },
  extreme: { order: 7, icon: 'shield', short: 'Екстремальне водіння' },
  sport: { order: 8, icon: 'flag', short: 'Спортивне водіння' },
  instructors: { order: 1, icon: 'cap', short: 'Курси інструкторів' },
  corporate: { order: 2, icon: 'briefcase', short: 'Корпоративне навчання' },
  retraining: { order: 3, icon: 'refresh', short: 'Перепідготовка водіїв' },
};

export const courseUrl = (slug) => `kursy/${slug}/`;

// Ukrainian spelling of instructor names (the old site lists them in Russian).
export const INSTRUCTOR_UA = {
  'Иваниченко Вячеслав Дмитриевич': "Іваніченко В'ячеслав Дмитрович",
  'Автонишен Александр Анатольевич': 'Автонішен Олександр Анатолійович',
  'Полищук Алексей Викторович': 'Поліщук Олексій Вікторович',
  'Стаценко Александр Павлович': 'Стаценко Олександр Павлович',
  'Устинов Руслан Викторович': 'Устінов Руслан Вікторович',
  'Билокуров Константин Петрович': 'Білокуров Костянтин Петрович',
  'Ильина Зоя Антоновна': 'Ільїна Зоя Антонівна',
  'Швачкин Сергей Викторович': 'Швачкін Сергій Вікторович',
  'Ткаченко Олег Александрович': 'Ткаченко Олег Олександрович',
  'Маршуба Дмитрий Николаевич': 'Маршуба Дмитро Миколайович',
  'Опанасюк Алексей Николаевич': 'Опанасюк Олексій Миколайович',
  'Владика Дмитрий Николаевич': 'Владика Дмитро Миколайович',
  'Циганов Александр Анатолевич': 'Циганов Олександр Анатолійович',
  'Юнаш Александр Юрьевич': 'Юнаш Олександр Юрійович',
  'Колисниченко Андрей Викторович': 'Колісніченко Андрій Вікторович',
  'Целоухов Кирилл Александрович': 'Целоухов Кирило Олександрович',
  'Будилин Игорь Геннадьевич': 'Буділін Ігор Геннадійович',
  'Смиян Андрей Юрьевич': 'Сміян Андрій Юрійович',
  'Нагурный Антон': 'Нагурний Антон',
};

// Real photos of the current training fleet (from the original home page).
export const FLEET_PHOTOS = [
  { f: 'accent', name: 'Hyundai Accent' },
  { f: 'peugeo', name: 'Peugeot 301' },
  { f: 'hyundai', name: 'Hyundai Elantra' },
  { f: 'nissan', name: 'Nissan Qashqai' },
  { f: 'volkswagen', name: 'Volkswagen Polo' },
  { f: 'skoda', name: 'Skoda Octavia' },
  { f: 'lancer', name: 'Mitsubishi Lancer' },
  { f: 'ford', name: 'Ford Fiesta' },
  { f: 'opel', name: 'Opel' },
];
