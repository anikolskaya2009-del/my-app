import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockBooks, restoreBookImage } from './mockBooks';
import { searchRemoteBooks } from '../api/booksApi';
import {
  fetchBooksFromDB,
  createBookInDB,
  updateBookInDB,
  deleteBookFromDB,
} from '../api/supabaseApi';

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
          const dbBooks = await fetchBooksFromDB();
          const currentLocal = (get().books || []).map(restoreBookImage);
          const nextBooks =
            Array.isArray(dbBooks) && dbBooks.length > 0
              ? dbBooks
              : currentLocal.length > 0
              ? currentLocal
              : mockBooks;

          set({
            books: nextBooks,
            isLoading: false,
            lastSyncedAt: new Date().toISOString(),
          });
        } catch (err) {
          const currentLocal = (get().books || []).map(restoreBookImage);
          set({
            books: currentLocal.length > 0 ? currentLocal : mockBooks,
            isLoading: false,
            error: 'Нет связи с сервером, показана локальная копия',
          });
        }
      },

      loadRemoteBooks: async (genre = 'Все') => {
        set({ isApiLoading: true, apiError: null });
        try {
          const remoteList = await searchRemoteBooks(genre);
          set({
            apiBooks: remoteList,
            isApiLoading: false,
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
        try {
          const created = await createBookInDB(rawBook);
          set((state) => ({
            books: [created, ...(state.books || [])],
            isLoading: false,
          }));
          return created;
        } catch (err) {
          set({
            isLoading: false,
            error: 'Не удалось сохранить книгу на сервере',
          });
          throw err;
        }
      },

      updateBook: async (bookId, updates, changedBy = 'Пользователь') => {
        set({ isLoading: true, error: null });
        const target = (get().books || []).find((b) => b.id === bookId);
        try {
          const updated = await updateBookInDB(
            bookId,
            updates,
            target?.statusHistory || [],
            changedBy
          );
          set((state) => ({
            books: (state.books || []).map((book) =>
              book.id === bookId ? updated || { ...book, ...updates } : book
            ),
            isLoading: false,
          }));
        } catch (err) {
          set({
            isLoading: false,
            error: 'Не удалось обновить статус на сервере',
          });
        }
      },

      deleteBook: async (bookId) => {
        set({ isLoading: true, error: null });
        try {
          await deleteBookFromDB(bookId);
          set((state) => ({
            books: (state.books || []).filter((book) => book.id !== bookId),
            isLoading: false,
          }));
        } catch (err) {
          set({
            isLoading: false,
            error: 'Не удалось удалить книгу на сервере',
          });
        }
      },
    }),
    {
      name: 'KNIGOPOISK_BOOKS_SUPABASE_V2',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        books: state.books,
        lastSyncedAt: state.lastSyncedAt,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const restored = Array.isArray(state.books)
            ? state.books.map(restoreBookImage)
            : [];
          state.books = restored.length > 0 ? restored : mockBooks;
        }
      },
    }
  )
);
