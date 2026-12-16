import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function LoginScreen({ onRegisterPress, onLogin }) {
  const [step, setStep] = useState('select'); // 'select' или 'form'
  const [method, setMethod] = useState('phone'); // 'phone' или 'email'
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');

  const handleSelectMethod = (selectedMethod) => {
    setMethod(selectedMethod);
    setContact('');
    setStep('form');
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

          <TouchableOpacity
            style={styles.filledButton}
            onPress={() => handleSelectMethod('phone')}
          >
            <Text style={styles.filledButtonText}>По номеру телефона</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlinedButton}
            onPress={() => handleSelectMethod('email')}
          >
            <Text style={styles.outlinedButtonText}>Через почту</Text>
          </TouchableOpacity>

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

      <Text style={styles.label}>
        {method === 'phone'
          ? 'Введите номер телефона:'
          : 'Введите почту:'}
      </Text>
      <TextInput
        style={styles.input}
        value={contact}
        onChangeText={setContact}
        keyboardType={method === 'phone' ? 'phone-pad' : 'email-address'}
        autoCapitalize="none"
      />

      <Text style={styles.label}>Введите пароль:</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.submitButton}
        onPress={() => onLogin && onLogin(contact, password)}
      >
        <Text style={styles.filledButtonText}>Войти</Text>
      </TouchableOpacity>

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
  filledButton: {
    backgroundColor: '#4B0082',
    width: '88%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 14,
  },
  filledButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  outlinedButton: {
    backgroundColor: 'transparent',
    width: '88%',
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#4B0082',
    alignItems: 'center',
  },
  outlinedButtonText: {
    color: '#4B0082',
    fontSize: 16,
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
  label: {
    fontSize: 16,
    color: '#222222',
    marginBottom: 8,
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
  submitButton: {
    backgroundColor: '#4B0082',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    minWidth: 220,
    marginTop: 24,
  },
});
