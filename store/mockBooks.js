export const BOOK_IMAGES = {
  gedsbi: require('../assets/gedsbi.webp'),
  prestuplenie: require('../assets/prestuplenie.webp'),
  gordost: require('../assets/gordost.webp'),
  master: require('../assets/master.webp'),
  otsi: require('../assets/otsi.webp'),
  alisa: require('../assets/alisa.webp'),
};

const BASE_BOOKS = [
  {
    id: 1,
    coverKey: 'gedsbi',
    title: 'Великий Гэтсби',
    author: 'Фрэнсис Скотт Фицджеральд',
    genre: 'Классика',
    description:
      'История загадочного миллионера Джея Гэтсби, его любви к Дэйзи и жизни американского общества 1920-х годов.',
    status: 'available',
    priority: 'high',
    owner: 'Александр',
    city: 'Москва',
    phone: '+78912345667',
    email: '',
    image: BOOK_IMAGES.gedsbi,
    ownerContact: {
      fullName: 'Александр',
      phone: '+78912345667',
      email: '',
      preferredChannel: 'phone',
    },
    address: {
      city: 'Москва',
      district: 'ЦАО',
      street: 'ул. Тверская, 12',
      postalCode: '125009',
    },
    coordinates: { latitude: 55.7647, longitude: 37.6056 },
    statusHistory: [
      { status: 'available', changedAt: '2026-11-01T10:00:00.000Z', changedBy: 'Александр' },
    ],
    photos: [],
  },
  {
    id: 2,
    coverKey: 'prestuplenie',
    title: 'Преступление и наказание',
    author: 'Фёдор Достоевский',
    genre: 'Классика',
    description:
      'Роман о студенте Родионе Раскольникове, который совершает преступление и переживает мучительную борьбу совести.',
    status: 'available',
    priority: 'high',
    owner: 'Мария',
    city: 'Москва',
    phone: '',
    email: 'maria@mail.ru',
    image: BOOK_IMAGES.prestuplenie,
    ownerContact: {
      fullName: 'Мария',
      phone: '',
      email: 'maria@mail.ru',
      preferredChannel: 'email',
    },
    address: {
      city: 'Москва',
      district: 'ЗАО',
      street: 'Кутузовский пр-т, 24',
      postalCode: '121151',
    },
    coordinates: { latitude: 55.7438, longitude: 37.5432 },
    statusHistory: [
      { status: 'available', changedAt: '2026-11-02T12:00:00.000Z', changedBy: 'Мария' },
    ],
    photos: [],
  },
  {
    id: 3,
    coverKey: 'gordost',
    title: 'Гордость и предубеждение',
    author: 'Джейн Остин',
    genre: 'Классика',
    description:
      'Роман о любви, семейных отношениях, предрассудках и выборе жизненного пути.',
    status: 'unavailable',
    priority: 'normal',
    owner: 'Анна',
    city: 'Санкт-Петербург',
    phone: '',
    email: 'anna@mail.ru',
    image: BOOK_IMAGES.gordost,
    ownerContact: {
      fullName: 'Анна',
      phone: '',
      email: 'anna@mail.ru',
      preferredChannel: 'email',
    },
    address: {
      city: 'Санкт-Петербург',
      district: 'Центральный',
      street: 'Невский пр-т, 45',
      postalCode: '191025',
    },
    coordinates: { latitude: 59.9311, longitude: 30.3609 },
    statusHistory: [
      { status: 'unavailable', changedAt: '2026-11-03T14:00:00.000Z', changedBy: 'Анна' },
    ],
    photos: [],
  },
  {
    id: 4,
    coverKey: 'master',
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    genre: 'Фантастика',
    description:
      'Необычная история о любви Мастера и Маргариты, загадочных событиях в Москве и вечной борьбе добра и зла.',
    status: 'available',
    priority: 'high',
    owner: 'Дмитрий',
    city: 'Казань',
    phone: '+78912345667',
    email: '',
    image: BOOK_IMAGES.master,
    ownerContact: {
      fullName: 'Дмитрий',
      phone: '+78912345667',
      email: '',
      preferredChannel: 'phone',
    },
    address: {
      city: 'Казань',
      district: 'Вахитовский',
      street: 'ул. Баумана, 18',
      postalCode: '420111',
    },
    coordinates: { latitude: 55.7903, longitude: 49.1144 },
    statusHistory: [
      { status: 'available', changedAt: '2026-11-04T09:30:00.000Z', changedBy: 'Дмитрий' },
    ],
    photos: [],
  },
  {
    id: 5,
    coverKey: 'otsi',
    title: 'Отцы и дети',
    author: 'Иван Тургенев',
    genre: 'Классика',
    description:
      'Роман о конфликте поколений, взглядах на жизнь и отношениях между родителями и детьми.',
    status: 'unavailable',
    priority: 'normal',
    owner: 'Екатерина',
    city: 'Москва',
    phone: '+78912345667',
    email: '',
    image: BOOK_IMAGES.otsi,
    ownerContact: {
      fullName: 'Екатерина',
      phone: '+78912345667',
      email: '',
      preferredChannel: 'phone',
    },
    address: {
      city: 'Москва',
      district: 'ЮАО',
      street: 'ул. Автозаводская, 7',
      postalCode: '115280',
    },
    coordinates: { latitude: 55.7069, longitude: 37.6573 },
    statusHistory: [
      { status: 'unavailable', changedAt: '2026-11-05T16:20:00.000Z', changedBy: 'Екатерина' },
    ],
    photos: [],
  },
  {
    id: 6,
    coverKey: 'alisa',
    title: 'Алиса в Стране чудес',
    author: 'Льюис Кэрролл',
    genre: 'Ужасы',
    description:
      'Сказочная история о путешествии Алисы в удивительный мир, полный необычных персонажей и приключений.',
    status: 'available',
    priority: 'low',
    owner: 'Алексей',
    city: 'Сочи',
    phone: '+78912345667',
    email: '',
    image: BOOK_IMAGES.alisa,
    ownerContact: {
      fullName: 'Алексей',
      phone: '+78912345667',
      email: '',
      preferredChannel: 'phone',
    },
    address: {
      city: 'Сочи',
      district: 'Центральный',
      street: 'Курортный пр-т, 50',
      postalCode: '354000',
    },
    coordinates: { latitude: 43.5754, longitude: 39.7311 },
    statusHistory: [
      { status: 'available', changedAt: '2026-11-06T11:45:00.000Z', changedBy: 'Алексей' },
    ],
    photos: [],
  },
];

export function restoreBookImage(book) {
  if (!book) return book;
  if (book.coverKey && BOOK_IMAGES[book.coverKey]) {
    return { ...book, image: BOOK_IMAGES[book.coverKey] };
  }
  const matched = BASE_BOOKS.find(
    (b) => b.id === book.id || b.title === book.title
  );
  if (matched) {
    return { ...book, coverKey: matched.coverKey, image: matched.image };
  }
  return book;
}

export const mockBooks = BASE_BOOKS;
export default BASE_BOOKS;
