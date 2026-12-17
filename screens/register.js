import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { AppButton, AppInput } from '../components/ui';

export default function RegisterScreen({ onRegister, onLoginPress }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleRegister = () => {
    const nextErrors = {};

    if (!name.trim()) nextErrors.name = 'Введите ваше имя';
    if (!contact.trim()) nextErrors.contact = 'Укажите телефон или почту';

    if (!password.trim()) {
      nextErrors.password = 'Введите пароль';
    } else if (password.length < 6) {
      nextErrors.password = 'Пароль должен содержать минимум 6 символов';
    }

    if (!confirmPassword.trim()) {
      nextErrors.confirmPassword = 'Подтвердите пароль';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Пароли не совпадают';
    }

    if (!city.trim()) nextErrors.city = 'Укажите ваш город';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onRegister({
      name: name.trim(),
      contact: contact.trim(),
      password,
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

      <AppInput
        label="Введите свое имя:"
        placeholder="Например: Анна"
        value={name}
        onChangeText={(text) => {
          setName(text);
          clearError('name');
        }}
        error={errors.name}
      />

      <AppInput
        label="Введите номер телефона или почту:"
        placeholder="+7 (999) 123-45-67 или mail@mail.ru"
        value={contact}
        onChangeText={(text) => {
          setContact(text);
          clearError('contact');
        }}
        autoCapitalize="none"
        error={errors.contact}
      />

      <AppInput
        label="Введите пароль:"
        placeholder="Минимум 6 символов"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          clearError('password');
        }}
        isPassword
        error={errors.password}
      />

      <AppInput
        label="Подтвердите пароль:"
        placeholder="Повторите пароль"
        value={confirmPassword}
        onChangeText={(text) => {
          setConfirmPassword(text);
          clearError('confirmPassword');
        }}
        isPassword
        error={errors.confirmPassword}
      />

      <AppInput
        label="Введите свой город:"
        placeholder="Например: Москва"
        value={city}
        onChangeText={(text) => {
          setCity(text);
          clearError('city');
        }}
        error={errors.city}
      />

      <AppButton
        title="Регистрация"
        variant="primary"
        size="lg"
        onPress={handleRegister}
        style={styles.button}
      />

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
    marginBottom: 32,
  },
  purple: {
    color: '#8B3DFF',
  },
  button: {
    alignSelf: 'center',
    minWidth: 220,
    marginTop: 18,
  },
  loginLink: {
    color: '#4B0082',
    textAlign: 'center',
    marginTop: 22,
    fontSize: 15,
  },
});
