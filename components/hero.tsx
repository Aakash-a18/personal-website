import { siteData } from "@/lib/site-data";

export function Hero() {
  const nameParts = siteData.name.split(" ");

  return (
    <section className="pt-24 pb-16 sm:pt-32 sm:pb-20">
      <h1 className="font-serif font-normal text-7xl sm:text-8xl md:text-[8.5rem] leading-[0.95] tracking-tight text-foreground animate-fade-up">
        {nameParts.map((part, i) => (
          <span key={i} className="block">
            {part}
            {i === nameParts.length - 1 ? "." : ""}
          </span>
        ))}
      </h1>
      <p className="mt-8 text-base text-foreground/55 animate-fade-up-delayed">
        <span className="mr-3 inline-block h-px w-8 align-middle bg-foreground/30" />
        {siteData.tagline}
      </p>
    </section>
  );
}
