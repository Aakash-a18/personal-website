import type { Metadata } from "next";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/reveal";
import {
  getPublicRepos,
  getLanguageColor,
  formatRelativeDate,
} from "@/lib/github";

export const metadata: Metadata = {
  title: "Projects",
  description: "Public projects and experiments by Aakash Agrawal.",
};

export const revalidate = 3600;

export default async function ProjectsIndexPage() {
  const repos = await getPublicRepos();

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-16">
      <SectionHeader
        numeral="II"
        title="Projects."
        description="Public work on GitHub — things I'm building, breaking, and learning from."
      />

      <section className="py-8">
        {repos.length === 0 ? (
          <p className="font-serif text-xl text-foreground/55 italic">
            Couldn&apos;t reach GitHub right now. Try again in a moment, or
            visit{" "}
            <a
              href="https://github.com/Aakash-a18"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              github.com/Aakash-a18
            </a>
            .
          </p>
        ) : (
          <ol className="space-y-8 sm:space-y-10">
            {repos.map((repo, i) => {
              const numeral = String(i + 1).padStart(2, "0");
              return (
                <Reveal key={repo.name} delay={Math.min(i * 0.05, 0.4)}>
                  <li className="group relative border-t border-foreground/10 pt-6 transition-colors hover:border-brand/40">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-foreground/40 tracking-wider w-8 shrink-0 pt-1">
                        {numeral}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-3 flex-wrap">
                          <h2 className="font-serif text-3xl sm:text-4xl leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand group-hover:italic">
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="before:absolute before:inset-0 focus:outline-none focus-visible:underline"
                            >
                              {repo.name}
                            </a>
                          </h2>
                          <span
                            aria-hidden
                            className="text-foreground/30 text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
                          >
                            ↗
                          </span>
                        </div>

                        {repo.description ? (
                          <p className="mt-3 text-base text-foreground/65 leading-relaxed max-w-prose">
                            {repo.description}
                          </p>
                        ) : null}

                        {repo.topics && repo.topics.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {repo.topics.slice(0, 6).map((topic) => (
                              <span
                                key={topic}
                                className="text-[0.65rem] uppercase tracking-[0.15em] text-foreground/55 border border-foreground/15 rounded-full px-2.5 py-1"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        ) : null}

                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-foreground/55">
                          {repo.language ? (
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden
                                className="inline-block w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor: getLanguageColor(
                                    repo.language,
                                  ),
                                }}
                              />
                              {repo.language}
                            </span>
                          ) : null}
                          {repo.stargazers_count > 0 ? (
                            <span className="inline-flex items-center gap-1">
                              <span aria-hidden>★</span>
                              {repo.stargazers_count}
                            </span>
                          ) : null}
                          {repo.forks_count > 0 ? (
                            <span className="inline-flex items-center gap-1">
                              <span aria-hidden>⑂</span>
                              {repo.forks_count}
                            </span>
                          ) : null}
                          <span className="text-foreground/40">
                            updated {formatRelativeDate(repo.updated_at)}
                          </span>
                          {repo.homepage ? (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="relative z-10 text-brand hover:underline"
                            >
                              live ↗
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        )}
      </section>

      <section className="pt-8 mt-8 border-t border-foreground/10">
        <p className="text-sm text-foreground/55">
          See everything on{" "}
          <a
            href="https://github.com/Aakash-a18"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </section>
    </main>
  );
}
