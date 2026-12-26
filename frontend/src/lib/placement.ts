// Bài kiểm tra đầu vào 4 kỹ năng (/kiem-tra-dau-vao). Nghe và đọc đi theo bậc A1 → C1, mỗi bậc 1 bài 4 câu: đúng từ 3 câu
// thì lên bậc sau, không thì dừng kỹ năng đó. Viết và nói do AI ước tính (POST /api/speaking-kids/placement).
// Nội dung tự soạn. Bài nghe: sửa lời thoại thì xóa mp3 dau-vao-* rồi chạy lại courseAudio.mjs.
import { mc, talk } from "./courseLessons/build";
import type { Clip, Question } from "./courseLessons/types";

export const LEVELS = ["dưới A1", "A1", "A2", "B1", "B2", "C1"] as const;
export const PASS = 3;
export type Rung = { clip?: Clip; title?: string; text?: string[]; qs: Question[] };
export type Skill = "nghe" | "doc" | "viet" | "noi";
export const SKILL_NAME: Record<Skill, string> = { nghe: "Nghe", doc: "Đọc", viet: "Viết", noi: "Nói" };

export const LISTEN: Rung[] = [
  { clip: talk("dau-vao-a1", { "": "uk-m2" }, [["", "Hello. My name is Daniel."], ["", "I am from Canada, but I live in Da Nang now."], ["", "I am a teacher."], ["", "I have two children, a boy and a girl. My son is seven, and my daughter is four."], ["", "On Sundays, we go to the beach."]]), qs: [
    mc("n1", "Where does Daniel live now?", ["Canada", "Hanoi", "Da Nang", "London"], 2, "Anh ấy đến từ Canada nhưng nay sống ở Đà Nẵng."),
    mc("n2", "What is his job?", ["Doctor", "Teacher", "Driver", "Cook"], 1, "“I am a teacher.”"),
    mc("n3", "How old is his daughter?", ["Two", "Seven", "Ten", "Four"], 3, "Con trai bảy tuổi, con gái bốn tuổi."),
    mc("n4", "What do they do on Sundays?", ["Go to the beach", "Go to school", "Stay at home", "Go shopping"], 0, "“On Sundays, we go to the beach.”"),
  ] },
  { clip: talk("dau-vao-a2", { Receptionist: "uk-f3", Mark: "us-m2" }, [
    ["Receptionist", "Good morning, Green Street Dental Clinic."], ["Mark", "Hello. I'd like to see the dentist this week, please. One of my teeth hurts."],
    ["Receptionist", "I'm sorry to hear that. We have a place on Wednesday at three o'clock."], ["Mark", "I work until five on Wednesday. Do you have anything on Thursday?"],
    ["Receptionist", "Yes, Thursday at ten in the morning."], ["Mark", "That's perfect. How much is it?"],
    ["Receptionist", "The first visit is thirty pounds. And please bring your passport or ID card."], ["Mark", "OK. Can I park near the clinic?"],
    ["Receptionist", "There's no car park here, I'm afraid, but the number six bus stops right outside."]]), qs: [
    mc("n5", "Why does Mark call?", ["He wants a job", "He has a problem with a tooth", "He lost his passport", "He is going to be late"], 1, "“One of my teeth hurts.”"),
    mc("n6", "When will he go to the clinic?", ["Thursday at 10:00", "Wednesday at 3:00", "Wednesday at 5:00", "Thursday at 5:00"], 0, "Thứ Tư anh ấy bận làm tới năm giờ nên chọn thứ Năm lúc mười giờ."),
    mc("n7", "What must he bring?", ["Thirty photos", "A letter from work", "Some medicine", "His passport or ID card"], 3, "“Please bring your passport or ID card.”"),
    mc("n8", "What does the receptionist say about travelling there?", ["The car park is free", "The clinic is next to a station", "He can take a bus", "He should walk"], 2, "Không có chỗ đỗ xe, nhưng xe buýt số sáu dừng ngay bên ngoài."),
  ] },
  { clip: talk("dau-vao-b1", { Priya: "uk-f2", Tom: "au-m2" }, [
    ["Priya", "Hi Tom, it's Priya. Are you still free on Saturday?"], ["Tom", "I am, but the forecast's changed. It's going to rain all morning, so I don't think the walk is a good idea."],
    ["Priya", "That's a shame. Shall we just move it to Sunday?"], ["Tom", "I can't, I promised to help my sister move into her new flat. What about that photography exhibition you mentioned?"],
    ["Priya", "It actually finished last week. But there's a cooking class at the community centre. It's usually forty pounds, and this weekend it's half price because they've only just opened."], ["Tom", "Sounds good. What time?"],
    ["Priya", "It starts at eleven, but they ask people to come fifteen minutes early to sign in."], ["Tom", "Fine. I'll pick you up at half past ten, then."]]), qs: [
    mc("n9", "Why do they cancel the walk?", ["Tom is ill", "Priya has to work", "The path is closed", "The weather will be bad"], 3, "Dự báo mưa cả buổi sáng."),
    mc("n10", "What is Tom doing on Sunday?", ["Helping his sister", "Visiting an exhibition", "Taking photographs", "Looking for a flat"], 0, "Anh ấy đã hứa giúp chị em mình chuyển nhà."),
    mc("n11", "How much will the class cost this weekend?", ["£14", "£40", "£20", "Nothing"], 2, "Bình thường 40 bảng, cuối tuần này giảm một nửa."),
    mc("n12", "What time will Tom pick Priya up?", ["10:15", "10:30", "10:45", "11:00"], 1, "Lớp bắt đầu lúc 11 giờ, vào sớm 15 phút, nhưng Tom đón lúc 10 rưỡi."),
  ] },
  { clip: talk("dau-vao-b2", { "": "uk-m3" }, [
    ["", "Thanks for coming, everyone. Six weeks ago, we agreed to try something unusual: no meetings before noon. I'll be honest. I was one of the people who thought it would slow everything down."],
    ["", "In fact, most projects finished on time, and two of them finished early. What surprised me more was the staff survey. People didn't say they worked faster. They said they were interrupted less, so they made fewer mistakes and spent less time fixing them."],
    ["", "It hasn't been perfect. Our team in Singapore is several hours ahead of us, and the only hours we now share are in their evening, which isn't fair on them."],
    ["", "So, rather than going back to the old system, I'd like to keep the quiet mornings three days a week, and leave the other two open for calls with overseas offices. We'll look at it again in the spring."]]), qs: [
    mc("n13", "How did the speaker feel about the idea at first?", ["Excited", "Doubtful", "Angry", "Not interested"], 1, "Người nói từng nghĩ việc này sẽ làm mọi thứ chậm lại."),
    mc("n14", "According to the survey, why did the work improve?", ["Staff worked longer hours", "Staff typed and wrote faster", "Staff had more meetings", "Staff made fewer errors"], 3, "Ít bị ngắt quãng hơn nên ít sai hơn và mất ít thời gian sửa hơn. Nhân viên không nói rằng họ làm nhanh hơn."),
    mc("n15", "What problem does the speaker describe?", ["It is unfair to colleagues abroad", "Two projects finished late", "Few people answered the survey", "Customers complained"], 0, "Giờ làm chung với nhóm Singapore nay rơi vào buổi tối của họ."),
    mc("n16", "What does the speaker want to do now?", ["End the experiment", "Ban all meetings", "Keep part of the new system", "Move the Singapore office"], 2, "Giữ ba buổi sáng yên tĩnh, hai buổi còn lại để gọi cho các văn phòng khác."),
  ] },
  { clip: talk("dau-vao-c1", { Host: "us-f2", Guest: "uk-m2" }, [
    ["Host", "Your new book argues that cities plant trees badly. That will surprise listeners who assume that any tree is a good tree."],
    ["Guest", "Well, I wouldn't put it quite that strongly. Any tree is better than none. My quarrel is with the way success gets measured. A council announces ten thousand new trees, there's a photograph, and nobody goes back three summers later to count how many are still alive."],
    ["Host", "So the targets themselves are the problem?"],
    ["Guest", "They're not so much wrong as incomplete. If you reward planting, you get planting. If you rewarded survival, you'd see smaller numbers at the press conference, and far more money going into the dull business of watering."],
    ["Host", "Isn't that a hard thing to sell to voters?"],
    ["Guest", "It is, though I'm less pessimistic than I used to be. Where residents have been asked to look after the trees on their own street, they tend to notice when one is struggling long before any official does. It isn't a substitute for a proper budget, mind you, and I get nervous when it's presented as one."]]), qs: [
    mc("n17", "How does the guest react to the host's opening summary?", ["He says it is slightly exaggerated", "He agrees with it completely", "He says he never wrote it", "He refuses to discuss it"], 0, "“I wouldn't put it quite that strongly”: ông thấy cách nói đó hơi quá."),
    mc("n18", "What is his main criticism of councils?", ["They choose the wrong species", "They plant too close to houses", "They count trees planted, not trees that live", "They hide their targets from the public"], 2, "Không ai quay lại đếm xem sau ba mùa hè còn bao nhiêu cây sống."),
    mc("n19", "What does he suggest by “the dull business of watering”?", ["Watering is a waste of money", "Watering should be done by machines", "Workers find the job too hard", "Useful work gets little attention"], 3, "Tưới cây không hấp dẫn để lên báo, nhưng quyết định cây có sống không."),
    mc("n20", "What does he think about residents looking after trees?", ["It has failed so far", "It helps, but should not replace funding", "It is better than official care", "It makes voters angry"], 1, "Người dân phát hiện sớm, nhưng “it isn't a substitute for a proper budget”."),
  ] },
];

