import { Reveal } from "./reveal";
import { siteData } from "@/lib/site-data";

export function Bio() {
  return (
    <section className="py-12">
      <Reveal>
        <p className="font-serif text-2xl sm:text-3xl leading-snug text-foreground/85">
          {siteData.bio}
        </p>
      </Reveal>
    </section>
  );
}
