import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function getStatusConfig(status) {
  switch (status) {
    case 'pending':
      return {
        label: 'Ожидает',
        bgColor: '#FFF4E5',
        textColor: '#B76E00',
      };
    case 'in_progress':
      return {
        label: 'В процессе',
        bgColor: '#E8DDFB',
        textColor: '#7137C8',
      };
    case 'completed':
      return {
        label: 'Завершено',
        bgColor: '#D8F5D0',
        textColor: '#398B35',
      };
    case 'cancelled':
      return {
        label: 'Отменено',
        bgColor: '#FDE8E8',
        textColor: '#D93025',
      };
    default:
      return {
        label: 'Доступна',
        bgColor: '#D8F5D0',
        textColor: '#398B35',
      };
  }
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
