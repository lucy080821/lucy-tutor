import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LessonPlayer from "@/components/speaking/LessonPlayer";
import { LESSON_MINUTES, SPEAKING_LESSONS, SPEAKING_LEVELS, SPEAKING_PATH, getSpeakingLesson } from "@/lib/speaking/lessons";
import { PHOTOS } from "@/lib/photos";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => SPEAKING_LESSONS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const l = getSpeakingLesson((await params).slug);
  if (!l) return {};
  return pageMetadata({
    title: `${l.title} bằng tiếng Anh: từ vựng, hội thoại`,
    description: `Bài luyện nói tiếng Anh "${l.en}". ${l.goal} Có từ vựng, mẫu câu, hội thoại mẫu, nói với AI và phiếu bài tập PDF.`,
    path: `${SPEAKING_PATH}/${l.slug}`, image: PHOTOS.pronunciation,
    keywords: [`${l.title.toLowerCase()} bằng tiếng anh`, "tiếng anh giao tiếp cho học sinh", "hội thoại tiếng anh", l.en],
  });
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const i = SPEAKING_LESSONS.findIndex((l) => l.slug === slug);
  const l = SPEAKING_LESSONS[i];
  if (!l) notFound();
  const next = SPEAKING_LESSONS[i + 1];
  const path = `${SPEAKING_PATH}/${l.slug}`;

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={[{ name: "Tiếng Anh giao tiếp cho học sinh", href: SPEAKING_PATH }, { name: l.title, href: path }]} />
      <header className="bg-primary-soft border-b border-line">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-primary">Trang chủ</Link> / <Link href={SPEAKING_PATH} className="hover:text-primary">Tiếng Anh giao tiếp</Link> / <span aria-current="page" className="text-foreground">{l.title}</span>
          </nav>
          <h1 className="ui-page-title mt-2">{l.title} <span className="font-bold text-foreground" lang="en">– {l.en}</span></h1>
          <p className="ui-page-subtitle mt-1">Cấp {l.level}: {SPEAKING_LEVELS[l.level - 1].name} · Bài {i + 1}/{SPEAKING_LESSONS.length} · {LESSON_MINUTES} phút</p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <LessonPlayer key={l.slug} lesson={l} next={next ? { slug: next.slug, title: next.title } : null} />

        {/* Nội dung bài render sẵn trong HTML: đọc được khi không bật JS và để Google hiểu trang */}
        <details className="mt-12 ui-card px-5 py-1">
          <summary className="py-4 cursor-pointer"><h2 className="inline font-bold text-primary text-lg">Xem nhanh toàn bộ nội dung bài</h2></summary>
          <div className="pb-5 space-y-6">
            <div className="overflow-x-auto">
              <table className="ui-table text-sm">
                <thead><tr><th>Từ vựng</th><th>Phiên âm</th><th>Nghĩa</th></tr></thead>
                <tbody>{l.vocab.map((v) => <tr key={v.en}><td><b lang="en">{v.en}</b></td><td className="text-muted">{v.ipa}</td><td>{v.vi}</td></tr>)}</tbody>
              </table>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Mẫu câu</h3>
              <ul className="mt-1 space-y-1">{l.patterns.map((p) => <li key={p.en}><b lang="en">{p.en}</b> <span className="text-muted">{p.vi}</span></li>)}</ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground">Hội thoại mẫu</h3>
              <p className="text-muted">{l.dialogue.scene}</p>
              <ul className="mt-1 space-y-1">{l.dialogue.lines.map((d, k) => <li key={k}><b className="text-primary">{d.s === "A" ? l.dialogue.a : l.dialogue.b}:</b> <span lang="en">{d.en}</span> <span className="text-muted">{d.vi}</span></li>)}</ul>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}
