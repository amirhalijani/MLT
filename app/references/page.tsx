import Link from "next/link";
import { books } from "@/lib/books";

export default function ReferencesPage() {
  return <main className="container references-page">
    <div className="breadcrumbs"><Link href="/">کتابخانه</Link><span>/</span><span>منابع</span></div>
    <span className="eyebrow">BIBLIOGRAPHY</span><h1>منابع</h1>
    <p className="references-lead">فهرست کتاب‌های مبنای محتوای آموزشی ML Theory.</p>
    <div className="reference-list">{books.map(book => <Link href={`/books/${book.slug}`} key={book.slug} className="reference-item"><span>{book.number}</span><div><h2>{book.title}</h2><p>{book.authors}</p></div><small>{book.chapters.length} مبحث</small></Link>)}</div>
  </main>;
}
