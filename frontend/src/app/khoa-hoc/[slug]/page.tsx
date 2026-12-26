import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseHero from "@/components/courses/CourseHero";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { OUTLINED, lessonCount } from "@/lib/courses";
import { ALL_EXAMS, examHref } from "@/lib/courseExams";
import { MODE_NAME } from "@/lib/courseExams/types";
import ModuleTestRow from "@/components/courses/ModuleTestRow";
import { COURSE_LESSONS, findLesson, findModuleTest, lessonHref } from "@/lib/courseLessons";
import { STEPS, moduleTestId } from "@/lib/courseLessons/build";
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
  const own = ALL_EXAMS.filter((e) => e.course === c.slug);
  const exams = own.filter((e) => e.mode.startsWith("thi-"));
  // Bài kiểm tra cuối phần: "Task 1" ↔ task-1
  const partTest = (part?: string) => own.find((e) => part && e.mode === part.toLowerCase().replace(" ", "-"));
  const have = c.slugs?.length ?? 0;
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
          <p className="mt-2 text-muted">Module 1 học ngay, không cần tài khoản. Từ module 2 chỉ cần đăng nhập bằng email, miễn phí.{!c.open && ` Đã có ${have} buổi, các buổi còn lại đang được soạn.`}</p>
          {c.modules.map((m, i) => (
            <Fragment key={m.name}>
            {m.part && m.part !== c.modules[i - 1]?.part && <h3 className="ui-serif mt-8 text-[1.7rem]">{m.part}</h3>}
            <details open={i === 0} className="group mt-3.5 rounded-2xl bg-white">
              <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span>
                  <h4 className="ui-serif text-[1.4rem]">Module {i + 1}: {m.name}</h4>
                  <span className="text-muted">{m.note}, {m.lessons.length} buổi{findModuleTest(c.slug, i + 1) && " và bài kiểm tra"}</span>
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
              {findModuleTest(c.slug, i + 1) && <ModuleTestRow id={moduleTestId(c.slug, i + 1)} href={lessonHref(findModuleTest(c.slug, i + 1)!)} band={c.slug === "ielts-writing"} />}
            </details>
            {m.part !== c.modules[i + 1]?.part && partTest(m.part) && (
              <Link href={examHref(partTest(m.part)!)} className="mt-3.5 min-h-14 rounded-2xl border border-primary px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-x-5 text-primary hover:bg-primary-soft">
                <b>{MODE_NAME[partTest(m.part)!.mode]}</b><span>{partTest(m.part)!.minutes} phút, AI chấm</span>
              </Link>
            )}
            </Fragment>
          ))}
          {exams.length > 0 && (
            <>
              <h3 className="ui-serif mt-8 text-[1.7rem]">Đề đủ cuối khóa</h3>
              <ul className="mt-3.5 grid sm:grid-cols-2 gap-3.5">
                {exams.map((e) => (
                  <li key={e.mode} className="rounded-2xl bg-white p-5 sm:p-6 flex flex-col items-start">
                    <h4 className="ui-serif text-[1.4rem]">{MODE_NAME[e.mode]}</h4>
                    <p className="mt-1 mb-4 text-muted">{e.minutes} phút. {e.mode === "thi-thu" ? "Tạm dừng được, có gợi ý." : "Đúng giờ, không gợi ý, nộp xong mới có band."}</p>
                    <Link href={examHref(e)} className={`${e.mode === "thi-thu" ? "btn-outline" : "btn-primary"} mt-auto min-h-11`}>Vào {MODE_NAME[e.mode].toLowerCase()}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
        <aside aria-labelledby="mot-buoi" className="lg:sticky lg:top-24">
          <h2 id="mot-buoi" className="ui-serif text-3xl">Một buổi học {STEPS.reduce((t, [, , m]) => t + m, 0)} phút</h2>
          <ul className="mt-4 space-y-3">
            {STEPS.map(([, name, minutes]) => (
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
