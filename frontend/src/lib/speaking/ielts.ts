// Khung khóa IELTS Speaking. `IELTS` là Part 1, `IELTS_MORE` là Part 2 và 3. Chỉ tên chủ đề ở đây để mục lục nhẹ; nội dung ở ieltsPart1.ts.
// slug có cả "part-1/" nên không trùng 2 khóa giao tiếp khi lưu tiến độ và Part 2, 3 thêm vào sau không đụng nhau.
import type { Voice } from "./voices";

export const IELTS_PATH = "/ielts-speaking";
export type IeltsTopic = { slug: string; level: number; title: string; en: string };

const M: Record<number, [string, string, string][]> = {
  1: [["names", "Tên của bạn", "Names"], ["work-and-study", "Học tập và công việc", "Work and study"], ["hometown", "Quê hương", "Hometown"], ["home", "Nơi ở", "Home and accommodation"], ["weather", "Thời tiết và mùa", "Weather and seasons"], ["countryside", "Miền quê", "The countryside"], ["holidays", "Ngày lễ", "Public holidays"]],
  2: [["friends", "Bạn bè", "Friends"], ["going-out-with-friends", "Đi chơi với bạn", "Going out with friends"], ["helping-others", "Giúp đỡ người khác", "Helping others"], ["teachers", "Thầy cô", "Teachers"], ["teamwork", "Làm việc nhóm", "Teamwork"], ["being-alone", "Ở một mình", "Being alone"], ["social-media", "Mạng xã hội", "Social media"]],
  3: [["being-on-time", "Đúng giờ", "Being on time"], ["sleep", "Giấc ngủ", "Sleep"], ["weekends", "Cuối tuần", "Weekends"], ["free-time", "Thời gian rảnh", "Free time"], ["in-a-hurry", "Khi vội vàng", "Being in a hurry"], ["memory", "Ghi nhớ", "Memory"], ["clothes", "Quần áo", "Clothes"]],
  4: [["television", "Tivi", "Television"], ["films", "Phim ảnh", "Films"], ["music", "Âm nhạc", "Music"], ["reading", "Đọc sách", "Reading"], ["museums", "Bảo tàng", "Museums and galleries"], ["photography", "Chụp ảnh", "Photography"], ["sports", "Thể thao", "Sports"]],
  5: [["fruit-and-vegetables", "Rau và trái cây", "Fruit and vegetables"], ["snacks", "Đồ ăn vặt", "Snacks"], ["swimming", "Bơi lội", "Swimming"], ["trees", "Cây cối", "Trees"], ["sky-and-stars", "Bầu trời và sao", "The sky and stars"], ["travelling", "Du lịch", "Travelling"], ["transport", "Phương tiện đi lại", "Transport"]],
  6: [["maths", "Môn toán", "Maths"], ["history", "Lịch sử", "History"], ["handwriting", "Chữ viết tay", "Handwriting"], ["letters-and-emails", "Thư và email", "Letters and emails"], ["messages-and-calls", "Nhắn tin và gọi điện", "Messages and phone calls"], ["news-and-newspapers", "Báo và tin tức", "News and newspapers"], ["colours", "Màu sắc", "Colours"]],
};

export const IELTS = {
  path: IELTS_PATH,
  name: "IELTS Speaking",
  lessons: Object.entries(M).flatMap(([level, list]): IeltsTopic[] => list.map(([slug, title, en]) => ({ slug: `part-1/${slug}`, level: Number(level), title, en }))),
  levels: [
    { id: 1, name: "You and where you live", desc: "Nhóm hay gặp nhất, gồm các câu mở đầu về học tập, công việc, quê hương, nơi ở." },
    { id: 2, name: "People around you", desc: "Bạn bè, thầy cô, làm việc nhóm và mạng xã hội." },
    { id: 3, name: "Daily habits", desc: "Ngủ nghỉ, đúng giờ, cuối tuần. Luyện thì hiện tại đơn và trạng từ chỉ tần suất." },
    { id: 4, name: "Entertainment and hobbies", desc: "Phim, nhạc, sách, thể thao. Luyện nói vì sao thích và không thích." },
    { id: 5, name: "Food, nature and travel", desc: "Luyện miêu tả và so sánh." },
    { id: 6, name: "Learning and communication", desc: "Toán, lịch sử, thư từ, tin tức. Luyện so sánh xưa và nay." },
  ],
  steps: [
    { id: "tu-vung", name: "Vocabulary", minutes: 4 },
    { id: "cau-mau", name: "Questions and sample answers", minutes: 8 },
    { id: "giam-khao", name: "Talk to the examiner", minutes: 6 },
  ],
};
export const TOPIC_MINUTES = IELTS.steps.reduce((t, s) => t + s.minutes, 0);

/** Mỗi chủ đề 1 giám khảo, đổi vùng giọng qua từng chủ đề. */
const EXAMINERS: Voice[] = ["a", "us-m1", "au-f1", "uk-m2", "us-f1", "au-m1", "uk-f2", "uk-m3", "us-f2", "au-m2", "uk-f3", "us-m2"];
export const examinerOf = (slug: string): Voice => EXAMINERS[Math.max(0, IELTS.lessons.findIndex((l) => l.slug === slug)) % EXAMINERS.length];

export type ExamItem = { topic: string; q: string; vi: string };
const pick = <T,>(list: T[], n: number, rand: () => number) => list.map((x) => [rand(), x] as const).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);

