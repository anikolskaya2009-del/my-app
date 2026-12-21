const LOCAL_COVERS = {
  gedsbi: require('../assets/gedsbi.png'),
  prestuplenie: require('../assets/prestuplenie.png'),
  gordost: require('../assets/gordost.png'),
  master: require('../assets/master.png'),
  otsi: require('../assets/otsi.png'),
  alisa: require('../assets/alisa.png'),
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
    street: 'ул. Тверская, д. 12, кв. 34',
    district: 'Тверской',
    postalCode: '125009',
    lat: 55.7652,
    lng: 37.6048,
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
    street: 'ул. Покровка, д. 28, кв. 9',
    district: 'Басманный',
    postalCode: '105062',
    lat: 55.7604,
    lng: 37.6487,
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
    email: 'maria@mail.ru',
    street: 'Невский проспект, д. 64, кв. 18',
    district: 'Центральный',
    postalCode: '191025',
    lat: 59.9329,
    lng: 30.3474,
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
    street: 'ул. Баумана, д. 44, кв. 7',
    district: 'Вахитовский',
    postalCode: '420111',
    lat: 55.7897,
    lng: 49.1154,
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
    street: 'Ленинский проспект, д. 72, кв. 51',
    district: 'Гагаринский',
    postalCode: '119261',
    lat: 55.6898,
    lng: 37.5471,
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
    street: 'ул. Навагинская, д. 14, кв. 5',
    district: 'Центральный',
    postalCode: '354000',
    lat: 43.5867,
    lng: 39.7231,
  },
];

export const mockBooks = BASE_BOOKS.map((item) => ({
  id: item.id,
  coverKey: item.coverKey,
  title: item.title,
  author: item.author,
  genre: item.genre,
  description: item.description,
  status: item.status,
  priority: item.priority,
  owner: item.owner,
  city: item.city,
  phone: item.phone,
  email: item.email,
  image: LOCAL_COVERS[item.coverKey],
  ownerContact: {
    fullName: item.owner,
    phone: item.phone,
    email: item.email,
    preferredChannel: item.phone ? 'phone' : 'email',
  },
  address: {
    city: item.city,
    district: item.district,
    street: item.street,
    postalCode: item.postalCode,
  },
  coordinates: {
    latitude: item.lat,
    longitude: item.lng,
  },
  statusHistory: [
    {
      status: 'available',
      changedAt: '2026-12-01T10:00:00Z',
      changedBy: item.owner,
    },
    ...(item.status === 'unavailable'
      ? [
          {
            status: 'unavailable',
            changedAt: '2026-12-10T15:30:00Z',
            changedBy: item.owner,
          },
        ]
      : []),
  ],
  photos: [
    {
      id: `photo-${item.id}-front`,
      label: 'Обложка',
      uri: `local://assets/${item.coverKey}.png`,
      isPrimary: true,
    },
  ],
}));

export function restoreBookImage(book) {
  if (book.coverKey && LOCAL_COVERS[book.coverKey]) {
    return { ...book, image: LOCAL_COVERS[book.coverKey] };
  }
  const fallback = mockBooks.find((item) => item.id === book.id);
  return fallback ? { ...book, image: fallback.image } : book;
}
