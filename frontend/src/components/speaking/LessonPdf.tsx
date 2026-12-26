import type { CSSProperties, ReactNode } from "react";
import { LESSON_MINUTES, type SpeakingLesson } from "@/lib/speaking/lessons";
import { lessonNo, moduleNo } from "@/lib/speaking/courses";
import { useCourse } from "./kit";

// Bản in: mỗi [data-pdf-page] 800×1131px = đúng 1 trang A4 (exportPagesToPDF). Style viết thẳng để không phụ thuộc
// chế độ trình chiếu/tối. Thêm nội dung thì chạy lại kiểm tra tràn trang (xem CLAUDE.md).
const NAVY = "#1E3A8A";
const box: CSSProperties = { border: "1px solid #cbd5e1", borderRadius: 10, padding: "8px 12px" };

function Page({ lesson, kind, page, pages, children }: { lesson: SpeakingLesson; kind: string; page: number; pages: number; children: ReactNode }) {
  const { id, levels } = useCourse();
  return (
    <div data-pdf-page style={{ width: 800, height: 1131, padding: "34px 42px", boxSizing: "border-box", overflow: "hidden", background: "#fff", color: "#0f172a", fontFamily: "Calibri, Arial, sans-serif", fontSize: 14, lineHeight: 1.4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `2px solid ${NAVY}`, paddingBottom: 8, marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 13, color: "#64748b" }}>{kind} · Buổi {lessonNo(id, lesson.slug)} · Module {moduleNo(id, lesson.level)}: {levels[lesson.level - 1].name}</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: NAVY }}>{lesson.title} – {lesson.en}</div>
        </div>
        <div style={{ fontSize: 12, color: "#64748b", textAlign: "right", whiteSpace: "nowrap" }}>lucytutor.online<br />Trang {page}/{pages}</div>
      </div>
      {children}
    </div>
  );
}
const H = ({ children }: { children: ReactNode }) => <div style={{ fontSize: 16, fontWeight: 800, color: NAVY, margin: "10px 0 5px" }}>{children}</div>;

// Nghĩa xếp lệch theo thứ tự cố định nên phiếu nào in ra cũng giống nhau và khớp đáp án
const ORDER = [3, 6, 0, 5, 1, 7, 4, 2];
const LETTER = "abcdefgh";
/** Từ bị khoét trong 1 câu: từ thường dài nhất (≥4 chữ), không lấy từ viết hoa */
const gapOf = (en: string) => (en.match(/(^|[^A-Za-z'])[a-z]{4,}(?![A-Za-z'])/g) ?? []).map((w) => w.replace(/[^a-z]/g, "")).sort((a, b) => b.length - a.length)[0];

