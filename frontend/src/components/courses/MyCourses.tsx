"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useChosenCourses, useSynced } from "@/components/speaking/kit";
import CoursePicker from "./CoursePicker";
import { useCourseRows, type CourseRow } from "./useCourseRows";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const unit = (r: CourseRow) => r.info.unit ?? "buổi";
const place = (r: CourseRow) => (r.next ? `${unit(r)} ${r.lessons.indexOf(r.next) + 1}` : "Đã xong");

/** Mỗi vạch là 1 buổi */
function Bars({ row, on, off }: { row: CourseRow; on: string; off: string }) {
  return (
    <span aria-hidden="true" className="flex gap-[3px]">
      {row.lessons.map((l, i) => <span key={l.key} className={`h-1.5 flex-1 rounded-full ${i > 0 && row.lessons[i - 1].level !== l.level ? "ml-1.5" : ""} ${row.isDone(l) ? on : l === row.next ? "bg-highlight" : off}`} />)}
    </span>
  );
}

/** Khóa đang học: ảnh lớn, đúng bước đang dở, một nút duy nhất */
function NowCard({ row }: { row: CourseRow }) {
  return (
    <section aria-labelledby="dang-hoc" className="relative isolate overflow-hidden rounded-[28px] text-white min-h-[380px] md:min-h-[420px] flex flex-col justify-between p-6 md:p-8">
      <img src={row.info.thumb} alt="" width={960} height={540} className="absolute inset-0 -z-20 w-full h-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/60 to-black/45" />
      <p className="text-lg">{row.info.name}</p>
      <div className="mt-24">
        <h1 id="dang-hoc" className="ui-serif text-[2rem] leading-tight md:text-5xl max-w-[18em]">{row.next ? row.next.title : "Bạn đã xong khóa này"}</h1>
        <div className="mt-6 max-w-2xl"><Bars row={row} on="bg-white" off="bg-white/30" /></div>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <dl className="flex flex-wrap gap-x-9 gap-y-3">
            {[[`${row.count}/${row.lessons.length}`, `${unit(row)} đã xong`], [place(row), "đang ở"], ...(row.step ? [[row.step.name, "bước tiếp theo"]] : [])].map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse"><dt className="text-white/85">{k}</dt><dd className="text-xl font-bold first-letter:uppercase">{v}</dd></div>
            ))}
          </dl>
          <Link href={row.nextHref} className="btn-highlight min-h-[50px] px-8 text-base max-sm:w-full">{row.next ? (row.started ? "Học tiếp" : "Bắt đầu học") : "Xem lại khóa"}</Link>
        </div>
      </div>
    </section>
  );
}

function CourseCard({ row }: { row: CourseRow }) {
  return (
    <li className="ui-card rounded-[26px] p-2.5 flex flex-col">
      <img src={row.info.thumb} alt="" width={960} height={540} loading="lazy" className="w-full aspect-[2/1] object-cover rounded-[18px]" />
      <div className="px-2.5 pt-4 pb-1 flex-1 flex flex-col">
        <h3 className="ui-serif text-2xl leading-snug"><Link href={row.info.href} className="hover:underline decoration-1 underline-offset-4">{row.info.name}</Link></h3>
        <p className="mt-1 mb-4 text-muted">{row.next ? <><span className="inline-block first-letter:uppercase">{place(row)}</span>: {row.next.title}</> : "Bạn đã xong khóa này"}</p>
        <div className="mt-auto"><Bars row={row} on="bg-primary" off="bg-line-strong" /></div>
        <p className="mt-2 text-muted"><b className="text-foreground">{row.count}/{row.lessons.length}</b> {unit(row)} đã xong</p>
      </div>
      <Link href={row.nextHref} aria-label={`${row.started ? "Học tiếp" : "Bắt đầu học"}: ${row.info.name}`} className="btn-primary mt-3 min-h-[46px]">{row.next ? (row.started ? "Học tiếp" : "Bắt đầu học") : "Xem lại khóa"}</Link>
    </li>
  );
}

/** Đầu dashboard: chỉ các khóa học viên đã chọn, chưa chọn khóa nào thì mời chọn. */
export default function MyCourses({ userId }: { userId: string }) {
  const { mine, others } = useCourseRows();
  const [, choose] = useChosenCourses();
  const synced = useSynced();
  const [adding, setAdding] = useState(false);
  const [due, setDue] = useState<number | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${API}/api/srs/stats/${userId}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (typeof d?.dueTodayCount === "number") setDue(d.dueTodayCount); })
      .catch(() => { /* không có số thì ẩn dòng ôn từ */ });
    return () => ctrl.abort();
  }, [userId]);

  // Máy mới: chờ lấy khóa từ tài khoản về rồi mới dám nói "chưa chọn"
  if (!mine.length && !synced) return <div className="skeleton h-[420px] rounded-[28px] mb-10" aria-busy="true" />;
  if (!mine.length) return (
    <section aria-labelledby="chon-khoa" className="mb-10">
      <h1 id="chon-khoa" className="ui-serif text-4xl md:text-5xl">Bạn chưa chọn khóa nào</h1>
      <p className="mt-3 mb-7 text-lg text-muted max-w-[38em]">Chọn khóa bạn muốn học. Trang này chỉ hiện những khóa bạn đã chọn, sau này thêm khóa khác lúc nào cũng được.</p>
      <CoursePicker courses={others} onPick={(s) => choose(...s)} />
      <p className="mt-6 text-muted">Chưa biết nên học khóa nào? <Link href="/kiem-tra-trinh-do-tieng-anh" className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4">Kiểm tra đầu vào, khoảng 15 phút</Link></p>
    </section>
  );

  const now = mine.find((r) => r.started && r.next) ?? mine.find((r) => r.next) ?? mine[0];
  const rest = mine.filter((r) => r !== now);
  return (
    <div className="mb-10">
      <NowCard row={now} />
      {due !== null && due > 0 && (
        <Link href="/gym" className="ui-card ui-card-hover mt-4 px-6 py-4 flex flex-wrap items-center justify-between gap-x-6"><b>Hôm nay có {due} từ cần ôn</b><span className="font-bold text-primary">Mở Phòng Gym Từ Vựng</span></Link>
      )}
      {(rest.length > 0 || others.length > 0) && (
        <section aria-labelledby="khoa-khac" className="mt-9">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 id="khoa-khac" className="ui-serif text-3xl">{adding ? "Thêm khóa" : rest.length ? "Khóa khác của bạn" : "Muốn học thêm?"}</h2>
            {others.length > 0 && <button type="button" onClick={() => setAdding(!adding)} aria-expanded={adding} className="btn-outline min-h-11 cursor-pointer">{adding ? "Đóng" : "Thêm khóa"}</button>}
          </div>
          {adding
            ? <CoursePicker courses={others} onPick={(s) => { choose(...s); setAdding(false); }} />
            : rest.length > 0 && <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{rest.map((r) => <CourseCard key={r.info.slug} row={r} />)}</ul>}
        </section>
      )}
    </div>
  );
}
