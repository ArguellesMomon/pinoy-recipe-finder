import { Search } from "lucide-react";
import { Container } from "./ui/Container";

export function Hero({ query, onQueryChange, recipeCount, images }) {
  return (
    <div className="bg-leaf">
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
        <div>
          <h1 className="font-display text-5xl leading-[1.05] text-paper sm:text-6xl">
            Real Filipino recipes, cooked at home.
          </h1>
          <p className="mt-5 max-w-md text-paper/75">
            {recipeCount} dishes from adobo to sisig, each one with the
            actual ingredients and steps a home cook needs — nothing
            invented, nothing skipped.
          </p>

          <label htmlFor="recipe-search" className="sr-only">
            Search recipes by name or description
          </label>
          <div className="relative mt-8 max-w-md">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
            />
            <input
              id="recipe-search"
              type="text"
              placeholder="Search for adobo, sisig, kare-kare..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="w-full rounded-full bg-paper py-3.5 pl-11 pr-4 text-ink placeholder:text-ink/40 focus-ring"
            />
          </div>
        </div>

        {/* A fanned cluster of dish photos, not a full-bleed background image */}
        <div className="relative mx-auto hidden h-64 w-full max-w-sm sm:block lg:h-72">
          {images.map((img, i) => (
            <img
              key={img.id}
              src={img.image}
              alt=""
              aria-hidden="true"
              className={`absolute h-44 w-44 rounded-2xl border-4 border-paper object-cover shadow-xl lg:h-52 lg:w-52 ${
                [
                  "left-0 top-0 -rotate-6",
                  "left-1/2 top-6 -translate-x-1/2 rotate-3",
                  "right-0 top-2 rotate-[9deg]",
                ][i]
              }`}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
