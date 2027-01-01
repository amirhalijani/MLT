import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { ArrowLeft, ArrowRight, BookOpen, ListTree } from "lucide-react";
import { books } from "@/lib/books";
import { getChapter, getHeadings, readLesson, slugify } from "@/lib/content";
import { lessonComponents } from "@/components/lesson-mdx";

export function generateStaticParams() {
  return books.flatMap((book) => book.chapters.map((chapter) => ({
    slug: book.slug, chapter: slugify(chapter),
  })));
}
export default async function LessonPage({ params }: { params: Promise<{ slug: string; chapter: string }> }) {
  const { slug, chapter: chapterSlug } = await params;
  const entry = getChapter(slug, chapterSlug);
  if (!entry) notFound();
  const { book, chapter, index } = entry;
  const source = await readLesson(slug, chapterSlug);
  const headings = source ? getHeadings(source) : [];
  const compiled = source ? await compileMDX({
    source,
    components: lessonComponents,
    options: { mdxOptions: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] } },
  }) : null;
  const previous = index > 0 ? book.chapters[index - 1] : null;
  const next = index < book.chapters.length - 1 ? book.chapters[index + 1] : null;
  return <main className="container lesson-page">
    <div className="breadcrumbs"><Link href="/">کتابخانه</Link><span>/</span><Link href={`/books/${book.slug}`}>{book.title}</Link><span>/</span><span>{chapter}</span></div>
    <header className="lesson-header">
      <span className="eyebrow">BOOK {book.number} · CHAPTER {String(index + 1).padStart(2, "0")}</span>
      <h1>{chapter}</h1><p>{book.title} <span>—</span> {book.authors}</p>
    </header>
    <div className="lesson-layout">
      <aside className="lesson-sidebar">
        <div className="aside-title"><ListTree size={16}/> در این درس</div>
        {headings.length ? headings.map((h) => <a key={h.id} className={`toc-link toc-level-${h.level}`} href={`#${h.id}`}>{h.title}</a>) : <p className="toc-empty">سرفصل‌های درس پس از تدوین محتوا نمایش داده می‌شوند.</p>}
        <Link className="back-book" href={`/books/${book.slug}`}><BookOpen size={15}/> فهرست کتاب</Link>
      </aside>
      <article className="lesson-article">
        {compiled ? <div className="prose-content">{compiled.content}</div> : <div className="lesson-empty">
          <span className="empty-mark">∑</span><h2>محتوای این درس هنوز تدوین نشده است.</h2>
          <p>ساختار صفحه، مسیر ناوبری و قالب علمی آماده است. پس از بررسی نسخه دقیق منبع، توضیحات، فرمول‌ها، قضایا، اثبات‌ها و ارجاعات در این بخش قرار می‌گیرند.</p>
          <div className="empty-meta"><span>قالب درس آماده</span><span>در انتظار محتوای مستند</span></div>
        </div>}
        <nav className="lesson-pagination">
          {previous ? <Link href={`/books/${slug}/${slugify(previous)}`}><ArrowRight size={16}/><span><small>درس قبلی</small>{previous}</span></Link> : <span/>}
          {next ? <Link href={`/books/${slug}/${slugify(next)}`}><span><small>درس بعدی</small>{next}</span><ArrowLeft size={16}/></Link> : <span/>}
        </nav>
      </article>
    </div>
  </main>;
}
