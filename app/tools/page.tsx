import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Tools",
  description: "Interactive artifacts by Aakash Agrawal.",
};

export default function ToolsIndexPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader
        numeral="II"
        title="Tools."
        description="Interactive artifacts. Frameworks made usable. Coming soon."
      />
      <section className="py-12">
        <p className="font-serif text-xl text-foreground/55 italic">
          No tools published yet. Clarity ÷ Distance is on the way.
        </p>
      </section>
    </main>
  );
}
