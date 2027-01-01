import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";

const vazirmatn = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn", display: "swap" });
export const metadata: Metadata = {
  title: "ML Theory | مبانی نظری یادگیری ماشین",
  description: "یادداشت‌ها و مطالب آموزشی فارسی در نظریه یادگیری ماشین، بهینه‌سازی، احتمال و انتقال بهینه."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl" suppressHydrationWarning><body className={vazirmatn.variable}><ThemeProvider><Header/>{children}<footer className="site-footer"><div className="container footer-inner"><span>ML Theory</span><span>Machine Learning · Optimization · Probability · Statistics</span></div></footer></ThemeProvider></body></html>;
}
