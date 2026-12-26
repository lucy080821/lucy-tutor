// Bài thi nói có giám khảo hỏi liên tục: kiểm tra cuối module và cuối Part 1, 2, 3, thêm 2 đề đủ 3 part. Câu hỏi, thẻ đề tự soạn, không trùng bài học.
// Sửa câu nào thì chạy lại: ELEVENLABS_API_KEY=… node scripts/speakingAudio.mjs
import { FOLLOW_LINES, LINES } from "./ieltsLive.ts";
import type { Voice } from "./voices";

type Q = { q: string; vi: string };
export type Card = Q & { points: string[]; /** Câu hỏi ngắn sau bài nói */ after: Q };
/** Một nhóm câu hỏi, `line` = lời giám khảo dẫn vào nhóm */
export type Group = { line: string; items: Q[] };
export type LiveScript = { name: string; voice: Voice; /** Thi thử: tạm dừng, xem chữ */ hinted?: boolean; part1?: Group[]; cards?: Card[]; part3?: Group; /** Câu kết, mặc định LINES.finish */ end?: string };
export type IeltsTest = LiveScript & { id: string; title: string; minutes: number; what: string };

const g = (line: string, ...rows: string[]): Group => ({ line, items: rows.map((r) => { const [q, vi] = r.split(" | "); return { q, vi }; }) });
const card = (q: string, vi: string, points: string, after: string): Card => { const [aq, avi] = after.split(" | "); return { q, vi, points: points.split(" | "), after: { q: aq, vi: avi } }; };

/** Kiểm tra cuối module của Part 2 và 3: "part-<part>-<module>", cùng thứ tự với IELTS_MORE */
const P3 = (n: number, name: string, voice: Voice, topic: string, ...rows: string[]): IeltsTest =>
  ({ id: `part-3-${n}`, title: `Part 3: kiểm tra module ${n}`, minutes: 5, what: "5 câu thảo luận liên tục.", name, voice, part3: g(`Let's discuss ${topic}.`, ...rows) });
const P2 = (n: number, name: string, voice: Voice, ...cards: Card[]): IeltsTest =>
  ({ id: `part-2-${n}`, title: `Part 2: kiểm tra module ${n}`, minutes: 4, what: "1 thẻ đề mới: chuẩn bị 1 phút, nói tối đa 2 phút, rồi 1 câu hỏi thêm.", name, voice, cards });
const MODULES: IeltsTest[] = [
  P2(1, "Lily", "uk-f2", card("Describe an older person you enjoy talking to.", "Kể về một người lớn tuổi mà bạn thích trò chuyện cùng.", "who this person is | how often you see him or her | what you usually talk about | and explain why you enjoy talking to this person", "Do you think young people listen to older people enough? | Bạn có thấy người trẻ chịu nghe người lớn tuổi đủ chưa?")),
  P2(2, "George", "uk-m3", card("Describe a place where you like to spend time after work or school.", "Kể về một nơi bạn thích ghé sau giờ làm hoặc giờ học.", "where this place is | how you found it | what you do there | and explain why you like going there", "Is that place usually busy? | Chỗ đó có thường đông không?")),
  P2(3, "Hannah", "au-f1", card("Describe something you bought that turned out to be very useful.", "Kể về một món bạn mua mà hóa ra rất hữu ích.", "what it is | where and when you bought it | how you use it | and explain why it has been so useful", "Do you usually think for a long time before buying things? | Trước khi mua, bạn có hay nghĩ lâu không?")),
  P2(4, "Lily", "uk-f2", card("Describe a time when you had to wait for something for a long time.", "Kể về một lần bạn phải đợi điều gì đó rất lâu.", "what you were waiting for | when and where it happened | what you did while you were waiting | and explain how you felt about it", "Are you usually a patient person? | Bình thường bạn có kiên nhẫn không?")),
  P3(1, "Lily", "uk-f2", "public transport and city life",
    "Do you think public transport should be free? | Bạn có nghĩ giao thông công cộng nên miễn phí không?", "Why do some people still prefer to drive their own car? | Vì sao vài người vẫn thích tự lái xe?", "Is it a good idea to ban motorbikes from city centres? | Cấm xe máy vào trung tâm có phải ý hay không?", "How important is it for a city to have green spaces? | Không gian xanh quan trọng với thành phố thế nào?", "Who should decide how a city is planned, experts or residents? | Ai nên quyết định quy hoạch thành phố, chuyên gia hay người dân?"),
  P3(2, "George", "uk-m3", "shopping, now and in the past",
    "How has shopping changed since your parents were young? | Mua sắm thay đổi thế nào so với thời bố mẹ bạn còn trẻ?", "What is the difference between shopping at a market and shopping at a supermarket? | Đi chợ khác đi siêu thị thế nào?", "Do men and women have different shopping habits? | Nam và nữ có thói quen mua sắm khác nhau không?", "Are young people more careful with money than older people? | Người trẻ có cẩn thận với tiền hơn người lớn tuổi không?", "Is buying things online better than going to a shop? | Mua trên mạng có tốt hơn ra cửa hàng không?"),
  P3(3, "Oliver", "b", "sleep and busy lives",
    "Why do so many people sleep less than they need? | Vì sao nhiều người ngủ ít hơn mức cần?", "What effect does a lack of sleep have on students? | Thiếu ngủ ảnh hưởng thế nào tới học sinh?", "How can companies help their workers to rest more? | Công ty có thể giúp nhân viên nghỉ ngơi nhiều hơn bằng cách nào?", "Why do people find it hard to stop using their phones at night? | Vì sao người ta khó bỏ điện thoại vào ban đêm?", "What might happen to a society where everyone is always tired? | Một xã hội mà ai cũng mệt mỏi thì có thể ra sao?"),
  P3(4, "Brian", "us-m3", "homes in the future",
    "What will homes look like in fifty years' time? | 50 năm nữa nhà ở sẽ trông thế nào?", "Will more people choose to live alone in the future? | Tương lai có nhiều người chọn sống một mình hơn không?", "If you could design a town, what would you put in the centre? | Nếu được thiết kế một thị trấn, bạn sẽ đặt gì ở trung tâm?", "Do you think robots will ever do all the housework? | Bạn có nghĩ một ngày robot sẽ làm hết việc nhà không?", "What would happen if everyone worked from home? | Chuyện gì sẽ xảy ra nếu ai cũng làm việc ở nhà?"),
];

