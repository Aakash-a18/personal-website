import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { essayComponents } from "@/components/mdx-components";
import {
  formatEssayDate,
  getAllEssays,
  getEssayBySlug,
} from "@/lib/content";

interface EssayPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllEssays().map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) return {};
  return {
    title: essay.meta.title,
    description: essay.meta.description,
  };
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) notFound();

  const { meta, body } = essay;

  return (
    <main className="mx-auto max-w-2xl px-4 sm:px-6 pb-24">
      <article>
        <header className="pt-10 pb-8 sm:pt-14">
          <Link
            href="/essays"
            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.25em] text-brand hover:opacity-70 transition-opacity"
          >
            <span aria-hidden>←</span> Essays
          </Link>
          <time
            dateTime={meta.date}
            className="block text-xs uppercase tracking-[0.25em] text-foreground/55 mt-10 mb-5"
          >
            {formatEssayDate(meta.date)}
          </time>
          <h1 className="font-serif text-5xl sm:text-6xl leading-[1.0] tracking-tight">
            {meta.title}
          </h1>
          {meta.subtitle ? (
            <p className="font-serif italic text-2xl sm:text-3xl text-foreground/60 mt-5 leading-snug">
              {meta.subtitle}
            </p>
          ) : null}
        </header>

        <div className="pt-2 pb-8">
          <MDXRemote source={body} components={essayComponents} />
        </div>

        <footer className="pt-12 mt-12 border-t border-foreground/10">
          <Link
            href="/essays"
            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.25em] text-brand hover:opacity-70 transition-opacity"
          >
            <span aria-hidden>←</span> All essays
          </Link>
        </footer>
      </article>
    </main>
  );
}
