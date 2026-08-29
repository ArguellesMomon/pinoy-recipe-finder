import React from 'react'
import recipes from '../data/recipes.json'
import { useFavorites } from '../contexts/FavoritesContext'
import RecipeCard from '../components/RecipeCard'


export default function Favorites() {
const { favorites } = useFavorites()
const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id))


return (
<main className="container">
<h2>Your Favorites ({favoriteRecipes.length})</h2>
{favoriteRecipes.length === 0 ? (
<p>You haven't added any favorites yet. Click a recipe to view details and add it to favorites.</p>
) : (
<section className="grid">
{favoriteRecipes.map((r) => (
<RecipeCard key={r.id} recipe={r} />
))}
</section>
)}
</main>
)
}