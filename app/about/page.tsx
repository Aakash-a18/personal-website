import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";
import { Bio } from "@/components/bio";
import { Currently } from "@/components/currently";

export const metadata: Metadata = {
  title: "About",
  description: "About Aakash Agrawal.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader title="About." />
      <Bio />
      <Currently />
    </main>
  );
}
