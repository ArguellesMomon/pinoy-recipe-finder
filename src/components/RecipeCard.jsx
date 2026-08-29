// src/components/RecipeCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesContext";
import { Heart } from "lucide-react";

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const go = () => navigate(`/recipe/${recipe.id}`);
  const favorite = isFavorite(recipe.id);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    e.preventDefault();
    favorite ? removeFavorite(recipe.id) : addFavorite(recipe.id);
  };

  return (
    <article
      className="relative card"
      onClick={go}
      onKeyDown={(e) => e.key === "Enter" && go()}
      role="button"
      tabIndex={0}
    >
      <img src={recipe.image} alt={recipe.name} />
      <div className="card-body">
        <h3 className="cookbook-head !text-2xl text-white-700">{recipe.name}</h3>
        <p className="cookbook-body text-gray-700">
  {recipe.description}</p>
      </div>

      {/* Heart icon toggle */}
      <button
        type="button"
        onClick={toggleFavorite}
        className="absolute top-3 right-3 p-2 rounded-full bg-white shadow hover:bg-gray-100 z-10"
        aria-label={favorite ? "Unfavorite" : "Favorite"}
      >
        <Heart
          size={22}
          className={favorite ? "text-red-500 fill-red-500" : "text-gray-400"}
        />
      </button>
    </article>
  );
}
    