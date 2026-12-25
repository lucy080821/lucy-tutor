"use client";
import { useState } from "react";
import { courseStatus, type Course } from "@/lib/courses";

/** Danh sách khóa để tích chọn, chọn được nhiều khóa một lúc. */
export default function CoursePicker({ courses, onPick }: { courses: Course[]; onPick: (slugs: string[]) => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (picked.length) onPick(picked); }}>
      <ul className="grid lg:grid-cols-2 gap-3">
        {courses.map((c) => {
          const on = picked.includes(c.slug);
          return (
            <li key={c.slug}>
              <label className={`h-full flex items-center gap-3.5 rounded-[28px] border p-2.5 pr-4 cursor-pointer transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${on ? "bg-primary border-primary text-white" : "bg-surface border-line-strong hover:border-primary"}`}>
                <input type="checkbox" className="sr-only" checked={on} onChange={() => setPicked(on ? picked.filter((s) => s !== c.slug) : [...picked, c.slug])} />
                <img src={c.thumb} alt="" width={960} height={540} className="w-20 h-16 sm:w-24 sm:h-[72px] shrink-0 object-cover rounded-[20px]" />
                <span className="flex-1 min-w-0">
                  <b className="block text-lg leading-snug">{c.name}</b>
                  <span className={`block text-[15px] ${on ? "text-white/85" : "text-muted"}`}>{courseStatus(c)}</span>
                </span>
                <span aria-hidden="true" className={`w-6 h-6 shrink-0 rounded-full border-2 grid place-items-center text-sm font-bold ${on ? "border-white bg-white/20" : "border-line-strong"}`}>{on && "✓"}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <button type="submit" disabled={!picked.length} className="btn-primary mt-6 min-h-[48px] px-7 cursor-pointer disabled:cursor-default">
        {picked.length ? `Học ${picked.length} khóa đã chọn` : "Chọn ít nhất 1 khóa"}
      </button>
    </form>
  );
}
