import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Toc } from "@/components/toc";
import { siteData } from "@/lib/site-data";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <Hero />
      <section className="py-8 sm:py-10">
        <Reveal>
          <p className="font-serif text-2xl sm:text-3xl leading-snug text-foreground/85 max-w-prose">
            {siteData.intro}
          </p>
        </Reveal>
      </section>
      <Toc />
    </main>
  );
}
