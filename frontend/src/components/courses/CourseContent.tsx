"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import NavIcon from "@/components/nav/NavIcon";
import { useStudyMode } from "@/components/speaking/kit";
import { duration, scoreText, total, type NavExam, type NavModule, type Outline } from "@/lib/courseProgress";
import { Dot, ExamLink, ModuleLabel, SIDE_ROW, SideGroup, SideHead, groupName, useOutlineProgress } from "./LearnFrame";

const ITEM = "flex items-center gap-4 px-4 sm:px-5 py-3.5 min-h-16 hover:bg-primary-soft";

/** Nội dung 1 khóa, dưới banner: module bên trái, các buổi của module đang chọn bên phải. Điện thoại: bấm module để mở tại chỗ.
 *  Mọi module đều có sẵn trong HTML (chỉ ẩn đi) để Google đọc được. */
export default function CourseContent({ outline: o }: { outline: Outline }) {
  const p = useOutlineProgress(o);
  const [picked, pick] = useState<number | null>(); // undefined: module đang học dở, null: đã thu gọn hết (điện thoại)
  const root = useRef<HTMLDivElement>(null);
  const auto = Math.max(0, o.modules.findIndex((m) => m.level === p.next?.level));
  const at = picked === undefined ? auto : picked;
  const starts = o.modules.map((_, i) => o.modules.slice(0, i).reduce((n, m) => n + m.lessons.length, 1));
  const Unit = o.unit === "bài" ? "Bài" : "Buổi";

  const exam = (e: NavExam) => (
    <Link href={e.href} className={ITEM}>
      <Dot value={p.exam(e)} />
      <span className="min-w-0 flex-1"><b className="block text-lg leading-snug">{e.title}</b><span className="block text-muted">{e.note}</span></span>
      {p.tests[e.testId] && <span className="shrink-0 max-w-28 sm:max-w-none text-right text-[15px] font-bold text-primary">{scoreText(e.testId, p.tests[e.testId])}</span>}
    </Link>
  );

  return (
    <div ref={root} id="bat-dau" className="learn bg-surface border-b border-line-strong scroll-mt-16 lg:grid lg:grid-cols-[19.5rem_minmax(0,1fr)]">
      <nav aria-label="Các module" className="hidden lg:block border-r border-line-strong"><div className="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto px-3 pt-6 pb-8">
        <SideHead outline={o} count={p.count} />
        {o.modules.map((m, i) => (
          <div key={m.level}>
            {groupName(o, i) && <SideGroup>{groupName(o, i)}</SideGroup>}
            <button type="button" aria-current={i === (at ?? auto) ? "true" : undefined} className={`${SIDE_ROW} cursor-pointer`}
              onClick={() => { pick(i); if ((root.current?.getBoundingClientRect().top ?? 0) < 0) root.current?.scrollIntoView(); }}>
              <Dot value={p.part(m)} /><ModuleLabel no={i + 1} module={m} unit={o.unit} />
            </button>
            {m.after && <ExamLink exam={m.after} value={p.exam(m.after)} />}
          </div>
        ))}
        {o.finals.length > 0 && <SideGroup>Thi cuối khóa</SideGroup>}
        {o.finals.map((e) => <ExamLink key={e.testId} exam={e} value={p.exam(e)} />)}
      </div></nav>

      <div className="min-w-0 px-2 lg:px-11 pt-6 lg:pt-8 pb-10 lg:pb-14 lg:max-w-[62rem]">
        <div className="lg:hidden"><SideHead outline={o} count={p.count} /></div>
        {o.modules.map((m, i) => {
          const open = i === at;
          return (
            <section key={m.level} aria-labelledby={`module-${i + 1}`} className={i === (at ?? auto) ? "" : "lg:hidden"}>
              <div className="lg:hidden">
                {groupName(o, i) && <SideGroup>{groupName(o, i)}</SideGroup>}
                <button type="button" aria-expanded={open} aria-controls={`noi-dung-${i + 1}`} onClick={() => pick(open ? null : i)} className={`${SIDE_ROW} cursor-pointer`}>
                  <Dot value={p.part(m)} /><ModuleLabel no={i + 1} module={m} unit={o.unit} />
                  <NavIcon name="chevron" className={`w-5 h-5 mt-0.5 shrink-0 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
              </div>
              <div id={`noi-dung-${i + 1}`} className={`${open ? "" : "hidden"} lg:block px-3 lg:px-0 pt-1 pb-6 lg:p-0`}>
                <h2 id={`module-${i + 1}`} className="ui-serif text-[1.7rem] lg:text-[2.4rem] max-lg:sr-only">Module {i + 1}: {m.name}</h2>
                <Body module={m} unit={o.unit}>
                  {m.lessons.map((l, k) => {
                    const now = l.key === p.next?.key, value = p.lesson(l.key);
                    return (
                      <li key={l.key}>
                        <Link href={l.href} className={`${ITEM} ${now ? "bg-primary-soft" : ""}`}>
                          <Dot value={value} />
                          <span className="min-w-0 flex-1">
                            <b className="block text-lg leading-snug">{l.title}</b>
                            <span className="block text-muted">{Unit} {starts[i] + k}{l.en && <>, <span lang="en">{l.en}</span></>}{l.testId && p.tests[l.testId] && <>, <b className="text-primary">{scoreText(l.testId, p.tests[l.testId])}</b></>}</span>
                          </span>
                          {now && <span className="btn-primary shrink-0 px-5 py-2 min-h-11">{p.started ? "Học tiếp" : "Bắt đầu"}</span>}
                        </Link>
                      </li>
                    );
                  })}
                  {m.exam && <li>{exam(m.exam)}</li>}
                </Body>
              </div>
              {m.after && <div className="lg:hidden"><ExamLink exam={m.after} value={p.exam(m.after)} /></div>}
            </section>
          );
        })}
        <div className="lg:hidden">
          {o.finals.length > 0 && <SideGroup>Thi cuối khóa</SideGroup>}
          {o.finals.map((e) => <ExamLink key={e.testId} exam={e} value={p.exam(e)} />)}
        </div>
      </div>
    </div>
  );
}

/** Mô tả module, danh sách buổi, và mỗi buổi học thế nào */
function Body({ module: m, unit, children }: { module: NavModule; unit: string; children: React.ReactNode }) {
  const [mode, setMode] = useStudyMode();
  const steps = m.classSteps && mode === "class" ? m.classSteps : m.steps;
  const each = m.classSteps ? total(steps) : m.minutes;
  return (
    <>
      <p className="lg:mt-2 text-lg text-muted max-w-[40em]">{m.note}</p>
      <p className="mt-2 flex flex-wrap gap-x-6 text-muted">
        <span>{m.lessons.length} {unit}, mỗi {unit} {each} phút</span><span>Tổng khoảng {duration(m.lessons.length * each)}</span><span>{m.free ? "Học ngay, không cần tài khoản" : "Cần tài khoản miễn phí"}</span>
      </p>
      {m.classSteps && (
        <label className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1"><b>Cách học</b>
          <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className="learn-pick">
            <option value="self">Tự học với AI, {total(m.steps)} phút</option><option value="class">Học với giáo viên, {total(m.classSteps)} phút</option>
          </select>
        </label>
      )}
      <ol className="mt-5 rounded-xl border border-line-strong overflow-hidden divide-y divide-line-strong">{children}</ol>
      <details className="mt-4 rounded-xl border border-line-strong px-4 sm:px-5">
        <summary className="min-h-14 flex items-center justify-between gap-3 font-bold cursor-pointer list-none [&::-webkit-details-marker]:hidden">Mỗi {unit} gồm {steps.length} bước<NavIcon name="chevron" className="w-5 h-5 shrink-0 text-primary" /></summary>
        <ol className="pb-4 space-y-2">
          {steps.map((s, i) => <li key={s.id}><b>{i + 1}. {s.name}</b>{each === total(steps) && <span className="text-muted">, {s.minutes} phút</span>}{s.tip && <span className="block text-muted">{s.tip}</span>}</li>)}
        </ol>
      </details>
    </>
  );
}
