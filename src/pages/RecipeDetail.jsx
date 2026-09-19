import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import recipes from "../data/recipes.json";
import { useFavorites } from "../hooks/useFavorites";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { Container } from "../components/ui/Container";
import { CategoryBadge } from "../components/ui/CategoryBadge";
import { Button } from "../components/ui/Button";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => String(r.id) === String(id));
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useDocumentHead({
    title: recipe ? recipe.name : "Recipe not found",
    description: recipe?.description,
  });

  if (!recipe) {
    return (
      <Container className="py-20 text-center">
        <h2 className="font-display text-4xl text-ink">Recipe not found</h2>
        <p className="mt-3 text-ink/60">
          It might have been renamed or removed.
        </p>
        <Button as={Link} to="/" className="mt-6">
          Back to all recipes
        </Button>
      </Container>
    );
  }

  const favorite = isFavorite(recipe.id);

  return (
    <Container className="py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 transition-colors hover:text-annatto focus-ring"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="aspect-square w-full rounded-3xl object-cover shadow-md lg:sticky lg:top-24"
        />

        <div>
          <CategoryBadge category={recipe.category} />
          <div className="mt-3 flex items-start justify-between gap-4">
            <h1 className="font-display text-4xl text-ink sm:text-5xl">
              {recipe.name}
            </h1>
            <button
              type="button"
              onClick={() =>
                favorite ? removeFavorite(recipe.id) : addFavorite(recipe.id)
              }
              aria-pressed={favorite}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors hover:border-annatto focus-ring"
            >
              <Heart
                size={20}
                className={favorite ? "fill-annatto text-annatto" : "text-ink/40"}
              />
            </button>
          </div>

          <p className="mt-4 max-w-prose text-ink/70">{recipe.description}</p>

          <h2 className="mt-8 font-display text-2xl text-ink">Ingredients</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {recipe.ingredients.map((ingredient, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-ink/80"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-annatto"
                  aria-hidden="true"
                />
                {ingredient}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-display text-2xl text-ink">
            Instructions
          </h2>
          <ol className="mt-3 space-y-3">
            {recipe.instructions.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-ink/80">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <Button
            variant={favorite ? "secondary" : "primary"}
            onClick={() =>
              favorite ? removeFavorite(recipe.id) : addFavorite(recipe.id)
            }
            className="mt-8"
          >
            <Heart
              size={16}
              className={favorite ? "fill-annatto text-annatto" : ""}
            />
            {favorite ? "Remove from Favorites" : "Add to Favorites"}
          </Button>
        </div>
      </div>
    </Container>
  );
}
