import type { Block, MapItem } from "@/lib/courseLessons/types";

type Chart = Extract<Block, { t: "chart" }>;
export type Figure = Extract<Block, { t: "chart" | "process" | "map" }>;
// Đã kiểm bằng bộ so màu cho người mù màu, nền sáng và tối; đường còn khác nhau ở nét đứt
const COLORS = ["#4068d6", "#c2621a", "#12917f", "#a34fc4"];
const DASH = [undefined, "7 5", "2 5", "12 4 2 4"];

/** Hình cho đề Task 1: biểu đồ, sơ đồ quy trình, bản đồ */
export function FigureView({ b }: { b: Figure }) {
  if (b.t === "process") return (
    <figure className="max-w-[48rem] rounded-2xl bg-white p-5">
      <figcaption lang="en" className="font-bold">{b.title}</figcaption>
      <ol lang="en" className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {b.steps.map((s, i) => <li key={s} className="rounded-xl bg-primary-soft p-3 leading-snug"><span className="ui-serif block text-2xl text-primary">{i + 1}</span>{s}</li>)}
      </ol>
      <p className="mt-3 text-muted">{b.cycle ? "Xong bước cuối thì quay lại bước 1." : "Đọc theo số thứ tự, từ trái sang phải."}</p>
    </figure>
  );
  if (b.t === "map") return (
    <figure className="max-w-[60em] rounded-2xl bg-white p-5">
      <figcaption lang="en" className="font-bold">{b.title}</figcaption>
      <div lang="en" className="mt-4 grid sm:grid-cols-2 gap-5">{b.panels.map((p) => <MapPanel key={p.name} {...p} />)}</div>
      <p className="mt-3 text-muted">Phía trên bản đồ là hướng bắc.</p>
    </figure>
  );
  const table = (
    <div className="overflow-x-auto"><table lang="en" className="ui-table w-full"><thead><tr><th><span className="sr-only">Mục</span></th>{b.series.map((s) => <th key={s.name}>{s.name}</th>)}</tr></thead>
      <tbody>{b.x.map((x, i) => <tr key={x}><td className="font-bold">{x}</td>{b.series.map((s) => <td key={s.name} className="tabular-nums">{s.values[i]}{b.unit}</td>)}</tr>)}</tbody></table></div>
  );
  return (
    <figure className="max-w-[48rem] rounded-2xl bg-white p-5">
      <figcaption><span lang="en" className="font-bold">{b.title}</span><span className="block text-muted">Số liệu minh họa, soạn riêng cho bài học.</span></figcaption>
      <div className="mt-3">{b.kind === "table" ? table : b.kind === "pie" ? <Pies b={b} /> : <Axes b={b} />}</div>
      {b.kind !== "table" && <details className="mt-2"><summary className="cursor-pointer min-h-10 flex items-center font-bold text-primary">Xem bảng số liệu</summary>{table}</details>}
    </figure>
  );
}

const Legend = ({ names, dashed }: { names: string[]; dashed?: boolean }) => (
  <ul lang="en" className="mb-3 flex flex-wrap gap-x-5 gap-y-1">{names.map((n, k) => <li key={n} className="flex items-center gap-2"><svg width="22" height="10" aria-hidden="true"><line x1="0" x2="22" y1="5" y2="5" stroke={COLORS[k]} strokeWidth="5" strokeDasharray={dashed ? DASH[k] : undefined} /></svg>{n}</li>)}</ul>
);

