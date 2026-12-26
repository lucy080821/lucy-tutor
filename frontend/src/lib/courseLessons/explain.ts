import { levenshteinDistance } from "../textGrading";
import { answerText, isRight, type Question } from "./types";

const words = (s: string) => ` ${s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;

/** Dòng giải thích nói về đúng lựa chọn này: nhắc nguyên văn, tên người, số tiêu đề hoặc chữ cái của vế */
function about(note: string, option: string) {
  const opt = option.toLowerCase(), last = option.split(" ").pop()!;
  const named = [...note.matchAll(/“([^”]+)”/g)].map((m) => m[1]).concat(note.includes(":") ? note.split(":")[0].split(" và ") : []);
  if (named.some((n) => { const x = n.replace(/[“”.]/g, "").trim().toLowerCase(); return x.length > 1 && opt.includes(x); })) return true;
  const key = note.match(/(?:tiêu đề|vế) ([a-z]+)/i)?.[1];
  return (!!key && option.startsWith(`${key}  `)) || (/^[A-Z]  /.test(option) && /^[A-Z]\w{3}/.test(last) && note.includes(last));
}

/** Tách `why` thành: vì sao đáp án đúng, vì sao câu trả lời của người học sai, và các lưu ý còn lại */
export function explain(q: Question, p: number | string | undefined): { right: string; mine?: string; notes: string[] } {
  const [right, ...notes] = q.why.split("\n");
  if (isRight(q, p)) return { right, notes };
  if (p === undefined || p === "") return { right, notes, mine: "Bạn bỏ trống câu này. Lần sau hãy luôn chọn hoặc viết một đáp án: bài thi IELTS không trừ điểm câu sai." };
  const typed = typeof p === "string" ? words(p) : "";
  const i = notes.findIndex((n) => (typeof p === "number" ? about(n, q.options[p]) : typed.trim() && words(n).includes(typed)));
  if (i >= 0) return { right, mine: notes[i].replace(/^Bẫy: ([^“])/, (_, c: string) => c.toUpperCase()), notes: notes.filter((_, k) => k !== i) };
  if (typeof p === "number") {
    if (!/^not given$/i.test(q.options[2] ?? "")) return { right, notes };
    const [chosen, answer] = [q.options[p], answerText(q)];
    return { right, notes, mine: p === 2 ? `Bạn chọn ${chosen}, nhưng bài có câu nói rõ về ý này. Chỉ chọn ${chosen} khi đọc hết đoạn vẫn không thấy.`
      : q.answer === 2 ? `Bạn chọn ${chosen}, tức là phải có một câu trong bài ${p === 0 ? "nói đúng ý đó" : "nói ngược lại"}. Bài không có câu nào như vậy.`
        : p === 0 ? `Bạn chọn ${chosen}, nhưng ý trong bài trái với câu hỏi, nên phải là ${answer}.` : `Bạn chọn ${chosen}, nhưng bài nói cùng ý với câu hỏi, chỉ dùng từ khác, nên phải là ${answer}.` };
  }
  const near = q.accept!.find((x) => /^[a-z' -]{4,}$/i.test(x) && levenshteinDistance(x.toLowerCase(), p.trim().toLowerCase()) <= 2);
  if (!near) return { right, notes };
  const [a, b] = [near.toLowerCase(), p.trim().toLowerCase()];
  return { right, notes, mine: a === `${b}s` ? "Bạn nghe hoặc đọc đúng từ, nhưng thiếu s ở cuối. Thiếu s là mất điểm." : b === `${a}s` ? "Bạn tìm đúng từ, nhưng thừa s ở cuối." : `Bạn viết “${p.trim()}”, rất gần đáp án. So lại từng chữ cái: sai chính tả là mất điểm.` };
}
