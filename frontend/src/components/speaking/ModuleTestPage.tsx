import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { COURSES, moduleNo, type CourseId } from "@/lib/speaking/courses";
import { FINAL_LEVEL } from "@/lib/speaking/workBase";
import LearnFrame from "@/components/courses/LearnFrame";
import { outlineOf } from "@/lib/courseNav";
import ModuleTest from "./ModuleTest";
import LoginGate from "./LoginGate";

const testTitle = (id: CourseId, module: string) => module === FINAL_LEVEL ? "Thi cuối khóa, phần 2: nói" : `Kiểm tra nói Module ${moduleNo(id, Number(module))}: ${COURSES[id].levels[Number(module) - 1].name}`;

/** noindex: đề thi không phải nội dung để tìm kiếm */
export const testMetadata = (id: CourseId, module: string): Metadata => ({
  ...pageMetadata({
    title: testTitle(id, module),
    description: `${testTitle(id, module)}. Khóa ${COURSES[id].name}: đọc câu khó, trả lời, xử lý tình huống và tự nói.`,
    path: `${COURSES[id].path}/kiem-tra-noi/${module}`,
    keywords: ["kiểm tra nói tiếng anh"],
  }),
  robots: { index: false, follow: true },
});

export default function ModuleTestPage({ course: id, module }: { course: CourseId; module: string }) {
  const level = module === FINAL_LEVEL ? FINAL_LEVEL : Number(module);
  const slug = id === "work" ? "giao-tiep-nguoi-di-lam" : "giao-tiep-hoc-sinh";
  return (
    <LearnFrame outline={outlineOf(slug)}>
      <p className="text-muted mt-2 mb-6">Không có kịch bản. Bạn tự nói bằng câu của mình, khoảng 10 phút.</p>
      <LoginGate course={slug} what="bài kiểm tra"><ModuleTest course={id} level={level} /></LoginGate>
    </LearnFrame>
  );
}
