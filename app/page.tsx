import { Hero } from "@/components/hero";
import { Bio } from "@/components/bio";
import { Currently } from "@/components/currently";
import { Elsewhere } from "@/components/elsewhere";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-32">
      <Hero />
      <Bio />
      <Currently />
      <Elsewhere />
    </main>
  );
}
