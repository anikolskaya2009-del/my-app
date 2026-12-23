import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { mockBooks as initialBooks } from '../store/mockBooks';
import { AppCard, AppInput, StatusBadge } from '../components/ui';
import { useBooksStore } from '../store/useBooksStore';

export default function HomeScreen({ books = initialBooks, onBookPress }) {
  const [search, setSearch] = useState('');
  const isLoading = useBooksStore((state) => state.isLoading);
  const fetchBooks = useBooksStore((state) => state.fetchBooks);

  const query = search.trim().toLowerCase();
  const filteredBooks = books.filter(
    (book) =>
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={true}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={fetchBooks}
          colors={['#7137C8']}
          tintColor="#7137C8"
        />
      }
    >
      <Text style={styles.logo}>
        Книго<Text style={styles.purple}>Поиск</Text>
      </Text>

      <AppInput
        placeholder="Название или автор..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>Новые книги</Text>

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
  empty: {
    color: '#888888',
    textAlign: 'center',
    marginTop: 30,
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