export const READ: Rung[] = [
  { title: "A message from Anna", text: ["Hi Mai,", "Thank you for your message. I am fine. I have a new flat. It is small, but it is near my office, so I walk to work. There is a big park behind the flat. I run there every morning before breakfast.", "My brother comes to see me on Saturday. Do you want to come too? We can cook dinner together.", "Anna"], qs: [
    mc("d1", "How does Anna go to work?", ["By bus", "On foot", "By car", "By train"], 1, "“I walk to work.”"),
    mc("d2", "Where is the park?", ["Behind her flat", "Near her office", "Next to a shop", "In front of the school"], 0, "“There is a big park behind the flat.”"),
    mc("d3", "When does she run?", ["After work", "In the evening", "On Saturdays only", "In the morning"], 3, "“I run there every morning before breakfast.”"),
    mc("d4", "What does Anna ask Mai to do?", ["Find a new flat", "Call her brother", "Come on Saturday", "Run in the park"], 2, "Thứ Bảy anh em của Anna tới chơi, Anna rủ Mai tới cùng."),
  ] },
  { title: "Tomatoes on the roof", text: ["Last summer Carlos started growing tomatoes on the roof of his building. At first he had only five plants, and birds ate most of the fruit. He was ready to stop, but his neighbour Rosa gave him an old net to put over them. After that the plants grew well, and by August there were more tomatoes than Carlos could eat.", "He left bags of them outside his neighbours' doors. Some of them brought him bread or eggs to say thank you. This year six families are growing vegetables on the roof, and they eat together there on the first Friday of every month."], qs: [
    mc("d5", "What was the problem at first?", ["There was no water", "The roof was too hot", "Birds ate the tomatoes", "The neighbours complained"], 2, "“Birds ate most of the fruit.”"),
    mc("d6", "How did Rosa help Carlos?", ["She gave him a net", "She bought his tomatoes", "She watered the plants", "She found more plants"], 0, "Rosa cho anh tấm lưới cũ để phủ lên cây."),
    mc("d7", "What did Carlos do with the extra tomatoes?", ["He sold them", "He threw them away", "He fed them to birds", "He gave them to neighbours"], 3, "Anh để túi cà chua trước cửa nhà hàng xóm."),
    mc("d8", "What happens once a month?", ["Rosa visits Carlos", "The families have a meal together", "They clean the roof", "They buy new plants"], 1, "Các gia đình ăn cùng nhau vào thứ Sáu đầu tiên của tháng."),
  ] },
  { title: "More than books", text: ["When the library in Marsh Lane lost a third of its visitors in four years, the staff tried longer opening hours, but few extra people came. Then a librarian noticed that many visitors were not looking for books at all. They wanted somewhere warm to sit, or help with a form.", "So the library began lending things that people need only now and then: drills, tents, sewing machines, even a cake tin in the shape of a train. Borrowing is free, although people pay a small charge if they bring something back late.", "The tools quickly became popular, but the staff were more pleased by something else. While they waited for help, many of the new visitors picked up a book, and some left with a library card for the first time. The library still lends fewer books than it did ten years ago, but the number is rising again."], qs: [
    mc("d9", "What did the staff try first?", ["Selling old books", "Lending tools", "Teaching sewing", "Staying open longer"], 3, "“The staff tried longer opening hours, but few extra people came.”"),
    mc("d10", "What did the librarian realise?", ["The library was too cold", "Many visitors had other needs", "People wanted newer books", "The forms were too long"], 1, "Nhiều người tới không phải để tìm sách mà cần chỗ ngồi ấm hoặc người giúp điền giấy tờ."),
    mc("d11", "When do people have to pay?", ["When they return an item late", "When they borrow a tool", "When they join the library", "When they ask for help"], 0, "Mượn miễn phí, trả muộn mới mất phí."),
    mc("d12", "What pleased the staff most?", ["The tools were cheap", "The library made money", "New visitors became interested in books", "Fewer people needed help"], 2, "Trong lúc chờ, nhiều người mới cầm sách lên đọc, có người lần đầu làm thẻ."),
  ] },
  { title: "Is second-hand always greener?", text: ["Buying second-hand clothes is often described as the simple answer to fashion's waste problem. The reasoning is appealing: if a coat is worn by two people instead of one, fewer coats need to be made. In practice, the effect depends on what the buyer would have done otherwise. Someone who buys a used coat in place of a new one does prevent a purchase. Someone who buys three used coats because they are cheap, and wears none of them, has simply moved the waste from one wardrobe to another.", "Resale apps complicate the picture further. Knowing that an item can be sold later makes some shoppers feel freer to buy new clothes in the first place.", "None of this means that second-hand shopping is pointless. It does suggest that the question to ask is not where a garment comes from but how long it will stay in use. A new jacket worn for fifteen years may well be a greener choice than a used one worn twice."], qs: [
    mc("d13", "What is the writer's main point?", ["Second-hand clothes are poor quality", "The benefit depends on how people behave", "New clothes should cost more", "Resale apps should be banned"], 1, "Tác động tùy vào việc người mua thật sự làm gì với món đồ."),
    mc("d14", "Why does the writer mention three used coats?", ["To show how cheap coats have become", "To explain how coats are made", "To show that used clothes can also be wasted", "To recommend buying in larger amounts"], 2, "Mua vì rẻ rồi không mặc thì chỉ chuyển rác từ tủ này sang tủ khác."),
    mc("d15", "What effect can resale apps have on some shoppers?", ["They buy more new clothes", "They keep clothes for longer", "They stop buying coats", "They repair old items"], 0, "Biết là bán lại được nên thấy thoải mái mua đồ mới hơn."),
    mc("d16", "What would the writer probably advise?", ["Never buy a new jacket", "Sell clothes after two years", "Always choose the cheaper item", "Buy what you will wear for a long time"], 3, "Điều cần hỏi là món đồ được dùng bao lâu, không phải nó từ đâu tới."),
  ] },
  { title: "What the manual leaves out", text: ["Ask a skilled baker how they know the dough is ready and you will probably hear something unhelpful: it feels right. The temptation is to treat such answers as modesty, or as a trade secret politely withheld. A more interesting possibility is that the baker is telling the truth. Much of what experts know was never put into words, and the attempt to do so after the fact yields a tidy story rather than an accurate one.", "This matters whenever an organisation sets out to capture the knowledge of staff who are about to retire. Interviews are conducted, manuals are compiled, and everyone is reassured. Yet the manual records what the expert could articulate, which is precisely the part a competent newcomer might have worked out unaided. What is lost goes unnoticed until something unusual occurs and nobody can say why the old hand would have hesitated.", "None of this is an argument against writing things down. It is an argument against supposing that, once written, the job is done, and in favour of something less efficient and harder to put in a budget: letting people work side by side for long enough that the hesitation itself becomes visible."], qs: [
    mc("d17", "What does the writer suggest about the baker's answer?", ["It hides a secret", "It is too modest", "It may be an honest description", "It shows a lack of skill"], 2, "“The baker is telling the truth”: có những hiểu biết chưa từng được nói thành lời."),
    mc("d18", "What is the weakness of the manuals?", ["They mostly contain what a newcomer could learn alone", "They are written by the wrong people", "They are too long to read", "They are quickly out of date"], 0, "Sổ tay chỉ ghi phần chuyên gia nói ra được, đúng là phần người mới có năng lực tự tìm ra được."),
    mc("d19", "What does “everyone is reassured” imply?", ["The experts are thanked properly", "The manuals have been checked", "Staff no longer want to retire", "People feel safer than they should"], 3, "Giọng văn hơi mỉa: mọi người yên tâm trong khi phần quan trọng đã mất."),
    mc("d20", "What does the writer recommend?", ["Stopping the interviews", "Long periods of working together", "Hiring more experts", "Larger training budgets"], 1, "Để người mới làm cạnh người cũ đủ lâu, dù cách này kém hiệu quả trên giấy tờ."),
  ] },
];

