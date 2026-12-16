import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

import MainTabNavigator from './MainTabNavigator';
import BookScreen from '../screens/book';
import OwnerScreen from '../screens/owner';
import RegisterScreen from '../screens/register';
import LoginScreen from '../screens/login';

const Stack = createNativeStackNavigator();

export default function RootStackNavigator({
  user,
  booksList,
  onLogin,
  onRegister,
  onLogout,
  onAddBook,
  onDeleteBook,
}) {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        animation: 'slide_from_right',
        animationDuration: 300,
        gestureEnabled: true,
        headerStyle: { backgroundColor: colors.BACKGROUND },
        headerShadowVisible: false,
        headerTintColor: colors.TEXT_DARK,
        headerTitleStyle: { fontWeight: '600', fontSize: 18 },
        headerLeft: () =>
          navigation.canGoBack() ? (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ paddingRight: 16, paddingVertical: 4 }}
            >
              <Ionicons name="arrow-back" size={24} color={colors.PRIMARY} />
            </TouchableOpacity>
          ) : null,
      })}
    >
      {!user ? (
        <>
          <Stack.Screen name="Вход" options={{ headerShown: false }}>
            {(props) => (
              <LoginScreen
                {...props}
                onRegisterPress={() => props.navigation.navigate('Регистрация')}
                onLogin={onLogin}
              />
            )}
          </Stack.Screen>

          <Stack.Screen name="Регистрация" options={{ title: 'Регистрация' }}>
            {(props) => (
              <RegisterScreen
                {...props}
                onLoginPress={() => props.navigation.goBack()}
                onRegister={onRegister}
              />
            )}
          </Stack.Screen>
        </>
      ) : (
        <>
          <Stack.Screen name="MainTabs" options={{ headerShown: false }}>
            {(props) => (
              <MainTabNavigator
                {...props}
                books={booksList}
                user={user}
                onAddBook={onAddBook}
                onLogout={onLogout}
              />
            )}
          </Stack.Screen>

          <Stack.Screen name="Карточка" options={{ title: 'О книге' }}>
            {(props) => (
              <BookScreen
                {...props}
                book={props.route.params?.book}
                currentUser={user}
                onDeleteBook={(bookId) => {
                  onDeleteBook(bookId);
                  props.navigation.goBack();
                }}
                onBack={() => props.navigation.goBack()}
                onOwnerPress={() =>
                  props.navigation.navigate('Владелец', {
                    book: props.route.params?.book,
                  })
                }
              />
            )}
          </Stack.Screen>

          <Stack.Screen name="Владелец" options={{ title: 'Владелец книги' }}>
            {(props) => (
              <OwnerScreen
                {...props}
                book={props.route.params?.book}
                books={booksList}
                onBack={() => props.navigation.goBack()}
                onBookPress={(book) =>
                  props.navigation.push('Карточка', { book })
                }
              />
            )}
          </Stack.Screen>
        </>
      )}
    </Stack.Navigator>
  );
}
