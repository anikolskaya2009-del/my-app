import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';

export default function BookScreen({
  book,
  currentUser,
  onDeleteBook,
  onOwnerPress,
}) {
  if (!book) return null;

  const isMyBook = book.owner === currentUser?.name;

  const handleConfirmDelete = () => {
    Alert.alert(
      'Удаление книги',
      `Вы уверены, что хотите удалить «${book.title}»?`,
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => onDeleteBook && onDeleteBook(book.id),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {book.image && (
        <Image
          source={book.image}
          style={styles.cover}
          resizeMode="contain"
        />
      )}

      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>{book.author}</Text>

      <View style={styles.tags}>
        <Text style={styles.available}>Доступна</Text>
        <Text style={styles.genre}>{book.genre}</Text>
      </View>

      <Text style={styles.heading}>Описание</Text>
      <Text style={styles.description}>{book.description}</Text>

      <View style={styles.line} />

      <Text style={styles.heading}>Владелец книги</Text>
      <Text style={styles.owner}>{book.owner}</Text>
      <Text style={styles.city}>{book.city}</Text>

      {isMyBook ? (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleConfirmDelete}
        >
          <Text style={styles.deleteText}>Удалить книгу</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.contact} onPress={onOwnerPress}>
          <Text style={styles.contactText}>Связаться с владельцем</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
    padding: 20,
  },
  cover: {
    width: '100%',
    height: 320,
    marginBottom: 15,
  },
  title: {
    fontSize: 27,
    color: '#333333',
  },
  author: {
    fontSize: 15,
    color: '#888888',
    marginTop: 5,
  },
  tags: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  available: {
    backgroundColor: '#D8F5D0',
    color: '#398B35',
    padding: 7,
    borderRadius: 15,
  },
  genre: {
    backgroundColor: '#E8DDFB',
    color: '#7137C8',
    padding: 7,
    borderRadius: 15,
  },
  heading: {
    fontSize: 22,
    marginTop: 22,
    marginBottom: 8,
    color: '#333333',
  },
  description: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 22,
  },
  line: {
    height: 1,
    backgroundColor: '#CCCCCC',
    marginTop: 20,
  },
  owner: {
    fontSize: 17,
    marginTop: 5,
  },
  city: {
    color: '#888888',
    marginTop: 4,
  },
  contact: {
    backgroundColor: '#7137C8',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  contactText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: '#FDE8E8',
    borderWidth: 1,
    borderColor: '#F5C2C7',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  deleteText: {
    color: '#D93025',
    fontSize: 16,
    fontWeight: '600',
  },
});
