type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow ? <p className="ff-label text-ff-primary">{eyebrow}</p> : null}
        <h1 className="ff-heading mt-2 text-4xl font-bold uppercase md:text-5xl">{title}</h1>
        {description ? <p className="mt-3 max-w-2xl text-ff-text-soft">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
