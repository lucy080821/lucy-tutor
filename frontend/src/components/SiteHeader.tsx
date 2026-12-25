"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { FREE_TOOLS } from "@/lib/freeTools";

const LEVEL_TEST = "/kiem-tra-trinh-do-tieng-anh";
const isCourse = (p: string) => p.startsWith("/khoa-hoc") || p.startsWith("/tieng-anh-giao-tiep-") || p.startsWith("/ielts-speaking");
// Khóa học và bài kiểm tra có chỗ riêng trên menu nên không lặp lại trong "Công cụ"
const TOOLS = [
  ...FREE_TOOLS.filter((t) => !isCourse(t.href) && t.href !== LEVEL_TEST).map((t) => ({ href: t.href, title: t.title })),
  { href: "/game-nong-trai-hoc-tieng-anh", title: "Nông Trại Qilin" },
  { href: "/blog", title: "Blog" },
];

/** Header toàn site. Giữ chiều cao h-14 md:h-16 vì nhiều trang tính chiều cao theo số này. */
export default function SiteHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => { menu.current?.removeAttribute("open"); }, [path]);
  useEffect(() => {
    const close = (e: Event) => {
      const el = menu.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") { el.open = false; el.querySelector("summary")?.focus(); }
      } else if (!el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, []);

  const item = "min-h-11 px-3 lg:px-4 inline-flex items-center rounded-full whitespace-nowrap hover:bg-primary-soft hover:text-primary";
  const link = (href: string, label: string, active: boolean, extra = "") => (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${item} ${extra} ${active ? "font-bold text-primary" : "text-foreground"}`}>{label}</Link>
  );

  return (
    <header className={`sticky top-0 z-50 bg-background border-b ${path === "/" ? "border-transparent" : "border-line"}`}>
      <div className="max-w-[1240px] mx-auto px-4 md:px-5 h-14 md:h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg md:text-xl text-foreground whitespace-nowrap">
          <img src="/logo.png" alt="" width={36} height={36} className="w-9 h-9 object-contain" />
          Lucy Tutor
        </Link>
        <nav aria-label="Menu chính" className="flex items-center text-[15px] md:text-base">
          {link("/khoa-hoc", "Khóa học", isCourse(path))}
          {link(LEVEL_TEST, "Kiểm tra đầu vào", path === LEVEL_TEST, "max-md:hidden")}
          <details ref={menu} className="md:relative">
            <summary className={`${item} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
              <span className="max-md:hidden">Công cụ</span><span className="md:hidden">Menu</span>
            </summary>
            <ul className="absolute top-full right-4 left-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[520px] max-h-[calc(100dvh-5rem)] overflow-y-auto grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-1 rounded-2xl bg-white p-3 shadow-card-hover border border-line">
              <li className="md:hidden"><Link href="/dashboard" className="block rounded-lg px-3 py-2.5 font-bold text-primary hover:bg-primary-soft">Khóa của tôi</Link></li>
              <li className="md:hidden"><Link href={LEVEL_TEST} className="block rounded-lg px-3 py-2.5 font-bold text-primary hover:bg-primary-soft">Kiểm tra đầu vào</Link></li>
              {TOOLS.map((t) => (
                <li key={t.href}><Link href={t.href} className="block rounded-lg px-3 py-2.5 hover:bg-primary-soft hover:text-primary">{t.title}</Link></li>
              ))}
            </ul>
          </details>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/dashboard" className="btn-outline max-md:hidden bg-transparent px-5">Khóa của tôi</Link>
        </div>
      </div>
    </header>
  );
}
