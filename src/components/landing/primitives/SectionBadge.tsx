export function SectionBadge({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return (
    <span className="sr-only">
      {number && <span className="text-accent/70">{number}. </span>}
      <span>{children}</span>
    </span>
  );
}