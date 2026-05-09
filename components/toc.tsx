import Link from "next/link";
import { Reveal } from "./reveal";
import { siteData } from "@/lib/site-data";

export function Toc() {
  return (
    <section className="py-12 sm:py-16">
      <ol className="space-y-10 sm:space-y-12">
        {siteData.sections.map((section, i) => (
          <Reveal key={section.slug} delay={i * 0.08}>
            <li>
              <Link href={`/${section.slug}`} className="group block">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-serif text-xl sm:text-2xl text-brand w-6 sm:w-8 shrink-0">
                    {section.numeral}.
                  </span>
                  <span className="font-serif text-5xl sm:text-6xl leading-[0.95] tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand group-hover:italic">
                    {section.title}
                  </span>
                </div>
                <p className="mt-3 ml-10 sm:ml-14 text-sm text-foreground/55 max-w-md">
                  {section.description}
                </p>
              </Link>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
