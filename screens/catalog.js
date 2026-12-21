import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { mockBooks as initialBooks } from '../store/mockBooks';

import { AppCard, AppInput, StatusBadge } from '../components/ui';

const GENRES = [
  'Все',
  'Классика',
  'Фантастика',
  'Фэнтези',
  'Детектив',
  'Роман',
  'Ужасы',
  'Психология',
  'История',
  'Биография',
  'Приключения',
];

export default function CatalogScreen({ books = initialBooks, onBookPress }) {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Все');

  const query = search.trim().toLowerCase();
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);

    const matchesGenre = genre === 'Все' || book.genre === genre;

    return matchesSearch && matchesGenre;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={true}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.logo}>
        Книго<Text style={styles.purple}>Поиск</Text>
      </Text>

      <AppInput
        placeholder="Название или автор..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>Жанры</Text>

      <View style={styles.genres}>
        {GENRES.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.genreButton,
              genre === item && styles.selectedGenre,
            ]}
            onPress={() => setGenre(item)}
          >
            <Text
              style={[
                styles.genreText,
                genre === item && styles.selectedGenreText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.heading}>Рекомендации</Text>

      {filteredBooks.length === 0 ? (
        <Text style={styles.empty}>По вашему запросу книги не найдены</Text>
      ) : (
        <View style={styles.books}>
          {filteredBooks.map((book) => (
            <AppCard
              key={book.id}
              style={styles.card}
              onPress={() => onBookPress && onBookPress(book)}
            >
              {book.image && (
                <Image
                  source={book.image}
                  style={styles.cover}
                  resizeMode="contain"
                />
              )}

              <Text style={styles.title} numberOfLines={2}>
                {book.title}
              </Text>
              <Text style={styles.author} numberOfLines={1}>
                {book.author}
              </Text>

              <StatusBadge status={book.status} style={styles.badge} />
            </AppCard>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
    padding: 16,
  },
  logo: {
    fontSize: 30,
    color: '#55505A',
    marginTop: 10,
    marginBottom: 22,
  },
  purple: {
    color: '#7137C8',
  },
  heading: {
    fontSize: 22,
    color: '#333333',
    marginBottom: 12,
  },
  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 22,
    gap: 8,
  },
  genreButton: {
    backgroundColor: '#EEEEF2',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  selectedGenre: {
    backgroundColor: '#DCCBFA',
  },
  genreText: {
    color: '#555555',
    fontSize: 13,
  },
  selectedGenreText: {
    color: '#7137C8',
    fontWeight: '600',
  },
  empty: {
    color: '#888888',
    textAlign: 'center',
    marginTop: 24,
    fontSize: 15,
  },
  books: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    padding: 10,
    marginBottom: 16,
    alignItems: 'center',
  },
  cover: {
    width: '100%',
    height: 175,
    marginBottom: 8,
  },
  title: {
    fontSize: 15,
    color: '#333333',
    textAlign: 'center',
    fontWeight: '600',
  },
  author: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginTop: 5,
  },
  badge: {
    alignSelf: 'center',
    marginTop: 10,
  },
});
