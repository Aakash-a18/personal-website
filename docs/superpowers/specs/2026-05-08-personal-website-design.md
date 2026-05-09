# Personal Website — Design Spec

**Owner:** Aakash Agrawal
**Date:** 2026-05-08
**Status:** Approved → Implementation

## Goal

A single-page personal website acting as a "home base" — a place to point people to that summarizes who Aakash is and where to find him online.

Not a business site, not a portfolio, not a blog. A confident editorial card.

## Audience

- Friends, peers, and anyone who Googles his name
- Future readers of his writing
- Future contacts from professional / law contexts

## Style Direction

**Editorial** — single column, magazine-inspired. Massive serif name dominates the first viewport. Generous whitespace and vertical rhythm between sections. Restraint over ornament.

### Visual tokens

| Token | Value |
|---|---|
| Background | Cream `#FAF7F2` (oklch ~0.975 0.005 80) |
| Foreground | Near-black `#1A1A1A` (oklch ~0.18 0 0) |
| Brand accent | Terracotta `#B23A3A` (oklch ~0.52 0.16 25) |
| Display font | Instrument Serif (Google Fonts), 400 |
| Body font | Inter (Google Fonts), 400/500 |
| Max content width | ~640px (`max-w-2xl`) |

The brand accent is used **sparingly**: only on section labels (`CURRENTLY`, `ELSEWHERE`) and link hover states. Restraint is what makes "bold & expressive" feel intentional.

## Page Structure

```
HERO          name on two lines, large serif. tagline beneath.
BIO           one short paragraph
CURRENTLY     small-caps accent label + 3 list items
ELSEWHERE     small-caps accent label + 3 link rows (GitHub, LinkedIn, Email)
```

Single column, `max-w-2xl`, centered. Sections separated by generous vertical space (`py-12` to `py-24`).

## Scroll Animations

Subtle fade-in + 16-20px vertical rise as elements enter the viewport. Respects `prefers-reduced-motion`.

| Element | Trigger | Detail |
|---|---|---|
| Hero name | Page load | Fade + rise, ~700ms ease-out |
| Hero tagline | Page load | Same, 150ms delay |
| Bio paragraph | In-view | Fade + rise, ~500ms |
| `CURRENTLY` label | In-view | Fade + rise |
| Currently items | In-view | Stagger, 80ms offset per item |
| `ELSEWHERE` label | In-view | Fade + rise |
| Elsewhere links | In-view | Stagger, 80ms offset per item |

Reveals are **once-only** (`viewport={{ once: true }}`) — they don't replay on scroll-up.

## Architecture

### File layout

```
app/
  page.tsx          composes the page sections
  layout.tsx        loads fonts, sets metadata, body theme
  globals.css       tailwind + theme tokens (cream, terracotta, fonts)
components/
  reveal.tsx        scroll-triggered fade+rise wrapper (client component)
  hero.tsx          giant name + tagline (client — page-load animation)
  bio.tsx           bio paragraph (uses Reveal)
  currently.tsx     CURRENTLY section (uses Reveal)
  elsewhere.tsx     ELSEWHERE section (uses Reveal)
  ui/               (shadcn components — initialized, not used in v1)
lib/
  site-data.ts      single source of truth for all content
  utils.ts          (shadcn cn helper)
```

### Single source of truth

All content lives in `lib/site-data.ts`. Updating the site = editing one file.

```ts
{
  name: "Aakash Agrawal",
  tagline: "<placeholder>",
  bio: "<short paragraph>",
  currently: ["item 1", "item 2", "item 3"],
  links: [
    { label: "GitHub", href: "https://github.com/Aakash-a18" },
    { label: "LinkedIn", href: "..." },
    { label: "Email", href: "mailto:..." },
  ],
}
```

### `<Reveal>` component contract

```tsx
<Reveal delay={0}>{children}</Reveal>
```

- Wraps children in a `motion.div` with fade + 20px rise.
- Triggers when 30% of the element is in view.
- Plays once.
- Returns plain `div` (no animation) when `prefers-reduced-motion: reduce`.
- Optional `delay` (seconds) for staggered reveals.

## Tech Stack

- **Next.js 16** (App Router, TypeScript, Turbopack default)
- **Tailwind CSS v4** (CSS-first config via `@theme inline`)
- **shadcn/ui** (initialized; only `Button` and `cn()` available in v1)
- **motion** (Framer Motion's rebrand) — `motion/react`
- **next/font/google** — Instrument Serif + Inter
- **Vercel** for deployment (free tier, static)

## Out of Scope (v1)

- Project gallery / portfolio cards
- Dark mode (single page, single mood)
- Blog or any dynamic content
- Analytics (can add Vercel Analytics in 2 lines later)
- Custom domain (use vercel.app subdomain initially)
- SEO beyond basic title + description

## Success Criteria

- Page loads in under 1s on a fast connection (static site, ~minimal JS)
- Lighthouse perf score 95+
- Scroll animations don't cause layout shift
- Mobile rendering is correct at 375px width with no horizontal scroll
- Everything updateable from `site-data.ts`
- Reduced-motion users get an instant render
