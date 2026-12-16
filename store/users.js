import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_DB_KEY = 'KNIGOPOISK_USERS_DB';
const CURRENT_USER_KEY = 'KNIGOPOISK_CURRENT_USER';

export const initialUsers = [
 
];

export async function getAllUsers() {
  try {
    const saved = await AsyncStorage.getItem(USERS_DB_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    await AsyncStorage.setItem(USERS_DB_KEY, JSON.stringify(initialUsers));
    return initialUsers;
  } catch (error) {
    return initialUsers;
  }
}

export async function registerUser({ name, contact, password, city }) {
  const users = await getAllUsers();
  const cleanContact = contact.trim().toLowerCase();

  const alreadyExists = users.some(
    (u) => u.contact.trim().toLowerCase() === cleanContact
  );

  if (alreadyExists) {
    throw new Error('Пользователь с таким телефоном или почтой уже зарегистрирован');
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    contact: contact.trim(),
    password: password,
    city: city ? city.trim() : 'Москва',
  };

  const updatedUsers = [...users, newUser];

  await AsyncStorage.setItem(USERS_DB_KEY, JSON.stringify(updatedUsers));
  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

  return newUser;
}

export async function loginUser(contact, password) {
  const users = await getAllUsers();
  const cleanContact = contact.trim().toLowerCase();

  const foundUser = users.find(
    (u) =>
      u.contact.trim().toLowerCase() === cleanContact &&
      u.password === password
  );

  if (!foundUser) {
    throw new Error('Неверный телефон, почта или пароль');
  }

  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
  return foundUser;
}

export async function getCurrentUser() {
  try {
    const saved = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    return null;
  }
}

export async function logoutUser() {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {}
}
