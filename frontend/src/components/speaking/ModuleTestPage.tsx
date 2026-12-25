import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { COURSES, type CourseId } from "@/lib/speaking/courses";
import ModuleTest from "./ModuleTest";

/** noindex: đề thi không phải nội dung để tìm kiếm */
export const testMetadata = (id: CourseId, module: string): Metadata => ({
  ...pageMetadata({
    title: `Kiểm tra nói Module ${module}: ${COURSES[id].levels[Number(module) - 1].name}`,
    description: `Bài kiểm tra nói cuối Module ${module}, khóa ${COURSES[id].name}: đọc câu khó, trả lời, xử lý tình huống và tự nói.`,
    path: `${COURSES[id].path}/kiem-tra-noi/${module}`,
    keywords: ["kiểm tra nói tiếng anh"],
  }),
  robots: { index: false, follow: true },
});

export default function ModuleTestPage({ course: id, module }: { course: CourseId; module: string }) {
  const course = COURSES[id];
  const lv = course.levels[Number(module) - 1];
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary-soft border-b border-line">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-primary">Trang chủ</Link> / <Link href={course.path} className="hover:text-primary">{course.name}</Link> / <span aria-current="page" className="text-foreground">Kiểm tra nói</span>
          </nav>
          <h1 className="ui-page-title mt-2">Kiểm tra nói Module {lv.id}: {lv.name}</h1>
          <p className="ui-page-subtitle mt-1">Không có kịch bản. Bạn tự nói bằng câu của mình, khoảng 10 phút.</p>
        </div>
      </header>
      <div className="max-w-4xl mx-auto px-4 py-6"><ModuleTest course={id} level={lv.id} /></div>
    </div>
  );
}
