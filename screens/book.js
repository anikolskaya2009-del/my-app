import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {
  AppButton,
  StatusBadge,
  AppBottomSheet,
} from '../components/ui';

export default function BookScreen({
  book,
  currentUser,
  onDeleteBook,
  onOwnerPress,
}) {
  const [deleteSheetVisible, setDeleteSheetVisible] = useState(false);

  if (!book) return null;

  const isMyBook = book.owner === currentUser?.name;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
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
        <StatusBadge status={book.status} />
        <Text style={styles.genre}>{book.genre}</Text>
      </View>

      <Text style={styles.heading}>Описание</Text>
      <Text style={styles.description}>{book.description}</Text>

      <View style={styles.line} />

      <Text style={styles.heading}>Владелец книги</Text>
      <Text style={styles.owner}>{book.owner}</Text>
      <Text style={styles.city}>{book.city}</Text>

      <AppButton
        title="Связаться с владельцем"
        variant="primary"
        size="lg"
        onPress={onOwnerPress}
        style={styles.contactBtn}
      />

      {isMyBook && (
        <AppButton
          title="Удалить книгу"
          variant="danger"
          size="md"
          onPress={() => setDeleteSheetVisible(true)}
          style={styles.deleteBtn}
        />
      )}

      <AppBottomSheet
        visible={deleteSheetVisible}
        onClose={() => setDeleteSheetVisible(false)}
        title="Удаление книги"
      >
        <Text style={styles.sheetText}>
          Вы уверены, что хотите удалить «{book.title}»?
        </Text>
        <AppButton
          title="Да, удалить"
          variant="danger"
          onPress={() => {
            setDeleteSheetVisible(false);
            onDeleteBook && onDeleteBook(book.id);
          }}
        />
        <AppButton
          title="Отмена"
          variant="secondary"
          onPress={() => setDeleteSheetVisible(false)}
          style={{ marginTop: 10 }}
        />
      </AppBottomSheet>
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
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  genre: {
    backgroundColor: '#E8DDFB',
    color: '#7137C8',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 100,
    fontSize: 11,
    fontWeight: '700',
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
  contactBtn: {
    marginTop: 25,
  },
  deleteBtn: {
    marginTop: 12,
  },
  sheetText: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 18,
  },
});
