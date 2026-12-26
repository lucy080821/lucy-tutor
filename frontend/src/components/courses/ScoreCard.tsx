import type { ReactNode } from "react";

/** Vòng tròn điểm: `value` 0–1 là phần được tô */
function Ring({ value, text, label, full }: { value: number; text: string; label: string; full: boolean }) {
  return (
    <div className="text-center">
      <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto">
        <svg aria-hidden="true" viewBox="0 0 100 100" className={`w-full h-full -rotate-90 ${full ? "text-emerald-600" : "text-primary"}`} fill="none" stroke="currentColor" strokeWidth="9">
          <circle cx="50" cy="50" r="44" className="opacity-15" />
          {value > 0 && <circle cx="50" cy="50" r="44" pathLength="1" strokeDasharray={`${Math.min(1, value)} 1`} strokeLinecap={value < 1 ? "round" : "butt"} />}
        </svg>
        <span className={`absolute inset-0 grid place-items-center font-bold ${text.length > 5 ? "text-2xl" : "text-3xl"} ${full ? "text-emerald-700" : "text-primary"}`}>{text}</span>
      </div>
      <p className="mt-1.5 font-bold">{label}</p>
    </div>
  );
}

/** Bảng kết quả sau khi nộp bài: Lucy, lời nhận xét theo số câu đúng, các vòng điểm. `children`: phần thêm dưới lời nhận xét */
export default function ScoreCard({ right, total, extra, title, note, children }: { right: number; total: number; extra?: { value: number; text: string; label: string }; title?: string; note: string; children?: ReactNode }) {
  const ratio = right / total, full = right === total;
  const [mood, praise] = full ? ["hao-hung", "Xuất sắc, đúng hết rồi!"] : ratio >= 0.7 ? ["vui-ve", "Làm tốt lắm!"] : ratio >= 0.4 ? ["nhay-mat", "Khá rồi, cố thêm chút nữa nhé!"] : ["hoc-tap", "Không sao, mình xem lại từng câu nhé."];
  return (
    <div className={`rounded-2xl border p-5 sm:p-7 flex flex-col sm:flex-row items-center gap-5 sm:gap-8 ${full ? "border-emerald-200 bg-emerald-50" : "border-line-strong bg-primary-soft"}`}>
      <img src={`/images/lucy/${mood}.webp`} alt="" width={160} height={176} className="w-32 h-36 sm:w-36 sm:h-40 shrink-0 object-contain" />
      <div className="min-w-0 flex-1 text-center sm:text-left">
        <p className="text-2xl font-bold leading-snug">{title ?? praise}</p>
        <p className="mt-2 text-lg">{note}</p>
        {children}
      </div>
      <div className="flex flex-wrap justify-center gap-6 shrink-0">
        {extra && <Ring {...extra} full={extra.value >= 1} />}
        <Ring value={ratio} text={`${right}/${total}`} label="câu đúng" full={full} />
      </div>
    </div>
  );
}
