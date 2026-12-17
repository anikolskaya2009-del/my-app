import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';



import { colors } from '../constants/colors';

import HomeScreen from '../screens/home';
import CatalogScreen from '../screens/catalog';
import AddBookScreen from '../screens/addbook';
import ProfileScreen from '../screens/profile';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator({
  books,
  user,
  onAddBook,
  onLogout,
}) {
  const userBooks = books.filter(
    (b) => b.owner === (user?.name || 'Александр')
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        animation: 'shift',
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,
        tabBarHideOnKeyboard: true,
        tabBarItemStyle: {
          paddingVertical: 4,
          borderRadius: 12,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: Platform.OS === 'android' ? 4 : 0,
        },
        tabBarStyle: {
          height: 64,
          backgroundColor: colors.WHITE,
          borderTopWidth: 1,
          borderTopColor: colors.BORDER,
          elevation: 8,
         
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 6,
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === 'Главная') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Каталог') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Добавить') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Профиль') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={23} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Главная">
        {(props) => (
          <HomeScreen
            {...props}
            books={books}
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
            books={books}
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
            onAddBook={(newBook) => {
              onAddBook(newBook);
              props.navigation.navigate('Каталог');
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
