export function SectionHeading({
  title,
  tagline,
}: {
  title: string;
  tagline?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {tagline ? (
        <p className="mt-3 font-mono text-muted-foreground">{tagline}</p>
      ) : null}
    </div>
  );
}
