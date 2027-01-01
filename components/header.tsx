 "use client";
import Link from "next/link";
import { Moon, Sun, Search } from "lucide-react";
import { useTheme } from "./theme-provider";

export function Header() {
  const { theme, toggle } = useTheme();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="ML Theory home">ML <span>Theory</span><i>.</i></Link>
        <nav className="top-nav" aria-label="ناوبری اصلی">
          <Link href="/">خانه</Link>
          <Link href="/#library">کتابخانه</Link>
          <Link href="/references">منابع</Link>
        </nav>
        <div className="header-actions">
          <Link href="/#library" className="icon-button" aria-label="رفتن به کتابخانه"><Search size={17}/></Link>
          <button className="icon-button" onClick={toggle} aria-label="تغییر پوسته">{theme === "light" ? <Moon size={17}/> : <Sun size={17}/>}</button>
        </div>
      </div>
    </header>
  );
}
