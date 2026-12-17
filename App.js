import React, { useState, useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';

import { colors } from './constants/colors';
import { AppBottomSheet, AppButton } from './components/ui';

import RootStackNavigator from './navigation/RootStackNavigator';
import {
  initialBooks,
  loadBooksDB,
  addBookToDB,
  deleteBookFromDB,
} from './store/api';
import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from './store/users';

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND,
  },
};

export default function App() {
  const [user, setUser] = useState(null);
  const [booksList, setBooksList] = useState(initialBooks);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    loadBooksDB().then((data) => setBooksList(data));
    getCurrentUser().then((savedUser) => {
      if (savedUser) {
        setUser(savedUser);
      }
    });
  }, []);

  const handleRegister = async (userData) => {
    try {
      const newUser = await registerUser(userData);
      setUser(newUser);
    } catch (error) {
      setErrorMessage(error.message || 'Не удалось зарегистрироваться');
    }
  };

  const handleLogin = async (contact, password) => {
    try {
      const foundUser = await loginUser(contact, password);
      setUser(foundUser);
    } catch (error) {
      setErrorMessage(error.message || 'Не удалось войти в аккаунт');
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
  };

  const handleAddBook = async (newBook) => {
    const updated = await addBookToDB(newBook);
    setBooksList(updated);
  };

  const handleDeleteBook = async (bookId) => {
    const updated = await deleteBookFromDB(bookId);
    setBooksList(updated);
  };

  return (
    <NavigationContainer theme={AppTheme}>
      <RootStackNavigator
        user={user}
        booksList={booksList}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        onAddBook={handleAddBook}
        onDeleteBook={handleDeleteBook}
      />

      <AppBottomSheet
        visible={Boolean(errorMessage)}
        onClose={() => setErrorMessage('')}
        title="Ошибка"
      >
        <Text style={styles.errorText}>{errorMessage}</Text>
        <AppButton
          title="Понятно"
          variant="primary"
          onPress={() => setErrorMessage('')}
        />
      </AppBottomSheet>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  errorText: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 18,
  },
});
