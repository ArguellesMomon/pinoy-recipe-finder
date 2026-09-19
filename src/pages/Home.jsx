import { useMemo, useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import RecipeCard from "../components/RecipeCard";
import { Hero } from "../components/Hero";
import { CategoryFilter } from "../components/CategoryFilter";
import { Container } from "../components/ui/Container";
import { EmptyState } from "../components/ui/EmptyState";
import { useDocumentHead } from "../hooks/useDocumentHead";
import recipes from "../data/recipes.json";

const CATEGORIES = ["All", ...new Set(recipes.map((r) => r.category))];

// A few fixed picks for the hero photo cluster so it doesn't reshuffle
// every render.
const HERO_IMAGES = [recipes[0], recipes[3], recipes[11]];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useDocumentHead({
    title: "Home",
    description:
      "Browse classic Filipino recipes with real ingredients and step-by-step instructions.",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recipes.filter((r) => {
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      const matchesCategory = category === "All" || r.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <>
      <Hero
        query={query}
        onQueryChange={setQuery}
        recipeCount={recipes.length}
        images={HERO_IMAGES}
      />

      <Container className="py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilter
            categories={CATEGORIES}
            active={category}
            onChange={setCategory}
          />
          <p className="shrink-0 text-sm text-ink/50">
            {filtered.length} of {recipes.length} recipes
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              icon={<UtensilsCrossed className="mx-auto text-ink/30" size={36} />}
              title="No recipes match that search"
              description="Try a different dish name, or clear the category filter."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                  className="rounded-full bg-annatto px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-annatto-dark"
                >
                  Clear filters
                </button>
              }
            />
          </div>
        ) : (
          <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </section>
        )}
      </Container>
    </>
  );
}
