"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSessionUserId } from "@/lib/session";
import { loginHref, post } from "./AddVocabCard";

const LABEL = { idle: "+ Phòng Gym", saving: "Đang lưu…", saved: "✓ Đã thêm", existed: "✓ Đã có sẵn", error: "Lỗi, thử lại" };

/** Lưu 1 từ có sẵn nghĩa vào Phòng Gym Từ Vựng */
export default function AddWordButton({ w }: { w: { en: string; ipa: string; vi: string; ex: string } }) {
  const router = useRouter();
  const [step, setStep] = useState<keyof typeof LABEL>("idle");
  const add = async () => {
    const userId = getSessionUserId();
    if (!userId) return router.push(loginHref());
    setStep("saving");
    try {
      const d = await post("/api/srs/vocab/custom", { userId, word: w.en, meaning: w.vi, phonetic: w.ipa, example: w.ex, skipIfExists: true });
      setStep(d.existed ? "existed" : "saved");
    } catch { setStep("error"); }
  };
  const done = step === "saved" || step === "existed";
  return (
    <button type="button" onClick={add} disabled={done || step === "saving"} title="Thêm vào Phòng Gym từ vựng" aria-live="polite"
      className={`min-h-10 rounded-full border px-4 py-2 text-sm font-bold whitespace-nowrap ${done ? "border-emerald-600 bg-emerald-50 text-emerald-800" : step === "error" ? "border-red-400 bg-red-50 text-red-800 cursor-pointer" : "border-primary bg-primary-soft text-primary cursor-pointer"}`}>
      {LABEL[step]}<span className="sr-only">: {w.en}</span>
    </button>
  );
}
