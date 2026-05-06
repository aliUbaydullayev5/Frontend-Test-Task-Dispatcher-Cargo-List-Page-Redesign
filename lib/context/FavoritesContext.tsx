'use client';

import { createContext, useContext } from 'react';
import { useFavorites, type FavoritesState } from '@/lib/hooks/useFavorites';

const FavoritesContext = createContext<FavoritesState | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const state = useFavorites();
  return <FavoritesContext value={state}>{children}</FavoritesContext>;
}

export function useFavoritesContext(): FavoritesState {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavoritesContext must be used within FavoritesProvider');
  return ctx;
}
