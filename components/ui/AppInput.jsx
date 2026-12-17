import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

const PRIMARY = colors.PRIMARY || '#7137C8';
const ERROR_COLOR = colors.ERROR || '#D93025';
const BORDER_DEFAULT = colors.BORDER || '#E5E0EC';
const SURFACE = colors.SURFACE || '#FFFFFF';
const TEXT_DARK = colors.TEXT_DARK || '#333333';
const TEXT_MUTED = colors.TEXT_MUTED || '#888888';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon = null,
  isPassword = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  onFocus,
  onBlur,
  style,
  ...restProps
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(isPassword);
  const focusAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: isFocused ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [isFocused, focusAnim]);
  const animatedBorderColor = focusAnim.interpolate({
    inputRange: [ 0, 1 ],
    outputRange: [BORDER_DEFAULT, PRIMARY],
  });


  const handleFocus = (e) => {
    setIsFocused(true);
    onFocus && onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur && onBlur(e);
  };

  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <Animated.View
        style={[
          styles.inputContainer,
          multiline && styles.multilineContainer,
          { borderColor: error ? ERROR_COLOR : animatedBorderColor },
        ]}
      >
        {icon ? <View style={styles.leftIcon}>{icon}</View> : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={TEXT_MUTED}
          secureTextEntry={isPassword ? secureTextEntry : false}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={multiline ? Math.max(numberOfLines, 4) : 1}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[styles.input, multiline && styles.multilineInput]}
          {...restProps}
        />

        {isPassword ? (
          <TouchableOpacity
            onPress={() => setSecureTextEntry((prev) => !prev)}
            style={styles.eyeButton}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={secureTextEntry ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={TEXT_MUTED}
            />
          </TouchableOpacity>
        ) : null}
      </Animated.View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: TEXT_DARK,
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SURFACE,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 48,
  },
  multilineContainer: {
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  leftIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: TEXT_DARK,
    paddingVertical: 10,
  },
  multilineInput: {
    minHeight: 92,
    textAlignVertical: 'top',
    paddingTop: 0,
  },
  eyeButton: {
    marginLeft: 8,
  },
  errorText: {
    fontSize: 12,
    color: ERROR_COLOR,
    marginTop: 5,
    marginLeft: 2,
  },
});
