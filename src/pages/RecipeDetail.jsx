import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import recipes from '../data/recipes.json'
import { useFavorites } from '../contexts/FavoritesContext'

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = recipes.find((r) => String(r.id) === String(id))
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()

  if (!recipe) {
    return (
      <main className="container">
        <h2>Recipe not found</h2>
        <button className="btn" onClick={() => navigate(-1)}>Go back</button>
      </main>
    )
  }

  return (
    <main className="container recipe-detail">
      <button className="link-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-grid">
        <img src={recipe.image} alt={recipe.name} />
        <div>
          <h2>{recipe.name}</h2>

          {/* 👇 All recipes use black text now */}
          <p style={{ color: 'black' }}>
            {recipe.description}
          </p>

          <h3>Ingredients</h3>
          <ul>
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>

          <h3>Instructions</h3>
          <ol>
            {recipe.instructions.map((step, i) => (
              <li key={i} style={{ marginBottom: 8 }}>{step}</li>
            ))}
          </ol>

          <div className="actions">
            {isFavorite(recipe.id) ? (
              <button className="btn secondary" onClick={() => removeFavorite(recipe.id)}>
                Remove from Favorites
              </button>
            ) : (
              <button className="btn" onClick={() => addFavorite(recipe.id)}>
                Add to Favorites
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
