import React from 'react';
import AppBottomSheet from './AppBottomSheet';

export default function AppModal({ visible, onClose, title, children }) {
  return (
    <AppBottomSheet visible={visible} onClose={onClose} title={title}>
      {children}
    </AppBottomSheet>
  );
}
