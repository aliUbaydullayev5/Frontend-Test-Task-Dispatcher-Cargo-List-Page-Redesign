import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'sarbon:favorites';

function loadFromStorage(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const ids: string[] = raw ? JSON.parse(raw) : [];
    return new Set(ids);
  } catch {
    return new Set();
  }
}

function saveToStorage(ids: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
  }
}

export interface FavoritesState {
  favorites: Set<string>;
  isFavorited: (id: string) => boolean;
  toggle: (id: string) => void;
  count: number;
}

export function useFavorites(): FavoritesState {
  const [favorites, setFavorites] = useState<Set<string>>(loadFromStorage);

  useEffect(() => {
    saveToStorage(favorites);
  }, [favorites]);

  const isFavorited = useCallback(
    (id: string) => favorites.has(id),
    [favorites],
  );

  const toggle = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  return { favorites, isFavorited, toggle, count: favorites.size };
}
