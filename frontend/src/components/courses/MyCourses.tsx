"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ALL_COURSES, OUTLINED, type Course } from "@/lib/courses";
import { STEPS } from "@/lib/courseLessons/build";
import { COURSES } from "@/lib/speaking/courses";
import { IELTS, IELTS_MORE } from "@/lib/speaking/ielts";
import { useSpeakingProgress, useStepProgress } from "@/components/speaking/kit";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Open = { path: string; /** Gốc của đường dẫn bài, mặc định là path */ base?: string; lessons: { slug: string; title: string; level: number; /** Bước riêng của bài, mặc định theo khóa */ steps?: Step[] }[]; steps: Step[] };
type Step = { id: string; name: string };
const SIX: Step[] = STEPS.map(([id, name]) => ({ id, name }));
// Khóa theo buổi: tiến độ ghi theo "<khóa>/<buổi>", đường dẫn trang cũng vậy nên gốc là /khoa-hoc
const OUTLINE: Open[] = OUTLINED.map((c) => {
  const titles = c.modules.flatMap((m, level) => m.lessons.map((title) => ({ title, level })));
  return { path: c.href, base: "/khoa-hoc", lessons: (c.slugs ?? []).map((s, i) => ({ slug: `${c.slug}/${s}`, ...titles[i] })), steps: SIX };
});
const OPEN: Open[] = [...OUTLINE, ...Object.values(COURSES), { ...IELTS, lessons: [...IELTS.lessons, ...IELTS_MORE.flatMap((m, i) => m.lessons.map((l) => ({ ...l, level: 7 + i, steps: SIX })))] }];
const byHref = (href: string): Course => ALL_COURSES.find((c) => c.href === href)!;

/** Đầu dashboard: học tiếp buổi đang dở, tiến độ các khóa, việc hôm nay. */
export default function MyCourses({ userId }: { userId: string }) {
  const [doneMap] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [due, setDue] = useState<number | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${API}/api/srs/stats/${userId}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (typeof d?.dueTodayCount === "number") setDue(d.dueTodayCount); })
      .catch(() => { /* không có số thì ẩn dòng ôn từ */ });
    return () => ctrl.abort();
  }, [userId]);

  const rows = OPEN.map((c) => {
    const stepsOf = (slug: string) => c.lessons.find((l) => l.slug === slug)?.steps ?? c.steps;
    const done = (slug: string) => !!doneMap[slug] || stepsOf(slug).every((s) => stepDone(slug, s.id));
    const next = c.lessons.find((l) => !done(l.slug));
    const step = next && stepsOf(next.slug).find((s) => !stepDone(next.slug, s.id));
    return {
      path: c.path, info: byHref(c.path), lessons: c.lessons, next, step, done,
      count: c.lessons.filter((l) => done(l.slug)).length,
      started: c.lessons.some((l) => stepsOf(l.slug).some((s) => stepDone(l.slug, s.id))),
      nextHref: next ? `${c.base ?? c.path}/${next.slug}${step ? `#${step.id}` : ""}` : c.path,
    };
  });
  const mine = rows.filter((r) => r.started);
  const now = mine.find((r) => r.next);

  return (
    <div className="mb-10">
      <section className="bg-primary text-white rounded-[22px] overflow-hidden grid md:grid-cols-[1.3fr_1fr]">
        <div className="p-6 md:p-9 flex flex-col items-start gap-3">
          {now ? (
            <>
              <p className="text-white/85">Học tiếp: {now.info.name}</p>
              <h1 className="ui-serif text-3xl lg:text-[2.6rem]">{now.next!.title}</h1>
              <p className="text-white/85">{now.info.unit === "bài" ? "Bài" : "Buổi"} {now.lessons.indexOf(now.next!) + 1}{now.step && `, bước ${now.step.name}`}</p>
              <Link href={now.nextHref} className="btn-outline mt-2 min-h-[46px]">Học tiếp</Link>
            </>
          ) : (
            <>
              <h1 className="ui-serif text-3xl lg:text-[2.6rem]">{mine.length ? "Bạn đã xong khóa đang học" : "Chọn khóa đầu tiên của bạn"}</h1>
              <p className="text-white/85">{mine.length ? "Chọn một khóa khác để học tiếp." : "IELTS từng kỹ năng, phát âm và giao tiếp, đều học miễn phí."}</p>
              <Link href="/khoa-hoc" className="btn-outline mt-2 min-h-[46px]">Xem khóa học</Link>
            </>
          )}
        </div>
        <img src={(now?.info ?? rows[rows.length - 1].info).thumb} alt="" width={960} height={540} className="w-full h-[170px] md:h-full md:max-h-[330px] object-cover max-md:-order-1" />
      </section>

      <div className="mt-9 grid xl:grid-cols-[1.9fr_1fr] gap-x-14 gap-y-9">
        <section aria-labelledby="khoa-cua-toi" className="min-w-0">
          <h2 id="khoa-cua-toi" className="ui-serif text-3xl">Khóa của tôi</h2>
          <ul>
            {(mine.length ? mine : rows).map((r) => (
              <li key={r.path} className="border-b border-line-strong">
                <Link href={r.path} className="group block py-4">
                  <span className="flex flex-wrap justify-between gap-x-4">
                    <h3 className="ui-serif text-[1.4rem] group-hover:underline decoration-1 underline-offset-4">{r.info.name}</h3>
                    <span className="text-muted">{r.started ? `${r.count}/${r.lessons.length} ${r.info.unit ?? "buổi"}` : "Chưa bắt đầu"}</span>
                  </span>
                  <span aria-hidden="true" className="mt-2.5 flex gap-1">
                    {r.lessons.map((l, i) => (
                      <span key={l.slug} className={`h-2 flex-1 rounded-full ${i > 0 && r.lessons[i - 1].level !== l.level ? "ml-2" : ""} ${r.done(l.slug) ? "bg-primary" : r.started && l === r.next ? "bg-highlight" : "bg-line-strong"}`} />
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/khoa-hoc" className="mt-1 min-h-11 inline-flex items-center font-bold text-primary underline underline-offset-4">Tất cả khóa học</Link>
        </section>
        <section aria-labelledby="hom-nay">
          <h2 id="hom-nay" className="ui-serif text-3xl">Hôm nay</h2>
          <ul>
            {due !== null && (
              <li className="border-b border-line-strong"><Link href="/gym" className="group block py-4"><b className="group-hover:underline">{due > 0 ? `Ôn ${due} từ đến hạn` : "Không có từ đến hạn"}</b><span className="block text-muted">{due > 0 ? "Phòng Gym Từ Vựng" : "Thêm từ mới ở Phòng Gym Từ Vựng"}</span></Link></li>
            )}
            <li className="border-b border-line-strong"><Link href="/kiem-tra-trinh-do-tieng-anh" className="group block py-4"><b className="group-hover:underline">Kiểm tra đầu vào</b><span className="block text-muted">30 câu, khoảng 15 phút, biết trình độ A1–C1</span></Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
