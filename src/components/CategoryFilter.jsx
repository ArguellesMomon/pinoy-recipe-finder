const CATEGORY_ACTIVE = {
  All: "bg-ink text-white",
  Chicken: "bg-[#f4a63f] text-white",
  Pork: "bg-annatto text-white",
  Beef: "bg-[#7a3b2e] text-white",
  Vegetable: "bg-leaf text-white",
  Noodles: "bg-[#4a6fa5] text-white",
};

export function CategoryFilter({ categories, active, onChange }) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="group"
      aria-label="Filter recipes by category"
    >
      {categories.map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-ring ${
              isActive
                ? CATEGORY_ACTIVE[category] ?? "bg-ink text-white"
                : "bg-white text-ink/70 hover:bg-ink/5"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
