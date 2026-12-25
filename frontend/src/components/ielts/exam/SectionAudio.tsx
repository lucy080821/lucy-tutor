"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import { formatClock } from "./examHooks";

/** PRACTICE: nghe lại, tua thoải mái. EXAM: phát 1 lần, không dừng. */
export type AudioMode = "PRACTICE" | "EXAM";

// Dừng mọi audio khác khi 1 Part bắt đầu phát (tránh 2 Part phát chồng lên nhau)
function pauseOthers(self: HTMLAudioElement) {
  document.querySelectorAll<HTMLAudioElement>("audio[data-exam-audio]").forEach((a) => { if (a !== self) a.pause(); });
}

export default function SectionAudio({ src, label, mode, played, autoPlay, onEnded }: { src: string; label: string; mode: AudioMode; played: boolean; autoPlay: boolean; onEnded: () => void }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const play = useCallback(() => {
    const a = ref.current;
    if (!a) return;
    a.play().catch(() => {
      Swal.fire({ toast: true, position: "top", icon: "info", title: `Bấm "Phát audio" để nghe ${label}`, timer: 3000, showConfirmButton: false });
    });
  }, [label]);

  useEffect(() => { if (autoPlay && !played && mode === "EXAM") play(); }, [autoPlay, played, mode, play]);
  useEffect(() => { if (ref.current) ref.current.volume = volume; }, [volume]);

  if (mode === "PRACTICE") {
    return (
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline text-sm font-bold text-primary whitespace-nowrap">{label}</span>
        <audio data-exam-audio src={src} controls preload="metadata" className="w-full h-10" onPlay={(e) => pauseOthers(e.currentTarget)} />
      </div>
    );
  }

  const pct = duration ? Math.min(100, (time / duration) * 100) : 0;
  return (
    <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
      <audio
        ref={ref}
        data-exam-audio
        src={src}
        preload="auto"
        onPlay={(e) => { pauseOthers(e.currentTarget); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => { setPlaying(false); onEnded(); }}
      />
      {played ? (
        <p className="text-sm font-semibold text-emerald-700">✓ Đã nghe xong {label} — đề thi thật chỉ phát 1 lần.</p>
      ) : playing ? (
        <>
          <span className="text-sm font-bold text-primary whitespace-nowrap">{label} đang phát</span>
          <div className="flex-1 min-w-[8rem] h-2 rounded-full bg-white overflow-hidden" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs font-mono tabular-nums text-muted whitespace-nowrap">{formatClock(Math.floor(time))} / {duration ? formatClock(Math.floor(duration)) : "--:--"}</span>
        </>
      ) : (
        <>
          <button onClick={play} className="btn-primary px-5 py-2 text-sm cursor-pointer whitespace-nowrap">▶ Phát audio {label}</button>
          <span className="text-xs text-muted">Chỉ được nghe 1 lần, không tạm dừng/tua. Đọc trước câu hỏi rồi hãy bấm.</span>
        </>
      )}
      {!played && (
        <label className="flex items-center gap-2 text-xs text-muted whitespace-nowrap sm:ml-auto">
          Âm lượng
          <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-24 accent-primary cursor-pointer" />
        </label>
      )}
    </div>
  );
}
