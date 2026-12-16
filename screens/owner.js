import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function OwnerScreen({ book, onBack }) {
  if (!book) return null;

  return (
    <View style={styles.container}>

      

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {book.owner.charAt(0)}
        </Text>
      </View>

      <Text style={styles.name}>{book.owner}</Text>

      <Text style={styles.city}>
        Город: {book.city}
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Книга владельца</Text>
        <Text style={styles.bookTitle}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
      </View>

      <Text style={styles.heading}>Контакт владельца</Text>

      {book.phone ? (
      <TouchableOpacity
       onPress={() => Linking.openURL(`tel:${book.phone}`)}
      >
      <Text style={styles.contact}>
        Позвонить: {book.phone}
      </Text>
      </TouchableOpacity>
       ) : book.email ? (
      <TouchableOpacity
      onPress={() => Linking.openURL(`mailto:${book.email}`)}
      >
      <Text style={styles.contact}>
        Написать: {book.email}
      </Text>
      </TouchableOpacity>
       ) : (
     <Text style={styles.info}>
       Контакт пока не указан
     </Text>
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
  back: {
    fontSize: 20,
    color: '#7137C8',
    marginBottom: 35,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#7137C8',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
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
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 35,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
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
    marginTop: 25,
  },
});