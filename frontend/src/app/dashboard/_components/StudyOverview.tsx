"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useCourseRows } from "@/components/courses/useCourseRows";
import { IELTS } from "@/lib/speaking/ielts";
import { useTestResults } from "@/components/speaking/kit";

export type Attempt = { id: string; skill: string; source: string; score: number; createdAt: string };
type SkillScores = Record<string, { score: number; hasData: boolean }>;

const RANGES = [[7, "7 ngày"], [30, "30 ngày"], [90, "90 ngày"], [0, "Tất cả"]] as const;
const SKILLS: Record<string, { name: string; href: string }> = {
  SPEAKING: { name: "Nói", href: "/conversation" },
  LISTENING: { name: "Nghe", href: "/listening" },
  READING: { name: "Đọc", href: "/reading" },
  WRITING: { name: "Viết", href: "/writing" },
};
const SOURCES: Record<string, { name: string; href: string }> = {
  SPEAKING_CONVERSATION: { name: "Hội thoại với AI", href: "/conversation" },
  PRONUNCIATION_PRACTICE: { name: "Luyện phát âm", href: "/pronunciation" },
  READING_PRACTICE: { name: "Bài đọc hiểu", href: "/reading" },
  WRITING_PRACTICE: { name: "Bài viết", href: "/writing" },
  LISTENING_EXAM: { name: "Đề luyện nghe", href: "/listening" },
  LISTENING_SRS: { name: "Nghe từ vựng", href: "/listening" },
  LISTENING_FREE: { name: "Nghe tự do", href: "/listening" },
};
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const one = (n: number) => n.toFixed(1).replace(".", ",");

type Point = { day: string; score: number; count: number };
/** Gom lượt luyện theo ngày (giờ máy người học), ngày cũ trước. */
export function byDay(attempts: Attempt[]): Point[] {
  const days = new Map<string, number[]>();
  for (const a of [...attempts].reverse()) {
    const day = new Date(a.createdAt).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
    days.set(day, [...(days.get(day) ?? []), a.score]);
  }
  return [...days].map(([day, xs]) => ({ day, score: Math.round(mean(xs) * 10) / 10, count: xs.length }));
}

/** Đường gấp khúc mảnh, chấm ở điểm cuối, vạch đứt = mục tiêu của người học. */
function Trend({ points, target, label }: { points: Point[]; target: number; label: string }) {
  if (!points.length) return <p className="mt-auto text-sm text-muted">Chưa có lượt luyện nào trong khoảng này.</p>;
  const values = [target, ...points.map((p) => p.score)];
  return (
    <div className="mt-auto h-24" role="img" aria-label={`${label} theo ngày: ${points.map((p) => `${p.day} ${one(p.score)}`).join(", ")}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points} margin={{ top: 10, right: 38, bottom: 6, left: 6 }}>
          <XAxis dataKey="day" hide /><YAxis domain={[Math.min(...values) - 0.3, Math.max(...values) + 0.3]} hide />
          <Tooltip cursor={{ stroke: "var(--line-strong)" }} contentStyle={{ background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 8, padding: "4px 10px", fontSize: 13 }}
            itemStyle={{ color: "var(--foreground)" }} labelStyle={{ color: "var(--muted)" }}
            formatter={(v, _n, p) => [`${one(Number(v))}/10 · ${p.payload.count} lượt`, "Điểm"]} />
          <ReferenceLine y={target} stroke="var(--muted)" strokeDasharray="4 3" label={{ value: one(target), position: "right", offset: 10, fill: "var(--muted)", fontSize: 12 }} />
          <Line type="linear" dataKey="score" stroke="var(--accent)" strokeWidth={2} isAnimationActive={false}
            dot={({ cx, cy, index }) => <circle key={index} cx={cx} cy={cy} r={index === points.length - 1 ? 5 : 0} fill="var(--accent)" />} activeDot={{ r: 5, fill: "var(--accent)" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function Tile({ title, href, onClick, className = "", children }: { title: string; href?: string; onClick?: () => void; className?: string; children: ReactNode }) {
  const arrow = <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>;
  const cls = "-m-2 p-2 rounded-lg text-muted hover:text-foreground cursor-pointer";
  return (
    <section aria-label={title} className={`ov-tile flex flex-col min-h-52 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] text-muted">{title}</h2>
        {href ? <Link href={href} aria-label={`Mở: ${title}`} className={cls}>{arrow}</Link> : onClick && <button type="button" onClick={onClick} aria-label={`Mở: ${title}`} className={cls}>{arrow}</button>}
      </div>
      {children}
    </section>
  );
}

