import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, BookOpen, ListOrdered } from "lucide-react";
import { books, getBook } from "@/lib/books";
import { slugify } from "@/lib/content";

export function generateStaticParams() { return books.map(book => ({ slug: book.slug })); }

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();
  const idx = books.findIndex(b => b.slug === slug);
  const previous = books[idx - 1];
  const next = books[idx + 1];
  return <main className="container book-page">
    <div className="breadcrumbs"><Link href="/">کتابخانه</Link><span>/</span><span>{book.title}</span></div>
    <div className="book-page-head">
      <span className="eyebrow">BOOK {book.number} / {book.category.toUpperCase()}</span>
      <h1>{book.title}</h1>
      <p className="book-page-authors">{book.authors}</p>
      <p className="book-page-description">{book.description}</p>
    </div>
    <div className="chapter-layout">
      <aside className="chapter-aside"><div className="aside-title"><ListOrdered size={17}/> فهرست مباحث</div><span className="aside-caption">ترتیب مطابق فهرست مطالعه</span>{book.chapters.map((chapter, i) => <a key={chapter} href={`#chapter-${i+1}`} className="chapter-link"><span>{String(i+1).padStart(2,"0")}</span>{chapter}</a>)}</aside>
      <section className="chapter-main">
        <div className="chapter-main-heading"><div><span className="eyebrow">SELECTED CONTENT</span><h2>مباحث منتخب</h2></div><BookOpen size={23}/></div>
        <p className="chapter-intro">موضوعات زیر بر اساس ترتیب ارائه‌شده در برنامه مطالعه فهرست شده‌اند. محتوای هر مبحث پس از بررسی منبع اصلی در این بخش قرار می‌گیرد.</p>
        <div className="chapter-list">{book.chapters.map((chapter, i) => <Link href={`/books/${book.slug}/${slugify(chapter)}`} className="chapter-item" id={`chapter-${i+1}`} key={chapter}><span className="chapter-index">{String(i+1).padStart(2,"0")}</span><div><h3>{chapter}</h3><p>ورود به صفحه درس و محتوای آموزشی</p></div><span className="status-label">مشاهده درس ←</span></Link>)}</div>
        <div className="book-pagination">{previous ? <Link href={`/books/${previous.slug}`}><ArrowRight size={16}/><span><small>منبع قبلی</small>{previous.title}</span></Link> : <span/>}{next ? <Link href={`/books/${next.slug}`}><span><small>منبع بعدی</small>{next.title}</span><ArrowLeft size={16}/></Link> : <span/>}</div>
      </section>
    </div>
  </main>;
}
