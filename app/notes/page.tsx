import type { Metadata } from "next";
import { Fragment } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SectionHeader } from "@/components/section-header";
import { essayComponents } from "@/components/mdx-components";
import { formatDate, getAllNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short observations by Aakash Agrawal.",
};

export default function NotesIndexPage() {
  const notes = getAllNotes();

  return (
    <main className="mx-auto max-w-2xl px-4 sm:px-6 pb-16">
      <SectionHeader
        numeral="III"
        title="Notes."
        description="Short observations, published often. A working notebook in public."
      />

      {notes.length === 0 ? (
        <section className="py-12">
          <p className="font-serif text-xl text-foreground/55 italic">
            No notes yet.
          </p>
        </section>
      ) : (
        <div className="mt-4">
          {notes.map((note, i) => (
            <Fragment key={note.slug}>
              <article
                id={note.slug}
                className="py-10 sm:py-12 scroll-mt-20"
              >
                <header className="mb-5 group">
                  <time
                    dateTime={note.date}
                    className="block text-[0.7rem] uppercase tracking-[0.25em] text-foreground/50 mb-2"
                  >
                    {formatDate(note.date)}
                  </time>
                  <div className="flex items-baseline gap-1 flex-wrap">
                    <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-foreground">
                      {note.title}
                    </h2>
                    <a
                      href={`#${note.slug}`}
                      aria-label={`Permalink to ${note.title}`}
                      className="font-serif text-2xl text-brand opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity ml-1"
                    >
                      §
                    </a>
                  </div>
                </header>
                <div>
                  <MDXRemote source={note.body} components={essayComponents} />
                </div>
              </article>
              {i < notes.length - 1 ? (
                <div
                  aria-hidden
                  className="text-center text-brand text-base select-none py-2"
                >
                  §
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>
      )}
    </main>
  );
}
