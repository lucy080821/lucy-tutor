"use client";
import Link from "next/link";
import { duration, type Outline } from "@/lib/courseProgress";
import { useOutlineProgress } from "./LearnFrame";

const COLS = 4, ROW = 208, Y = 62, R = 34, W = 1000; // lưới trên máy tính: 4 trạm 1 hàng, đường đi ngoằn ngoèo
const pos = (i: number) => { const row = Math.floor(i / COLS), k = i % COLS; return { row, col: row % 2 ? COLS - 1 - k : k }; };
/** Đường đi từ trạm đầu tới trạm `to`, mỗi cuối hàng vòng ra ngoài rồi xuống hàng dưới */
function road(to: number) {
  const end = pos(to);
  let d = `M14 ${Y}`;
  for (let r = 0; r < end.row; r++) {
    const y = Y + r * ROW, right = r % 2 === 0, edge = right ? W + 28 : -28, inner = right ? edge - R : edge + R;
    d += ` H${inner} Q${edge} ${y} ${edge} ${y + R} V${y + ROW - R} Q${edge} ${y + ROW} ${inner} ${y + ROW}`;
  }
  return `${d} H${(end.col * W) / COLS + 14}`;
}

/** Lộ trình cả khóa, mở ra giữa 2 module. `at`: module sắp học (thứ tự từ 0); `why`: mỗi module giúp gì cho người học */
export default function Roadmap({ outline: o, at, why }: { outline: Outline; at: number; why: string[] }) {
  const p = useOutlineProgress(o);
  const next = o.modules[at], prev = o.modules[at - 1];
  const stops = [...o.modules.map((m, i) => ({ title: `Module ${i + 1}`, name: m.name, why: why[i] })), ...(o.finals.length ? [{ title: "Đích đến", name: o.finals.map((f) => f.title.replace("Đề ", "")).join(" và ").replace(/^./, (c) => c.toUpperCase()), why: why[o.modules.length] }] : [])];
  const rows = Math.ceil(stops.length / COLS);
  return (
    <div className="learn bg-surface min-h-[calc(100dvh-3.5rem)] md:min-h-[calc(100dvh-4rem)] flex flex-col">
      <div className="w-full max-w-[72rem] mx-auto px-5 lg:px-14 pt-7 pb-12">
        <p className="text-[17px] text-muted">Lộ trình khóa {o.name}</p>
        <h1 className="ui-serif mt-1 text-2xl md:text-3xl">Bạn đã xong {at}/{o.modules.length} module</h1>
        <p className="mt-3 text-lg max-w-[44em]">Xem lại bạn đang ở đâu và sắp đi đâu, rồi học tiếp.</p>

        <div className="relative mt-8 lg:mt-10">
          <svg aria-hidden="true" viewBox={`0 0 ${W} ${rows * ROW}`} preserveAspectRatio="none" className="hidden lg:block absolute inset-0 w-full overflow-visible" style={{ height: rows * ROW }} fill="none" strokeLinecap="round">
            <path d={road(stops.length - 1)} stroke="var(--line-strong)" strokeWidth="12" />
            <path d={road(at)} stroke="var(--solid)" strokeWidth="12" />
          </svg>
          <ol className="relative lg:grid lg:grid-cols-4" style={{ gridAutoRows: ROW }}>
            {stops.map((s, i) => {
              const { row, col } = pos(i), done = i < at, here = i === at;
              const score = done && o.modules[i].exam && p.tests[o.modules[i].exam!.testId]?.score;
              return (
                <li key={s.title} aria-current={here ? "step" : undefined} style={{ gridRow: row + 1, gridColumn: col + 1 }}
                  className="relative max-lg:pl-16 max-lg:pb-7 lg:pr-7">
                  {i < stops.length - 1 && <span aria-hidden="true" className={`lg:hidden absolute left-[17px] top-4 -bottom-4 w-2 ${done ? "bg-(--solid)" : "bg-line-strong"}`} />}
                  {here
                    ? <img src="/logo.png" alt="" width={72} height={72} className="absolute z-10 max-lg:-left-2.5 max-lg:-top-2 max-lg:w-15 lg:-left-6 lg:top-0 w-[4.6rem] h-auto drop-shadow-md" />
                    : <span aria-hidden="true" className={`absolute max-lg:left-0 max-lg:top-0 lg:-left-1 lg:top-[41px] w-[42px] h-[42px] grid place-items-center rounded-full border-4 border-surface font-bold ${done ? "bg-emerald-700 text-white" : "bg-line-strong text-foreground"}`}>
                      {done ? "✓" : i < o.modules.length ? i + 1 : <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 21V4h12l-3 4 3 4H6" /></svg>}
                    </span>}
                  {here && <p className="lg:absolute lg:top-1 lg:left-14 w-fit rounded-full bg-(--solid) text-white text-[15px] font-bold px-3 py-0.5 max-lg:mb-1.5">Bạn đang ở đây</p>}
                  <div className="lg:pt-[92px]">
                    <p className={`text-[15px] ${done ? "text-emerald-700 font-bold" : "text-muted"}`}>{s.title}{done && ", đã xong"}{score && `, ${score}%`}</p>
                    <h2 className={`text-lg font-bold leading-snug ${here ? "text-primary" : ""}`}>{s.name}</h2>
                    <p className="mt-1 text-muted leading-snug">{s.why}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <section aria-labelledby="sap-hoc" className="mt-6 pt-8 border-t border-line-strong grid lg:grid-cols-[1fr_1.35fr] gap-x-14 gap-y-7">
          <div>
            <h2 id="sap-hoc" className="ui-serif text-xl">Vì sao đi theo thứ tự này</h2>
            <p className="mt-3 text-lg leading-relaxed">Module {at} ({prev.name.toLowerCase()}) cho bạn cách đọc. Từ module {at + 1}, mỗi module dùng cách đọc đó để xử lý một dạng câu hỏi. Học hết các dạng thì ghép lại trong đề đủ 40 câu.</p>
          </div>
          <div>
            <h2 className="ui-serif text-xl">Trong module {at + 1} bạn sẽ học</h2>
            <ol className="mt-3 divide-y divide-line-strong border-y border-line-strong">
              {next.lessons.map((l, i) => <li key={l.key} className="py-3 flex gap-4 justify-between"><span><b>Buổi {i + 1}.</b> {l.title}</span><span className="shrink-0 text-muted">{next.minutes} phút</span></li>)}
              <li className="py-3 flex gap-4 justify-between"><b>Kiểm tra cuối module</b><span className="shrink-0 text-right">Đúng từ 80% để mở module {at + 2}</span></li>
            </ol>
            <p className="mt-3 text-muted">Tổng khoảng {duration(next.lessons.length * next.minutes)}, chưa tính bài kiểm tra.</p>
          </div>
        </section>
      </div>
      <div className="sticky bottom-0 z-20 mt-auto bg-surface border-t border-line-strong">
        <div className="max-w-[72rem] mx-auto px-5 lg:px-14 py-3 flex justify-end">
          <Link href={next.lessons[0].href} className="btn-primary min-h-[46px] max-sm:w-full text-center">Tôi hiểu và tiếp tục Module {at + 1}: {next.name}</Link>
        </div>
      </div>
    </div>
  );
}
