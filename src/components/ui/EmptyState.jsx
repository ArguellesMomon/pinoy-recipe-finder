export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
      {icon && <div className="text-4xl">{icon}</div>}
      <p className="font-display text-2xl text-ink">{title}</p>
      {description && (
        <p className="max-w-sm text-sm text-ink/60">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
