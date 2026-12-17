import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { AppButton, AppCard } from '../components/ui';

export default function ProfileScreen({
  user,
  userBooks = [],
  onAddPress,
  onBookPress,
  onLogout,
}) {
  const userName = user?.name || 'Александр';
  const userCity = user?.city || 'Москва';
  const initial = userName.trim().charAt(0).toUpperCase();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Мой профиль</Text>

      <View style={styles.profileInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLetter}>{initial}</Text>
        </View>
        <Text style={styles.name}>{userName}</Text>
        <Text style={styles.city}>Город: {userCity}</Text>
      </View>

      <Text style={styles.subHeading}>Мои книги</Text>

      {userBooks.length === 0 ? (
        <Text style={styles.empty}>У вас пока нет добавленных книг</Text>
      ) : (
        <View style={styles.booksGrid}>
          {userBooks.map((book) => (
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
              <Text style={styles.title} numberOfLines={1}>
                {book.title}
              </Text>
              <Text style={styles.author} numberOfLines={1}>
                {book.author}
              </Text>
            </AppCard>
          ))}
        </View>
      )}

      <AppButton
        title="Добавить книгу"
        variant="primary"
        size="lg"
        onPress={onAddPress}
        style={styles.addBtn}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onLogout}
        style={styles.logoutBtn}
      >
        <Text style={styles.logoutText}>Выйти из аккаунта</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
    padding: 20,
  },
  content: {
    paddingBottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333333',
    marginTop: 10,
  },
  profileInfo: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#7137C8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarLetter: {
    fontSize: 44,
    color: '#FFFFFF',
    fontWeight: '400',
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111111',
  },
  city: {
    fontSize: 15,
    color: '#888888',
    marginTop: 6,
  },
  subHeading: {
    fontSize: 19,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  empty: {
    color: '#888888',
    textAlign: 'center',
    marginVertical: 20,
  },
  booksGrid: {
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
    height: 150,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  author: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
  },
  addBtn: {
    marginTop: 15,
  },
  logoutBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D93025',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 18,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  logoutText: {
    color: '#D93025',
    fontSize: 15,
    fontWeight: '600',
  },
});
