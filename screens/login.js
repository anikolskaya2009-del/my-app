import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { AppButton, AppInput } from '../components/ui';

export default function LoginScreen({ onRegisterPress, onLogin }) {
  const [step, setStep] = useState('select'); // 'select' или 'form'
  const [method, setMethod] = useState('phone'); // 'phone' или 'email'
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSelectMethod = (selectedMethod) => {
    setMethod(selectedMethod);
    setContact('');
    setPassword('');
    setErrors({});
    setStep('form');
  };

  const handleSubmit = () => {
    const nextErrors = {};
    if (!contact.trim()) {
      nextErrors.contact =
        method === 'phone' ? 'Введите номер телефона' : 'Введите почту';
    }
    if (!password.trim()) {
      nextErrors.password = 'Введите пароль';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onLogin && onLogin(contact.trim(), password);
  };

  if (step === 'select') {
    return (
      <View style={styles.welcomeContainer}>
        <Text style={styles.logo}>
          Книго<Text style={styles.purple}>Поиск</Text>
        </Text>

        <View style={styles.centerContent}>
          <View style={styles.circle}>
            <View style={styles.bookWrapper}>
              <View style={styles.bookPagesRow}>
                <View style={styles.leftPage} />
                <View style={styles.rightPage} />
              </View>
              <View style={styles.bookCoverBottom} />
            </View>
          </View>

          <Text style={styles.welcomeTitle}>Добро пожаловать!</Text>
          <Text style={styles.welcomeSubtitle}>Войти:</Text>

          <AppButton
            title="По номеру телефона"
            variant="primary"
            size="lg"
            onPress={() => handleSelectMethod('phone')}
            style={styles.welcomeBtn}
          />

          <AppButton
            title="Через почту"
            variant="outline"
            size="lg"
            onPress={() => handleSelectMethod('email')}
            style={styles.welcomeBtnOutline}
          />

          <TouchableOpacity onPress={onRegisterPress}>
            <Text style={styles.registerLink}>
              Нет аккаунта? Зарегистрироваться
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.formContainer}
      contentContainerStyle={styles.formContent}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.logo}>
        Книго<Text style={styles.purple}>Поиск</Text>
      </Text>

      <TouchableOpacity onPress={() => setStep('select')}>
        <Text style={styles.backText}>← Назад к выбору способа</Text>
      </TouchableOpacity>

      <AppInput
        label={
          method === 'phone' ? 'Введите номер телефона:' : 'Введите почту:'
        }
        placeholder={
          method === 'phone' ? '+7 (999) 123-45-67' : 'example@mail.ru'
        }
        value={contact}
        onChangeText={(text) => {
          setContact(text);
          if (errors.contact) {
            setErrors((prev) => ({ ...prev, contact: null }));
          }
        }}
        keyboardType={method === 'phone' ? 'phone-pad' : 'email-address'}
        autoCapitalize="none"
        error={errors.contact}
      />

      <AppInput
        label="Введите пароль:"
        placeholder="Ваш пароль"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errors.password) {
            setErrors((prev) => ({ ...prev, password: null }));
          }
        }}
        isPassword
        error={errors.password}
      />

      <AppButton
        title="Войти"
        variant="primary"
        size="lg"
        onPress={handleSubmit}
        style={styles.submitButton}
      />

      <TouchableOpacity onPress={onRegisterPress}>
        <Text style={styles.registerLink}>
          Нет аккаунта? Зарегистрироваться
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    backgroundColor: '#D8C8F8',
    paddingHorizontal: 28,
    paddingTop: 50,
    paddingBottom: 30,
  },
  logo: {
    fontSize: 30,
    color: '#222222',
  },
  purple: {
    color: '#B14EFF',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#4B0082',
    borderWidth: 1.5,
    borderColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  bookWrapper: {
    alignItems: 'center',
  },
  bookPagesRow: {
    flexDirection: 'row',
    gap: 4,
  },
  leftPage: {
    width: 44,
    height: 54,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 4,
    transform: [{ skewY: '8deg' }],
  },
  rightPage: {
    width: 44,
    height: 54,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 4,
    transform: [{ skewY: '-8deg' }],
  },
  bookCoverBottom: {
    width: 102,
    height: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
    marginTop: 5,
  },
  welcomeTitle: {
    fontSize: 27,
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 22,
  },
  welcomeSubtitle: {
    fontSize: 20,
    color: '#222222',
    textAlign: 'center',
    marginBottom: 24,
  },
  welcomeBtn: {
    width: '88%',
    marginBottom: 14,
  },
  welcomeBtnOutline: {
    width: '88%',
  },
  registerLink: {
    color: '#4B0082',
    fontSize: 14,
    marginTop: 24,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    backgroundColor: '#F3EEFC',
  },
  formContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 50,
    paddingBottom: 40,
  },
  backText: {
    color: '#4B0082',
    fontSize: 14,
    marginTop: 18,
    marginBottom: 32,
  },
  submitButton: {
    alignSelf: 'center',
    minWidth: 220,
    marginTop: 16,
  },
});
