import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";
import { CategoryBadge } from "./ui/CategoryBadge";

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const favorite = isFavorite(recipe.id);
  const go = () => navigate(`/recipe/${recipe.id}`);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    favorite ? removeFavorite(recipe.id) : addFavorite(recipe.id);
  };

  return (
    <article
      onClick={go}
      onKeyDown={(e) => e.key === "Enter" && go()}
      role="button"
      tabIndex={0}
      className="group cursor-pointer overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-ink/5 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lg focus-ring focus-visible:-translate-y-1 focus-visible:shadow-lg"
    >
      <div className="relative">
        <img
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
          className="h-44 w-full object-cover"
        />
        <CategoryBadge
          category={recipe.category}
          className="absolute left-3 top-3 bg-white/90 backdrop-blur-sm"
        />
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={favorite ? `Remove ${recipe.name} from favorites` : `Add ${recipe.name} to favorites`}
          aria-pressed={favorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow transition-transform hover:scale-105 focus-ring"
        >
          <Heart
            size={18}
            className={favorite ? "fill-annatto text-annatto" : "text-ink/40"}
          />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-display text-2xl text-ink">{recipe.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink/60">
          {recipe.description}
        </p>
        <p className="mt-3 text-xs text-ink/40">
          {recipe.ingredients.length} ingredients, {recipe.instructions.length} steps
        </p>
      </div>
    </article>
  );
}
