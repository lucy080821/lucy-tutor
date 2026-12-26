"use client";
import { useEffect, useState } from "react";

/** Thẻ đề Part 2. `until`: mốc hết giờ chuẩn bị, null = không đếm. Ghi chú giữ nguyên khi chuyển sang lúc nói. */
export default function CueCard({ card, until, showVi }: { card: { q: string; vi: string; points?: string[] }; until: number | null; showVi?: boolean }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!until) return;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [until]);
  return (
    <div className="mb-5 grid md:grid-cols-2 gap-4 text-left">
      <div lang="en" className="rounded-2xl border border-line-strong bg-surface p-5 text-lg">
        <p className="font-bold">{card.q}</p>
        {showVi && <p lang="vi" className="text-base text-muted">{card.vi}</p>}
        <p className="mt-3">You should say:</p>
        <ul className="list-disc pl-6 space-y-1">{card.points?.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <label className="flex flex-col font-bold">Ghi chú{until ? <span role="timer" className="font-normal text-muted tabular-nums">Còn {Math.max(0, Math.ceil((until - now) / 1000))} giây chuẩn bị</span> : null}
        <textarea lang="en" rows={6} spellCheck={false} placeholder="who / one story / detail / feeling" className="ui-input mt-1.5 w-full flex-1 font-normal text-lg" />
      </label>
    </div>
  );
}
