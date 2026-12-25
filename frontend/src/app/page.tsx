import type { CSSProperties } from "react";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { ALL_COURSES, courseStatus } from "@/lib/courses";
import { PHOTOS } from "@/lib/photos";
import s from "./home.module.css";

// Trang chủ 1 màn hình (server component, không state). Nội dung dài (công cụ, hỏi đáp, liên hệ) nằm ở /khoa-hoc.
const BUBBLES: [string, number, number, number][] = [ // chữ, x%, y%, góc nghiêng
  ["Hello!", 27, 31, -9],
  ["/həˈləʊ/", 37.5, 16, -6],
  ["Nice to meet you!", 51, 9, 0],
  ["/miːt/", 64, 16, 6],
  ["You too!", 73.5, 30, 9],
];

export default function Home() {
  const { pronunciation: left, placement: right } = PHOTOS;
  return (
    <div className={s.home}>
      <JsonLd />
      <section className={s.stage} aria-labelledby="hero-title">
        <img src={left.src} alt="Học viên khum tay nói to một câu tiếng Anh" width={left.width} height={left.height} fetchPriority="high" className={`${s.man} ${s.left}`} />
        <img src={right.src} alt="Học viên mỉm cười, đưa tay đáp lại" width={right.width} height={right.height} fetchPriority="high" className={`${s.man} ${s.right}`} />
        <div className={`${s.arc} ui-serif`} aria-hidden="true">
          {BUBBLES.map(([text, x, y, a], i) => (
            <span key={text} style={{ "--x": `${x}%`, "--y": `${y}%`, "--a": `${a}deg`, "--i": i } as CSSProperties}>{text}</span>
          ))}
        </div>
        <h1 id="hero-title" className="ui-serif text-foreground">Cất tiếng nói.<br />Tiếng Anh bắt đầu từ đây.</h1>
        <p className="max-w-[29em] mt-3 mb-3 md:mt-5 md:mb-6 text-[17px] md:text-lg text-muted">
          Học tiếng Anh online theo khóa: giao tiếp, phát âm và IELTS 4 kỹ năng. Hai khóa giao tiếp đã mở, học ngay không cần tài khoản.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <Link href="/kiem-tra-trinh-do-tieng-anh" className="btn-primary min-h-[46px]">Kiểm tra đầu vào</Link>
          <Link href="/khoa-hoc" className="min-h-11 inline-flex items-center font-bold text-primary underline underline-offset-4">Xem khóa học</Link>
        </div>
      </section>
      <nav aria-label="Các khóa học" className={s.strip}>
        <ul className="max-w-[1240px] mx-auto px-2">
          {ALL_COURSES.map((c) => (
            <li key={c.slug}>
              <Link href={c.href} className="block px-3.5 py-3 md:py-4 whitespace-nowrap hover:bg-background hover:text-primary">
                <span className="ui-serif block text-xl">{c.short}</span>
                <span className="block text-[15px] text-muted">{courseStatus(c)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
