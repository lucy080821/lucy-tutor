import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LessonPlayer from "@/components/speaking/LessonPlayer";
import { LESSON_MINUTES, SELF_MINUTES } from "@/lib/speaking/lessons";
import { COURSES, type CourseId } from "@/lib/speaking/courses";
import type { Photo } from "@/lib/photos";

export function lessonMetadata(id: CourseId, slug: string, image: Photo): Metadata {
  const course = COURSES[id];
  const l = course.lessons.find((x) => x.slug === slug);
  if (!l) return {};
  return pageMetadata({
    title: id === "work" ? `${l.title} bằng tiếng Anh` : `${l.title} bằng tiếng Anh: từ vựng, hội thoại`,
    description: `Buổi luyện nói tiếng Anh "${l.en}". ${l.goal} Có hội thoại mẫu, nói với AI, tự học hoặc học với giáo viên.`,
    path: `${course.path}/${l.slug}`, image,
    keywords: [`${l.title.toLowerCase()} bằng tiếng anh`, course.name.toLowerCase(), "hội thoại tiếng anh", l.en],
  });
}

/** Trang 1 buổi học, dùng chung cho mọi khóa giao tiếp. */
export default function LessonPage({ course: id, slug }: { course: CourseId; slug: string }) {
  const course = COURSES[id];
  const { lessons, levels } = course;
  const i = lessons.findIndex((l) => l.slug === slug);
  const l = lessons[i];
  if (!l) notFound();
  // Buổi cuối module → bài kiểm tra nói của module
  const next = lessons[i + 1]?.level === l.level ? lessons[i + 1] : { slug: `kiem-tra-noi/${l.level}`, title: `Kiểm tra nói Module ${l.level}` };
  const path = `${course.path}/${l.slug}`;

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={[{ name: course.name, href: course.path }, { name: l.title, href: path }]} />
      <header className="bg-primary-soft border-b border-line">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-primary">Trang chủ</Link> / <Link href={course.path} className="hover:text-primary">{course.name}</Link> / <span aria-current="page" className="text-foreground">{l.title}</span>
          </nav>
          <h1 className="ui-page-title mt-2">{l.title} <span className="font-bold text-foreground" lang="en">– {l.en}</span></h1>
          <p className="ui-page-subtitle mt-1">Module {l.level}: {levels[l.level - 1].name} · Buổi {i + 1}/{lessons.length} · Tự học {SELF_MINUTES} phút hoặc học với giáo viên {LESSON_MINUTES} phút</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <LessonPlayer key={l.slug} course={id} lesson={l} next={{ slug: next.slug, title: next.title }} />

        {/* Nội dung buổi học render sẵn trong HTML: đọc được khi không bật JS và để Google hiểu trang */}
        <details className="mt-12 lg:ml-[19.5rem] ui-card px-5 py-1">
          <summary className="py-4 cursor-pointer"><h2 className="inline font-bold text-primary text-lg">Xem nhanh toàn bộ nội dung buổi học</h2></summary>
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
