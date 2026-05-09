import { Reveal } from "./reveal";
import { siteData } from "@/lib/site-data";

export function Elsewhere() {
  return (
    <section className="py-16">
      <Reveal>
        <p className="text-[0.7rem] uppercase tracking-[0.25em] text-brand font-medium mb-8">
          Elsewhere
        </p>
      </Reveal>
      <ul className="space-y-4">
        {siteData.links.map((link, i) => {
          const external = link.href.startsWith("http");
          return (
            <Reveal key={link.label} delay={0.08 + i * 0.08}>
              <li>
                <a
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-baseline gap-2 font-serif text-2xl text-foreground hover:text-brand transition-colors"
                >
                  <span className="border-b border-transparent group-hover:border-brand transition-colors">
                    {link.label}
                  </span>
                  <span aria-hidden className="text-foreground/50 group-hover:text-brand group-hover:translate-x-0.5 transition-all duration-300">
                    →
                  </span>
                </a>
              </li>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