export default function LessonPdf({ lesson, kind }: { lesson: SpeakingLesson; kind: "gv" | "hs" }) {
  const { dialogue: d, plan } = lesson;
  const { steps } = useCourse();
  const gaps = d.lines.map((l) => gapOf(l.en));
  if (kind === "hs") {
    return (
      <>
        <Page lesson={lesson} kind="Phiếu bài tập" page={1} pages={3}>
          <div>Họ tên: ........................................................ &nbsp; Lớp: .................... &nbsp; Ngày: ....................</div>
          <H>1. Nối từ với nghĩa</H>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 90, rowGap: 6, fontSize: 16 }}>
            {lesson.vocab.map((v, i) => [
              <div key={`e${i}`} style={{ ...box, padding: "6px 12px", fontWeight: 700 }}>{i + 1}. {v.en}</div>,
              <div key={`v${i}`} style={{ ...box, padding: "6px 12px" }}>{LETTER[i]}. {lesson.vocab[ORDER[i]].vi}</div>,
            ])}
          </div>
          <H>2. Điền từ vào hội thoại</H>
          <div style={{ ...box, background: "#f1f5f9", fontWeight: 700, textAlign: "center" }}>{[...gaps.filter(Boolean)].sort().join("   ·   ")}</div>
          <div style={{ marginTop: 8, color: "#64748b" }}>{d.scene}</div>
          {d.lines.map((l, i) => (
            <div key={i} style={{ marginTop: 7, fontSize: 16 }}>
              <b style={{ color: NAVY }}>{l.s === "A" ? d.a : d.b}:</b>{" "}
              {gaps[i] ? l.en.replace(new RegExp(`(^|[^A-Za-z'])${gaps[i]}(?![A-Za-z'])`), "$1__________") : l.en}
            </div>
          ))}
          <H>3. Viết câu trả lời</H>
          {lesson.quiz.slice(0, 3).map((q) => (
            <div key={q.q} style={{ marginTop: 6, fontSize: 16 }}>{q.q}<div style={{ borderBottom: "1px dotted #64748b", height: 28 }} /></div>
          ))}
        </Page>
        <Page lesson={lesson} kind="Phiếu bài tập" page={2} pages={3}>
          <H>4. Thẻ đóng vai (cắt rời, mỗi người một thẻ)</H>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {(["A", "B"] as const).map((s) => (
              <div key={s} style={{ border: "1.5px dashed #94a3b8", borderRadius: 12, padding: 14 }}>
                <div style={{ fontWeight: 800, color: NAVY, fontSize: 16 }}>Vai {s === "A" ? d.a : d.b}</div>
                <div style={{ color: "#64748b", marginBottom: 6 }}>{s === d.lines[0].s ? "Nói trước." : "Người kia nói trước."}</div>
                {d.lines.filter((l) => l.s === s).map((l, i) => (
                  <div key={i} style={{ marginTop: 8 }}>
                    <div>{i + 1}. {l.vi}</div>
                    <div style={{ color: "#64748b", fontStyle: "italic" }}>{l.en.split(" ").slice(0, 2).join(" ")} …</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <H>5. Khi người nước ngoài nói thế này, đáp sao?</H>
          {lesson.real.map((r) => (
            <div key={r.en} style={{ marginTop: 6, fontSize: 16 }}><b>{r.en}</b> <span style={{ color: "#64748b", fontSize: 14 }}>({r.vi})</span><div style={{ borderBottom: "1px dotted #64748b", height: 28 }} /></div>
          ))}
        </Page>
        <Page lesson={lesson} kind="Phiếu bài tập" page={3} pages={3}>
          <H>6. Nhiệm vụ thực tế: nói gì?</H>
          {lesson.missions.map((m, i) => (
            <div key={m.says} style={{ ...box, marginTop: 12, fontSize: 16 }}>
              <div>{i + 1}. {m.where}</div>
              <div style={{ fontWeight: 800, color: NAVY, margin: "4px 0" }}>“{m.says}”</div>
              <div style={{ color: "#475569", fontSize: 14 }}>Cần: {m.todo[0].toLowerCase()}; {m.todo[1].toLowerCase()}.</div>
              {[0, 1, 2].map((k) => <div key={k} style={{ borderBottom: "1px dotted #64748b", height: 30 }} />)}
            </div>
          ))}
          <H>7. Bài nói về nhà</H>
          <div style={{ ...box, fontSize: 16 }}>{lesson.homework.task}</div>
          <div style={{ marginTop: 12, fontSize: 16 }}>Tự chấm: &nbsp; ☐ Nói to, rõ &nbsp;&nbsp; ☐ Không nhìn giấy &nbsp;&nbsp; ☐ Có hỏi lại người nghe</div>
        </Page>
      </>
    );
  }
  return (
    <>
      <Page lesson={lesson} kind={`Giáo án ${LESSON_MINUTES} phút`} page={1} pages={2}>
        <div style={box}><b>Mục tiêu:</b> {lesson.goal}</div>
        <div style={{ ...box, marginTop: 8 }}>
          <b>Chuẩn bị:</b> máy chiếu hoặc chia sẻ màn hình (bấm Trình chiếu trên trang buổi học), loa, phiếu bài tập in sẵn.
        </div>
        <H>Tiến trình</H>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ background: "#eef3fc", color: NAVY, textAlign: "left" }}>
            <th style={{ padding: "6px 8px", width: 104 }}>Bước</th><th style={{ padding: "6px 8px", width: 190 }}>Giáo viên nói</th><th style={{ padding: "6px 8px" }}>Cách làm</th>
          </tr></thead>
          <tbody>
            {steps.map((s) => (
              <tr key={s.id} style={{ borderBottom: "1px solid #cbd5e1", verticalAlign: "top" }}>
                <td style={{ padding: "7px 8px" }}><b>{s.name}</b><br />{s.minutes} phút</td>
                <td style={{ padding: "7px 8px" }}>{s.say.map((x) => <div key={x}>“{x}”</div>)}</td>
                <td style={{ padding: "7px 8px" }}>{s.id === "khoi-dong" && <>Hỏi “{plan.warmup.ask}” {plan.warmup.vi} </>}{s.tip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <H>Lỗi hay mắc</H>
        {plan.mistakes.map((m) => (
          <div key={m.wrong} style={{ marginTop: 4 }}><span style={{ color: "#b91c1c" }}>✗ {m.wrong}</span> &nbsp; <b style={{ color: "#047857" }}>✓ {m.right}</b><br /><span style={{ color: "#475569" }}>{m.why}</span></div>
        ))}
      </Page>
      <Page lesson={lesson} kind={`Giáo án ${LESSON_MINUTES} phút`} page={2} pages={2}>
        <H>Từ vựng</H>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 24, rowGap: 2 }}>
          {lesson.vocab.map((v) => <div key={v.en}><b>{v.en}</b> <span style={{ color: "#64748b" }}>{v.ipa}</span> {v.vi}</div>)}
        </div>
        <H>Mẫu câu</H>
        {lesson.patterns.map((p) => <div key={p.en}><b>{p.en}</b> <span style={{ color: "#64748b" }}>{p.vi}</span></div>)}
        <H>Người nước ngoài hay nói – gợi ý đáp</H>
        {lesson.real.map((r) => <div key={r.en} style={{ marginTop: 3 }}><b>{r.en}</b> <span style={{ color: "#64748b" }}>({r.vi})</span> → {r.reply}</div>)}
        <H>Hội thoại</H>
        <div style={{ color: "#64748b" }}>{d.scene}</div>
        {d.lines.map((l, i) => <div key={i} style={{ marginTop: 2 }}><b style={{ color: NAVY }}>{l.s === "A" ? d.a : d.b}:</b> {l.en}</div>)}
        <H>Hoạt động mở rộng</H>
        <div><b>Dạy 1 kèm 1:</b> {plan.oneToOne}</div>
        <div style={{ marginTop: 6 }}><b>Dạy nhóm:</b> {plan.group}</div>
        <H>Đáp án phiếu bài tập</H>
        <div><b>Bài 1:</b> {lesson.vocab.map((_, i) => `${i + 1}-${LETTER[ORDER.indexOf(i)]}`).join(", ")}</div>
        <div><b>Bài 2:</b> {gaps.filter(Boolean).join(", ")}</div>
        <div><b>Bài 3 (gợi ý):</b> {lesson.quiz.slice(0, 3).map((q) => q.options[0]).join(" / ")}</div>
        <div><b>Bài 6 (gợi ý):</b> {lesson.missions.map((m) => m.help).join(" / ")}</div>
        <H>Ghi chú sau buổi dạy</H>
        {[0, 1].map((i) => <div key={i} style={{ borderBottom: "1px dotted #64748b", height: 26 }} />)}
      </Page>
    </>
  );
}
