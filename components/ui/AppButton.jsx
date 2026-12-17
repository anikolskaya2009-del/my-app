import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
} from 'react-native';
import { colors } from '../../constants/colors';

const PRIMARY = colors.PRIMARY || '#7137C8';
const SECONDARY_BG = colors.SECONDARY || '#E8DDFB';
const DANGER = colors.ERROR || '#D93025';
const WHITE = colors.WHITE || '#FFFFFF';

const SIZE_CONFIG = {
  sm: { paddingVertical: 8, paddingHorizontal: 14, fontSize: 13, minHeight: 36 },
  md: { paddingVertical: 13, paddingHorizontal: 18, fontSize: 15, minHeight: 46 },
  lg: { paddingVertical: 16, paddingHorizontal: 22, fontSize: 16, minHeight: 54 },
};

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon = null,
  style,
}) {
  const isBlocked = disabled || loading;
  const sizeStyle = SIZE_CONFIG[size] || SIZE_CONFIG.md;

  const variantStyles = {
    primary: {
      container: { backgroundColor: PRIMARY, borderWidth: 0 },
      textColor: WHITE,
      spinnerColor: WHITE,
    },
    secondary: {
      container: { backgroundColor: SECONDARY_BG, borderWidth: 0 },
      textColor: PRIMARY,
      spinnerColor: PRIMARY,
    },
    outline: {
      container: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: PRIMARY,
      },
      textColor: PRIMARY,
      spinnerColor: PRIMARY,
    },
    danger: {
      container: { backgroundColor: DANGER, borderWidth: 0 },
      textColor: WHITE,
      spinnerColor: WHITE,
    },
  };

  const currentVariant = variantStyles[variant] || variantStyles.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={isBlocked ? undefined : onPress}
      disabled={isBlocked}
      style={[
        styles.button,
        {
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          minHeight: sizeStyle.minHeight,
        },
        currentVariant.container,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={currentVariant.spinnerColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon ? <View style={styles.iconWrap}>{leftIcon}</View> : null}
          <Text
            style={[
              styles.text,
              {
                color: currentVariant.textColor,
                fontSize: sizeStyle.fontSize,
              },
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    marginRight: 8,
  },
  text: {
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
});
