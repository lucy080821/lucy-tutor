// Thi thử Part 1 như thi thật: 1 giám khảo cho cả bài, hỏi liên tục, hỏi thêm theo câu trả lời. Mọi lời giám khảo đều thu sẵn mp3.
import { IELTS, OPENERS } from "./ielts.ts"; // có đuôi .ts để script node đọc được
import type { Voice } from "./voices";

export const LIVE = { totalMs: 300_000, answerMs: 35_000, pauseMs: 2_500, silentMs: 8_000, maxFollowUps: 2 /* mỗi chủ đề */, prepMs: 60_000, talkMs: 120_000, talkPauseMs: 5_000, discussMs: 60_000 };

/** Giám khảo của từng module */
export const LIVE_EXAMINERS: Record<number, { name: string; voice: Voice }> = {
  1: { name: "David", voice: "uk-m3" }, 2: { name: "Emily", voice: "us-f2" }, 3: { name: "Jack", voice: "au-m1" },
  4: { name: "Sarah", voice: "uk-f2" }, 5: { name: "Michael", voice: "us-m1" }, 6: { name: "Olivia", voice: "au-f2" },
};

/** Cách giám khảo gọi tên chủ đề khi chuyển ý */
const TOPIC_PHRASE: Record<string, string> = {
  names: "names", "work-and-study": "what you do", hometown: "your hometown", home: "the place where you live", weather: "the weather", countryside: "the countryside", holidays: "public holidays",
  friends: "friends", "going-out-with-friends": "going out with friends", "helping-others": "helping other people", teachers: "teachers", teamwork: "working in a team", "being-alone": "spending time alone", "social-media": "social media",
  "being-on-time": "being on time", sleep: "sleep", weekends: "weekends", "free-time": "free time", "in-a-hurry": "doing things in a hurry", memory: "memory", clothes: "clothes",
  television: "television", films: "films", music: "music", reading: "reading", museums: "museums", photography: "photography", sports: "sports",
  "fruit-and-vegetables": "fruit and vegetables", snacks: "snacks", swimming: "swimming", trees: "trees", "sky-and-stars": "the sky and the stars", travelling: "travelling", transport: "transport",
  maths: "maths", history: "history", handwriting: "handwriting", "letters-and-emails": "letters and emails", "messages-and-calls": "messages and phone calls", "news-and-newspapers": "the news", colours: "colours",
};
export const topicLine = (slug: string, first: boolean) => {
  const phrase = TOPIC_PHRASE[slug.replace("part-1/", "")];
  return first ? `Let's talk about ${phrase}.` : `Now, let's move on to talk about ${phrase}.`;
};

export const LINES = {
  hello: (name: string) => `Hello. My name's ${name}. Could you tell me your full name, please?`,
  call: "Thank you. And what should I call you?",
  start: "Thank you. In this first part, I'd like to ask you some questions about yourself.",
  cut: "Thank you.",
  end: "Thank you. That is the end of Part One.",
  card: "Now I'm going to give you a card with a topic. You have one minute to prepare, and then I'd like you to talk about it for one to two minutes.",
  speak: "All right. Please start speaking now. I'll tell you when your time is up.",
  stop: "Thank you. I'll stop you there.",
  next: "Thank you. Here is your second card. Again, you have one minute to prepare.",
  finish: "Thank you very much. That is the end of the speaking test.",
};
const FOLLOW = { why: "Why is that?", whyNot: "Why not?", more: "Can you tell me a bit more about that?" };
export const FOLLOW_LINES = Object.values(FOLLOW);

/** Câu hỏi thêm khi trả lời quá ngắn hoặc chưa có lý do; null = trả lời đủ ý, hỏi câu mới. */
export function followUp(question: string, answer: string): string | null {
  const n = answer.split(/\s+/).filter(Boolean).length;
  if (!n || n >= 25) return null;
  const reason = /\b(because|cause|since|so that|as i|that's why|due to)\b/i.test(answer);
  if (reason) return n < 12 ? FOLLOW.more : null;
  // Chỉ hỏi "why" với câu hỏi về ý thích/ý kiến; "Where is your hometown?" mà hỏi "why" thì vô lý
  if (/^(do you (like|enjoy|prefer|want|think)|would you|did you (like|enjoy)|are (weekends|names)|is .*\b(important|good)\b)/i.test(question)) return /^(well,? |um,? |oh,? )*(no|not|never|i don't|i do not|i wouldn't)\b/i.test(answer.trim()) ? FOLLOW.whyNot : FOLLOW.why;
  return n < 18 ? FOLLOW.more : null;
}

/** Mọi câu cần thu cho phần thi thử, `questions(slug)` = câu hỏi của 1 chủ đề */
export const liveAudioTexts = (questions: (slug: string) => string[]): { text: string; voice: Voice }[] =>
  IELTS.levels.flatMap(({ id }) => {
    const { name, voice } = LIVE_EXAMINERS[id];
    const own = IELTS.lessons.filter((l) => l.level === id && !OPENERS.includes(l.slug)).map((l) => l.slug);
    return [LINES.hello(name), LINES.call, LINES.start, LINES.cut, LINES.end, ...FOLLOW_LINES,
      ...OPENERS.map((s) => topicLine(s, true)), ...own.map((s) => topicLine(s, false)), ...[...OPENERS, ...own].flatMap(questions)].map((text) => ({ text, voice }));
  });
