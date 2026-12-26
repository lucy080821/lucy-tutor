"use client";
import { useMemo } from "react";
import { useStored } from "@/components/speaking/kit";
import HighlightableHtml, { type StoredHighlight } from "./HighlightableHtml";

const parse = (raw: string): StoredHighlight[] => { try { const v = JSON.parse(raw || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };

/** Bài đọc của khóa học: bút tô, ghi chú, dịch và lưu từ. Phần tô và ghi chú nhớ trên máy theo `id` của bài. */
export default function PassageText({ id, html, className, vocab = true }: { id: string; html: string; className?: string; /** Tắt khi thi thật: không cho tra từ */ vocab?: boolean }) {
  const [raw, store] = useStored(`lucy_passage_hl:${id}`);
  const marks = useMemo(() => parse(raw), [raw]);
  return <HighlightableHtml pen vocab={vocab} html={html} initialHighlights={marks} onChange={(list) => store(list.length ? JSON.stringify(list) : "")} className={className} />;
}