export const WRITE = {
  en: "Write to a friend. Tell them about something you have learned to do. Say why you learned it, what was difficult, and whether you think your friend should try it too.",
  vi: "Viết cho một người bạn, kể về một việc bạn đã học được: vì sao bạn học, khó ở đâu, và bạn mình có nên thử không.",
};
export const SPEAK: { q: string; vi: string; seconds: number }[] = [
  { q: "Tell me about yourself. Where do you live, and what do you do every day?", vi: "Giới thiệu bản thân: bạn sống ở đâu, hằng ngày làm gì?", seconds: 30 },
  { q: "Tell me about a day you remember well. What happened?", vi: "Kể về một ngày bạn nhớ mãi. Hôm đó có chuyện gì?", seconds: 45 },
  { q: "Some people prefer to live in a big city. Others prefer a small town. What do you think, and why?", vi: "Có người thích sống ở thành phố lớn, có người thích thị trấn nhỏ. Bạn nghĩ sao, vì sao?", seconds: 60 },
];

export type Answers = Record<string, number>;
export const rightIn = (r: Rung, a: Answers) => r.qs.filter((q) => a[q.id] === q.answer).length;
/** Số bậc liền nhau đạt được, tính từ A1. Trùng luôn với vị trí trong LEVELS. */
export const ladder = (rungs: Rung[], a: Answers) => { const stop = rungs.findIndex((r) => rightIn(r, a) < PASS); return stop < 0 ? rungs.length : stop; };

