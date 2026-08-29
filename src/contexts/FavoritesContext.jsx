import React, { createContext, useContext, useEffect, useState } from 'react'


const FavoritesContext = createContext(null)


export const FavoritesProvider = ({ children }) => {
const [favorites, setFavorites] = useState([]) // store recipe IDs (numbers)


// load from localStorage once
useEffect(() => {
try {
const raw = localStorage.getItem('favorites')
if (raw) setFavorites(JSON.parse(raw))
} catch (e) {
console.error('Failed to load favorites from localStorage', e)
}
}, [])


// save whenever favorites change
useEffect(() => {
try {
localStorage.setItem('favorites', JSON.stringify(favorites))
} catch (e) {
console.error('Failed to save favorites to localStorage', e)
}
}, [favorites])


const addFavorite = (id) => setFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]))
const removeFavorite = (id) => setFavorites((prev) => prev.filter((x) => x !== id))
const isFavorite = (id) => favorites.includes(id)


return (
<FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
{children}
</FavoritesContext.Provider>
)
}


export const useFavorites = () => {
const ctx = useContext(FavoritesContext)
if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
return ctx
}