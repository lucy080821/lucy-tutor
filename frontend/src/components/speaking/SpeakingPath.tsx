"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import { SPEAKING_LESSONS, SPEAKING_LEVELS, SPEAKING_PATH } from "@/lib/speaking/lessons";
import { useSpeakingProgress } from "./kit";

/** Lộ trình 4 cấp. "Khoá" chỉ là gợi ý thứ tự trên trình duyệt: bài đầu mỗi cấp luôn mở, giáo viên mở được mọi bài. */
export default function SpeakingPath() {
  const router = useRouter();
  const [done] = useSpeakingProgress();
  const isOpen = (i: number) => {
    const l = SPEAKING_LESSONS[i], prev = SPEAKING_LESSONS[i - 1];
    return !prev || prev.level !== l.level || !!done[prev.slug] || !!done[l.slug];
  };
  const count = SPEAKING_LESSONS.filter((l) => done[l.slug]).length;
  const nextUp = SPEAKING_LESSONS.find((l) => !done[l.slug]);

  const askOpen = async (i: number) => {
    const prev = SPEAKING_LESSONS[i - 1];
    const r = await Swal.fire({
      title: "Học bài trước đã nhé?", text: `Bài này nối tiếp bài "${prev.title}". Giáo viên hoặc bạn đã biết rồi thì cứ mở luôn.`,
      showCancelButton: true, confirmButtonText: "Vẫn mở bài này", cancelButtonText: "Để sau",
    });
    if (r.isConfirmed) router.push(`${SPEAKING_PATH}/${SPEAKING_LESSONS[i].slug}`);
  };

  return (
    <div>
      {count > 0 && nextUp && (
        <div className="ui-card p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-bold text-foreground">Em đã xong {count}/{SPEAKING_LESSONS.length} bài.</p>
          <Link href={`${SPEAKING_PATH}/${nextUp.slug}`} className="btn-primary px-5 py-2.5">Học tiếp: {nextUp.title}</Link>
        </div>
      )}
      <ol className="space-y-8">
        {SPEAKING_LEVELS.map((lv) => (
          <li key={lv.id} className="relative pl-6 sm:pl-10 border-l-4 border-primary/15">
            <span aria-hidden="true" className="absolute -left-[22px] top-0 w-10 h-10 rounded-full bg-primary text-white font-extrabold flex items-center justify-center border-4 border-background">{lv.id}</span>
            <h3 className="text-xl font-extrabold text-primary pl-1">Cấp {lv.id}: {lv.name} <span className="ui-badge align-middle ml-1">{lv.grades}</span></h3>
            <p className="text-muted pl-1">{lv.desc}</p>
            <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SPEAKING_LESSONS.map((l, i) => l.level === lv.id && (
                <li key={l.slug}>
                  <Link href={`${SPEAKING_PATH}/${l.slug}`} onClick={(e) => { if (!isOpen(i)) { e.preventDefault(); askOpen(i); } }}
                    className={`ui-card ui-card-hover p-5 h-full flex flex-col ${isOpen(i) ? "" : "opacity-65"}`}>
                    <span className="text-3xl tracking-widest" aria-hidden="true">{l.vocab.slice(0, 3).map((v) => v.pic).join("")}</span>
                    <span className="block mt-3 text-lg font-extrabold text-primary">{l.title}</span>
                    <span className="block text-sm font-bold text-foreground" lang="en">{l.en}</span>
                    <span className="block text-sm text-muted mt-1 flex-1">{l.goal}</span>
                    <span className={`mt-3 text-sm font-bold ${done[l.slug] ? "text-emerald-700" : "text-muted"}`}>
                      {done[l.slug] ? `✓ Đã xong · ${done[l.slug]}/3 sao` : isOpen(i) ? "Bắt đầu học" : "Mở sau khi xong bài trước"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
