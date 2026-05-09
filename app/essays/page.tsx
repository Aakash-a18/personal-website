import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/section-header";
import { formatEssayDate, getAllEssays } from "@/lib/content";

export const metadata: Metadata = {
  title: "Essays",
  description: "Long-form arguments by Aakash Agrawal.",
};

export default function EssaysIndexPage() {
  const essays = getAllEssays();

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader
        numeral="I"
        title="Essays."
        description="Long-form arguments, written occasionally."
      />

      {essays.length === 0 ? (
        <section className="py-12">
          <p className="font-serif text-xl text-foreground/55 italic">
            No essays published yet.
          </p>
        </section>
      ) : (
        <ul className="divide-y divide-foreground/10 mt-4">
          {essays.map((essay) => (
            <li key={essay.slug}>
              <Link
                href={`/essays/${essay.slug}`}
                className="group block py-8 sm:py-10"
              >
                <time
                  dateTime={essay.date}
                  className="block text-[0.7rem] uppercase tracking-[0.25em] text-foreground/50 mb-3"
                >
                  {formatEssayDate(essay.date)}
                </time>
                <h2 className="font-serif text-3xl sm:text-4xl leading-tight tracking-tight transition-colors duration-300 group-hover:text-brand group-hover:italic">
                  {essay.title}
                </h2>
                {essay.description ? (
                  <p className="mt-3 text-base text-foreground/65 max-w-prose">
                    {essay.description}
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
