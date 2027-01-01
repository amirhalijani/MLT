"use client";
import { useEffect, useMemo, useState } from "react";
import { Eye, FilePlus2, Save, Send, Code2 } from "lucide-react";
type BookOption = { slug: string; title: string; chapters: string[] };
export function AdminEditor({ books }: { books: BookOption[] }) {
  const [bookSlug, setBookSlug] = useState(books[0]?.slug || "");
  const book = books.find(x => x.slug === bookSlug) || books[0];
  const [chapterSlug, setChapterSlug] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("empty");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(false);
  const chapters = useMemo(() => book?.chapters.map(title => ({ title, slug: title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") })) || [], [book]);
  useEffect(() => { setChapterSlug(chapters[0]?.slug || ""); }, [bookSlug]);
  useEffect(() => {
    if (!bookSlug || !chapterSlug) return;
    let active = true;
    setMessage("در حال بارگذاری…");
    fetch(`/api/admin/lesson?book=${encodeURIComponent(bookSlug)}&chapter=${encodeURIComponent(chapterSlug)}`)
      .then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.error); return d; })
      .then(d => { if (active) { setContent(d.content); setStatus(d.status); setMessage(d.status === "empty" ? "برای این درس هنوز محتوایی ثبت نشده است." : "محتوا بارگذاری شد."); } })
      .catch(e => { if (active) setMessage(e.message || "خطا در بارگذاری محتوا"); });
    return () => { active = false; };
  }, [bookSlug, chapterSlug]);
  async function save(nextStatus: "draft" | "published") {
    setBusy(true); setMessage("");
    try {
      const r = await fetch("/api/admin/lesson", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ book: bookSlug, chapter: chapterSlug, content, status: nextStatus }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.error || "ذخیره‌سازی انجام نشد.");
      setStatus(nextStatus); setMessage(d.message);
    } catch (e) { setMessage(e instanceof Error ? e.message : "خطا در ذخیره‌سازی"); }
    finally { setBusy(false); }
  }
  function insert(text: string) {
    const area = document.getElementById("mdx-content") as HTMLTextAreaElement | null;
    const start = area?.selectionStart ?? content.length, end = area?.selectionEnd ?? content.length;
    setContent(content.slice(0, start) + text + content.slice(end));
  }
  return <section className="admin-editor">
    <div className="admin-selectors">
      <label>کتاب<select value={bookSlug} onChange={e => setBookSlug(e.target.value)}>{books.map(b => <option key={b.slug} value={b.slug}>{b.title}</option>)}</select></label>
      <label>فصل<select value={chapterSlug} onChange={e => setChapterSlug(e.target.value)}>{chapters.map(c => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select></label>
    </div>
    <div className="admin-toolbar"><div className="admin-tools">
      <button type="button" onClick={() => insert("\n$$\n\\text{فرمول ریاضی}\n$$\n")}><Code2 size={15}/> فرمول LaTeX</button>
      <button type="button" onClick={() => insert('\n<Definition title="تعریف">\nمتن تعریف\n</Definition>\n')}><FilePlus2 size={15}/> تعریف</button>
      <button type="button" onClick={() => insert('\n<Theorem title="قضیه">\nصورت قضیه\n</Theorem>\n')}><FilePlus2 size={15}/> قضیه</button>
      <button type="button" onClick={() => insert("\n<Proof>\nمتن اثبات\n</Proof>\n")}><FilePlus2 size={15}/> اثبات</button>
    </div><button className={preview ? "active" : ""} type="button" onClick={() => setPreview(!preview)}><Eye size={15}/>{preview ? "ویرایش متن" : "پیش‌نمایش متن"}</button></div>
    {preview ? <pre className="admin-preview" dir="auto">{content || "محتوایی برای پیش‌نمایش وجود ندارد."}</pre> : <textarea id="mdx-content" className="admin-textarea" spellCheck={false} dir="auto" value={content} onChange={e => setContent(e.target.value)} placeholder={"## عنوان بخش\n\nمتن آموزشی را اینجا بنویسید…\n\n$$\nf(x) = ...\n$$"} />}
    <div className="admin-footer"><span className="admin-status">{message} {status !== "empty" && <small>وضعیت: {status === "published" ? "منتشرشده" : "پیش‌نویس"}</small>}</span><div><button type="button" disabled={busy} onClick={() => save("draft")}><Save size={15}/> ذخیره پیش‌نویس</button><button className="publish-button" type="button" disabled={busy} onClick={() => save("published")}><Send size={15}/> انتشار درس</button></div></div>
    <p className="admin-hint">فایل‌ها در پوشه content ذخیره می‌شوند. نسخه قبلی هنگام ذخیره مجدد با پسوند <code>.bak</code> نگه داشته می‌شود. در حالت production این پنل غیرفعال است.</p>
  </section>;
}
