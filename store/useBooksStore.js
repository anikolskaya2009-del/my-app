import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockBooks, restoreBookImage } from './mockBooks';
import { searchRemoteBooks } from '../api/booksApi';

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export const useBooksStore = create(
  persist(
    (set, get) => ({
      books: mockBooks,
      apiBooks: [],
      isLoading: false,
      isApiLoading: false,
      error: null,
      apiError: null,
      lastSyncedAt: null,

      fetchBooks: async () => {
        set({ isLoading: true, error: null });
        try {
          await delay(300);
          const restored = get().books.map(restoreBookImage);
          set({
            books: restored.length > 0 ? restored : mockBooks,
            isLoading: false,
            lastSyncedAt: new Date().toISOString(),
          });
        } catch (err) {
          set({ isLoading: false, error: err.message });
        }
      },

      loadRemoteBooks: async (query = 'classic literature') => {
        set({ isApiLoading: true, apiError: null });
        try {
          const remoteList = await searchRemoteBooks(query);
          set({
            apiBooks: remoteList,
            isApiLoading: false,
            lastSyncedAt: new Date().toISOString(),
          });
        } catch (err) {
          set({
            isApiLoading: false,
            apiError: 'Не удалось загрузить книги из внешнего API',
          });
        }
      },

      addBook: async (rawBook) => {
        set({ isLoading: true, error: null });
        await delay(300);

        const now = new Date().toISOString();
        const ownerName = rawBook.owner || 'Александр';
        const city = rawBook.city || 'Москва';
        const phone = rawBook.phone || '';
        const email = rawBook.email || '';
        const initialStatus = rawBook.status || 'available';

        const enrichedBook = {
          ...rawBook,
          id: rawBook.id || Date.now(),
          status: initialStatus,
          priority: rawBook.priority || 'normal',
          ownerContact: rawBook.ownerContact || {
            fullName: ownerName,
            phone,
            email,
            preferredChannel: phone ? 'phone' : 'email',
          },
          address: rawBook.address || {
            city,
            district: 'Центральный',
            street: 'По договорённости',
            postalCode: '',
          },
          coordinates: rawBook.coordinates || {
            latitude: 55.7558,
            longitude: 37.6173,
          },
          statusHistory: rawBook.statusHistory || [
            {
              status: initialStatus,
              changedAt: now,
              changedBy: ownerName,
            },
          ],
          photos:
            rawBook.photos ||
            (rawBook.image?.uri
              ? [
                  {
                    id: `photo-${Date.now()}`,
                    label: 'Обложка',
                    uri: rawBook.image.uri,
                    isPrimary: true,
                  },
                ]
              : []),
        };

        set((state) => ({
          books: [enrichedBook, ...state.books],
          isLoading: false,
        }));
        return enrichedBook;
      },

      updateBook: async (bookId, updates, changedBy = 'Пользователь') => {
        set({ isLoading: true, error: null });
        await delay(300);

        set((state) => ({
          books: state.books.map((book) => {
            if (book.id !== bookId) return book;

            const nextHistory =
              updates.status && updates.status !== book.status
                ? [
                    ...(book.statusHistory || []),
                    {
                      status: updates.status,
                      changedAt: new Date().toISOString(),
                      changedBy,
                    },
                  ]
                : book.statusHistory || [];

            return {
              ...book,
              ...updates,
              statusHistory: nextHistory,
            };
          }),
          isLoading: false,
        }));
      },

      deleteBook: async (bookId) => {
        set({ isLoading: true, error: null });
        await delay(250);

        set((state) => ({
          books: state.books.filter((book) => book.id !== bookId),
          isLoading: false,
        }));
      },
    }),
    {
      name: 'KNIGOPOISK_BOOKS_STORE_V2',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        books: state.books,
        lastSyncedAt: state.lastSyncedAt,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && Array.isArray(state.books)) {
          state.books = state.books.map(restoreBookImage);
        }
      },
    }
  )
);
