"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavIcon from "@/components/nav/NavIcon";
import { LESSON_MINUTES, SELF_MINUTES } from "@/lib/speaking/lessons";
import { COURSES, moduleNo, nextLesson, type CourseId } from "@/lib/speaking/courses";
import { BASE_COUNT, FINAL_LEVEL, WORK_FINAL, baseHref, baseKey, talkSlug, type BaseModule } from "@/lib/speaking/workBase";
import { TALKS } from "@/lib/speaking/talks";
import { IELTS } from "@/lib/speaking/ielts";
import { useSpeakingProgress, useStepProgress, useStudyMode, useTestResults } from "./kit";

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

type PathLesson = { key: string; title: string; en?: string; goal: string; href: string; steps: { id: string; name: string; minutes: number }[] };
type PathExam = { title: string; desc: string; href: string; testId: string };
type PathModule = { no: number; name: string; tag: string; desc: string; length: string; lessons: PathLesson[]; exams: PathExam[] };

/** Lộ trình theo module: mở module → thấy các buổi, mở buổi → thấy các bước. Buổi nào cũng vào được, nút "Học tiếp" gợi ý thứ tự. */
export default function SpeakingPath({ course }: { course: CourseId }) {
  const { base, lessons, levels, path, steps } = COURSES[course];
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [mode] = useStudyMode();
  const [tests] = useTestResults();
  const minutes = mode === "self" ? SELF_MINUTES : LESSON_MINUTES;
  const ownSteps = steps.map((s) => ({ id: s.id, name: s.name, minutes: mode === "self" ? s.self.minutes : s.minutes }));
  const modules: PathModule[] = [
    ...base.map((m, i) => ({
      no: i + 1, name: m.name, tag: m.note, desc: m.desc, length: `${m.lessons.length} buổi × ${m.steps.reduce((t, s) => t + s.minutes, 0)} phút + bài thi`,
      lessons: m.lessons.map((l) => ({ key: baseKey(l.slug), title: l.title, goal: l.goal, href: baseHref(l.slug), steps: m.steps })),
      exams: [{ title: m.exam.title, desc: m.exam.goal, href: baseHref(m.exam.slug), testId: m.exam.testId }],
    })),
    ...levels.map((lv) => {
      const own = lessons.filter((l) => l.level === lv.id), no = moduleNo(course, lv.id);
      return {
        no, name: lv.name, tag: lv.grades, desc: lv.desc, length: `${own.length} buổi × ${minutes} phút + kiểm tra nói`,
        lessons: own.map((l) => ({ key: l.slug, title: l.title, en: l.en, goal: l.goal, href: `${path}/${l.slug}`, steps: ownSteps })),
        exams: [{ title: `Kiểm tra nói Module ${no}`, desc: "Đọc 4 câu khó, trả lời, xử lý tình huống và tự nói một chủ đề. Khoảng 15 phút.", href: `${path}/kiem-tra-noi/${lv.id}`, testId: `${course}-${lv.id}` },
          ...(TALKS[`${course}-${talkSlug(lv.id)}`] ? [{ title: "Tự giới thiệu và hội thoại dài", desc: "Giới thiệu bản thân, rồi trò chuyện thật khoảng 15 phút. AI chấm khó hơn bài kiểm tra trên.", href: `${path}/kiem-tra-noi/${talkSlug(lv.id)}`, testId: `${course}-${talkSlug(lv.id)}` }] : [])],
      };
    }),
  ];
  const all = modules.flatMap((m) => m.lessons);
  const ticks = (l: PathLesson) => l.steps.filter((s) => stepDone(l.key, s.id)).length;
  const isDone = (l: PathLesson) => ticks(l) === l.steps.length;
  const nextUp = nextLesson(all, isDone, (l) => ticks(l) > 0);
  const count = all.filter(isDone).length;
  const started = all.some((l) => ticks(l) > 0);
  const percentOf = (m: PathModule) => Math.floor(((m.lessons.reduce((t, l) => t + ticks(l), 0) + m.exams.filter((e) => tests[e.testId]?.pass).length) / (m.lessons.reduce((t, l) => t + l.steps.length, 0) + m.exams.length)) * 100);

  return (
    <div>
      <section aria-labelledby="bat-dau-tu-dau" className="ui-card mb-4 p-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 id="bat-dau-tu-dau" className="text-xl font-bold text-foreground">{!nextUp ? "Bạn đã xong cả khóa" : started ? `Buổi tiếp theo: ${nextUp.title}` : "Chưa biết bắt đầu từ đâu?"}</h3>
          <p className="text-muted">{!nextUp ? "Quay lại buổi nào cũng được để nói trôi chảy hơn." : started ? `Đã xong ${count}/${all.length} buổi. ${nextUp.goal}` : "Vào buổi 1, hoặc làm bài kiểm tra đầu vào để chọn module."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!started && <Link href="/kiem-tra-dau-vao" className="btn-outline px-5 py-2.5">Kiểm tra đầu vào</Link>}
          {nextUp && <Link href={nextUp.href} className="btn-primary px-5 py-2.5">{started ? "Học tiếp" : "Vào buổi 1"}</Link>}
        </div>
      </section>
      {/* Khóa dài thì mỗi cột là 1 module, 45 cột không vừa màn hình điện thoại */}
      {started && <ProgressBars items={base.length
        ? modules.map((m) => ({ href: (m.lessons.find((l) => !isDone(l)) ?? m.lessons[0]).href, label: `Module ${m.no}`, title: m.name, percent: percentOf(m) }))
        : all.map((l, i) => ({ href: l.href, label: `Buổi ${i + 1}`, title: l.title, percent: Math.round((ticks(l) / l.steps.length) * 100) }))} />}
      <ol className="space-y-4">
        {modules.map((m) => {
          const percent = percentOf(m);
          return (
            <li key={m.no}>
              <details className="group ui-card" open={m.lessons.includes(nextUp ?? all[0])}>
                <summary className="p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-start justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-muted">Module {m.no} · {m.length}</span>
                    <h3 className="text-xl font-extrabold text-primary mt-1">{m.name} <span className="ui-badge align-middle ml-1">{m.tag}</span></h3>
                    <span className="block text-muted mt-1">{m.desc}</span>
                    {percent > 0 && (
                      <span className="mt-3 flex items-center gap-3 text-sm font-bold text-foreground">
                        <span aria-hidden="true" className="block h-2 w-40 rounded-full bg-primary-soft overflow-hidden"><span className="block h-full bg-primary" style={{ width: `${percent}%` }} /></span>
                        Đã học {percent}%
                      </span>
                    )}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-primary transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
                </summary>
                <ul className="border-t border-line divide-y divide-line px-5">
                  {m.lessons.map((l) => {
                    const n = ticks(l);
                    return (
                      <li key={l.key} className="py-4">
                        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-muted">Buổi {all.indexOf(l) + 1}{isDone(l) ? <span className="text-emerald-700"> · ✓ Đã xong{done[l.key] ? `, ${done[l.key]}/3 sao` : ""}</span> : n > 0 && ` · ${n}/${l.steps.length} bước`}</p>
                            <Link href={l.href} className="text-lg font-extrabold text-primary hover:underline">{l.title}</Link>
                            {l.en && <p className="text-sm font-bold text-foreground" lang="en">{l.en}</p>}
                            <p className="text-sm text-muted mt-1">{l.goal}</p>
                          </div>
                          <Link href={l.href} aria-label={`Vào buổi ${l.title}`} className={`${l === nextUp ? "btn-primary" : "btn-outline bg-white"} shrink-0 px-5 py-2 min-h-10 text-sm`}>{isDone(l) ? "Học lại" : n > 0 ? "Học tiếp" : "Bắt đầu"}</Link>
                        </div>
                        <details className="mt-1">
                          <summary className="py-2 text-sm font-bold text-primary cursor-pointer">Xem {l.steps.length} bước</summary>
                          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
                            {l.steps.map((s) => (
                              <li key={s.id}>
                                <Link href={`${l.href}#${s.id}`} className="flex items-center gap-2 min-h-10 text-sm hover:text-primary">
                                  <StepTick on={stepDone(l.key, s.id)} />{s.name}
                                  <span className="ml-auto text-muted">{s.minutes} phút</span>
                                </Link>
                              </li>
                            ))}
                          </ol>
                        </details>
                      </li>
                    );
                  })}
                  {m.exams.map((e, i) => <li key={e.testId} className="py-4"><ExamRow label={`Cuối module${m.exams.length > 1 ? `, phần ${i + 1}` : ""}`} exam={e} result={tests[e.testId]} /></li>)}
                </ul>
              </details>
            </li>
          );
        })}
        {!base.length && (
          <li className="ui-card p-5">
            <ExamRow label="Thi cuối khóa" exam={{ title: "Nói về bản thân và trò chuyện với AI", desc: "Tự nói về mình, rồi nói chuyện 10 lượt với một bạn người Anh. Khoảng 15 phút.", href: `${path}/kiem-tra-noi/${FINAL_LEVEL}`, testId: `${course}-${FINAL_LEVEL}` }} result={tests[`${course}-${FINAL_LEVEL}`]} />
          </li>
        )}
        {base.length > 0 && (
          <li className="ui-card p-5">
            <h3 className="text-xl font-extrabold text-primary">Thi cuối khóa</h3>
            <p className="text-muted mt-1 mb-4">Hai phần, làm phần nào trước cũng được. Đạt cả hai là bạn đã hoàn thành khóa học.</p>
            <div className="space-y-4">
              <ExamRow label="Phần 1" exam={{ title: "Nghe, từ vựng, ngữ pháp", desc: WORK_FINAL.goal, href: baseHref(WORK_FINAL.slug), testId: WORK_FINAL.testId }} result={tests[WORK_FINAL.testId]} />
              <ExamRow label="Phần 2" exam={{ title: "Nói", desc: "4 câu đọc to, 2 câu hỏi, 2 tình huống và tự giới thiệu công ty. AI chấm và sửa từng câu.", href: `${path}/kiem-tra-noi/${FINAL_LEVEL}`, testId: `${course}-${FINAL_LEVEL}` }} result={tests[`${course}-${FINAL_LEVEL}`]} />
            </div>
          </li>
        )}
      </ol>
    </div>
  );
}

