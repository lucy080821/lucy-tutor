import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonPlayer from "@/components/courses/CourseLesson";
import LoginGate from "@/components/speaking/LoginGate";
import { ALL_COURSES } from "@/lib/courses";
import { COURSE_LESSONS, MODULE_TESTS, findLesson, findModuleTest, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";
import { WORK_FINAL, WORK_SLUG, baseHref, basePlace } from "@/lib/speaking/workBase";
import { WORK_LESSONS, WORK_PATH } from "@/lib/speaking/work";

type Props = { params: Promise<{ slug: string; buoi: string }> };
const ALL = [...COURSE_LESSONS, ...MODULE_TESTS];
export const dynamicParams = false;
export const generateStaticParams = () => ALL.map((l) => ({ slug: l.course, buoi: l.slug }));
const find = async ({ params }: Props) => {
  const { slug, buoi } = await params;
  return ALL.find((l) => l.course === slug && l.slug === buoi);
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
  // Thứ tự học: các buổi của module, bài kiểm tra cuối module, rồi module sau; hết khóa thì sang đề thi thử
  const path = course.modules.flatMap((m, i) => [...m.lessons.map((t) => ({ at: i, l: findLesson(course.slug, t) })), { at: i, l: findModuleTest(course.slug, i + 1) }]).filter((x) => x.l);
  const here = path.findIndex((x) => x.l === lesson), { at } = path[here], after = path[here + 1]?.l;
  const isTest = MODULE_TESTS.includes(lesson);
  const number = course.modules.flatMap((m) => m.lessons).indexOf(lesson.title) + 1;
  const player = (
    <CourseLessonPlayer key={lesson.slug} lesson={lesson} course={{ name: course.name, href: course.href }}
      place={`Module ${at + 1}: ${course.modules[at].name}${isTest ? "" : `, buổi ${number}`}`}
      next={after ? { title: after.title, href: lessonHref(after) } : isTest ? { title: "Thi thử đủ đề", href: `${course.href}/de-thi/thi-thu` } : undefined} />
  );
  // Module đầu ai cũng học được; từ module 2 và mọi bài kiểm tra cần tài khoản miễn phí
  return at === 0 && !isTest ? player : <LoginGate course={course.slug} what={isTest ? "bài kiểm tra cuối module" : `buổi “${lesson.title}”`} page>{player}</LoginGate>;
}