/** null = chưa đo được kỹ năng này */
export type Levels = Record<Skill, number | null>;
export const overall = (l: Levels) => { const have = Object.values(l).filter((x) => x !== null); return have.length ? Math.floor(have.reduce((s, x) => s + x, 0) / have.length) : null; };

export type Goal = "giao-tiep" | "ielts" | "tre-em";
/** `level`: module bắt đầu, đánh số như trong useCourseRows; "exam" = vào thẳng đề thi thử */
export type Pick = { slug: string; level: number | "exam"; why: string };
/** Gợi ý khóa và chỗ bắt đầu. Mốc do người soạn khóa đặt theo độ khó từng module, chưa hiệu chỉnh bằng dữ liệu học viên. */
export function suggest(goal: Goal, l: Levels): Pick[] {
  const o = overall(l) ?? 0;
  const at = (s: Skill) => l[s] ?? o;
  const why = (s: Skill) => (l[s] === null ? `Phần ${SKILL_NAME[s]} chưa đo, tạm tính theo trình độ chung.` : `${SKILL_NAME[s]} đang ở mức ${LEVELS[l[s]]}.`);
  const sound: Pick = { slug: "phat-am", level: 0, why: "Nói rõ từng âm trước thì các khóa khác học nhanh hơn." };
  const work = (level: number, w: string): Pick => ({ slug: "giao-tiep-nguoi-di-lam", level, why: w });
  if (goal !== "ielts") {
    const s = Math.floor((at("noi") + at("nghe")) / 2);
    const w = `Nghe và nói đang ở khoảng ${LEVELS[s]}.`;
    if (goal === "tre-em") return [{ slug: "giao-tiep-hoc-sinh", level: Math.min(4, Math.max(1, s)), why: w }, ...(s <= 1 ? [sound] : [])];
    if (s <= 1) return [sound, work(-3, `${w} Học từ đầu, có cả ngữ pháp và từ vựng để nói.`)];
    return s >= 4 ? [work(3, w)] : [work(s - 1, w), sound];
  }
  if (o <= 1) return [sound, work(-3, "Cần nền ngữ pháp và từ vựng trước. Lên khoảng A2 rồi quay lại chọn khóa IELTS.")];
  const step = (s: Skill, starts: (number | "exam")[]) => starts[Math.max(0, at(s) - 2)]; // A2, B1, B2, C1
  const all: [Skill, Pick][] = [
    ["nghe", { slug: "ielts-listening", level: step("nghe", [0, 1, 3, "exam"]), why: why("nghe") }],
    ["doc", { slug: "ielts-reading", level: step("doc", [0, 0, 1, "exam"]), why: why("doc") }],
    ["viet", { slug: "ielts-writing", level: step("viet", [0, 0, 1, 5]), why: why("viet") }],
    ["noi", { slug: "ielts-speaking", level: step("noi", [1, 1, 7, "exam"]), why: why("noi") }],
  ];
  const sorted = all.sort((x, y) => at(x[0]) - at(y[0])).map(([, p]) => p); // yếu nhất học trước
  return at("noi") <= 2 ? [sound, ...sorted] : sorted;
}