export const IELTS_TESTS: IeltsTest[] = [
  { id: "part-1", title: "Kiểm tra Part 1", minutes: 5, what: "3 chủ đề, 12 câu hỏi liên tục.", name: "Oliver", voice: "b", part1: [
    g("Let's talk about where you live.", "Tell me about the area where you live. | Kể về khu bạn đang sống.", "What do you do when you want some peace and quiet there? | Khi muốn yên tĩnh, bạn làm gì ở đó?", "Is there anything you would change about your neighbourhood? | Bạn muốn đổi điều gì ở khu mình?", "Do you know many of your neighbours? | Bạn có quen nhiều hàng xóm không?"),
    g("Now, let's move on to talk about breakfast.", "What do you usually have for breakfast? | Bạn thường ăn sáng món gì?", "Do you prefer to have breakfast at home or outside? | Bạn thích ăn sáng ở nhà hay bên ngoài?", "Was breakfast different when you were a child? | Hồi nhỏ bữa sáng có khác không?", "Do you ever skip breakfast? | Bạn có khi nào bỏ bữa sáng không?"),
    g("Let's talk about shoes.", "How often do you buy new shoes? | Bao lâu bạn mua giày mới một lần?", "Which is more important to you, comfort or style? | Thoải mái hay kiểu dáng quan trọng hơn với bạn?", "Have you ever bought shoes online? | Bạn đã mua giày trên mạng bao giờ chưa?", "Do you keep old shoes for a long time? | Bạn có giữ giày cũ lâu không?"),
  ] },
  ...MODULES,
  { id: "part-2", title: "Kiểm tra Part 2", minutes: 8, what: "2 thẻ đề, mỗi thẻ chuẩn bị 1 phút và nói tối đa 2 phút.", name: "Hannah", voice: "au-f1", cards: [
    card("Describe a person who makes you laugh.", "Kể về một người làm bạn cười.", "who this person is | how you know him or her | what this person does that is funny | and explain why you enjoy spending time with this person", "Do you think you're a funny person yourself? | Bạn có thấy mình là người hài hước không?"),
    card("Describe a time when you learned something from a mistake.", "Kể về một lần bạn học được điều gì đó từ một lỗi sai.", "what the mistake was | when and where it happened | what you did afterwards | and explain what you learned from it", "Do you find it easy to admit a mistake? | Bạn có dễ nhận lỗi không?"),
  ] },
  { id: "part-3", title: "Kiểm tra Part 3", minutes: 6, what: "6 câu thảo luận về một chủ đề.", name: "Brian", voice: "us-m3", part3: g("Let's discuss food and eating habits.",
    "How have eating habits changed in your country in recent years? | Thói quen ăn uống ở nước bạn mấy năm nay thay đổi thế nào?", "Why do so many people order food instead of cooking? | Vì sao nhiều người đặt đồ ăn thay vì nấu?", "What's the difference between eating with family and eating with friends? | Ăn với gia đình khác ăn với bạn bè thế nào?", "Should restaurants be responsible for their customers' health? | Nhà hàng có nên chịu trách nhiệm về sức khỏe khách không?", "What can be done to reduce the amount of food that people throw away? | Làm gì để giảm lượng đồ ăn bị bỏ đi?", "Do you think people will still cook at home in fifty years? | 50 năm nữa mọi người còn nấu ăn ở nhà không?") },
  { id: "thi-thu", title: "Thi thử đủ 3 part", minutes: 14, what: "Tạm dừng được, xem được chữ câu hỏi.", hinted: true, name: "Lily", voice: "uk-f2", part1: [
    g("Let's talk about what you do.", "Do you work, or are you a student? | Bạn đi làm hay đi học?", "What does a normal day look like for you? | Một ngày bình thường của bạn thế nào?", "What would you like to be doing in five years' time? | 5 năm nữa bạn muốn đang làm gì?"),
    g("Now, let's move on to talk about rain.", "Does it rain a lot where you live? | Chỗ bạn ở có mưa nhiều không?", "What do you like to do when it rains? | Trời mưa bạn thích làm gì?", "Have you ever changed your plans because of the rain? | Bạn đã bao giờ đổi kế hoạch vì mưa chưa?"),
    g("Let's talk about gifts.", "Do you enjoy choosing gifts for other people? | Bạn có thích chọn quà cho người khác không?", "What was the last gift you received? | Món quà gần nhất bạn nhận là gì?", "Do you prefer to give money or a present? | Bạn thích tặng tiền hay tặng quà?"),
  ], cards: [card("Describe a skill that took you a long time to learn.", "Kể về một kỹ năng bạn mất nhiều thời gian mới học được.", "what the skill is | why you wanted to learn it | how you learned it | and explain how you felt when you could finally do it", "Would you like to teach this skill to someone else? | Bạn có muốn dạy lại kỹ năng này cho người khác không?")],
    part3: g("We've been talking about a skill that took a long time to learn. I'd like to ask you some more general questions about learning.",
      "What skills should every child learn before leaving school? | Trẻ nên học kỹ năng gì trước khi rời trường?", "Is it easier to learn new things when you're young? | Học cái mới khi còn trẻ có dễ hơn không?", "Why do many adults give up when they try to learn something new? | Vì sao nhiều người lớn bỏ cuộc khi học cái mới?", "How has technology changed the way people learn? | Công nghệ thay đổi cách học thế nào?", "Do you think some skills will disappear in the future? | Tương lai có kỹ năng nào biến mất không?") },
  { id: "thi-that", title: "Thi thật đủ 3 part", minutes: 14, what: "Không tạm dừng, không xem chữ, có band khi thi xong.", name: "George", voice: "uk-m3", part1: [
    g("Let's talk about your home town.", "Where did you grow up? | Bạn lớn lên ở đâu?", "What is that place known for? | Nơi đó nổi tiếng vì điều gì?", "Would you recommend it to visitors? | Bạn có giới thiệu nơi đó cho khách không?"),
    g("Now, let's move on to talk about walking.", "How often do you go for a walk? | Bạn hay đi dạo không?", "Where is a good place to walk near your home? | Gần nhà bạn chỗ nào đi dạo tốt?", "Did you walk more when you were younger? | Hồi nhỏ bạn có đi bộ nhiều hơn không?"),
    g("Let's talk about asking for help.", "Do you find it easy to ask for help? | Bạn có dễ nhờ người khác giúp không?", "Who do you usually ask when you have a problem? | Khi có chuyện bạn thường nhờ ai?", "When was the last time someone helped you? | Lần gần nhất có người giúp bạn là khi nào?"),
  ], cards: [card("Describe a decision that turned out better than you expected.", "Kể về một quyết định có kết quả tốt hơn bạn tưởng.", "what the decision was | when you made it | why you were unsure about it | and explain why it turned out well", "Do you usually make decisions quickly? | Bạn thường quyết định nhanh không?")],
    part3: g("We've been talking about a good decision. I'd like to ask you some more general questions about making choices.",
      "What kinds of decisions are the most difficult for young people? | Người trẻ khó quyết định chuyện gì nhất?", "Should parents help their children to choose a career? | Bố mẹ có nên giúp con chọn nghề không?", "Do people make better decisions alone or in a group? | Quyết định một mình hay theo nhóm thì tốt hơn?", "How can having too many choices affect people? | Có quá nhiều lựa chọn ảnh hưởng thế nào?", "Would you trust a computer to make an important decision for you? | Bạn có tin để máy tính quyết định việc quan trọng thay bạn không?") },
];

/** Mọi câu giám khảo nói trong các bài thi */
export const testLiveTexts = (): { text: string; voice: Voice }[] => IELTS_TESTS.flatMap((t) => [
  LINES.hello(t.name), LINES.call, LINES.cut, LINES.finish, ...(t.part1 ? [LINES.start] : []), ...(t.part1 || t.part3 ? FOLLOW_LINES : []),
  ...[...(t.part1 ?? []), ...(t.part3 ? [t.part3] : [])].flatMap((x) => [x.line, ...x.items.map((i) => i.q)]),
  ...(t.cards ? [LINES.card, LINES.speak, LINES.stop, ...(t.cards.length > 1 ? [LINES.next] : []), ...t.cards.map((c) => c.after.q)] : []),
].map((text) => ({ text, voice: t.voice })));
