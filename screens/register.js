import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

export default function RegisterScreen({ onRegister, onLoginPress }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [city, setCity] = useState('');

  const handleRegister = () => {
    if (
      !name.trim() ||
      !contact.trim() ||
      !password.trim() ||
      !confirmPassword.trim() ||
      !city.trim()
    ) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Ошибка', 'Пароль должен содержать минимум 6 символов');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Ошибка', 'Пароли не совпадают');
      return;
    }

    onRegister({
      name: name.trim(),
      contact: contact.trim(),
      password: password,
      city: city.trim(),
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.logo}>
        Книго<Text style={styles.purple}>Поиск</Text>
      </Text>

      <Text style={styles.label}>Введите свое имя:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>
        Введите номер телефона или{'\n'}почту:
      </Text>
      <TextInput
        style={styles.input}
        value={contact}
        onChangeText={setContact}
        autoCapitalize="none"
      />

      <Text style={styles.label}>Введите пароль:</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Text style={styles.label}>Подтвердите пароль:</Text>
      <TextInput
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <Text style={styles.label}>Введите свой город:</Text>
      <TextInput
        style={styles.input}
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Регистрация</Text>
      </TouchableOpacity>

      {onLoginPress && (
        <TouchableOpacity onPress={onLoginPress}>
          <Text style={styles.loginLink}>Уже есть аккаунт? Войти</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EEFC',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 50,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 30,
    color: '#222222',
    marginBottom: 42,
  },
  purple: {
    color: '#8B3DFF',
  },
  label: {
    fontSize: 16,
    color: '#222222',
    marginBottom: 8,
    lineHeight: 22,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    height: 40,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#222222',
    marginBottom: 18,
  },
  button: {
    backgroundColor: '#4B0082',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 10,
    alignSelf: 'center',
    minWidth: 220,
    alignItems: 'center',
    marginTop: 26,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
  },
  loginLink: {
    color: '#4B0082',
    textAlign: 'center',
    marginTop: 22,
    fontSize: 15,
  },
});
