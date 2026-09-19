import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import recipes from "../data/recipes.json";
import { useFavorites } from "../hooks/useFavorites";
import { useDocumentHead } from "../hooks/useDocumentHead";
import RecipeCard from "../components/RecipeCard";
import { Container } from "../components/ui/Container";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";

export default function Favorites() {
  const { favorites } = useFavorites();
  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id));

  useDocumentHead({
    title: "Favorites",
    description: "Your saved Filipino recipes.",
  });

  return (
    <Container className="py-10">
      <h1 className="font-display text-4xl text-ink">
        Your Favorites ({favoriteRecipes.length})
      </h1>

      {favoriteRecipes.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<Heart className="mx-auto text-ink/30" size={36} />}
            title="No favorites yet"
            description="Tap the heart on any recipe to save it here for later."
            action={
              <Button as={Link} to="/">
                Browse recipes
              </Button>
            }
          />
        </div>
      ) : (
        <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>
      )}
    </Container>
  );
}
