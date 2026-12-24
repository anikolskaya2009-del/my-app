import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import {
  AppButton,
  AppCard,
  AppInput,
  AppBottomSheet,
  StatusBadge,
} from '../components/ui';
import { useAuthStore } from '../store/useAuthStore';
import { useBooksStore } from '../store/useBooksStore';

export default function ProfileScreen({
  user,
  userBooks = [],
  onAddPress,
  onBookPress,
  onLogout,
}) {
  const displayName = user?.name || 'Александр';
  const displayCity = user?.city || 'Москва';
  const firstLetter = displayName[0]?.toUpperCase() || 'А';

  const [editVisible, setEditVisible] = useState(false);
  const [editName, setEditName] = useState(displayName);
  const [editCity, setEditCity] = useState(displayCity);

  const updateProfile = useAuthStore((state) => state.updateProfile);
  const isAuthLoading = useAuthStore((state) => state.isLoading);

  const isBooksLoading = useBooksStore((state) => state.isLoading);
  const fetchBooks = useBooksStore((state) => state.fetchBooks);

  const openEdit = () => {
    setEditName(displayName);
    setEditCity(displayCity);
    setEditVisible(true);
  };

  const handleSaveProfile = async () => {
    if (!editName.trim() || !editCity.trim()) return;
    await updateProfile({
      name: editName.trim(),
      city: editCity.trim(),
    });
    setEditVisible(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl
          refreshing={isBooksLoading}
          onRefresh={fetchBooks}
          colors={['#7137C8']}
          tintColor="#7137C8"
        />
      }
    >
      <Text style={styles.logo}>
        Книго<Text style={styles.purple}>Поиск</Text>
      </Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{firstLetter}</Text>
      </View>

      <Text style={styles.name}>{displayName}</Text>
      <Text style={styles.city}>{displayCity}</Text>

      <AppButton
        title="Редактировать профиль"
        variant="secondary"
        size="sm"
        onPress={openEdit}
        style={styles.editBtn}
      />

      <AppButton
        title="Добавить книгу"
        variant="primary"
        size="lg"
        onPress={onAddPress}
        style={styles.addBtn}
      />

      <Text style={styles.heading}>Ваши книги</Text>

      {userBooks.length === 0 ? (
        <Text style={styles.empty}>У вас пока нет добавленных книг</Text>
      ) : (
        <View style={styles.books}>
          {userBooks.map((book) => (
            <AppCard
              key={book.id}
              style={styles.card}
              onPress={() => onBookPress && onBookPress(book)}
            >
              {book.image ? (
                <Image
                  source={book.image}
                  style={styles.cover}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.noCover}>
                  <Text style={styles.noCoverText}>Без обложки</Text>
                </View>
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

      {onLogout && (
        <AppButton
          title="Выйти из аккаунта"
          variant="outline"
          size="md"
          onPress={onLogout}
          style={styles.logoutBtn}
        />
      )}

      <AppBottomSheet
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        title="Редактировать профиль"
      >
        <AppInput
          label="Имя"
          placeholder="Ваше имя"
          value={editName}
          onChangeText={setEditName}
        />
        <AppInput
          label="Город"
          placeholder="Ваш город"
          value={editCity}
          onChangeText={setEditCity}
        />
        <AppButton
          title="Сохранить в БД"
          variant="primary"
          loading={isAuthLoading}
          onPress={handleSaveProfile}
        />
      </AppBottomSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
    padding: 16,
  },
  contentContainer: {
    paddingBottom: 30,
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
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E8DDFB',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 34,
    color: '#7137C8',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 22,
    textAlign: 'center',
    marginTop: 12,
    color: '#333333',
  },
  city: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 4,
    marginBottom: 14,
  },
  editBtn: {
    alignSelf: 'center',
    marginBottom: 14,
  },
  addBtn: {
    marginBottom: 25,
  },
  heading: {
    fontSize: 22,
    marginBottom: 12,
    color: '#333333',
  },
  empty: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 20,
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
  noCover: {
    width: '100%',
    height: 175,
    marginBottom: 8,
    backgroundColor: '#EEEEF2',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCoverText: {
    color: '#888888',
    fontSize: 12,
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
  logoutBtn: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderColor: '#D93025',
  },
});