function ExamRow({ label, exam, result }: { label: string; exam: PathExam; result?: { score: number; pass: boolean } }) {
  return (
    <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm font-bold text-muted">{label}<TestScore result={result} /></p>
        <Link href={exam.href} className="text-lg font-extrabold text-primary hover:underline">{exam.title}</Link>
        <p className="text-sm text-muted mt-1">{exam.desc}</p>
      </div>
      <Link href={exam.href} aria-label={`${result ? "Thi lại" : "Làm bài"}: ${exam.title}`} className="btn-outline bg-white shrink-0 px-5 py-2 min-h-10 text-sm">{result ? "Thi lại" : "Làm bài"}</Link>
    </div>
  );
}

/** Biểu đồ cột: mỗi cột là 1 buổi (khóa dài: 1 module), cao = % số bước đã học. Bấm cột để vào học. */
function ProgressBars({ items }: { items: { href: string; label: string; title: string; percent: number }[] }) {
  return (
    <section aria-labelledby="tien-do" className="ui-card mb-4 p-5 sm:p-6">
      <h3 id="tien-do" className="font-bold text-foreground text-lg">Tiến độ học</h3>
      <div className="mt-6 flex gap-3 text-xs text-muted">
        <div aria-hidden="true" className="h-44 flex flex-col justify-between text-right -my-2"><span>100%</span><span>50%</span><span>0</span></div>
        <div className="relative flex-1 min-w-0">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 flex flex-col justify-between">{[0, 1, 2].map((i) => <span key={i} className={`border-t border-line-strong ${i < 2 ? "border-dashed" : ""}`} />)}</div>
          <ul className="relative flex">
            {items.map((x, i) => (
              <li key={x.href} className="flex-1 min-w-0">
                <Link href={x.href} aria-label={`${x.label}, ${x.title}: đã học ${x.percent}%`} className="group relative block text-center hover:text-foreground">
                  <span className="h-40 flex items-end justify-center"><span className="w-3 sm:w-5 rounded-t bg-accent group-hover:opacity-80" style={{ height: `${x.percent}%` }} /></span>
                  <span className="block mt-2">{i + 1}</span>
                  <span className={`pointer-events-none hidden group-hover:block group-focus-visible:block absolute z-10 bottom-full -mb-8 w-44 rounded-lg border border-line bg-surface shadow-card p-2.5 text-sm text-left ${i > items.length / 2 ? "right-0" : "left-0"}`}>
                    <b className="block text-foreground">{x.label}: {x.title}</b><span className="text-muted">Đã học {x.percent}%</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TestScore({ result }: { result?: { score: number; pass: boolean } }) {
  if (!result) return null;
  return <span className={result.pass ? "text-emerald-700" : "text-amber-700"}> · {result.pass ? "✓ Đạt" : "Chưa đạt"}, cao nhất {result.score}/100</span>;
}

export function StepTick({ on }: { on: boolean }) {
  return (
    <span className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center text-xs font-bold ${on ? "bg-emerald-600 border-emerald-600 text-white" : "border-line-strong"}`}>
      {on && <><span aria-hidden="true">✓</span><span className="sr-only">Đã xong</span></>}
    </span>
  );
}

/** Mục lục của mọi khóa dùng khung này; mục lục IELTS viết hoàn toàn bằng tiếng Anh */
type CourseNav = {
  path: string; name: string; test: string; find: string; min: string; progress: (done: number, total: number) => string;
  lessons: readonly { slug: string; level: number; title: string; en: string }[];
  levels: readonly { id: number; name: string }[];
  base?: BaseModule[];
  steps: readonly { id: string; name: string; minutes: number; self?: { minutes: number } }[];
};
const TALK = { test: "Kiểm tra nói", find: "Tìm buổi học", min: "phút", progress: (n: number, t: number) => `Đã xong ${n}/${t} buổi` };
const NAV: Record<CourseId | "ielts", CourseNav> = { kids: { ...COURSES.kids, ...TALK }, work: { ...COURSES.work, ...TALK }, ielts: { ...IELTS, lessons: IELTS.lessons.map((l) => ({ ...l, title: l.en, en: l.title })), test: "Mock test", find: "Find a topic", min: "min", progress: (n, t) => `${n}/${t} topics done` } };

/** Khung trang học: mục lục khóa bên trái (chỉ máy tính; điện thoại dùng hàng bước cuộn ngang), nội dung bên phải. */
export function CourseFrame({ course, level, slug, step, onStep, current, children }: {
  course: CourseId | "ielts"; level: number | typeof FINAL_LEVEL; slug?: string; step?: number; onStep?: (i: number) => void; current: string; children: ReactNode;
}) {
  const talking = usePathname().includes("/hoi-thoai-");
  const { lessons, levels, base = [], path, name, steps, test, find, min, progress } = NAV[course];
  const before = base.length ? BASE_COUNT : 0;
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [mode] = useStudyMode();
  const [tests] = useTestResults();
  const [q, setQ] = useState("");
  const needle = plain(q.trim());
  const count = lessons.filter((l) => done[l.slug]).length + base.flatMap((m) => m.lessons.filter((l) => m.steps.every((s) => stepDone(baseKey(l.slug), s.id)))).length;
  return (
    <div className="learn min-h-screen bg-background lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start">
      <nav aria-label="Nội dung khóa học" lang={course === "ielts" ? "en" : undefined} className="hidden lg:block sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4 text-[15px]">
        <Link href={path} className="flex items-center gap-3">
          <span className="w-10 h-10 shrink-0 rounded-lg bg-primary text-white flex items-center justify-center"><NavIcon name="message" className="w-5 h-5" /></span>
          <span className="min-w-0"><span className="block font-bold leading-tight text-foreground">{name}</span><span className="text-sm text-muted">{progress(count, before + lessons.length)}</span></span>
        </Link>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={find} aria-label={find} className="ui-input mt-4 h-10" />
        <div className="my-4 border-t border-dashed border-line-strong" />
        {base.map((m, i) => {
          const own = m.lessons.filter((l) => plain(l.title).includes(needle));
          if (needle && !own.length) return null;
          return (
            <details key={`${m.id}${!!needle}`} open={!!needle} className="group mb-1.5">
              <summary className="learn-module"><NavIcon name="layers" /><span className="flex-1">Module {i + 1}: {m.name}</span><NavIcon name="chevron" className="w-4 h-4 transition-transform group-open:rotate-180" /></summary>
              <ul className="learn-tree">
                {own.map((l) => <li key={l.slug}><Link href={baseHref(l.slug)} className="learn-leaf"><span className="flex-1">{l.title}</span>{m.steps.every((s) => stepDone(baseKey(l.slug), s.id)) && <StepTick on />}</Link></li>)}
                {!needle && <li><Link href={baseHref(m.exam.slug)} className="learn-leaf"><span className="flex-1">Thi cuối module</span>{tests[m.exam.testId]?.pass && <StepTick on />}</Link></li>}
              </ul>
            </details>
          );
        })}
        {levels.map((lv) => {
          const own = lessons.filter((l) => l.level === lv.id && plain(`${l.title} ${l.en}`).includes(needle));
          if (needle && !own.length) return null;
          return (
            <details key={`${lv.id}${!!needle}`} open={!!needle || lv.id === level} className="group mb-1.5">
              <summary className="learn-module"><NavIcon name="layers" /><span className="flex-1">Module {base.length + lv.id}: {lv.name}</span><NavIcon name="chevron" className="w-4 h-4 transition-transform group-open:rotate-180" /></summary>
              <ul className="learn-tree">
                {own.map((l) => (
                  <li key={l.slug}>
                    <Link href={`${path}/${l.slug}`} aria-current={l.slug === slug ? "page" : undefined} className="learn-leaf">
                      <span className="flex-1">{before + lessons.indexOf(l) + 1}. {l.title}</span>{done[l.slug] && <StepTick on />}
                    </Link>
                    {l.slug === slug && onStep && (
                      <ol className="learn-tree">
                        {steps.map((s, k) => (
                          <li key={s.id}>
                            <button type="button" onClick={() => onStep(k)} aria-current={k === step ? "step" : undefined} className="learn-leaf text-sm">
                              <span className="flex-1">{s.name}</span>{stepDone(l.slug, s.id) ? <StepTick on /> : <span className="text-xs">{mode === "self" ? s.self?.minutes ?? s.minutes : s.minutes} {min}</span>}
                            </button>
                          </li>
                        ))}
                      </ol>
                    )}
                  </li>
                ))}
                {!needle && (
                  <li>
                    <Link href={`${path}/kiem-tra-noi/${lv.id}`} aria-current={!slug && !talking && lv.id === level ? "page" : undefined} className="learn-leaf">
                      <span className="flex-1">{test}</span>{tests[`${course}-${lv.id}`]?.pass && <StepTick on />}
                    </Link>
                  </li>
                )}
                {!needle && TALKS[`${course}-${talkSlug(lv.id)}`] && <li><Link href={`${path}/kiem-tra-noi/${talkSlug(lv.id)}`} aria-current={talking && lv.id === level ? "page" : undefined} className="learn-leaf"><span className="flex-1">Hội thoại dài</span>{tests[`${course}-${talkSlug(lv.id)}`]?.pass && <StepTick on />}</Link></li>}
              </ul>
            </details>
          );
        })}
        {course === "kids" && !needle && <Link href={`${path}/kiem-tra-noi/${FINAL_LEVEL}`} aria-current={level === FINAL_LEVEL ? "page" : undefined} className="learn-leaf"><span className="flex-1">Thi cuối khóa</span>{tests[`${course}-${FINAL_LEVEL}`]?.pass && <StepTick on />}</Link>}
        {base.length > 0 && !needle && ([["Thi cuối khóa: kiến thức", baseHref(WORK_FINAL.slug), WORK_FINAL.testId], ["Thi cuối khóa: nói", `${path}/kiem-tra-noi/${FINAL_LEVEL}`, `${course}-${FINAL_LEVEL}`]] as const).map(([label, href, id]) => (
          <Link key={id} href={href} aria-current={level === FINAL_LEVEL && id.endsWith(FINAL_LEVEL) ? "page" : undefined} className="learn-leaf"><span className="flex-1">{label}</span>{tests[id]?.pass && <StepTick on />}</Link>
        ))}
      </nav>
      <div className="min-w-0 lg:border-l lg:border-line lg:min-h-[calc(100vh-4rem)]">
        <nav aria-label="Breadcrumb" className="px-4 lg:px-7 py-3.5 lg:py-4 border-b border-line text-[15px] text-muted">
          <Link href="/" className="text-foreground hover:text-primary">Trang chủ</Link> / <Link href={path} className="text-foreground hover:text-primary">{name}</Link> / <span aria-current="page">{current}</span>
        </nav>
        <div className="px-4 lg:px-7 py-6 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
