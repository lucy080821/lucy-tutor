"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

// Câu nối: kéo lựa chọn thả vào ô. Không kéo được (điện thoại, bàn phím) thì bấm lựa chọn rồi bấm ô, hoặc bấm ô để mở danh sách ngay tại chỗ.
type Values = Record<string, number | undefined>;
type Match = {
  options: string[]; values: Values; used: (i: number) => boolean;
  picked: number | null; pick: (i: number | null, from?: string) => void;
  open: string | null; setOpen: (id: string | null) => void;
  put: (id: string, i: number | undefined) => void;
};
const Ctx = createContext<Match | null>(null);

/** `once`: mỗi lựa chọn chỉ dùng 1 lần, thả sang ô khác thì rời ô cũ. `onChange` nhận mọi ô đổi trong 1 lần. */
export function MatchGroup({ options, values, once, onChange, children }: { options: string[]; values: Values; once: boolean; onChange: (patch: Values) => void; children: ReactNode }) {
  const [held, setHeld] = useState<{ i: number; from?: string } | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const put = (id: string, i: number | undefined) => {
    const patch: Values = { [id]: i };
    if (i !== undefined) for (const k of Object.keys(values)) if (k !== id && values[k] === i && (once || k === held?.from)) patch[k] = undefined;
    onChange(patch);
    setHeld(null);
    setOpen(null);
  };
  return (
    <Ctx.Provider value={{ options, values, used: (i) => Object.values(values).includes(i), picked: held?.i ?? null, pick: (i, from) => setHeld(i === null ? null : { i, from }), open, setOpen, put }}>
      {children}
    </Ctx.Provider>
  );
}

const Grip = () => <svg viewBox="0 0 10 16" width="9" height="15" fill="currentColor" aria-hidden="true" className="shrink-0 opacity-50"><path d="M2 2h2v2H2zM6 2h2v2H6zM2 7h2v2H2zM6 7h2v2H6zM2 12h2v2H2zM6 12h2v2H6z" /></svg>;

export function MatchBank() {
  const m = useContext(Ctx)!;
  return (
    <div>
      <p className="text-[0.9em] text-muted">Kéo lựa chọn thả vào ô, hoặc bấm vào ô để chọn.</p>
      <ul lang="en" className="mt-2 flex flex-wrap gap-2">
        {m.options.map((o, i) => (
          <li key={o} className="max-w-full">
            <button type="button" draggable aria-pressed={m.picked === i} onClick={() => m.pick(m.picked === i ? null : i)}
              onDragStart={(e) => { e.dataTransfer.setData("text/plain", o); e.dataTransfer.effectAllowed = "move"; m.pick(i); }} onDragEnd={() => m.pick(null)}
              className={`min-h-10 px-3 py-1.5 rounded-lg border-2 text-left leading-snug inline-flex items-center gap-2.5 cursor-grab active:cursor-grabbing ${m.picked === i ? "border-primary bg-primary-soft text-primary" : m.used(i) ? "border-dashed border-line-strong text-muted" : "border-line-strong bg-surface text-foreground hover:border-primary"}`}>
              <Grip />{o}{m.used(i) && <span className="sr-only" lang="vi"> (đã dùng)</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MatchSlot({ id, label }: { id: string; label: string }) {
  const m = useContext(Ctx)!;
  const [over, setOver] = useState(false);
  const v = m.values[id], open = m.open === id;
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1">
        <button type="button" data-answer aria-label={`${label}: ${v === undefined ? "chưa chọn" : m.options[v]}`} aria-expanded={open} draggable={v !== undefined}
          onClick={() => (m.picked !== null ? m.put(id, m.picked) : m.setOpen(open ? null : id))}
          onDragStart={(e) => { if (v === undefined) return; e.dataTransfer.setData("text/plain", m.options[v]); e.dataTransfer.effectAllowed = "move"; m.pick(v, id); }} onDragEnd={() => m.pick(null)}
          onDragOver={(e) => { if (m.picked === null) return; e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); if (m.picked !== null) m.put(id, m.picked); }}
          className={`flex-1 min-w-0 min-h-11 px-3 py-1.5 rounded-lg border-2 text-left leading-snug cursor-pointer ${over ? "border-primary bg-primary-soft" : v !== undefined ? "border-primary text-primary font-bold" : m.picked !== null ? "border-dashed border-primary text-muted" : "border-dashed border-line-strong text-muted"}`}>
          {v === undefined ? "Thả vào đây" : <span lang="en">{m.options[v]}</span>}
        </button>
        {v !== undefined && <button type="button" aria-label={`Bỏ lựa chọn ở ${label}`} onClick={() => m.put(id, undefined)} className="shrink-0 w-10 h-10 rounded-full text-xl text-muted hover:bg-primary-soft cursor-pointer">×</button>}
      </div>
      {open && (
        <ul lang="en" className="mt-1.5 rounded-lg border border-line-strong bg-surface divide-y divide-line">
          {m.options.map((o, i) => <li key={o}><button type="button" onClick={() => m.put(id, i)} className={`w-full min-h-10 px-3 py-1.5 text-left leading-snug hover:bg-primary-soft cursor-pointer ${v === i ? "font-bold text-primary" : m.used(i) ? "text-muted" : ""}`}>{o}</button></li>)}
        </ul>
      )}
    </div>
  );
}
