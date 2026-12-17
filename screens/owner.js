import React from 'react';
import {
  View,
  Text,
  Linking,
  StyleSheet,
} from 'react-native';
import { AppButton, AppCard } from '../components/ui';

export default function OwnerScreen({ book }) {
  if (!book) return null;

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {book.owner?.trim().charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={styles.name}>{book.owner}</Text>
      <Text style={styles.city}>Город: {book.city}</Text>

      <AppCard style={styles.card}>
        <Text style={styles.heading}>Книга владельца</Text>
        <Text style={styles.bookTitle}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
      </AppCard>

      <Text style={styles.contactHeading}>Контакт владельца</Text>

      {book.phone ? (
        <AppButton
          title={`Позвонить: ${book.phone}`}
          variant="primary"
          size="lg"
          onPress={() => Linking.openURL(`tel:${book.phone}`)}
        />
      ) : book.email ? (
        <AppButton
          title={`Написать: ${book.email}`}
          variant="primary"
          size="lg"
          onPress={() => Linking.openURL(`mailto:${book.email}`)}
        />
      ) : (
        <Text style={styles.info}>Контакт пока не указан</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
    padding: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#7137C8',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 40,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },
  city: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 8,
  },
  card: {
    padding: 18,
    marginTop: 32,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  contactHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },
  bookTitle: {
    fontSize: 16,
    color: '#7137C8',
  },
  author: {
    color: '#888888',
    marginTop: 5,
  },
  info: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 16,
  },
});
