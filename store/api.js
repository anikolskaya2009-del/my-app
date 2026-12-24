import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'KNIGOPOISK_BOOKS_DB';

export const initialBooks = [
  {
    id: 1,
    title: 'Великий Гэтсби',
    author: 'Фрэнсис Скотт Фицджеральд',
    genre: 'Классика',
    description: 'История загадочного миллионера Джея Гэтсби, его любви к Дэйзи и жизни американского общества 1920-х годов.',
    owner: 'Александр',
    city: 'Москва',
    phone: '+78912345667',
    email: '',
    image: require('../assets/gedsbi.webp'),
  },
  {
    id: 2,
    title: 'Преступление и наказание',
    author: 'Фёдор Достоевский',
    genre: 'Классика',
    description: 'Роман о студенте Родионе Раскольникове, который совершает преступление и переживает мучительную борьбу совести.',
    owner: 'Мария',
    city: 'Москва',
    phone: '',
    email: 'maria@mail.ru',
    image: require('../assets/prestuplenie.webp'),
  },
  {
    id: 3,
    title: 'Гордость и предубеждение',
    author: 'Джейн Остин',
    genre: 'Классика',
    description: 'Роман о любви, семейных отношениях, предрассудках и выборе жизненного пути.',
    owner: 'Анна',
    city: 'Санкт-Петербург',
    phone: '',
    email: 'maria@mail.ru',
    image: require('../assets/gordost.webp'),
  },
  {
    id: 4,
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    genre: 'Фантастика',
    description: 'Необычная история о любви Мастера и Маргариты, загадочных событиях в Москве и вечной борьбе добра и зла.',
    owner: 'Дмитрий',
    city: 'Казань',
    phone: '+78912345667',
    email: '',
    image: require('../assets/master.webp'),
  },
  {
    id: 5,
    title: 'Отцы и дети',
    author: 'Иван Тургенев',
    genre: 'Классика',
    description: 'Роман о конфликте поколений, взглядах на жизнь и отношениях между родителями и детьми.',
    owner: 'Екатерина',
    city: 'Москва',
    phone: '+78912345667',
    email: '',
    image: require('../assets/otsi.webp'),
  },
  {
    id: 6,
    title: 'Алиса в Стране чудес',
    author: 'Льюис Кэрролл',
    genre: 'Ужасы',
    description: 'Сказочная история о путешествии Алисы в удивительный мир, полный необычных персонажей и приключений.',
    owner: 'Алексей',
    city: 'Сочи',
    phone: '+78912345667',
    email: '',
    image: require('../assets/alisa.webp'),
  },
];

export async function loadBooksDB() {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((book) => {
        const defaultBook = initialBooks.find((b) => b.id === book.id);
        return defaultBook ? { ...book, image: defaultBook.image } : book;
      });
    }
  } catch (e) {}
  return initialBooks;
}

export async function addBookToDB(newBook) {
  const currentBooks = await loadBooksDB();
  const updatedBooks = [newBook, ...currentBooks];
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
  } catch (e) {
    console.log('Ошибка сохранения в базу:', e);
  }
  return updatedBooks;
}

export async function deleteBookFromDB(bookId) {
  const currentBooks = await loadBooksDB();
  const updatedBooks = currentBooks.filter((b) => b.id !== bookId);
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
  } catch (e) {
    console.log('Ошибка удаления из базы:', e);
  }
  return updatedBooks;
}

export default initialBooks;
