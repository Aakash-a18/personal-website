"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/lib/site-data";

const navItems = [
  { href: "/essays", label: "Essays" },
  { href: "/projects", label: "Projects" },
  { href: "/notes", label: "Notes" },
  { href: "/resume", label: "Resume" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className={isHome ? "" : "border-b border-foreground/10"}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={isHome ? undefined : "Home"}
          className={`text-[0.7rem] uppercase tracking-[0.25em] font-medium transition-colors hover:text-brand ${
            isHome ? "invisible pointer-events-none" : ""
          }`}
        >
          {siteData.wordmark}
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 sm:gap-x-6 text-sm">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors ${
                  active ? "text-brand" : "text-foreground/75 hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
