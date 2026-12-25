import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExamRunner from "@/components/courses/ExamRunner";
import LoginGate from "@/components/speaking/LoginGate";
import { ALL_COURSES } from "@/lib/courses";
import { COURSE_EXAMS, examHref } from "@/lib/courseExams";
import { MODE_NAME } from "@/lib/courseExams/types";
import { findLesson, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string; de: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => COURSE_EXAMS.map((e) => ({ slug: e.course, de: e.mode }));
const find = async ({ params }: Props) => {
  const { slug, de } = await params;
  const exam = COURSE_EXAMS.find((e) => e.course === slug && e.mode === de);
  return exam && { exam, course: ALL_COURSES.find((c) => c.slug === slug)! };
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const x = await find(props);
  if (!x) return {};
  const title = `${MODE_NAME[x.exam.mode]} ${x.course.name}`;
  return { ...pageMetadata({ title, description: `${title}: đề đủ, ${x.exam.minutes} phút, có band ước tính và chữa từng câu.`, path: examHref(x.exam), keywords: [title] }), robots: { index: false, follow: true } };
}

export default async function Page(props: Props) {
  const x = await find(props);
  if (!x) notFound();
  // Dạng câu nào sai thì dẫn về buổi đầu của module luyện dạng đó
  const links = Object.fromEntries(x.course.modules.flatMap((m) => { const l = findLesson(x.course.slug, m.lessons[0]); return l ? [[m.name, lessonHref(l)]] : []; }));
  return (
    <LoginGate what={`đề ${MODE_NAME[x.exam.mode].toLowerCase()} ${x.course.name}`} page>
      <ExamRunner exam={x.exam} course={{ name: x.course.name, href: x.course.href }} links={links} />
    </LoginGate>
  );
}
