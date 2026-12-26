export const cleanString = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}

export function getHintMask(word: string): string {
  // Map each char to itself (first letter) or '_', joined by a single space — but a literal
  // space char in a multi-word entry (phrasal verbs like "look after") must not also get the
  // join separator glued around it, or it renders as 3 spaces at the word boundary instead of 1.
  return word
    .split('')
    .map((ch, i) => (i === 0 ? ch : ch === ' ' ? ' ' : '_'))
    .reduce((acc, ch, i) => (i === 0 ? ch : acc.endsWith(' ') || ch === ' ' ? acc + ch : acc + ' ' + ch), '');
}

// ── So câu học sinh NÓI (chữ do Whisper nghe ra) với câu mẫu, theo từng từ ──
const SPOKEN: Record<string, string> = {
  "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine",
  "10": "ten", "11": "eleven", "12": "twelve", "13": "thirteen", "14": "fourteen", "15": "fifteen", "16": "sixteen", "17": "seventeen", "18": "eighteen", "19": "nineteen",
  "20": "twenty", "30": "thirty", "40": "forty", "50": "fifty", "60": "sixty", "70": "seventy", "80": "eighty", "90": "ninety",
  "1st": "first", "2nd": "second", "3rd": "third", "6th": "sixth", mom: "mum", okay: "ok", carrie: "carry",
};
const spokenWords = (s: string): string[] =>
  s.toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/£(\d+)/g, "$1 pounds").replace(/\$(\d+)/g, "$1 dollars")
    .replace(/\b([2-9])([1-9])\b/g, "$10 $2")
    .replace(/(\d+)[:.]30/g, "half past $1")
    .replace(/(\d+)[:.]00/g, "$1")
    .replace(/\bcan't\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not")
    .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/'d\b/g, " would").replace(/'s\b/g, " is")
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean)
    .map((w) => SPOKEN[w] ?? w);
const sameWord = (a: string, b: string) => a === b || (Math.min(a.length, b.length) >= 4 && levenshteinDistance(a, b) <= 1);

/** Từ nào trong câu mẫu được nghe thấy (đúng thứ tự, bỏ qua từ thừa), kèm tỉ lệ khớp 0–1.
 *  Là ước lượng theo máy nghe ra chữ gì, không phải chấm âm vị.
 *  strict: phải đúng từng chữ ("price" ≠ "prize", "works" ≠ "work"), dùng cho bài kiểm tra. */
export function matchSpoken(target: string, heard: string, strict = false): { words: { text: string; ok: boolean }[]; ratio: number } {
  const same = strict ? (a: string, b: string) => a === b : sameWord;
  const words = target.split(/\s+/).filter(Boolean);
  const T = words.flatMap((w, i) => spokenWords(w).map((k) => ({ k, i })));
  const H = spokenWords(heard);
  // Dãy con chung dài nhất
  const L = Array.from({ length: T.length + 1 }, () => new Array<number>(H.length + 1).fill(0));
  for (let i = T.length - 1; i >= 0; i--) for (let j = H.length - 1; j >= 0; j--) {
    L[i][j] = same(T[i].k, H[j]) ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  }
  const missed = new Set<number>();
  for (let i = 0, j = 0; i < T.length; i++) {
    while (j < H.length && !same(T[i].k, H[j]) && L[i][j + 1] === L[i][j]) j++;
    if (j < H.length && same(T[i].k, H[j]) && L[i][j] === 1 + L[i + 1][j + 1]) j++;
    else missed.add(T[i].i);
  }
  return { words: words.map((text, i) => ({ text, ok: !missed.has(i) })), ratio: T.length ? L[0][0] / T.length : 0 };
}
