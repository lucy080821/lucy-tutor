import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonPlayer from "@/components/courses/CourseLesson";
import { ALL_COURSES } from "@/lib/courses";
import { outlineOf } from "@/lib/courseNav";
import { COURSE_LESSONS, findLesson, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";
import { WORK_FINAL, WORK_SLUG, baseHref, baseNext } from "@/lib/speaking/workBase";
import { WORK_LESSONS, WORK_PATH } from "@/lib/speaking/work";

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
  const index = c.open && c.slug !== WORK_SLUG && c.modules[0].lessons.includes(l.title);
  return { ...pageMetadata({ title: l.title, description: l.goal, path: lessonHref(l), keywords: [l.title] }), ...(!index && { robots: { index: false, follow: true } }) };
}

export default async function Page(props: Props) {
  const lesson = await find(props);
  if (!lesson) notFound();
  const course = ALL_COURSES.find((c) => c.slug === lesson.course)!;
  if (course.slug === WORK_SLUG) {
    const next = baseNext(lesson.slug);
    const after = next ? { title: next.title, href: baseHref(next.slug) }
      : lesson.slug === WORK_FINAL.slug ? { title: "Thi cuối khóa, phần 2: nói", href: `${WORK_PATH}/kiem-tra-noi/cuoi-khoa` }
        : { title: WORK_LESSONS[0].title, href: `${WORK_PATH}/${WORK_LESSONS[0].slug}` };
    return <CourseLessonPlayer key={lesson.slug} lesson={lesson} outline={outlineOf(course.slug)} next={after} />;
  }
  const titles = course.modules.flatMap((m) => m.lessons);
  const next = findLesson(course.slug, titles[titles.indexOf(lesson.title) + 1]);
  // Module đầu ai cũng học được, từ module 2 cần tài khoản miễn phí
  return <CourseLessonPlayer key={lesson.slug} lesson={lesson} outline={outlineOf(course.slug)} free={course.modules[0].lessons.includes(lesson.title)} next={next && { title: next.title, href: lessonHref(next) }} />;
}
