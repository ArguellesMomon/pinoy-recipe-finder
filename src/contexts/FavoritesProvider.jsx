import { useEffect, useRef, useState } from "react";
import { FavoritesContext } from "./FavoritesContext";

const STORAGE_KEY = "favorites";

// Read synchronously during initial state so there's only ever one source
// of truth on mount — no separate "load" effect racing the "save" effect.
function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Failed to load favorites from localStorage", error);
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites); // recipe IDs (numbers)
  const isFirstRender = useRef(true);

  // Persist whenever favorites change, but skip the very first run so we
  // never write back the initial state before anything has changed.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage", error);
    }
  }, [favorites]);

  const addFavorite = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]));

  const removeFavorite = (id) =>
    setFavorites((prev) => prev.filter((favoriteId) => favoriteId !== id));

  const isFavorite = (id) => favorites.includes(id);

  const value = { favorites, addFavorite, removeFavorite, isFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}
