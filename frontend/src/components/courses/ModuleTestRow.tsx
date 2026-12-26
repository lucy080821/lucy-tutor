"use client";
import Link from "next/link";
import { useTestResults } from "@/components/speaking/kit";

/** Dòng "Kiểm tra cuối module" ở đề cương, kèm điểm cao nhất. `band`: Writing lưu band, các khóa khác lưu điểm /100 */
export default function ModuleTestRow({ id, href, band }: { id: string; href: string; band: boolean }) {
  const [tests] = useTestResults();
  const r = tests[id];
  return (
    <Link href={href} className="border-t border-line px-5 sm:px-6 py-3 min-h-12 flex items-center justify-between gap-4 font-bold text-primary hover:underline underline-offset-4">
      Kiểm tra cuối module
      <span className={r?.pass && !band ? "text-emerald-700" : undefined}>{!r ? "Làm bài" : band ? `Band ${r.score.toFixed(1)}` : `${r.pass ? "Đạt" : "Chưa đạt"}, ${r.score}/100`}</span>
    </Link>
  );
}
