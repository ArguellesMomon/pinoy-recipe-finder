import { CATEGORY_STYLES } from "./categoryStyles";

export function CategoryBadge({ category, className = "" }) {
  const style = CATEGORY_STYLES[category] ?? "bg-ink/10 text-ink";
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${style} ${className}`}
    >
      {category}
    </span>
  );
}
