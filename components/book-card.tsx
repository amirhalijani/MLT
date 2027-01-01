import Link from "next/link";
import { ArrowUpLeft, BookOpen } from "lucide-react";
import type { Book } from "@/lib/books";

export function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/books/${book.slug}`} className="book-card">
      <div className="book-card-top">
        <span className="book-number">{book.number}</span>
        <BookOpen size={18} strokeWidth={1.5}/>
      </div>
      <div className="book-card-body">
        <span className="eyebrow">{book.category}</span>
        <h3>{book.title}</h3>
        <p className="book-authors">{book.authors}</p>
        <p className="book-description">{book.description}</p>
      </div>
      <div className="book-card-bottom">
        <span>{book.chapters.length} مبحث انتخاب‌شده</span>
        <ArrowUpLeft size={17}/>
      </div>
    </Link>
  );
}
