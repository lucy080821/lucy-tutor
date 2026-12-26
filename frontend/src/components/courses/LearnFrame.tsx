"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavIcon from "@/components/nav/NavIcon";
import { STEP_DONE, useSpeakingProgress, useStepProgress, useTestResults } from "@/components/speaking/kit";
import { progressOf, type NavExam, type NavModule, type NavStep, type Outline } from "@/lib/courseProgress";

/** Vòng tròn tiến độ: rỗng, đang học (tô theo phần đã xong), xong */
export function Dot({ value }: { value: number }) {
  const done = value >= 1, some = value > 0;
  return (
    <span className={`w-5 h-5 shrink-0 rounded-full border-2 grid place-items-center text-xs font-bold ${done ? "bg-emerald-700 dark:bg-emerald-600 border-transparent text-white" : some ? "border-primary" : "border-line-strong"}`}
      style={some && !done ? { background: `conic-gradient(var(--primary) ${Math.max(12, value * 100)}%, transparent 0)` } : undefined}>
      {done && <span aria-hidden="true">✓</span>}
      {some && <span className="sr-only">{done ? "Đã xong" : "Đang học"}</span>}
    </span>
  );
}

/** Tiến độ của 1 khóa, kèm phần đã xong của từng module và từng bài */
export function useOutlineProgress(o: Outline) {
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [tests] = useTestResults();
  const p = progressOf(o.modules, done, stepDone);
  const lesson = (key: string) => { const l = p.lessons.find((x) => x.key === key)!; return p.isDone(l) ? 1 : l.steps.filter((s) => stepDone(key, s.id)).length / l.steps.length; };
  const exam = (e: NavExam) => (tests[e.testId]?.pass ? 1 : 0);
  const part = (m: NavModule) => { const parts = [...m.lessons.map((l) => lesson(l.key)), ...(m.exam ? [exam(m.exam)] : [])]; return parts.reduce((a, b) => a + b, 0) / parts.length; };
  return { ...p, tests, stepDone, lesson, exam, part };
}

export function SideHead({ outline: o, count, link }: { outline: Outline; count: number; link?: boolean }) {
  const all = o.modules.reduce((n, m) => n + m.lessons.length, 0);
  return (
    <div className="px-3 pb-3">
      {link ? <Link href={o.href} className="min-h-9 flex items-center text-lg font-bold hover:text-primary">{o.name}</Link> : <p className="text-lg font-bold">{o.name}</p>}
      <div aria-hidden="true" className="mt-2 h-1.5 rounded-full bg-line-strong overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: `${(count / all) * 100}%` }} /></div>
      <p className="mt-1.5 text-[15px] text-muted">Đã xong {count}/{all} {o.unit}</p>
    </div>
  );
}

export const SideGroup = ({ children }: { children: ReactNode }) => <p className="px-3 pt-4 pb-1 text-[15px] font-bold text-muted">{children}</p>;
/** Tên nhóm đứng trước module: tên phần (Part 1, Task 1), hoặc "Nội dung khóa học" ở đầu */
export const groupName = (o: Outline, i: number) => (o.modules[i].part !== o.modules[i - 1]?.part ? o.modules[i].part : i === 0 ? "Nội dung khóa học" : undefined);
export const SIDE_ROW = "learn-row w-full flex items-start gap-3 text-left";
export const ModuleLabel = ({ no, module: m, unit }: { no: number; module: NavModule; unit: string }) => (
  <span className="min-w-0 flex-1"><span className="block">Module {no}</span><span className="block text-[15px] font-normal text-muted">{m.name}, {m.lessons.length} {unit}</span></span>
);
export const ExamLink = ({ exam: e, value, here }: { exam: NavExam; value: number; here?: boolean }) => (
  <Link href={e.href} aria-current={here ? "page" : undefined} className={SIDE_ROW}><Dot value={value} /><span className="min-w-0 flex-1">{e.title}</span></Link>
);

/** `open`: bước xa nhất được bấm trong mục lục (các bước trước đó phải xong), bỏ trống = mở hết */
type Steps = { list: NavStep[]; at: number; go: (i: number) => void; open?: number };

