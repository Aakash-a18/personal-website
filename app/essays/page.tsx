import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Essays",
  description: "Long-form arguments by Aakash Agrawal.",
};

export default function EssaysIndexPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader
        numeral="I"
        title="Essays."
        description="Long-form arguments, written occasionally. Coming soon."
      />
      <section className="py-12">
        <p className="font-serif text-xl text-foreground/55 italic">
          No essays published yet.
        </p>
      </section>
    </main>
  );
}
