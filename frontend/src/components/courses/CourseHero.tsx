import type { ReactNode } from "react";
import Link from "next/link";
import type { Course } from "@/lib/courses";

/** Banner navy đầu trang 1 khóa học (khóa đang mở lẫn khóa sắp mở). */
export default function CourseHero({ course, title = course.name, subtitle = course.desc, children }: {
  course: Course; title?: string; subtitle?: string; children?: ReactNode;
}) {
  return (
    <section className="bg-primary text-white">
      <div className="max-w-[1240px] mx-auto px-5 py-7 md:py-9 grid lg:grid-cols-[1.25fr_1fr] gap-7 lg:gap-14 items-center">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-white/80">
            <Link href="/khoa-hoc" className="inline-flex min-h-11 items-center hover:underline">Khóa học</Link>
            <span aria-hidden="true"> / </span><span aria-current="page">{course.name}</span>
          </nav>
          <h1 className="ui-serif text-[2.1rem] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          <p className="mt-4 text-lg text-white/85 max-w-[34em]">{subtitle}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">{children}</div>
        </div>
        <img src={course.thumb} alt={course.alt} width={960} height={540} fetchPriority="high" className="w-full aspect-video object-cover rounded-2xl" />
      </div>
    </section>
  );
}