const Big = ({ children, unit }: { children: ReactNode; unit?: string }) => <p className="text-[2.6rem] leading-none mt-2 text-foreground">{children}{unit && <span className="text-lg text-muted ml-1">{unit}</span>}</p>;
const Side = ({ rows }: { rows: [string, string][] }) => (
  <dl className="text-sm grid grid-cols-[auto_auto] gap-x-4 gap-y-0.5 mt-2">{rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{k}</dt><dd className="text-right text-foreground tabular-nums">{v}</dd></div>)}</dl>
);
function Split({ left, right, share }: { left: ReactNode; right: ReactNode; share: number }) {
  return (
    <div className="mt-auto">
      <p className="flex flex-wrap justify-between gap-x-2 text-sm text-muted"><span>{left}</span><span>{right}</span></p>
      <div aria-hidden="true" className="mt-3 flex gap-0.5 h-1">
        {share > 0 && <span className="rounded-full bg-accent" style={{ width: `${share * 100}%` }} />}
        {share < 1 && <span className="flex-1 rounded-full bg-line-strong" />}
      </div>
    </div>
  );
}

/** Tổng quan học tập dạng lưới thẻ số liệu. Mọi con số lấy từ lượt luyện thật; chưa có dữ liệu thì nói rõ là chưa có. */
export default function StudyOverview({ userId, skills, target, streak, xp, onLevel, actions, insights }: {
  userId: string; skills: SkillScores; target: number; streak: number; xp: number;
  onLevel: () => void; actions?: ReactNode; insights: ReactNode;
}) {
  const [range, setRange] = useState(30);
  const [data, setData] = useState<{ attempts: Attempt[]; at: number } | null>(null);
  const [tab, setTab] = useState<"feed" | "tips">("feed");
  const { mine } = useCourseRows();
  const [tests] = useTestResults();

  // `skills` được trang cha làm mới mỗi 30 giây → lấy lại danh sách lượt luyện cùng nhịp
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/skill-progress/${userId}/attempts`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null)).then((d) => { if (Array.isArray(d)) setData({ attempts: d, at: Date.now() }); }).catch(() => {});
    return () => ctrl.abort();
  }, [userId, skills]);

  const all = data?.attempts ?? [];
  const inRange = range ? all.filter((a) => (data?.at ?? 0) - Date.parse(a.createdAt) < range * 86400000) : all;
  const speaking = inRange.filter((a) => a.skill === "SPEAKING");
  const avg = (xs: Attempt[]) => (xs.length ? one(mean(xs.map((a) => a.score))) : "--");
  const best = (xs: Attempt[]) => (xs.length ? one(Math.max(...xs.map((a) => a.score))) : "--");
  const days = byDay(inRange);

  // Khóa đang học = khóa đã chọn có nhiều buổi đã xong nhất
  const course = mine.length ? mine.reduce((a, b) => (b.count > a.count ? b : a)) : null;
  const modules = course?.testId === "ielts" ? IELTS.levels.length : course?.info.modules.length ?? 0; // IELTS: chỉ module của Part 1 có thi thử riêng
  const passed = Array.from({ length: modules }, (_, i) => tests[`${course?.testId}-${i + 1}`]?.pass).filter(Boolean).length;

  const level = Math.floor((1 + Math.sqrt(1 + (4 * xp) / 50)) / 2);
  const from = 50 * level * (level - 1), need = 50 * (level + 1) * level - from;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div role="group" aria-label="Khoảng thời gian" className="flex">
          {RANGES.map(([d, name]) => <button key={d} type="button" onClick={() => setRange(d)} aria-pressed={range === d} className="ov-tab">{name}</button>)}
        </div>
        {actions}
      </div>

      <div className="grid grid-flow-dense grid-cols-2 xl:grid-cols-4 gap-1.5">
        <Tile title="Điểm luyện tập trung bình" className="col-span-2">
          <div className="flex justify-between gap-4 mb-3"><Big unit="/10">{avg(inRange)}</Big><Side rows={[["Lượt luyện", String(inRange.length)], ["Cao nhất", best(inRange)]]} /></div>
          <Trend points={days} target={target} label="Điểm trung bình" />
        </Tile>
        <Tile title="Kỹ năng nói" href="/conversation" className="max-sm:col-span-2">
          <div className="flex justify-between gap-2 mb-3"><Big>{avg(speaking)}</Big><Side rows={[["Lượt", String(speaking.length)], ["Cao nhất", best(speaking)]]} /></div>
          <Trend points={byDay(speaking)} target={target} label="Điểm nói" />
        </Tile>
        <Tile title="Chuỗi ngày học">
          <Big unit="ngày">{streak}</Big>
          <p className="mt-auto text-sm text-muted">{range ? `Trong ${range} ngày qua` : "Từ trước tới nay"} có <b className="text-foreground">{days.length}</b> ngày làm bài luyện có chấm điểm.</p>
        </Tile>
        {course ? (
          <Tile title={course.info.name} href={course.info.href} className="max-sm:col-span-2">
            <Big unit={`/${course.lessons.length} ${course.info.unit ?? "buổi"}`}>{course.count}</Big>
            {course.testId && <p className="text-sm text-muted mt-2">{course.testId === "ielts" ? "Thi thử Part 1: xong" : "Kiểm tra nói: đạt"} {passed}/{modules} module</p>}
            <Split left={<><b className="text-foreground">{course.count}</b> đã xong</>} right={<><b className="text-foreground">{course.lessons.length - course.count}</b> còn lại</>} share={course.count / course.lessons.length} />
          </Tile>
        ) : (
          <Tile title="Khóa học" className="max-sm:col-span-2"><p className="mt-auto text-muted">Bạn chưa chọn khóa nào.</p></Tile>
        )}
        <Tile title="Cấp độ" onClick={onLevel}>
          <Big>{level}</Big>
          <p className="text-sm text-muted mt-2">Tổng {xp} XP</p>
          <Split left={<><b className="text-foreground">{xp - from}</b> XP</>} right={<>còn <b className="text-foreground">{need - xp + from}</b> XP lên cấp</>} share={(xp - from) / need} />
        </Tile>
        <Tile title="Điểm từng kỹ năng" className="col-span-2">
          <ul className="mt-2 flex-1 flex flex-col justify-between">
            {Object.entries(SKILLS).filter(([k]) => k !== "LISTENING" || skills[k]?.hasData).map(([k, s]) => {
              const v = skills[k];
              return (
                <li key={k}><Link href={s.href} className="flex items-center gap-3 min-h-9 text-[15px] text-foreground hover:text-primary">
                  <span className="w-14">{s.name}</span>
                  <span aria-hidden="true" className="flex-1 h-1 rounded-full bg-line-strong overflow-hidden"><span className="block h-full rounded-full bg-accent" style={{ width: v?.hasData ? `${v.score * 10}%` : 0 }} /></span>
                  <span className="w-24 text-right tabular-nums">{v?.hasData ? <>{one(v.score)}<span className="text-muted"> / {one(target)}</span></> : <span className="text-muted">Luyện thử</span>}</span>
                </Link></li>
              );
            })}
          </ul>
          <p className="text-xs text-muted">Trung bình 10 lượt gần nhất / mục tiêu của bạn</p>
        </Tile>
      </div>

      <div role="group" aria-label="Chi tiết" className="flex mt-8 mb-3">
        <button type="button" onClick={() => setTab("feed")} aria-pressed={tab === "feed"} className="ov-tab">Hoạt động gần đây</button>
        <button type="button" onClick={() => setTab("tips")} aria-pressed={tab === "tips"} className="ov-tab">Gợi ý học tập</button>
      </div>
      {tab === "tips" ? insights : (
        <div className="ov-tile overflow-x-auto">
          {inRange.length === 0 ? (
            <p className="py-6 text-center text-muted">{data ? "Chưa có lượt luyện nào trong khoảng này." : "Đang tải..."} <Link href="/conversation" className="font-bold text-primary underline underline-offset-4">Nói thử với AI</Link></p>
          ) : (
            <table className="w-full text-[15px] text-left">
              <thead className="text-muted"><tr>{["Lúc", "Bài luyện", "Kỹ năng", "Điểm", ""].map((h, i) => <th key={i} className={`font-normal pb-3 pr-4 ${i === 2 ? "hidden sm:table-cell" : ""}`}>{h || <span className="sr-only">Thao tác</span>}</th>)}</tr></thead>
              <tbody>
                {inRange.slice(0, 8).map((a) => {
                  const src = SOURCES[a.source] ?? { name: a.source.startsWith("IELTS") ? "Đề IELTS" : "Bài luyện", href: SKILLS[a.skill]?.href ?? "/dashboard" };
                  const ok = a.score >= target;
                  return (
                    <tr key={a.id} className="border-t border-line">
                      <td className="py-3 pr-4 whitespace-nowrap text-muted tabular-nums">{new Date(a.createdAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</td>
                      <td className="py-3 pr-4">{src.name}</td>
                      <td className="py-3 pr-4 text-muted hidden sm:table-cell">{SKILLS[a.skill]?.name}</td>
                      <td className={`py-3 pr-4 whitespace-nowrap tabular-nums ${ok ? "text-emerald-700" : "text-foreground"}`}>{one(a.score)}{ok && <span className="hidden sm:inline"> · ✓ Đạt mục tiêu</span>}</td>
                      <td className="py-1.5 text-right"><Link href={src.href} className="ov-tab whitespace-nowrap" aria-label={`Luyện lại: ${src.name}`}>Luyện lại</Link></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
