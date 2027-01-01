import Link from "next/link";
import { ArrowLeft, LibraryBig } from "lucide-react";
import { books } from "@/lib/books";
import { BookCard } from "@/components/book-card";
import { SearchBox } from "@/components/search-box";

export default function HomePage() {
  return <main>
    <section className="home-intro container">
      <div className="intro-meta"><span className="meta-line"/><span>مرجع آموزشی و یادداشت‌های علمی</span></div>
      <h1>ML Theory</h1>
      <p className="intro-subtitle">مبانی نظری یادگیری ماشین، بهینه‌سازی، احتمال و آمار</p>
      <p className="intro-copy">مجموعه‌ای ساختاریافته از مطالب آموزشی فارسی، تنظیم‌شده بر اساس ترتیب مباحث منتخب از منابع دانشگاهی.</p>
      <br/>
      <p className="intro-copy">برای هر گونه پیام می‌تونید از طریق ایمیل ah.alijanii@gmail.com با من در ارتباط باشید.</p>
      <div className="intro-rule"><span>کتابخانه</span><span>۰۸ منبع · مجموعه مباحث منتخب</span></div>
    </section>
    <section id="library" className="library-section container">
      <div className="section-heading">
        <div><span className="eyebrow">LIBRARY / 2027</span><h2>کتاب‌ها و منابع</h2></div>
        <span className="section-index">01 — 08</span>
      </div>
      <SearchBox/>
      <div className="book-grid">{books.map(book => <BookCard key={book.slug} book={book}/>)}</div>
    </section>
    <section className="method-section">
      <div className="container method-inner">
        <div><span className="eyebrow">CONTENT STRUCTURE</span><h2>ساختار ارائه مطالب</h2></div>
        <div className="method-list">
          {["تعریف‌ها و مفاهیم پایه","قضایا و نتایج ریاضی","اثبات‌ها و استدلال‌ها","مثال‌ها و تفسیرها","ارجاع به منبع اصلی"].map((item, i) => <div className="method-row" key={item}><span>0{i+1}</span><p>{item}</p></div>)}
        </div>
      </div>
    </section>
    <section className="container source-note"><LibraryBig size={19}/><p>ترتیب مباحث هر کتاب مطابق فهرست تعیین‌شده برای همان منبع حفظ می‌شود. محتوای آموزشی به فارسی و با ارجاع به نسخه مورد استفاده از کتاب تدوین خواهد شد.</p><Link href="/references">مشاهده منابع <ArrowLeft size={15}/></Link></section>
  </main>;
}
