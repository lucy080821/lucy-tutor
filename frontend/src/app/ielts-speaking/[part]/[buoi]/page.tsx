import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonPlayer from "@/components/courses/CourseLesson";
import LoginGate from "@/components/speaking/LoginGate";
import { COURSE_LESSONS, lessonHref } from "@/lib/courseLessons";
import { IELTS, IELTS_MORE } from "@/lib/speaking/ielts";
import { pageMetadata } from "@/lib/seo";

// Buổi học Part 2 và 3; Part 1 có trang riêng ở part-1/[topic]
type Props = { params: Promise<{ part: string; buoi: string }> };
const OWN = COURSE_LESSONS.filter((l) => l.course === "ielts-speaking");
export const dynamicParams = false;
export const generateStaticParams = () => OWN.map((l) => { const [part, buoi] = l.slug.split("/"); return { part, buoi }; });
const find = async ({ params }: Props) => { const { part, buoi } = await params; return OWN.findIndex((l) => l.slug === `${part}/${buoi}`); };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const l = OWN[await find(props)];
  // Nội dung nằm sau đăng nhập nên không cho lập chỉ mục
  return l ? { ...pageMetadata({ title: l.title, description: l.goal, path: lessonHref(l), keywords: [l.title] }), robots: { index: false, follow: true } } : {};
}

export default async function Page(props: Props) {
  const i = await find(props), lesson = OWN[i];
  if (!lesson) notFound();
  const mod = IELTS_MORE.find((m) => m.lessons.some((l) => l.slug === lesson.slug))!;
  const sameModule = mod.lessons.some((l) => l.slug === OWN[i + 1]?.slug);
  const test = `part-${mod.part}-${IELTS_MORE.filter((m) => m.part === mod.part).indexOf(mod) + 1}`;
  return (
    <LoginGate course="ielts-speaking" what={`buổi “${lesson.title}”`} page>
      <CourseLessonPlayer lesson={lesson} course={{ name: IELTS.name, href: IELTS.path }}
        place={`Part ${mod.part}: ${mod.name}, buổi ${mod.lessons.findIndex((l) => l.slug === lesson.slug) + 1}/${mod.lessons.length}`}
        next={sameModule ? { title: OWN[i + 1].title, href: lessonHref(OWN[i + 1]) } : { title: "Kiểm tra cuối module", href: `${IELTS.path}/kiem-tra-noi/${test}` }} />
    </LoginGate>
  );
}
