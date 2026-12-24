import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../constants/colors';
import HomeScreen from '../screens/home';
import CatalogScreen from '../screens/catalog';
import AddBookScreen from '../screens/addbook';
import ProfileScreen from '../screens/profile';
import { useBooksStore } from '../store/useBooksStore';
import { mockBooks } from '../store/mockBooks';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator({
  user,
  booksList,
  onLogout,
  onAddBook,
}) {
  const storeBooks = useBooksStore((state) => state.books);

  const safeBooks =
    Array.isArray(booksList) && booksList.length > 0
      ? booksList
      : Array.isArray(storeBooks) && storeBooks.length > 0
      ? storeBooks
      : mockBooks;

  const normalizedUserName = (user?.name || '').trim().toLowerCase();

  const userBooks = safeBooks.filter(
    (book) =>
      (book.owner || '').trim().toLowerCase() === normalizedUserName
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,
        tabBarStyle: {
          backgroundColor: colors.SURFACE,
          borderTopColor: colors.BORDER,
          borderTopWidth: 1,
          height: 62,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'home-outline';

          if (route.name === 'Главная') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Каталог') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Добавить') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Профиль') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Главная">
        {(props) => (
          <HomeScreen
            {...props}
            books={safeBooks}
            onBookPress={(book) =>
              props.navigation.navigate('Карточка', { book })
            }
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Каталог">
        {(props) => (
          <CatalogScreen
            {...props}
            books={safeBooks}
            onBookPress={(book) =>
              props.navigation.navigate('Карточка', { book })
            }
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Добавить">
        {(props) => (
          <AddBookScreen
            {...props}
            currentUser={user}
            onAddBook={async (newBook) => {
              await onAddBook({
                ...newBook,
                ownerId: user?.id || null,
              });
              props.navigation.navigate('Профиль');
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Профиль">
        {(props) => (
          <ProfileScreen
            {...props}
            user={user}
            userBooks={userBooks}
            onAddPress={() => props.navigation.navigate('Добавить')}
            onBookPress={(book) =>
              props.navigation.navigate('Карточка', { book })
            }
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
