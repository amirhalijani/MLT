import fs from "node:fs/promises";
import path from "node:path";
import { books } from "./books";

export function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
export function getChapter(bookSlug: string, chapterSlug: string) {
  const book = books.find((item) => item.slug === bookSlug);
  if (!book) return null;
  const index = book.chapters.findIndex((chapter) => slugify(chapter) === chapterSlug);
  if (index < 0) return null;
  return { book, chapter: book.chapters[index], index, slug: chapterSlug };
}
export async function readLesson(bookSlug: string, chapterSlug: string) {
  const file = path.join(process.cwd(), "content", bookSlug, `${chapterSlug}.mdx`);
  try { return await fs.readFile(file, "utf8"); }
  catch { return null; }
}
export function getHeadings(source: string) {
  return source.split("\n").flatMap((line) => {
    const match = line.match(/^(##|###)\s+(.+)$/);
    if (!match) return [];
    const title = match[2].replace(/[*_`]/g, "").trim();
    return [{ title, id: slugify(title), level: match[1].length }];
  });
}
