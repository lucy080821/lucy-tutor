import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseHero from "@/components/courses/CourseHero";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ALL_COURSES, lessonCount } from "@/lib/courses";
import { COURSE_LESSONS, findLesson, lessonHref } from "@/lib/courseLessons";
import { pageMetadata } from "@/lib/seo";

// Đề cương các khóa sắp mở. Khóa đang mở có trang riêng (course.href) nên không nằm ở đây.
type Props = { params: Promise<{ slug: string }> };
const UPCOMING = ALL_COURSES.filter((c) => !c.open);
export const dynamicParams = false;
export const generateStaticParams = () => UPCOMING.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = UPCOMING.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    ...pageMetadata({ title: `Khóa ${c.name}`, description: `${c.desc} Đề cương ${lessonCount(c)} buổi của khóa ${c.name}.`, path: c.href, keywords: [`khóa học ${c.name}`] }),
    robots: { index: false, follow: true }, // chưa có bài học để người tìm Google dùng được
  };
}

const STEPS: [string, number][] = [["Khởi động", 3], ["Bài giảng ngắn", 8], ["Luyện từng bước", 12], ["Làm bài có chấm", 12], ["Chữa bài", 3], ["Bài về nhà", 2]];

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = UPCOMING.find((x) => x.slug === slug);
  if (!c) notFound();
  const trial = COURSE_LESSONS.find((l) => l.course === c.slug);
  const starts = c.modules.map((_, i) => c.modules.slice(0, i).reduce((n, m) => n + m.lessons.length, 1));
  return (
    <div className="bg-background">
      <BreadcrumbJsonLd items={[{ name: "Khóa học", href: "/khoa-hoc" }, { name: c.name, href: c.href }]} />
      <CourseHero course={c}>
        {trial ? <Link href={lessonHref(trial)} className="btn-outline min-h-[46px]">Học buổi 1</Link> : <span className="rounded-full bg-highlight text-foreground font-bold px-4 py-1.5">Sắp mở</span>}
        {c.meanwhile && <Link href={c.meanwhile.href} className="min-h-11 inline-flex items-center font-bold underline underline-offset-4">{c.meanwhile.label}</Link>}
      </CourseHero>
      <div className="max-w-[1240px] mx-auto px-5 py-10 lg:py-12 grid lg:grid-cols-[1.9fr_1fr] gap-10 lg:gap-14 items-start">
        <section aria-labelledby="de-cuong" className="min-w-0">
          <h2 id="de-cuong" className="ui-serif text-3xl md:text-4xl">{c.modules.length} module, {lessonCount(c)} buổi</h2>
          <p className="mt-2 text-muted">{c.ready ? `${c.ready} buổi đầu học được ngay, không cần tài khoản. Các buổi còn lại đang được soạn.` : "Khóa đang được soạn."}</p>
          {c.modules.map((m, i) => (
            <details key={m.name} open={i === 0} className="group mt-3.5 rounded-2xl bg-white">
              <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span>
                  <h3 className="ui-serif text-[1.4rem]">Module {i + 1}: {m.name}</h3>
                  <span className="text-muted">{m.note}, {m.lessons.length} buổi</span>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-primary transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
              </summary>
              <ol start={starts[i]} className="border-t border-line px-5 sm:px-6 py-2 divide-y divide-line">
                {m.lessons.map((l, k) => {
                  const ready = findLesson(c.slug, l);
                  return (
                    <li key={l} className="flex items-center gap-4 py-1 min-h-12"><span className="w-6 shrink-0 text-muted">{starts[i] + k}</span>
                      {ready ? <Link href={lessonHref(ready)} className="flex-1 py-2 flex justify-between gap-4 font-bold text-primary hover:underline underline-offset-4">{l}<span>Học</span></Link> : l}</li>
                  );
                })}
              </ol>
            </details>
          ))}
        </section>
        <aside aria-labelledby="mot-buoi" className="lg:sticky lg:top-24">
          <h2 id="mot-buoi" className="ui-serif text-3xl">Một buổi học {STEPS.reduce((t, [, m]) => t + m, 0)} phút</h2>
          <ul className="mt-4 space-y-3">
            {STEPS.map(([name, minutes]) => (
              <li key={name} className="grid grid-cols-[5.2em_1fr] items-center gap-3">
                <span aria-hidden="true" className="block h-3 rounded-full bg-primary" style={{ width: `${(minutes / 12) * 100}%` }} />
                <span>{name}<span className="text-muted">, {minutes} phút</span></span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
