import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import LessonPlayer from "@/components/speaking/LessonPlayer";
import { outlineOf } from "@/lib/courseNav";
import { COURSES, moduleNo, type CourseId } from "@/lib/speaking/courses";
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
  const { lessons } = course;
  const i = lessons.findIndex((l) => l.slug === slug);
  const l = lessons[i];
  if (!l) notFound();
  // Buổi cuối module → bài kiểm tra nói của module
  const next = lessons[i + 1]?.level === l.level ? lessons[i + 1] : { slug: `kiem-tra-noi/${l.level}`, title: `Kiểm tra nói Module ${moduleNo(id, l.level)}` };
  const path = `${course.path}/${l.slug}`;

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: course.name, href: course.path }, { name: l.title, href: path }]} />
      <LessonPlayer key={l.slug} course={id} outline={outlineOf(id === "work" ? "giao-tiep-nguoi-di-lam" : "giao-tiep-hoc-sinh")} lesson={l} next={{ slug: next.slug, title: next.title }}>
        {/* Nội dung buổi học render sẵn trong HTML: đọc được khi không bật JS và để Google hiểu trang */}
        <details className="mt-10 ui-card px-5 py-1">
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
      </LessonPlayer>
    </>
  );
}
