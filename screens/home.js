import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import initialBooks from '../store/api';
export default function CatalogScreen({ books = initialBooks, onBookPress }) {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Все');

  const genres = ['Все', 'Фантастика', 'Ужасы', 'Классика'];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesGenre =
      genre === 'Все' || book.genre === genre;

    return matchesSearch && matchesGenre;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={true}
    >
      <Text style={styles.logo}>
        Книго<Text style={styles.purple}>Поиск</Text>
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Название или автор..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>Популярные жанры</Text>

      <View style={styles.genres}>
        {genres.map((item) => (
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

      <Text style={styles.heading}>Новые книги</Text>

      <View style={styles.books}>
        {filteredBooks.map((book) => (
          <TouchableOpacity
            key={book.id}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => onBookPress && onBookPress(book)}
          >
            <Image
              source={book.image}
              style={styles.cover}
              resizeMode="contain"
            />

            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>{book.author}</Text>

            <Text style={styles.available}>Доступна</Text>
          </TouchableOpacity>
        ))}
      </View>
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
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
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
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  selectedGenre: {
    backgroundColor: '#DCCBFA',
  },
  genreText: {
    color: '#555555',
  },
  selectedGenreText: {
    color: '#7137C8',
  },
  books: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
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
  available: {
    backgroundColor: '#D8F5D0',
    color: '#398B35',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 10,
    fontSize: 11,
  },
});
