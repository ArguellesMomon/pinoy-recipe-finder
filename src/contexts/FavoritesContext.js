import { createContext } from "react";

// Shared across the app via FavoritesProvider so every component reading
// favorites (header count, recipe cards, favorites page) stays in sync.
export const FavoritesContext = createContext(null);