/** Đề nói với giám khảo: 1 chủ đề → 5 câu; thi thử → 3 chủ đề × 4 câu, mở đầu luôn là học tập/công việc, quê hương hoặc nơi ở như thi thật. */
export function buildExam(pool: Record<string, { q: string; vi: string }[]>, rand: () => number = Math.random): ExamItem[] {
  const all = Object.keys(pool);
  const opener = OPENERS.filter((s) => pool[s]);
  const first = all.length > 1 ? pick(opener, 1, rand) : all;
  const topics = [...first, ...pick(all.filter((s) => !OPENERS.includes(s)), all.length > 1 ? 2 : 0, rand)];
  // Câu đầu của chủ đề là câu dẫn nhập nên luôn hỏi trước; các câu sau bốc ngẫu nhiên, giữ thứ tự soạn
  return topics.flatMap((topic) => {
    const [first, ...rest] = pool[topic];
    const chosen = new Set(pick(rest, all.length > 1 ? 3 : 4, rand));
    return [first, ...rest.filter((x) => chosen.has(x))].map((x) => ({ topic, ...x }));
  });
}
export const OPENERS = ["part-1/work-and-study", "part-1/hometown", "part-1/home"];

/** Part 2 và 3: mỗi module 3 buổi 40 phút, nội dung ở courseLessons/speaking-2.ts và speaking-3.ts. Chỉ để tên ở đây cho nhẹ. */
export const IELTS_MORE: { part: 2 | 3; name: string; desc: string; lessons: { slug: string; title: string }[] }[] = [
  { part: 2, name: "Tả người", desc: "Thẻ đề về một người bạn biết.", lessons: [{ slug: "part-2/nguoi-chon-ai", title: "Tả người: chọn ai, kể gì" }, { slug: "part-2/nguoi-tranh-liet-ke", title: "Tả người: tránh liệt kê tính cách" }, { slug: "part-2/nguoi-hai-phut", title: "Tả người: nói đủ 2 phút" }] },
  { part: 2, name: "Tả nơi chốn", desc: "Nơi yên tĩnh, nơi thay đổi, tòa nhà, khu chợ.", lessons: [{ slug: "part-2/noi-chon-di-mot-vong", title: "Nơi chốn: dẫn người nghe đi một vòng" }, { slug: "part-2/noi-chon-lac-de", title: "Nơi chốn: chỗ dễ nói lạc đề" }, { slug: "part-2/noi-chon-hai-phut", title: "Nơi chốn: nói đủ 2 phút" }] },
  { part: 2, name: "Tả đồ vật", desc: "Món đồ giữ lâu, thiết bị, quà tặng, bức ảnh.", lessons: [{ slug: "part-2/do-vat-cau-chuyen", title: "Đồ vật: chuyện phía sau món đồ" }, { slug: "part-2/do-vat-khong-biet-tu", title: "Đồ vật: khi không biết từ" }, { slug: "part-2/do-vat-hai-phut", title: "Đồ vật: nói đủ 2 phút" }] },
  { part: 2, name: "Kể trải nghiệm", desc: "Nhóm thẻ hay gặp: Describe a time when.", lessons: [{ slug: "part-2/trai-nghiem-dong-thoi-gian", title: "Trải nghiệm: kể theo dòng thời gian" }, { slug: "part-2/trai-nghiem-dung-thi", title: "Trải nghiệm: giữ đúng thì" }, { slug: "part-2/trai-nghiem-hai-phut", title: "Trải nghiệm: nói đủ 2 phút" }] },
  { part: 3, name: "Nêu ý kiến", desc: "Trả lời, vì sao, ví dụ, chốt.", lessons: [{ slug: "part-3/y-kien-bon-cau", title: "Ý kiến: trả lời trong bốn câu" }, { slug: "part-3/y-kien-noi-chung", title: "Ý kiến: nói chung, đừng chỉ kể về mình" }, { slug: "part-3/y-kien-nam-cau", title: "Ý kiến: năm câu liền" }] },
  { part: 3, name: "So sánh", desc: "Xưa với nay, nhóm này với nhóm kia.", lessons: [{ slug: "part-3/so-sanh-xua-nay", title: "So sánh xưa và nay" }, { slug: "part-3/so-sanh-hai-nhom", title: "So sánh hai nhóm người" }, { slug: "part-3/so-sanh-nam-cau", title: "So sánh: năm câu liền" }] },
  { part: 3, name: "Nguyên nhân và ảnh hưởng", desc: "Why, What effect, How can.", lessons: [{ slug: "part-3/vi-sao-dao-sau", title: "Vì sao: đào sâu một lý do" }, { slug: "part-3/anh-huong-giai-phap", title: "Ảnh hưởng và giải pháp" }, { slug: "part-3/nguyen-nhan-nam-cau", title: "Nguyên nhân, ảnh hưởng: năm câu liền" }] },
  { part: 3, name: "Dự đoán và giả định", desc: "Will, would và câu hỏi trừu tượng.", lessons: [{ slug: "part-3/du-doan-muc-chac-chan", title: "Dự đoán: nói mức chắc chắn" }, { slug: "part-3/gia-dinh-cau-kho", title: "Giả định và câu hỏi khó" }, { slug: "part-3/du-doan-nam-cau", title: "Dự đoán, giả định: năm câu liền" }] },
];
