import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Aakash Agrawal.",
};

const RESUME_PATH = "/resume.pdf";

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader
        title="Resume."
        description="A snapshot of what I've built, studied, and shipped. Read it here or take it with you."
      />

      <section className="py-6">
        <div className="flex flex-wrap gap-3">
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-background px-5 py-2.5 text-sm tracking-wide hover:opacity-90 transition-opacity"
          >
            Open in new tab
            <span aria-hidden>↗</span>
          </a>
          <a
            href={RESUME_PATH}
            download="Aakash-Agrawal-Resume.pdf"
            className="inline-flex items-center gap-2 border border-foreground/20 px-5 py-2.5 text-sm tracking-wide hover:border-brand hover:text-brand transition-colors"
          >
            Download PDF
            <span aria-hidden>↓</span>
          </a>
        </div>
      </section>

      <section className="py-6">
        <div className="relative w-full overflow-hidden border border-foreground/10 bg-foreground/[0.02]">
          <object
            data={`${RESUME_PATH}#view=FitH`}
            type="application/pdf"
            className="block w-full h-[80vh] min-h-[600px]"
            aria-label="Resume PDF preview"
          >
            <div className="p-8 text-center">
              <p className="font-serif text-xl text-foreground/65 mb-4">
                Inline preview isn&apos;t supported in this browser.
              </p>
              <p className="text-sm text-foreground/55">
                Use the buttons above to open or download the resume.
              </p>
            </div>
          </object>
        </div>
      </section>
    </main>
  );
}
