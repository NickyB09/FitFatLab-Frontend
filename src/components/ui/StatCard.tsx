type StatCardProps = {
  label: string;
  value: string;
  hint?: string;
  accent?: 'green' | 'lime' | 'neutral';
};

export function StatCard({
  label,
  value,
  hint,
  accent = 'neutral',
}: StatCardProps) {
  const valueClass =
    accent === 'green'
      ? 'text-ff-primary'
      : accent === 'lime'
        ? 'text-ff-cream'
        : 'text-white';

  return (
    <article className="ff-grid-card p-6">
      <p className="ff-label">{label}</p>
      <p className={`ff-heading mt-2 text-4xl font-bold ${valueClass}`}>{value}</p>
      {hint ? <p className="mt-2 text-xs text-ff-text-muted">{hint}</p> : null}
    </article>
  );
}
