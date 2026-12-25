import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonPlayer from "@/components/courses/CourseLesson";
import LoginGate from "@/components/speaking/LoginGate";
import { ALL_COURSES } from "@/lib/courses";
import { COURSE_LESSONS, findLesson, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string; buoi: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => COURSE_LESSONS.map((l) => ({ slug: l.course, buoi: l.slug }));
const find = async ({ params }: Props) => {
  const { slug, buoi } = await params;
  return COURSE_LESSONS.find((l) => l.course === slug && l.slug === buoi);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const l = await find(props);
  if (!l) return {};
  const c = ALL_COURSES.find((x) => x.slug === l.course)!;
  // Chỉ buổi vào học được ngay (module 1 của khóa đã mở) mới cho Google lập chỉ mục
  const index = c.open && c.modules[0].lessons.includes(l.title);
  return { ...pageMetadata({ title: l.title, description: l.goal, path: lessonHref(l), keywords: [l.title] }), ...(!index && { robots: { index: false, follow: true } }) };
}

export default async function Page(props: Props) {
  const lesson = await find(props);
  if (!lesson) notFound();
  const course = ALL_COURSES.find((c) => c.slug === lesson.course)!;
  const at = course.modules.findIndex((m) => m.lessons.includes(lesson.title));
  const titles = course.modules.flatMap((m) => m.lessons);
  const number = titles.indexOf(lesson.title) + 1;
  const next = findLesson(course.slug, titles[number]);
  const player = (
    <CourseLessonPlayer lesson={lesson} course={{ name: course.name, href: course.href }}
      place={`Module ${at + 1}: ${course.modules[at].name}, buổi ${number}`} next={next && { title: next.title, href: lessonHref(next) }} />
  );
  // Module đầu ai cũng học được, từ module 2 cần tài khoản miễn phí
  return at === 0 ? player : <LoginGate course={course.slug} what={`buổi “${lesson.title}”`} page>{player}</LoginGate>;
}
