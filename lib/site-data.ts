export const siteData = {
  name: "Aakash Agrawal",
  wordmark: "A. Agrawal",
  tagline: "Learn to build",
  intro:
    "A personal publication. Three sections — essays for arguments, projects for things I'm building, and notes for everything in between.",
  bio: "Builder, reader, and student of law. Running The House of Agrawal — a design and manufacturing studio — while preparing for the LSAT and writing along the way.",
  currently: [
    "Building The House of Agrawal, a design and manufacturing studio.",
    "Studying for the LSAT.",
    "Reading books, writing ideas.",
  ],
  links: [
    {
      label: "Resume",
      href: "/resume",
    },
    {
      label: "GitHub",
      href: "https://github.com/Aakash-a18",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aakash-agrawal-3a1430226/",
    },
    {
      label: "Email",
      href: "mailto:aakashagrawal0703@gmail.com",
    },
  ],
  sections: [
    {
      slug: "essays",
      numeral: "I",
      title: "Essays",
      description: "Long-form arguments, written occasionally.",
    },
    {
      slug: "projects",
      numeral: "II",
      title: "Projects",
      description: "Things I'm building. Public work on GitHub.",
    },
    {
      slug: "notes",
      numeral: "III",
      title: "Notes",
      description: "Short observations, published often.",
    },
  ],
} as const;
