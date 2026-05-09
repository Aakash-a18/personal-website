import { Reveal } from "./reveal";
import { siteData } from "@/lib/site-data";

export function Currently() {
  return (
    <section className="py-16">
      <Reveal>
        <p className="text-[0.7rem] uppercase tracking-[0.25em] text-brand font-medium mb-8">
          Currently
        </p>
      </Reveal>
      <ul className="space-y-5">
        {siteData.currently.map((item, i) => (
          <Reveal key={i} delay={0.08 + i * 0.08}>
            <li className="text-lg leading-relaxed text-foreground/85">
              {item}
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
