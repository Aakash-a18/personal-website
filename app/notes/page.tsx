import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short observations by Aakash Agrawal.",
};

export default function NotesIndexPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader
        numeral="III"
        title="Notes."
        description="Short observations, published often. A working notebook in public."
      />
      <section className="py-12">
        <p className="font-serif text-xl text-foreground/55 italic">
          No notes published yet.
        </p>
      </section>
    </main>
  );
}
