 "use client";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { books } from "@/lib/books";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return books.flatMap(book => [
      ...(book.title.toLowerCase().includes(q) || book.authors.toLowerCase().includes(q) ? [{ label: book.title, detail: book.authors, href: `/books/${book.slug}` }] : []),
      ...book.chapters.filter(ch => ch.toLowerCase().includes(q)).map(ch => ({ label: ch, detail: book.title, href: `/books/${book.slug}` }))
    ]).slice(0, 7);
  }, [query]);
  return <div className="search-wrap">
    <div className="search-field"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="جست‌وجوی کتاب یا مبحث..." aria-label="جست‌وجو"/>{query && <button onClick={() => setQuery("")} aria-label="پاک کردن"><X size={15}/></button>}</div>
    {query && <div className="search-results">{results.length ? results.map((r, i) => <Link key={i} href={r.href} onClick={() => setQuery("")}><strong>{r.label}</strong><small>{r.detail}</small></Link>) : <p>نتیجه‌ای پیدا نشد.</p>}</div>}
  </div>;
}
