import { AdminEditor } from "@/components/admin-editor";
import { books } from "@/lib/books";
import type { Metadata } from "next";
export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default function AdminPage() {
  return <main className="container admin-page"><div className="admin-heading"><div><span className="eyebrow">LOCAL CONTENT MANAGEMENT</span><h1>مدیریت محتوا</h1><p>افزودن، ویرایش و انتشار درس‌های کتابخانه ML Theory</p></div><span className="admin-local">محیط محلی</span></div><AdminEditor books={books.map(({ slug, title, chapters }) => ({ slug, title, chapters }))} /></main>;
}
