interface SectionHeaderProps {
  numeral?: string;
  title: string;
  description?: string;
}

export function SectionHeader({ numeral, title, description }: SectionHeaderProps) {
  return (
    <header className="pt-12 pb-6 sm:pt-16 sm:pb-8">
      {numeral ? (
        <p className="text-[0.7rem] uppercase tracking-[0.3em] text-brand font-medium mb-3">
          {numeral}.
        </p>
      ) : null}
      <h1 className="font-serif text-6xl sm:text-7xl leading-[0.95] tracking-tight">
        {title}
      </h1>
      {description ? (
        <p className="mt-6 text-lg text-foreground/65 max-w-prose">
          {description}
        </p>
      ) : null}
    </header>
  );
}
