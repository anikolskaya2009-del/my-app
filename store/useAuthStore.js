import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  registerUserInDB,
  loginUserInDB,
  updateUserInDB,
} from '../api/supabaseApi';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      authError: '',

      clearAuthError: () => set({ authError: '' }),

      register: async (userData) => {
        set({ isLoading: true, authError: '' });
        try {
          const publicProfile = await registerUserInDB(userData);
          set({ user: publicProfile, isLoading: false });
          return publicProfile;
        } catch (err) {
          const message =
            err.response?.data?.message ||
            err.message ||
            'Ошибка регистрации на сервере';
          set({ isLoading: false, authError: message });
          throw new Error(message);
        }
      },

      login: async (contact, password) => {
        set({ isLoading: true, authError: '' });
        try {
          const publicProfile = await loginUserInDB(contact, password);
          set({ user: publicProfile, isLoading: false });
          return publicProfile;
        } catch (err) {
          const message =
            err.response?.data?.message ||
            err.message ||
            'Ошибка входа на сервере';
          set({ isLoading: false, authError: message });
          throw new Error(message);
        }
      },

      updateProfile: async (patch) => {
        const currentUser = get().user;
        if (!currentUser?.id) return;

        set({ isLoading: true, authError: '' });
        try {
          const updated = await updateUserInDB(currentUser.id, patch);
          set({
            user: updated || { ...currentUser, ...patch },
            isLoading: false,
          });
        } catch (err) {
          set({
            isLoading: false,
            authError: 'Не удалось сохранить изменения профиля',
          });
        }
      },

      logout: () => set({ user: null, authError: '' }),
    }),
    {
      name: 'KNIGOPOISK_AUTH_SUPABASE',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
      }),
    }
  )
);
