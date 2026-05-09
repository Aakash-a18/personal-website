import { siteData } from "@/lib/site-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <div aria-hidden className="text-center text-brand text-sm mb-8 select-none">
          §
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-3 text-sm">
          <p className="text-foreground/55">
            <span className="text-foreground/40 mr-2">Find me at</span>
            {siteData.links.map((link, i) => {
              const external = link.href.startsWith("http");
              return (
                <span key={link.label}>
                  {i > 0 && (
                    <span className="text-foreground/25 mx-2" aria-hidden>
                      ·
                    </span>
                  )}
                  <a
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="hover:text-brand transition-colors"
                  >
                    {link.label}
                  </a>
                </span>
              );
            })}
          </p>
          <p className="text-xs text-foreground/40 tracking-wide">
            © {year} Aakash Agrawal
          </p>
        </div>
      </div>
    </footer>
  );
}
