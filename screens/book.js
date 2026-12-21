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
import { useBooksStore } from '../store/useBooksStore';

export default function BookScreen({
  book,
  currentUser,
  onDeleteBook,
  onOwnerPress,
}) {
  const [deleteSheetVisible, setDeleteSheetVisible] = useState(false);

  const liveBook = useBooksStore((state) =>
    state.books.find((item) => item.id === book?.id)
  );
  const updateBook = useBooksStore((state) => state.updateBook);
  const isLoading = useBooksStore((state) => state.isLoading);

  const activeBook = liveBook || book;
  if (!activeBook) return null;

  const isMyBook = activeBook.owner === currentUser?.name;
  const isAvailable = activeBook.status !== 'unavailable';

  const handleToggleStatus = () => {
    const nextStatus = isAvailable ? 'unavailable' : 'available';
    updateBook(
      activeBook.id,
      { status: nextStatus },
      currentUser?.name || activeBook.owner
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {activeBook.image && (
        <Image
          source={activeBook.image}
          style={styles.cover}
          resizeMode="contain"
        />
      )}

      <Text style={styles.title}>{activeBook.title}</Text>
      <Text style={styles.author}>{activeBook.author}</Text>

      <View style={styles.tags}>
        <StatusBadge status={activeBook.status} />
        <Text style={styles.genre}>{activeBook.genre}</Text>
      </View>

      <Text style={styles.heading}>Описание</Text>
      <Text style={styles.description}>{activeBook.description}</Text>

      <View style={styles.line} />

      <Text style={styles.heading}>Владелец книги</Text>
      <Text style={styles.owner}>{activeBook.owner}</Text>
      <Text style={styles.city}>{activeBook.city}</Text>

      <AppButton
        title="Связаться с владельцем"
        variant="primary"
        size="lg"
        onPress={onOwnerPress}
        style={styles.contactBtn}
      />

      {isMyBook && (
        <>
          <AppButton
            title={
              isAvailable
                ? 'Сменить статус на «Нет»'
                : 'Сменить статус на «Доступна»'
            }
            variant="secondary"
            size="md"
            loading={isLoading}
            onPress={handleToggleStatus}
            style={styles.actionBtn}
          />

          <AppButton
            title="Удалить книгу"
            variant="danger"
            size="md"
            onPress={() => setDeleteSheetVisible(true)}
            style={styles.actionBtn}
          />
        </>
      )}

      <AppBottomSheet
        visible={deleteSheetVisible}
        onClose={() => setDeleteSheetVisible(false)}
        title="Удаление книги"
      >
        <Text style={styles.sheetText}>
          Вы уверены, что хотите удалить «{activeBook.title}»?
        </Text>
        <AppButton
          title="Да, удалить"
          variant="danger"
          onPress={() => {
            setDeleteSheetVisible(false);
            onDeleteBook && onDeleteBook(activeBook.id);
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
  actionBtn: {
    marginTop: 12,
  },
  sheetText: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 18,
  },
});