/** Mục lục trong lúc học: module → buổi → các bước của buổi đang mở */
function Tree({ outline: o, path, steps, onPick }: { outline: Outline; path: string; steps?: Steps; onPick?: () => void }) {
  const p = useOutlineProgress(o);
  return (
    <>
      <SideHead outline={o} count={p.count} link />
      {o.modules.map((m, i) => {
        const group = groupName(o, i), before = o.modules[i - 1]?.exam;
        if (before && !p.exam(before) && !p.part(m)) return (
          <div key={m.level}>
            {group && <SideGroup>{group}</SideGroup>}
            <p className={`${SIDE_ROW} text-muted`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              <span className="min-w-0 flex-1"><span className="block">Module {i + 1}</span><span className="block text-[15px]">{m.name}</span><span className="sr-only">Chưa mở</span></span>
            </p>
          </div>
        );
        return (
          <div key={m.level}>
            {group && <SideGroup>{group}</SideGroup>}
            <details open={m.lessons.some((l) => l.href === path) || m.exam?.href === path} className="group">
              <summary className={`${SIDE_ROW} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                <Dot value={p.part(m)} /><ModuleLabel no={i + 1} module={m} unit={o.unit} />
                <NavIcon name="chevron" className="w-4 h-4 mt-1 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ul className="pl-2">
                {m.lessons.map((l) => {
                  const here = l.href === path;
                  return (
                    <li key={l.key}>
                      <Link href={l.href} aria-current={here ? (steps ? "true" : "page") : undefined} className={`${SIDE_ROW} ${here ? "learn-open" : ""}`}><Dot value={p.lesson(l.key)} /><span className="min-w-0 flex-1">{l.title}</span></Link>
                      {here && steps && (
                        <ol aria-label="Các bước của buổi học" className="ml-[1.35rem] pl-2 border-l-2 border-line-strong">
                          {steps.list.map((s, k) => (
                            <li key={s.id}>
                              <button type="button" disabled={k !== steps.at && k > (steps.open ?? k)} title={k !== steps.at && k > (steps.open ?? k) ? "Học xong bước trước để mở" : undefined} onClick={() => { steps.go(k); onPick?.(); }} aria-current={k === steps.at ? "step" : undefined} className={`${SIDE_ROW} cursor-pointer text-[15px] disabled:cursor-not-allowed disabled:opacity-55`}>
                                <Dot value={p.stepDone(l.key, s.id) ? 1 : 0} /><span className="min-w-0 flex-1">{s.name}</span><span className="shrink-0 font-normal text-muted">{s.minutes} phút</span>
                              </button>
                            </li>
                          ))}
                        </ol>
                      )}
                    </li>
                  );
                })}
                {m.exam && <li><ExamLink exam={m.exam} value={p.exam(m.exam)} here={m.exam.href === path} /></li>}
              </ul>
            </details>
            {m.after && <ExamLink exam={m.after} value={p.exam(m.after)} here={m.after.href === path} />}
          </div>
        );
      })}
      {o.finals.length > 0 && <SideGroup>Thi cuối khóa</SideGroup>}
      {o.finals.map((e) => <ExamLink key={e.testId} exam={e} value={p.exam(e)} here={e.href === path} />)}
    </>
  );
}

/** Bài đang mở nằm ở đâu trong khóa: "Module 2, buổi 11: tên" */
function placeOf(o: Outline, path: string) {
  let n = 0;
  for (const [i, m] of o.modules.entries()) {
    const at = m.lessons.findIndex((l) => l.href === path);
    const where = `${m.part ? `${o.name} ${m.part}, m` : "M"}odule ${i + 1}`;
    if (at >= 0) return { where: `${where}, ${o.unit} ${n + at + 1}`, title: m.lessons[at].title, en: m.lessons[at].en };
    if (m.exam?.href === path) return { where, title: m.exam.title };
    if (m.after?.href === path) return { where: o.name, title: m.after.title };
    n += m.lessons.length;
  }
  return { where: `${o.name}, thi cuối khóa`, title: o.finals.find((e) => e.href === path)?.title ?? "" };
}

/** Dấu tick tự vẽ khi vừa xong 1 bước, tự tắt và không chặn thao tác */
function DonePop() {
  const [n, setN] = useState(0);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = () => { clearTimeout(timer); setN((x) => x + 1); timer = setTimeout(() => setN(0), 1700); };
    window.addEventListener(STEP_DONE, show);
    return () => { clearTimeout(timer); window.removeEventListener(STEP_DONE, show); };
  }, []);
  return (
    <div role="status" className="fixed inset-0 z-[70] grid place-items-center pointer-events-none">
      {n > 0 && (
        <div key={n} className="done-pop rounded-2xl border border-line-strong bg-surface shadow-card-hover px-10 py-8 text-center">
          <svg aria-hidden="true" viewBox="0 0 52 52" className="w-24 h-24 mx-auto text-emerald-600" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <circle pathLength="1" cx="26" cy="26" r="23" /><path pathLength="1" d="m15 27 8 8 15-17" />
          </svg>
          <p lang="en" className="mt-4 text-2xl font-bold">Lesson completed</p>
        </div>
      )}
    </div>
  );
}

/** Khung trang học của mọi khóa: mục lục bên trái (điện thoại: mở bằng nút "Nội dung khóa học"), nội dung bên phải. */
export default function LearnFrame({ outline: o, steps, children }: { outline: Outline; steps?: Steps; children: ReactNode }) {
  const path = usePathname();
  const place = placeOf(o, path);
  const side = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const step = steps?.list[steps.at];
  // Khóa dài: kéo mục lục tới bài đang mở, không kéo cả trang
  useEffect(() => {
    const el = side.current, here = el?.querySelector<HTMLElement>("[aria-current]");
    const top = el && here ? here.getBoundingClientRect().top - el.getBoundingClientRect().top : 0;
    if (el && top > el.clientHeight * 0.6) el.scrollTop += top - 140;
  }, [path]);
  useEffect(() => {
    if (!open) return;
    drawer.current?.showModal();
    drawer.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  }, [open]);
  const close = () => drawer.current?.close();

  return (
    <div className="learn bg-surface min-h-[calc(100dvh-3.5rem)] md:min-h-[calc(100dvh-4rem)] lg:grid lg:grid-cols-[19.5rem_minmax(0,1fr)]">
      <DonePop />
      <nav ref={side} aria-label="Nội dung khóa học" className="hidden lg:block sticky top-16 h-[calc(100dvh-4rem)] overflow-y-auto border-r border-line-strong px-3 pt-5 pb-10">
        <Tree outline={o} path={path} steps={steps} />
      </nav>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="lg:hidden w-full min-h-16 px-5 py-2.5 flex items-center gap-3 text-left border-b border-line-strong cursor-pointer">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        <span className="min-w-0 flex-1"><b className="block">Nội dung khóa học</b><span className="block text-[15px] text-muted truncate">{step ? `Bước ${steps!.at + 1}/${steps!.list.length}: ${step.name}` : place.title}</span></span>
        {step && <span className="shrink-0 text-[15px] text-muted">{step.minutes} phút</span>}
      </button>
      {open && (
        <dialog ref={drawer} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) close(); }} aria-label="Nội dung khóa học"
          className="learn m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-surface text-foreground backdrop:bg-black/50">
          <div className="min-h-full px-3 pt-3 pb-10">
            <button type="button" onClick={close} className="ml-auto min-h-11 px-3 flex items-center font-bold text-primary cursor-pointer">Đóng</button>
            <Tree outline={o} path={path} steps={steps} onPick={close} />
          </div>
        </dialog>
      )}
      <div className="learn-main min-w-0 px-5 lg:px-(--gap) pt-6 lg:pt-8">
        {steps
          ? <h1 className="text-[17px] text-muted">{place.where}: {place.title}{"en" in place && place.en && <> (<span lang="en">{place.en}</span>)</>}</h1>
          : <><p className="text-[17px] text-muted">{place.where}</p><h1 className={STEP_TITLE}>{place.title}</h1></>}
        {children}
      </div>
    </div>
  );
}

/** Tên bước đang học */
export const STEP_TITLE = "ui-serif mt-1 text-2xl md:text-3xl outline-none";
/** Bọc nội dung 1 bước: bài ngắn thì StepBar vẫn nằm sát đáy màn hình */
export const STEP_PAGE = "flex flex-col min-h-[calc(100dvh-10.75rem)] lg:min-h-[calc(100dvh-7.7rem)]";

/** Thanh Quay lại / Tiếp luôn nằm ở đáy màn hình. Đặt trong phần nội dung của LearnFrame. */
export const StepBar = ({ onBack, children }: { onBack?: () => void; children: ReactNode }) => (
  <div className="sticky bottom-0 z-10 mt-auto -mx-5 lg:-mx-(--gap) px-5 lg:px-(--gap) py-3 bg-surface border-t border-line-strong flex items-center justify-between gap-4">
    {onBack ? <button type="button" onClick={onBack} className="min-h-11 shrink-0 font-bold text-primary cursor-pointer hover:underline underline-offset-4">Quay lại</button> : <span />}
    {children}
  </div>
);

/** Nút đi tiếp: chưa làm đủ `need` câu/mục thì khóa và nói rõ còn thiếu bao nhiêu */
export const NextButton = ({ made, need, onClick, children }: { made: number; need: number; onClick: () => void; children: ReactNode }) => (
  <div className="min-w-0 flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
    <p role="status" className="text-muted text-right">{made < need && `Làm bài ở trên trước nhé: ${made}/${need}`}</p>
    <button type="button" disabled={made < need} onClick={onClick} className="btn-primary min-h-[46px] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">{children}</button>
  </div>
);
