'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

const STORAGE_KEY = 'favorite-recipe-ids';

type FavoritesContextType = {
  favoriteIds: string[];
  isReady: boolean;
  isFavorite: (id: string | number) => boolean;
  addFavorite: (id: string | number) => void;
  removeFavorite: (id: string | number) => void;
  toggleFavorite: (id: string | number) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

function loadFavorites(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    const onlyStrings = parsed.filter(
      (item): item is string => typeof item === 'string' && item !== '',
    );
    return Array.from(new Set(onlyStrings));
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setFavoriteIds(loadFavorites());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {}
  }, [favoriteIds, isReady]);

  const isFavorite = (id: string | number) => favoriteIds.includes(String(id));

  const addFavorite = (id: string | number) => {
    const key = String(id);
    setFavoriteIds((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  const removeFavorite = (id: string | number) => {
    const key = String(id);
    setFavoriteIds((prev) => prev.filter((item) => item !== key));
  };

  const toggleFavorite = (id: string | number) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        isReady,
        isFavorite,
        addFavorite,
        removeFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>');
  }
  return context;
}
