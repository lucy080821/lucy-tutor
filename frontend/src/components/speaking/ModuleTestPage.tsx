import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { COURSES, type CourseId } from "@/lib/speaking/courses";
import { CourseFrame } from "./SpeakingPath";
import ModuleTest from "./ModuleTest";
import LoginGate from "./LoginGate";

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
    <CourseFrame course={id} level={lv.id} current="Kiểm tra nói">
      <h1 className="learn-title">Kiểm tra nói Module {lv.id}: {lv.name}</h1>
      <p className="text-muted mt-2 mb-6">Không có kịch bản. Bạn tự nói bằng câu của mình, khoảng 10 phút.</p>
      <LoginGate course={id === "work" ? "giao-tiep-nguoi-di-lam" : "giao-tiep-hoc-sinh"} what="bài kiểm tra"><ModuleTest course={id} level={lv.id} /></LoginGate>
    </CourseFrame>
  );
}
