import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';

import { colors } from './constants/colors';
import { AppBottomSheet, AppButton } from './components/ui';

import RootStackNavigator from './navigation/RootStackNavigator';
import { useAuthStore } from './store/useAuthStore';
import { useBooksStore } from './store/useBooksStore';

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND,
  },
};

export default function App() {
  const user = useAuthStore((state) => state.user);
  const authError = useAuthStore((state) => state.authError);
  const register = useAuthStore((state) => state.register);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);

  const booksList = useBooksStore((state) => state.books);
  const fetchBooks = useBooksStore((state) => state.fetchBooks);
  const addBook = useBooksStore((state) => state.addBook);
  const deleteBook = useBooksStore((state) => state.deleteBook);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleRegister = async (userData) => {
    try {
      await register(userData);
    } catch (_) {}
  };

  const handleLogin = async (contact, password) => {
    try {
      await login(contact, password);
    } catch (_) {}
  };

  return (
    <NavigationContainer theme={AppTheme}>
      <RootStackNavigator
        user={user}
        booksList={booksList}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={logout}
        onAddBook={addBook}
        onDeleteBook={deleteBook}
      />

      <AppBottomSheet
        visible={Boolean(authError)}
        onClose={clearAuthError}
        title="Ошибка"
      >
        <Text style={styles.errorText}>{authError}</Text>
        <AppButton title="Понятно" variant="primary" onPress={clearAuthError} />
      </AppBottomSheet>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  errorText: {
    fontSize: 15,
    color: colors.TEXT_BODY,
    marginBottom: 18,
  },
});
