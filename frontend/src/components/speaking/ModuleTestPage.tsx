import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { COURSES, moduleNo, type CourseId } from "@/lib/speaking/courses";
import { TALKS } from "@/lib/speaking/talks";
import { FINAL_LEVEL } from "@/lib/speaking/workBase";
import { CourseFrame } from "./SpeakingPath";
import ModuleTest from "./ModuleTest";
import TalkExam from "./TalkExam";
import LoginGate from "./LoginGate";

const testTitle = (id: CourseId, module: string) => TALKS[`${id}-${module}`]?.title ?? (module === FINAL_LEVEL ? "Thi cuối khóa, phần 2: nói" : `Kiểm tra nói Module ${moduleNo(id, Number(module))}: ${COURSES[id].levels[Number(module) - 1].name}`);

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
  const level = module === FINAL_LEVEL ? FINAL_LEVEL : Number(module.replace("hoi-thoai-", ""));
  const talk = `${id}-${module}`;
  return (
    <CourseFrame course={id} level={level} current={level === FINAL_LEVEL ? "Thi cuối khóa" : TALKS[talk] ? "Hội thoại dài" : "Kiểm tra nói"}>
      <h1 className="learn-title">{testTitle(id, module)}</h1>
      <p className="text-muted mt-2 mb-6">Không có kịch bản. Bạn tự nói bằng câu của mình, khoảng {TALKS[talk] ? 15 : 10} phút.</p>
      <LoginGate course={id === "work" ? "giao-tiep-nguoi-di-lam" : "giao-tiep-hoc-sinh"} what="bài kiểm tra">{TALKS[talk] ? <TalkExam id={talk} /> : <ModuleTest course={id} level={level} />}</LoginGate>
    </CourseFrame>
  );
}
