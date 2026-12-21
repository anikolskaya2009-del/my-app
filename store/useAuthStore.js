import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accounts: [],
      isLoading: false,
      authError: '',

      clearAuthError: () => set({ authError: '' }),

      register: async ({ name, contact, password, city }) => {
        set({ isLoading: true, authError: '' });
        await delay(350);

        const normalizedContact = contact.trim().toLowerCase();
        const exists = get().accounts.some(
          (acc) => acc.contact.toLowerCase() === normalizedContact
        );

        if (exists) {
          const message = 'Аккаунт с таким телефоном или почтой уже существует';
          set({ isLoading: false, authError: message });
          throw new Error(message);
        }

        const newAccount = {
          id: Date.now(),
          name: name.trim(),
          contact: contact.trim(),
          password,
          city: city.trim(),
          createdAt: new Date().toISOString(),
        };

        const { password: _, ...publicProfile } = newAccount;
        set((state) => ({
          accounts: [newAccount, ...state.accounts],
          user: publicProfile,
          isLoading: false,
        }));
        return publicProfile;
      },

      login: async (contact, password) => {
        set({ isLoading: true, authError: '' });
        await delay(350);

        const normalizedContact = contact.trim().toLowerCase();
        const found = get().accounts.find(
          (acc) =>
            acc.contact.toLowerCase() === normalizedContact &&
            acc.password === password
        );

        if (!found) {
          const message = 'Неверный телефон/почта или пароль';
          set({ isLoading: false, authError: message });
          throw new Error(message);
        }

        const { password: _, ...publicProfile } = found;
        set({ user: publicProfile, isLoading: false });
        return publicProfile;
      },

      updateProfile: async (patch) => {
        set({ isLoading: true });
        await delay(250);
        set((state) => ({
          user: state.user ? { ...state.user, ...patch } : null,
          isLoading: false,
        }));
      },

      logout: () => set({ user: null, authError: '' }),
    }),
    {
      name: 'KNIGOPOISK_AUTH_STORE',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        accounts: state.accounts,
      }),
    }
  )
);
