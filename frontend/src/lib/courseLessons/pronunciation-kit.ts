// Soạn nhanh buổi phát âm: mọi buổi dạy cặp âm chung 1 khuôn, chỉ khác dữ liệu. Các cột cách nhau bằng " | ".
import { lesson, mc, todo } from "./build";
import type { Block, CourseLesson, Question } from "./types";

type Sounds = Extract<Block, { t: "sounds" }>["items"];
type PairWord = Extract<Block, { t: "pairs" }>["items"][number][number];
const COURSE = "phat-am";

/** "câu đọc lên | lựa chọn 1, lựa chọn 2 | từ đúng | giải thích" */
export const hears = (prefix: string, voice: "a" | "b", rows: string[]): Question[] => rows.map((r, i) => {
  const [text, options, right, why] = r.split(" | ");
  const list = options.split(", ");
  return mc(`${prefix}${i + 1}`, "Bạn nghe thấy từ nào?", list, list.indexOf(right), why, { say: { text, voice } });
});
/** "từ | nhãn đúng (đánh số từ 0) | giải thích": nhìn chữ đoán âm, chọn xong mới được nghe */
export const spells = (labels: string[], rows: string[]): Question[] => rows.map((r) => {
  const [word, at, why] = r.split(" | ");
  return mc(`s-${word}`, word, labels, Number(at), why, { say: { text: word, voice: "a" } });
});
/** "sheep /ʃiːp/ con cừu +từ đồng âm" */
const word = (s: string): PairWord => {
  const [, en, ipa, vi, also] = s.match(/^(\S+) (\/[^/]+\/) ([^+]+?)(?: \+(\S+))?$/)!;
  return { en, ipa, vi, ...(also && { also: also.split(",") }) };
};
export const pairs = (rows: string[], note = ""): Block => ({
  t: "pairs", title: "Nghe từng cặp rồi đọc", intro: `Nghe cả hai từ, đọc theo vài lần, rồi bấm ghi âm. Máy cho biết nó nghe ra từ nào trong cặp.${note && ` ${note}`}`,
  items: rows.map((r) => r.split(" | ").map(word)),
});
/** "câu | nghĩa" */
export const says = (rows: string[]) => rows.map((r) => { const [en, vi] = r.split(" | "); return { en, vi }; });
export const lines = (title: string, intro: string, rows: string[]): Block => ({ t: "lines", title, intro, items: says(rows) });
export const rows = (title: string, ...items: string[]): Block => ({ t: "rules", title, items: items.map((r) => { const [name, desc] = r.split(" | "); return { name, desc }; }) });

type PairLesson = {
  slug: string; title: string; goal: string;
  warm: string[];
  lecture: { title: string; body: string[] };
  sounds: Sounds;
  check: string[];
  pairs: string[]; pairNote?: string;
  /** Bài nhìn chữ đoán âm */
  spell: { title: string; intro: string; qs: Question[] };
  test: string[]; read: string[];
  /** Chú thích cách gạch chân của phần đọc hằng ngày */
  mark: string; daily: string[]; todo: string[];
};
export const pairLesson = (o: PairLesson): CourseLesson => lesson(COURSE, o.slug, o.title, o.goal, [
  [{ t: "text", body: ["Nghe từng từ rồi chọn. Sai cũng không sao, cuối buổi bạn quay lại đây nghe thêm lần nữa."] }, { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: hears("k", "a", o.warm) }],
  [{ t: "text", ...o.lecture }, { t: "sounds", items: o.sounds }, rows("Tự kiểm tra trong 10 giây", ...o.check)],
  [pairs(o.pairs, o.pairNote), { t: "quiz", ...o.spell }],
  [{ t: "test", minutes: 10, intro: `${o.test.length} câu nghe bằng giọng nam và ${o.read.length} câu đọc to. Phần đọc ghi tối đa 15 giây mỗi câu, máy so từng từ.`, qs: hears("", "b", o.test), read: says(o.read) }],
  [{ t: "review" }],
  [lines("Đọc theo 3 câu này mỗi ngày", o.mark, o.daily), ...todo("Trước buổi sau", ...o.todo, "Nghe lại các từ ở phần Khởi động. Lần này phải đúng hết.")],
]);

type ModuleTest = { slug: string; title: string; goal: string; exam: string; remind: Block[]; practice: Block[]; qs: Question[]; read: string[]; home: string[] };
/** Buổi cuối module: ôn nhanh rồi thi, đạt từ 70/100 */
export const moduleTest = (o: ModuleTest, minutes = [3, 7, 10, 14, 4, 2]): CourseLesson => lesson(COURSE, o.slug, o.title, o.goal, [
  [{ t: "text", body: ["Buổi này không có âm mới. Bạn xem lại bảng tóm tắt, luyện lại những chỗ hay nhầm, rồi làm bài kiểm tra.", "Đạt **từ 70 điểm** là qua module. Chưa đạt thì thi lại bao nhiêu lần cũng được, web giữ điểm cao nhất."] }],
  o.remind, o.practice,
  [{ t: "test", exam: o.exam, minutes: 14, intro: `${o.qs.length} câu hỏi và ${o.read.length} câu đọc to, mỗi phần tính một nửa số điểm. Nên đeo tai nghe và ngồi chỗ yên tĩnh.`, qs: o.qs, read: says(o.read) }],
  [{ t: "review" }],
  todo("Sau bài kiểm tra", ...o.home),
], minutes);
