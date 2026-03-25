import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
}

interface BookItem {
  id: number;
  title: string;
  author: string;
  coverImage: string;
  type: 'book' | 'comic';
}

interface ReadingHistoryItem extends BookItem {
  progress: number; // percentage
  timestamp: number;
}

interface StoreState {
  user: User | null;
  library: BookItem[];
  readLater: BookItem[];
  readingHistory: ReadingHistoryItem[];
  
  // Actions
  setUser: (user: User | null) => void;
  addToLibrary: (item: BookItem) => void;
  removeFromLibrary: (id: number) => void;
  addToReadLater: (item: BookItem) => void;
  removeFromReadLater: (id: number) => void;
  addToHistory: (item: BookItem, progress: number) => void;
  clearHistory: () => void;
  logout: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      library: [],
      readLater: [],
      readingHistory: [],
      
      setUser: (user) => set({ user }),
      addToLibrary: (item) => set((state) => ({
        library: [...state.library, item]
      })),
      removeFromLibrary: (id) => set((state) => ({
        library: state.library.filter(item => item.id !== id)
      })),
      addToReadLater: (item) => set((state) => ({
        readLater: [...state.readLater, item]
      })),
      removeFromReadLater: (id) => set((state) => ({
        readLater: state.readLater.filter(item => item.id !== id)
      })),
      addToHistory: (item, progress) => set((state) => {
        // Remove existing entry for this item if exists
        const filtered = state.readingHistory.filter(h => h.id !== item.id);
        return {
          readingHistory: [
            ...filtered,
            {
              ...item,
              progress,
              timestamp: Date.now()
            }
          ]
        };
      }),
      clearHistory: () => set({ readingHistory: [] }),
      logout: () => set({ 
        user: null, 
        library: [], 
        readLater: [], 
        readingHistory: [] 
      })
    }),
    {
      name: 'book-comic-reader-storage'
    }
  )
);