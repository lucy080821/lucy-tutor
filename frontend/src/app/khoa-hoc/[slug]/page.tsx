import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseContent from "@/components/courses/CourseContent";
import CourseHero from "@/components/courses/CourseHero";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { OUTLINED, lessonCount } from "@/lib/courses";
import { outlineOf } from "@/lib/courseNav";
import { COURSE_LESSONS, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";

// Đề cương các khóa học theo buổi. 3 khóa nói có trang riêng (course.href) nên không nằm ở đây.
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => OUTLINED.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = OUTLINED.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    ...pageMetadata({ title: `Khóa ${c.name}`, description: `${c.desc} Đề cương ${lessonCount(c)} buổi của khóa ${c.name}.`, path: c.href, keywords: [`khóa học ${c.name}`] }),
    ...(!c.open && { robots: { index: false, follow: true } }), // chưa đủ bài thì chưa cho Google lập chỉ mục
  };
}


export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = OUTLINED.find((x) => x.slug === slug);
  if (!c) notFound();
  const trial = COURSE_LESSONS.find((l) => l.course === c.slug);
  return (
    <div className="bg-background">
      <BreadcrumbJsonLd items={[{ name: "Khóa học", href: "/khoa-hoc" }, { name: c.name, href: c.href }]} />
      <CourseHero course={c}>
        {trial ? <Link href={lessonHref(trial)} className="btn-outline min-h-[46px]">Học buổi 1</Link> : <span className="rounded-full bg-highlight text-foreground font-bold px-4 py-1.5">Sắp mở</span>}
        {c.meanwhile && <Link href={c.meanwhile.href} className="min-h-11 inline-flex items-center font-bold underline underline-offset-4">{c.meanwhile.label}</Link>}
      </CourseHero>
      <CourseContent outline={outlineOf(c.slug)} />
    </div>
  );
}