function Axes({ b }: { b: Chart }) {
  const top = b.max ?? 80, bar = b.kind === "bar", n = b.series.length;
  const Y = (v: number) => 230 - (v / top) * 208;
  const band = 420 / b.x.length, w = Math.min(34, (band * 0.72) / n);
  const X = (i: number) => (bar ? 48 + band * (i + 0.5) : 60 + (i * 396) / (b.x.length - 1));
  return (
    <>
      <Legend names={b.series.map((s) => s.name)} dashed={!bar} />
      <svg viewBox="0 0 480 262" role="img" aria-label={`${b.title}. Số liệu đầy đủ ở bảng bên dưới.`} className="w-full h-auto text-[13px] max-sm:text-[17px]">
        {[0, 1, 2, 3, 4].map((k) => (top * k) / 4).map((v) => <g key={v}><line x1="44" x2="472" y1={Y(v)} y2={Y(v)} stroke="var(--line)" /><text x="38" y={Y(v) + 4} textAnchor="end" fill="var(--muted)">{v}{b.unit === "%" ? "%" : ""}</text></g>)}
        {b.x.map((x, i) => <text key={x} x={X(i)} y="252" textAnchor="middle" fill="var(--muted)">{x}</text>)}
        {b.series.map((s, k) => bar ? s.values.map((v, i) => (
          <rect key={`${k}-${i}`} x={X(i) - (n * w) / 2 + k * w + 1} width={w - 2} y={Y(v)} height={230 - Y(v)} rx="3" fill={COLORS[k]}><title>{`${s.name}, ${b.x[i]}: ${v}${b.unit}`}</title></rect>
        )) : (
          <g key={s.name}>
            <polyline points={s.values.map((v, i) => `${X(i)},${Y(v)}`).join(" ")} fill="none" stroke={COLORS[k]} strokeDasharray={DASH[k]} strokeWidth="2.5" strokeLinejoin="round" />
            {s.values.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r="4.5" fill={COLORS[k]} stroke="var(--surface)" strokeWidth="2"><title>{`${s.name}, ${b.x[i]}: ${v}${b.unit}`}</title></circle>)}
          </g>
        ))}
      </svg>
    </>
  );
}

function Pies({ b }: { b: Chart }) {
  const at = (deg: number, r: number) => `${80 + r * Math.sin((deg * Math.PI) / 180)} ${80 - r * Math.cos((deg * Math.PI) / 180)}`;
  return (
    <>
      <Legend names={b.series.map((s) => s.name)} />
      <div className="grid grid-cols-2 gap-4">
        {b.x.map((x, i) => {
          const ends = b.series.map((_, k) => b.series.slice(0, k + 1).reduce((t, s) => t + s.values[i], 0) * 3.6);
          return (
            <svg key={x} viewBox="0 0 160 184" role="img" aria-label={`${x}: ${b.series.map((s) => `${s.name} ${s.values[i]}${b.unit}`).join(", ")}`} className="w-full h-auto text-[13px]">
              {b.series.map((s, k) => {
                const from = k ? ends[k - 1] : 0, mid = (from + ends[k]) / 2;
                const [tx, ty] = at(mid, 48).split(" ");
                return <g key={s.name}><path d={`M80 80L${at(from, 74)}A74 74 0 ${ends[k] - from > 180 ? 1 : 0} 1 ${at(ends[k], 74)}Z`} fill={COLORS[k]} stroke="var(--surface)" strokeWidth="2" /><text x={tx} y={Number(ty) + 4} textAnchor="middle" fill="#fff" fontWeight="700">{s.values[i]}{b.unit}</text></g>;
              })}
              <text x="80" y="176" textAnchor="middle" fill="var(--foreground)" fontWeight="700">{x}</text>
            </svg>
          );
        })}
      </div>
    </>
  );
}

const MAP_CLASS: Record<MapItem[0], string> = { road: "fill-[var(--line-strong)]", water: "fill-sky-200", green: "fill-emerald-100 stroke-emerald-300", building: "fill-[var(--primary-soft)] stroke-[var(--primary)]" };
const MapPanel = ({ name, items }: { name: string; items: MapItem[] }) => (
  <div>
    <p className="ui-serif text-xl">{name}</p>
    <svg viewBox="0 0 100 70" role="img" aria-label={`${name}: ${items.filter((i) => i[5]).map((i) => i[5]).join(", ")}`} className="mt-1 w-full h-auto rounded-xl border border-line-strong text-[3.6px] max-sm:text-[4.3px]">
      {items.map(([kind, x, y, w, h, label], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx={kind === "road" ? 0 : 1.5} strokeWidth="0.4" className={MAP_CLASS[kind]} />
          {label && <text x={x + w / 2} y={y + h / 2 + 1.2} textAnchor="middle" fill="var(--foreground)" transform={h > w * 2 ? `rotate(90 ${x + w / 2} ${y + h / 2})` : undefined}>{label}</text>}
        </g>
      ))}
    </svg>
  </div>
);
