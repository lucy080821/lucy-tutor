import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonPlayer from "@/components/courses/CourseLesson";
import LoginGate from "@/components/speaking/LoginGate";
import { ALL_COURSES } from "@/lib/courses";
import { COURSE_LESSONS, findLesson, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";
import { WORK_FINAL, WORK_SLUG, baseHref, basePlace } from "@/lib/speaking/workBase";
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
    const { place, next } = basePlace(lesson.slug);
    const after = next ? { title: next.title, href: baseHref(next.slug) }
      : lesson.slug === WORK_FINAL.slug ? { title: "Thi cuối khóa, phần 2: nói", href: `${WORK_PATH}/kiem-tra-noi/cuoi-khoa` }
        : { title: WORK_LESSONS[0].title, href: `${WORK_PATH}/${WORK_LESSONS[0].slug}` };
    return (
      <LoginGate course={WORK_SLUG} what={`${lesson.steps.length === 2 ? "bài" : "buổi"} “${lesson.title}”`} page>
        <CourseLessonPlayer key={lesson.slug} lesson={lesson} course={{ name: course.name, href: course.href }} place={place} next={after} />
      </LoginGate>
    );
  }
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
