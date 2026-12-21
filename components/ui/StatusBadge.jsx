import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function getStatusConfig(status) {
  if (status === 'unavailable') {
    return {
      label: 'Нет',
      bgColor: '#EEEEF2',
      textColor: '#666666',
    };
  }

  return {
    label: 'Доступна',
    bgColor: '#D8F5D0',
    textColor: '#398B35',
  };
}

export default function StatusBadge({ status, style }) {
  const config = getStatusConfig(status);

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bgColor },
        style,
      ]}
    >
      <Text style={[styles.text, { color: config.textColor }]}>
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 100,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
