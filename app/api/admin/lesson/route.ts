import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { books } from "@/lib/books";
import { slugify } from "@/lib/content";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
function allowed(req: NextRequest) {
  if (process.env.NODE_ENV === "production") return false;
  const host = (req.headers.get("host") || "").split(":")[0].replace(/^\[|\]$/g, "");
  const ok = ["localhost", "127.0.0.1", "::1"].includes(host);
  const origin = req.headers.get("origin");
  if (!ok) return false;
  if (origin) { try { if (new URL(origin).hostname !== host) return false; } catch { return false; } }
  return true;
}
function lessonFile(book: string, chapter: string) {
  const b = books.find(x => x.slug === book);
  if (!b || !b.chapters.some(x => slugify(x) === chapter)) return null;
  return path.join(process.cwd(), "content", book, `${chapter}.mdx`);
}
const denied = () => NextResponse.json({ error: "پنل مدیریت فقط در اجرای محلی و توسعه در دسترس است." }, { status: 403 });
export async function GET(req: NextRequest) {
  if (!allowed(req)) return denied();
  const file = lessonFile(req.nextUrl.searchParams.get("book") || "", req.nextUrl.searchParams.get("chapter") || "");
  if (!file) return NextResponse.json({ error: "کتاب یا فصل معتبر نیست." }, { status: 400 });
  try { return NextResponse.json({ content: await fs.readFile(file, "utf8"), status: "published" }); }
  catch {
    try { return NextResponse.json({ content: await fs.readFile(file.replace(/\.mdx$/, ".draft.mdx"), "utf8"), status: "draft" }); }
    catch { return NextResponse.json({ content: "", status: "empty" }); }
  }
}
export async function POST(req: NextRequest) {
  if (!allowed(req)) return denied();
  let body: { book?: string; chapter?: string; content?: string; status?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 }); }
  const file = lessonFile(body.book || "", body.chapter || "");
  if (!file) return NextResponse.json({ error: "کتاب یا فصل معتبر نیست." }, { status: 400 });
  if (typeof body.content !== "string" || body.content.length > 500000 || !["draft", "published"].includes(body.status || "")) return NextResponse.json({ error: "محتوا یا وضعیت ذخیره‌سازی نامعتبر است." }, { status: 400 });
  await fs.mkdir(path.dirname(file), { recursive: true });
  const target = body.status === "draft" ? file.replace(/\.mdx$/, ".draft.mdx") : file;
  try { await fs.copyFile(target, `${target}.bak`); } catch {}
  await fs.writeFile(target, body.content, "utf8");
  if (body.status === "published") await fs.rm(file.replace(/\.mdx$/, ".draft.mdx"), { force: true });
  return NextResponse.json({ ok: true, status: body.status, message: body.status === "draft" ? "پیش‌نویس ذخیره شد." : "درس منتشر شد." });
}
