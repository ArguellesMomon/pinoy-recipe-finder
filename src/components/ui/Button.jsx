const VARIANTS = {
  primary:
    "bg-annatto text-white hover:bg-annatto-dark",
  secondary:
    "bg-transparent text-ink border border-ink/20 hover:border-ink/40 hover:bg-ink/5",
  ghost: "bg-transparent text-annatto hover:bg-annatto/10",
};

/**
 * Shared button styling. Renders a <button> by default, or an <a>-like
 * element when `as` is passed (e.g. Link from react-router).
 */
export function Button({
  // eslint-disable-next-line no-unused-vars
  as: Component = "button", // used as a JSX tag below; this eslint config lacks jsx-uses-vars
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors focus-ring disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
