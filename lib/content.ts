import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface EssayMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  subtitle?: string;
}

export interface NoteMeta {
  slug: string;
  title: string;
  date: string;
}

export interface Note extends NoteMeta {
  body: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content");

function readContentDir(type: "essays" | "notes"): string[] {
  const dir = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return String(value ?? "");
}

export function getAllEssays(): EssayMeta[] {
  const files = readContentDir("essays");

  return files
    .map((file) => {
      const source = fs.readFileSync(
        path.join(CONTENT_DIR, "essays", file),
        "utf-8",
      );
      const { data } = matter(source);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? "Untitled"),
        date: normalizeDate(data.date),
        description: String(data.description ?? ""),
        subtitle: data.subtitle ? String(data.subtitle) : undefined,
      } satisfies EssayMeta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getEssayBySlug(
  slug: string,
): { meta: EssayMeta; body: string } | null {
  const filePath = path.join(CONTENT_DIR, "essays", `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(source);

  return {
    meta: {
      slug,
      title: String(data.title ?? "Untitled"),
      date: normalizeDate(data.date),
      description: String(data.description ?? ""),
      subtitle: data.subtitle ? String(data.subtitle) : undefined,
    },
    body: content,
  };
}

export function getAllNotes(): Note[] {
  const files = readContentDir("notes");

  return files
    .map((file) => {
      const source = fs.readFileSync(
        path.join(CONTENT_DIR, "notes", file),
        "utf-8",
      );
      const { data, content } = matter(source);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? "Untitled"),
        date: normalizeDate(data.date),
        body: content,
      } satisfies Note;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
