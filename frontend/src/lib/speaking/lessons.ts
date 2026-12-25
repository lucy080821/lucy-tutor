// Nội dung lộ trình "Tiếng Anh giao tiếp lớp 3–9" (/tieng-anh-giao-tiep-cho-hoc-sinh).
// Sửa/thêm câu tiếng Anh thì chạy lại scripts/speakingAudio.mjs (xem CLAUDE.md) để có giọng đọc cho câu mới;
// chưa có file mp3 thì trang tự đọc bằng giọng trình duyệt. Thêm bài mới phải thêm tình huống AI cùng slug ở
// backend/src/data/speakingScenes.json. Kiểm tra: node scripts/checkSpeaking.mjs

import type { Voice } from "./voices";

/** Giọng đọc của 1 buổi. model: từ vựng, mẫu câu, câu đáp */
export type Cast = { model: Voice; a: Voice; b: Voice; real: Voice[]; missions: Voice[] };

export type SpeakingLesson = {
  slug: string;
  level: 1 | 2 | 3 | 4;
  title: string;
  en: string;
  goal: string;
  /** pic: hình cho trẻ em; khóa người lớn bỏ trống, trò chơi dùng nghĩa tiếng Việt thay hình */
  vocab: { en: string; vi: string; ipa: string; pic?: string }[];
  patterns: { en: string; vi: string }[];
  /** Câu người nước ngoài thật sự hay nói (ngoài sách giáo khoa) + cách đáp gợi ý */
  real: { en: string; vi: string; reply: string }[];
  dialogue: { scene: string; a: string; b: string; lines: { s: "A" | "B"; en: string; vi: string }[] };
  /** Phần học sinh nhìn thấy của hội thoại với AI; lời dặn cho AI nằm ở backend */
  chat: { role: string; voice: "a" | "b"; opener: string; openerVi: string; goals: string[] };
  /** options[0] luôn là đáp án đúng (trò chơi tự xáo) */
  quiz: { q: string; options: [string, string, string] }[];
  /** Tình huống bất ngờ, không có kịch bản: giáo viên (hoặc bạn học) đóng người nước ngoài */
  missions: { where: string; says: string; saysVi: string; todo: [string, string]; help: string }[];
  homework: { task: string; parent?: string };
  /** Bỏ trống = 2 giọng Anh a (nữ), b (nam) */
  cast?: Cast;
  plan: {
    warmup: { ask: string; vi: string };
    mistakes: { wrong: string; right: string; why: string }[];
    oneToOne: string;
    group: string;
  };
};

export const SPEAKING_PATH = "/tieng-anh-giao-tiep-cho-hoc-sinh";

export const SPEAKING_LEVELS = [
  { id: 1, name: "Khởi động", grades: "Gợi ý lớp 3–4", desc: "Nói câu ngắn về bản thân, gia đình và món ăn." },
  { id: 2, name: "Tự tin", grades: "Gợi ý lớp 5–6", desc: "Hỏi và trả lời trong đời sống: giờ giấc, mua đồ, tìm đường." },
  { id: 3, name: "Trò chuyện", grades: "Gợi ý lớp 7", desc: "Nói chuyện qua lại nhiều lượt: sức khoẻ, rủ bạn, kể chuyện đã qua." },
  { id: 4, name: "Nêu ý kiến", grades: "Gợi ý lớp 8–9", desc: "Nêu ý kiến kèm lý do, khuyên bạn và nói về tương lai." },
] as const;

/** 1 bước của buổi học: cách dạy khi có giáo viên (minutes/say/tip) và cách tự làm một mình (self) */
export type SpeakingStep = {
  id: "khoi-dong" | "tu-vung" | "mau-cau" | "dong-vai" | "giai-lao" | "noi-voi-ai" | "nhiem-vu" | "tro-choi" | "ve-nha";
  name: string; minutes: number; say: string[]; tip: string;
  self: { minutes: number; tip: string };
};

/** Câu cứu nguy: dùng ở mọi bài khi nghe không kịp hoặc bí từ. Bấm trong phần Nói với AI là gửi luôn câu đó. */
export const RESCUE_PHRASES = [
  { en: "Sorry, can you say that again?", vi: "Xin lỗi, nói lại được không ạ?" },
  { en: "Can you speak more slowly, please?", vi: "Nói chậm hơn giúp em nhé?" },
  { en: "What does that mean?", vi: "Câu đó nghĩa là gì ạ?" },
  { en: "How do you say this in English?", vi: "Cái này nói tiếng Anh thế nào ạ?" },
  { en: "Let me think for a second.", vi: "Để em nghĩ một chút." },
  { en: "Sorry, I have to go now. Bye!", vi: "Xin lỗi, em phải đi rồi. Tạm biệt!" },
];

export const SPEAKING_LESSONS: SpeakingLesson[] = [
  // ───────────── CẤP 1 ─────────────
  {
    slug: "chao-hoi-va-gioi-thieu", level: 1, title: "Chào hỏi và làm quen", en: "Nice to meet you!",
    goal: "Chào bạn mới, nói tên, tuổi và nơi mình đến.",
    vocab: [
      { en: "name", vi: "tên", ipa: "/neɪm/", pic: "🏷️" },
      { en: "friend", vi: "bạn bè", ipa: "/frend/", pic: "🧑‍🤝‍🧑" },
      { en: "teacher", vi: "giáo viên", ipa: "/ˈtiːtʃə(r)/", pic: "👩‍🏫" },
      { en: "school", vi: "trường học", ipa: "/skuːl/", pic: "🏫" },
      { en: "classroom", vi: "lớp học", ipa: "/ˈklɑːsruːm/", pic: "🪑" },
      { en: "birthday", vi: "sinh nhật", ipa: "/ˈbɜːθdeɪ/", pic: "🎂" },
      { en: "Vietnam", vi: "Việt Nam", ipa: "/ˌvjetˈnæm/", pic: "🇻🇳" },
      { en: "England", vi: "nước Anh", ipa: "/ˈɪŋɡlənd/", pic: "💂" },
    ],
    patterns: [
      { en: "Hello! What's your name?", vi: "Xin chào! Bạn tên là gì?" },
      { en: "My name is Anna.", vi: "Mình tên là Anna." },
      { en: "How old are you?", vi: "Bạn mấy tuổi?" },
      { en: "I'm nine years old.", vi: "Mình chín tuổi." },
      { en: "I'm from Vietnam.", vi: "Mình đến từ Việt Nam." },
    ],
    real: [
      { en: "Hey, how's it going?", vi: "Chào, dạo này thế nào?", reply: "I'm good, thanks. And you?" },
      { en: "What grade are you in?", vi: "Em học lớp mấy?", reply: "I'm in grade three." },
      { en: "Wow, your English is great!", vi: "Ồ, tiếng Anh của em giỏi quá!", reply: "Thank you! I'm still learning." },
    ],
    dialogue: {
      scene: "Ngày đầu tiên ở câu lạc bộ tiếng Anh, Anna gặp một bạn mới.", a: "Anna", b: "Ben",
      lines: [
        { s: "A", en: "Hello! I'm Anna. What's your name?", vi: "Xin chào! Mình là Anna. Bạn tên là gì?" },
        { s: "B", en: "Hi, Anna. My name is Ben.", vi: "Chào Anna. Mình tên là Ben." },
        { s: "A", en: "Nice to meet you, Ben. Where are you from?", vi: "Rất vui được gặp bạn, Ben. Bạn đến từ đâu?" },
        { s: "B", en: "I'm from England. And you?", vi: "Mình đến từ nước Anh. Còn bạn?" },
        { s: "A", en: "I'm from Vietnam. How old are you?", vi: "Mình đến từ Việt Nam. Bạn mấy tuổi?" },
        { s: "B", en: "I'm nine years old.", vi: "Mình chín tuổi." },
        { s: "A", en: "Me too! Let's be friends.", vi: "Mình cũng vậy! Mình làm bạn nhé." },
        { s: "B", en: "Great! See you tomorrow.", vi: "Tuyệt! Hẹn gặp bạn ngày mai." },
      ],
    },
    chat: {
      voice: "a", role: "Lily, bạn mới đến từ nước Anh", opener: "Hello! I'm Lily. I'm new here. What's your first name?", openerVi: "Xin chào! Mình là Lily. Mình mới đến đây. Tên bạn là gì?",
      goals: ["Nói tên của em", "Nói em mấy tuổi", "Hỏi Lily một câu"],
    },
    quiz: [
      { q: "What's your name?", options: ["My name is Mai.", "I'm nine.", "I'm fine, thanks."] },
      { q: "How old are you?", options: ["I'm ten years old.", "I'm from Vietnam.", "Nice to meet you."] },
      { q: "Where are you from?", options: ["I'm from Vietnam.", "I'm eight years old.", "My name is Ben."] },
      { q: "Nice to meet you.", options: ["Nice to meet you, too.", "I'm ten years old.", "It's a school."] },
    ],
    missions: [
      { where: "Ở công viên, một bạn nước ngoài cầm quả bóng đi tới chỗ em.", says: "Hi! Do you want to play with me?", saysVi: "Chào! Bạn muốn chơi với mình không?", todo: ["Đồng ý và nói tên em", "Hỏi tên bạn ấy"], help: "Yes! My name is Anna. What's your name?" },
      { where: "Cô giáo nước ngoài mới vào lớp và nhìn về phía em.", says: "Good morning! Can you tell me about yourself?", saysVi: "Chào buổi sáng! Em giới thiệu về mình nhé?", todo: ["Chào cô, nói tên và tuổi", "Nói em đến từ đâu"], help: "Good morning! I'm Anna. I'm nine and I'm from Vietnam." },
      { where: "Trong thang máy, một bác người nước ngoài mỉm cười với em.", says: "Hello there! How are you today?", saysVi: "Chào cháu! Hôm nay cháu thế nào?", todo: ["Trả lời và hỏi lại bác", "Chào tạm biệt khi tới tầng của em"], help: "I'm good, thank you. And you? Goodbye!" },
    ],
    homework: {
      task: "Quay một video 20 giây: chào, nói tên, tuổi và em đến từ đâu bằng tiếng Anh.",
      parent: "Hỏi con: \"What's your name?\" và \"How old are you?\" trong bữa tối. Con trả lời thành câu đầy đủ là đạt.",
    },
    plan: {
      warmup: { ask: "Can you say hello in three languages?", vi: "Cho học sinh vẫy tay, chào giáo viên rồi chào một bạn bằng Hello hoặc Hi." },
      mistakes: [
        { wrong: "I have nine years old.", right: "I'm nine years old.", why: "Tiếng Anh nói tuổi bằng động từ be, không dùng have." },
        { wrong: "I from Vietnam.", right: "I'm from Vietnam.", why: "Học sinh hay bỏ quên 'm vì tiếng Việt không cần." },
      ],
      oneToOne: "Giáo viên đóng nhiều nhân vật (siêu nhân, ông già, em bé), học sinh hỏi tên, tuổi và quê của từng nhân vật.",
      group: "Cả lớp đi vòng quanh trong 3 phút, mỗi em hỏi tên và tuổi của 4 bạn rồi giới thiệu lại một bạn trước lớp.",
    },
  },
  {
    slug: "gia-dinh-cua-em", level: 1, title: "Gia đình của em", en: "This is my family",
    goal: "Giới thiệu người trong nhà và nói họ làm nghề gì.",
    vocab: [
      { en: "mother", vi: "mẹ", ipa: "/ˈmʌðə(r)/", pic: "👩" },
      { en: "father", vi: "bố", ipa: "/ˈfɑːðə(r)/", pic: "👨" },
      { en: "sister", vi: "chị, em gái", ipa: "/ˈsɪstə(r)/", pic: "👧" },
      { en: "brother", vi: "anh, em trai", ipa: "/ˈbrʌðə(r)/", pic: "👦" },
      { en: "grandmother", vi: "bà", ipa: "/ˈɡrænmʌðə(r)/", pic: "👵" },
      { en: "grandfather", vi: "ông", ipa: "/ˈɡrænfɑːðə(r)/", pic: "👴" },
      { en: "doctor", vi: "bác sĩ", ipa: "/ˈdɒktə(r)/", pic: "🧑‍⚕️" },
      { en: "farmer", vi: "nông dân", ipa: "/ˈfɑːmə(r)/", pic: "🧑‍🌾" },
    ],
    patterns: [
      { en: "This is my mother.", vi: "Đây là mẹ mình." },
      { en: "Who's this?", vi: "Đây là ai vậy?" },
      { en: "He's my brother.", vi: "Đó là anh trai mình." },
      { en: "What does she do?", vi: "Cô ấy làm nghề gì?" },
      { en: "She's a doctor.", vi: "Cô ấy là bác sĩ." },
    ],
    real: [
      { en: "Do you have any brothers or sisters?", vi: "Em có anh chị em không?", reply: "Yes, I have one sister." },
      { en: "Is that your mum over there?", vi: "Mẹ em ở đằng kia phải không?", reply: "Yes, that's my mum." },
      { en: "Do you live with your grandparents?", vi: "Em có sống cùng ông bà không?", reply: "Yes, we all live together." },
    ],
    dialogue: {
      scene: "Mai cho Sam xem ảnh gia đình.", a: "Mai", b: "Sam",
      lines: [
        { s: "A", en: "Look! This is my family.", vi: "Nhìn này! Đây là gia đình mình." },
        { s: "B", en: "What a nice photo! Who's this?", vi: "Ảnh đẹp quá! Đây là ai vậy?" },
        { s: "A", en: "She's my mother.", vi: "Đó là mẹ mình." },
        { s: "B", en: "What does she do?", vi: "Mẹ bạn làm nghề gì?" },
        { s: "A", en: "She's a doctor. And this is my grandfather.", vi: "Mẹ mình là bác sĩ. Còn đây là ông mình." },
        { s: "B", en: "Is he a farmer?", vi: "Ông là nông dân à?" },
        { s: "A", en: "Yes, he is. Do you have a brother?", vi: "Đúng vậy. Bạn có anh em trai không?" },
        { s: "B", en: "No, I don't. I have a sister.", vi: "Không. Mình có một chị gái." },
      ],
    },
    chat: {
      voice: "b", role: "Tom, bạn người Anh đang xem ảnh gia đình em", opener: "Wow, is this your family photo? Who's in your family?", openerVi: "Ồ, đây là ảnh gia đình bạn à? Nhà bạn có những ai?",
      goals: ["Kể 2 người trong nhà", "Nói một người làm nghề gì", "Hỏi Tom về gia đình bạn ấy"],
    },
    quiz: [
      { q: "Who's this?", options: ["He's my father.", "He's fine.", "It's Monday."] },
      { q: "What does she do?", options: ["She's a doctor.", "She's my sister.", "She's nine."] },
      { q: "Do you have a brother?", options: ["Yes, I do.", "Yes, I am.", "Yes, he is."] },
      { q: "Is he a farmer?", options: ["No, he isn't.", "No, I don't.", "No, she isn't."] },
    ],
    missions: [
      { where: "Bạn nước ngoài tới nhà em chơi, mẹ em bước ra.", says: "Hello! Who is this?", saysVi: "Xin chào! Đây là ai vậy?", todo: ["Giới thiệu mẹ với bạn", "Nói mẹ làm nghề gì"], help: "This is my mother. She's a teacher." },
      { where: "Một cô người nước ngoài thấy em đi cùng em nhỏ ở siêu thị.", says: "Aww, is this your little brother?", saysVi: "Ôi, đây là em trai cháu à?", todo: ["Trả lời đúng hoặc sửa lại cho đúng", "Nói tên và tuổi của em nhỏ"], help: "No, she's my sister. She's four years old." },
      { where: "Em gọi video với bạn ở Anh, bạn ấy khoe ảnh cả nhà.", says: "Look, this is my grandfather!", saysVi: "Nhìn này, đây là ông mình!", todo: ["Khen một câu", "Hỏi ông làm nghề gì"], help: "He looks nice! What does he do?" },
    ],
    homework: {
      task: "Cầm một tấm ảnh gia đình và giới thiệu 3 người bằng câu \"This is my…\" hoặc \"He's / She's…\".",
      parent: "Chỉ vào từng người trong ảnh và hỏi \"Who's this?\". Nếu con quên, cho con nghe lại phần Từ vựng.",
    },
    plan: {
      warmup: { ask: "How many people are there in your family?", vi: "Học sinh giơ số ngón tay tương ứng, giáo viên nói lại thành câu: \"Four! You have four people.\"" },
      mistakes: [
        { wrong: "She is doctor.", right: "She is a doctor.", why: "Nói nghề nghiệp của một người luôn cần a/an." },
        { wrong: "He is my mother.", right: "She is my mother.", why: "Hay nhầm he/she: he cho nam, she cho nữ." },
      ],
      oneToOne: "Học sinh vẽ nhanh cây gia đình 1 phút, giáo viên chỉ vào từng người và hỏi. Sau đó đổi vai: học sinh hỏi về gia đình của giáo viên.",
      group: "Mỗi nhóm 4 em đóng một gia đình, chọn nghề cho từng người. Nhóm khác hỏi \"Who's this? What does he do?\" để tìm ra.",
    },
  },
  {
    slug: "mon-an-em-thich", level: 1, title: "Món ăn em thích", en: "I like noodles",
    goal: "Nói món mình thích, không thích và mời bạn ăn.",
    vocab: [
      { en: "noodles", vi: "mì, phở, bún", ipa: "/ˈnuːdlz/", pic: "🍜" },
      { en: "rice", vi: "cơm, gạo", ipa: "/raɪs/", pic: "🍚" },
      { en: "chicken", vi: "thịt gà", ipa: "/ˈtʃɪkɪn/", pic: "🍗" },
      { en: "fish", vi: "cá", ipa: "/fɪʃ/", pic: "🐟" },
      { en: "bread", vi: "bánh mì", ipa: "/bred/", pic: "🍞" },
      { en: "milk", vi: "sữa", ipa: "/mɪlk/", pic: "🥛" },
      { en: "orange juice", vi: "nước cam", ipa: "/ˈɒrɪndʒ dʒuːs/", pic: "🧃" },
      { en: "ice cream", vi: "kem", ipa: "/ˌaɪs ˈkriːm/", pic: "🍦" },
    ],
    patterns: [
      { en: "What food do you like?", vi: "Bạn thích món gì?" },
      { en: "I like chicken and rice.", vi: "Mình thích gà và cơm." },
      { en: "I don't like fish.", vi: "Mình không thích cá." },
      { en: "Would you like some milk?", vi: "Bạn uống chút sữa nhé?" },
      { en: "Yes, please.", vi: "Có, cho mình xin." },
      { en: "No, thank you.", vi: "Không, cảm ơn bạn." },
    ],
    real: [
      { en: "What do you fancy for lunch?", vi: "Trưa nay em thích ăn gì?", reply: "I'd like some noodles, please." },
      { en: "Is this one spicy?", vi: "Món này có cay không?", reply: "Yes, a little bit." },
      { en: "This is delicious! What is it called?", vi: "Ngon quá! Món này tên là gì?", reply: "It's called pho. It's noodle soup." },
    ],
    dialogue: {
      scene: "Giờ ăn trưa ở trường.", a: "Emma", b: "Nam",
      lines: [
        { s: "A", en: "I'm hungry! What food do you like?", vi: "Mình đói quá! Bạn thích món gì?" },
        { s: "B", en: "I like noodles. What about you?", vi: "Mình thích mì. Còn bạn?" },
        { s: "A", en: "I like chicken and rice.", vi: "Mình thích gà và cơm." },
        { s: "B", en: "Do you like fish?", vi: "Bạn có thích cá không?" },
        { s: "A", en: "No, I don't. Would you like some orange juice?", vi: "Mình không. Bạn uống nước cam nhé?" },
        { s: "B", en: "Yes, please. Thank you!", vi: "Có, cho mình xin. Cảm ơn bạn!" },
        { s: "A", en: "Would you like some ice cream, too?", vi: "Bạn ăn thêm kem nhé?" },
        { s: "B", en: "No, thank you. I'm full.", vi: "Không, cảm ơn bạn. Mình no rồi." },
      ],
    },
    chat: {
      voice: "a", role: "Cô Rosie, khách du lịch người Anh ở quán ăn Việt Nam", opener: "Hi! It's my first time in Vietnam and I'm so hungry! What food do you like here?", openerVi: "Chào em! Lần đầu cô đến Việt Nam và cô đói quá! Ở đây em thích món gì?",
      goals: ["Nói món em thích", "Mời cô Rosie uống gì đó với Would you like…?", "Hỏi cô Rosie thích món gì"],
    },
    quiz: [
      { q: "What food do you like?", options: ["I like noodles.", "Yes, please.", "I'm nine."] },
      { q: "Would you like some milk?", options: ["Yes, please.", "Yes, I am.", "I'm from Vietnam."] },
      { q: "Do you like fish?", options: ["No, I don't.", "No, I'm not a fish.", "No, it isn't."] },
      { q: "Would you like some ice cream?", options: ["No, thank you. I'm full.", "It's a fish.", "I'm a doctor."] },
    ],
    missions: [
      { where: "Ở quán phở, khách nước ngoài bàn bên nhìn bát của em.", says: "That looks good! What is it?", saysVi: "Trông ngon quá! Món gì vậy?", todo: ["Nói tên món", "Nói em thích món đó"], help: "It's noodle soup. I like it. It's very good!" },
      { where: "Bạn nước ngoài tới dự sinh nhật em.", says: "Thank you for inviting me! I'm so thirsty.", saysVi: "Cảm ơn vì đã mời mình! Mình khát quá.", todo: ["Mời bạn uống nước", "Hỏi bạn thích món gì"], help: "Would you like some orange juice? What food do you like?" },
      { where: "Trên máy bay, cô tiếp viên đẩy xe đồ ăn tới.", says: "Chicken or fish?", saysVi: "Cháu dùng gà hay cá?", todo: ["Chọn món một cách lịch sự", "Xin thêm nước uống"], help: "Chicken, please. And some milk, please." },
    ],
    homework: {
      task: "Mở tủ lạnh hoặc nhìn bàn ăn, nói 3 câu \"I like…\" và 2 câu \"I don't like…\".",
      parent: "Trong bữa ăn, mời con \"Would you like some…?\". Con đáp \"Yes, please\" hoặc \"No, thank you\".",
    },
    plan: {
      warmup: { ask: "Are you hungry? What's your favourite food?", vi: "Học sinh nói tên món bằng tiếng Việt cũng được, giáo viên viết tiếng Anh lên bảng." },
      mistakes: [
        { wrong: "I no like fish.", right: "I don't like fish.", why: "Câu phủ định cần don't trước động từ." },
        { wrong: "I like chicken and I like very much rice.", right: "I like rice very much.", why: "Very much đứng cuối câu, sau món ăn." },
      ],
      oneToOne: "Chơi nhà hàng: học sinh làm bồi bàn, giáo viên là khách khó tính. Học sinh mời ít nhất 4 món.",
      group: "Khảo sát lớp: mỗi em hỏi 5 bạn \"Do you like…?\", đánh dấu vào bảng rồi báo cáo món được thích nhất.",
    },
  },
  // ───────────── CẤP 2 ─────────────
  {
    slug: "mot-ngay-cua-em", level: 2, title: "Một ngày của em", en: "My day",
    goal: "Nói giờ và kể những việc mình làm hằng ngày.",
    vocab: [
      { en: "get up", vi: "thức dậy", ipa: "/ˌɡet ˈʌp/", pic: "⏰" },
      { en: "have breakfast", vi: "ăn sáng", ipa: "/hæv ˈbrekfəst/", pic: "🍳" },
      { en: "go to school", vi: "đi học", ipa: "/ɡəʊ tə ˈskuːl/", pic: "🎒" },
      { en: "do homework", vi: "làm bài tập", ipa: "/duː ˈhəʊmwɜːk/", pic: "📝" },
      { en: "play football", vi: "chơi bóng đá", ipa: "/pleɪ ˈfʊtbɔːl/", pic: "⚽" },
      { en: "watch TV", vi: "xem ti vi", ipa: "/wɒtʃ ˌtiː ˈviː/", pic: "📺" },
      { en: "have a shower", vi: "tắm", ipa: "/hæv ə ˈʃaʊə(r)/", pic: "🚿" },
      { en: "go to bed", vi: "đi ngủ", ipa: "/ɡəʊ tə ˈbed/", pic: "🛏️" },
    ],
    patterns: [
      { en: "What time do you get up?", vi: "Bạn dậy lúc mấy giờ?" },
      { en: "I get up at six o'clock.", vi: "Mình dậy lúc sáu giờ." },
      { en: "What do you do after school?", vi: "Sau giờ học bạn làm gì?" },
      { en: "I usually play football.", vi: "Mình thường chơi bóng đá." },
      { en: "I never go to bed late.", vi: "Mình không bao giờ đi ngủ muộn." },
    ],
    real: [
      { en: "What do you do for fun?", vi: "Lúc rảnh em hay chơi gì?", reply: "I play football with my friends." },
      { en: "What time does school start?", vi: "Mấy giờ em vào học?", reply: "It starts at seven o'clock." },
      { en: "Are you doing anything after school?", vi: "Tan học em có làm gì không?", reply: "Not really. Maybe some homework." },
    ],
    dialogue: {
      scene: "Lucy hỏi Jack về thói quen mỗi ngày.", a: "Lucy", b: "Jack",
      lines: [
        { s: "A", en: "You look tired, Jack. What time do you get up?", vi: "Trông cậu mệt quá, Jack. Cậu dậy lúc mấy giờ?" },
        { s: "B", en: "I get up at half past five.", vi: "Tớ dậy lúc năm rưỡi." },
        { s: "A", en: "That's early! Do you have breakfast at home?", vi: "Sớm thế! Cậu có ăn sáng ở nhà không?" },
        { s: "B", en: "Yes, I always have breakfast with my family.", vi: "Có, tớ luôn ăn sáng cùng gia đình." },
        { s: "A", en: "What do you do after school?", vi: "Sau giờ học cậu làm gì?" },
        { s: "B", en: "I usually play football. Then I do homework.", vi: "Tớ thường chơi bóng đá. Rồi tớ làm bài tập." },
        { s: "A", en: "And what time do you go to bed?", vi: "Thế cậu đi ngủ lúc mấy giờ?" },
        { s: "B", en: "At eleven o'clock. Maybe that's the problem!", vi: "Lúc mười một giờ. Chắc vấn đề là ở đó!" },
      ],
    },
    chat: {
      voice: "b", role: "Leo, học sinh người Anh viết về một ngày của học sinh Việt Nam", opener: "Hi! I'm writing about students' daily life. What time do you get up?", openerVi: "Chào bạn! Mình đang viết về một ngày của học sinh. Bạn dậy lúc mấy giờ?",
      goals: ["Nói giờ em thức dậy", "Kể 2 việc em làm sau giờ học", "Dùng usually, always hoặc never"],
    },
    quiz: [
      { q: "What time do you get up?", options: ["At six o'clock.", "In my bedroom.", "With my brother."] },
      { q: "What do you do after school?", options: ["I usually play football.", "At five o'clock.", "Yes, I do."] },
      { q: "Do you watch TV every day?", options: ["No, I never watch TV.", "No, I'm not.", "At half past seven."] },
      { q: "When do you do your homework?", options: ["After dinner.", "Maths and English.", "In my schoolbag."] },
    ],
    missions: [
      { where: "Bạn nước ngoài mới vào lớp, chưa biết giờ giấc của trường.", says: "What time do we have lunch here?", saysVi: "Ở đây mấy giờ ăn trưa vậy?", todo: ["Nói giờ ăn trưa", "Kể bạn thường làm gì sau đó"], help: "We have lunch at eleven o'clock. Then we take a nap." },
      { where: "Một nhà báo nước ngoài hỏi học sinh về buổi sáng.", says: "Do you get up early for school?", saysVi: "Em có dậy sớm đi học không?", todo: ["Nói giờ em dậy", "Nói em đi học bằng gì"], help: "Yes, I get up at six. I go to school by bike." },
      { where: "Bạn qua mạng ở Anh muốn gọi video cho em.", says: "When are you free in the evening?", saysVi: "Buổi tối bạn rảnh lúc nào?", todo: ["Nói lúc em bận làm gì", "Nói giờ em rảnh"], help: "I do my homework at seven. I'm free at eight." },
    ],
    homework: {
      task: "Kể một ngày của em bằng 5 câu có giờ cụ thể, dùng ít nhất một từ always, usually hoặc never.",
      parent: "Hỏi con \"What time do you…?\" với 3 việc: get up, do homework, go to bed.",
    },
    plan: {
      warmup: { ask: "What time is it now?", vi: "Vẽ 3 mặt đồng hồ (6:00, 7:30, 9:00), học sinh đọc giờ thật nhanh." },
      mistakes: [
        { wrong: "I get up in six o'clock.", right: "I get up at six o'clock.", why: "Giờ cụ thể đi với at." },
        { wrong: "I play usually football.", right: "I usually play football.", why: "Trạng từ tần suất đứng trước động từ thường." },
      ],
      oneToOne: "Học sinh kể 5 câu về một ngày, trong đó có 1 câu sai sự thật. Giáo viên hỏi thêm để đoán câu nào sai, rồi đổi vai.",
      group: "Diễn kịch câm: một em diễn hoạt động và giơ số giờ bằng ngón tay, đội nào nói đúng cả câu trước thì được điểm.",
    },
  },
  {
    slug: "mua-sam", level: 2, title: "Đi mua sắm", en: "How much is it?",
    goal: "Hỏi giá, chọn màu, cỡ và mua một món đồ.",
    vocab: [
      { en: "T-shirt", vi: "áo thun", ipa: "/ˈtiː ʃɜːt/", pic: "👕" },
      { en: "trousers", vi: "quần dài", ipa: "/ˈtraʊzəz/", pic: "👖" },
      { en: "dress", vi: "váy liền", ipa: "/dres/", pic: "👗" },
      { en: "trainers", vi: "giày thể thao", ipa: "/ˈtreɪnəz/", pic: "👟" },
      { en: "hat", vi: "mũ", ipa: "/hæt/", pic: "👒" },
      { en: "money", vi: "tiền", ipa: "/ˈmʌni/", pic: "💵" },
      { en: "shopping bag", vi: "túi mua hàng", ipa: "/ˈʃɒpɪŋ bæɡ/", pic: "🛍️" },
      { en: "shop assistant", vi: "người bán hàng", ipa: "/ˈʃɒp əsɪstənt/", pic: "🧑‍💼" },
    ],
    patterns: [
      { en: "Can I help you?", vi: "Tôi giúp gì được cho bạn?" },
      { en: "I'm looking for a T-shirt.", vi: "Em đang tìm một cái áo thun." },
      { en: "How much is this hat?", vi: "Cái mũ này bao nhiêu tiền?" },
      { en: "How much are these trainers?", vi: "Đôi giày này bao nhiêu tiền?" },
      { en: "Can I try it on?", vi: "Em mặc thử được không ạ?" },
      { en: "I'll take it.", vi: "Em lấy cái này." },
    ],
    real: [
      { en: "Are you all right there?", vi: "Em cần cô giúp gì không? (người bán hàng ở Anh hay hỏi)", reply: "I'm just looking, thanks." },
      { en: "What size are you?", vi: "Em mặc cỡ nào?", reply: "I'm a small, I think." },
      { en: "Cash or card?", vi: "Em trả tiền mặt hay thẻ?", reply: "Cash, please. Here you are." },
    ],
    dialogue: {
      scene: "Minh vào cửa hàng quần áo.", a: "Shop assistant", b: "Minh",
      lines: [
        { s: "A", en: "Good morning! Can I help you?", vi: "Chào buổi sáng! Cô giúp gì được cho em?" },
        { s: "B", en: "Yes, please. I'm looking for a T-shirt.", vi: "Dạ có. Em đang tìm một cái áo thun." },
        { s: "A", en: "What colour would you like?", vi: "Em thích màu gì?" },
        { s: "B", en: "Blue, please. How much is this one?", vi: "Màu xanh ạ. Cái này bao nhiêu tiền?" },
        { s: "A", en: "It's ten pounds.", vi: "Mười bảng Anh em nhé." },
        { s: "B", en: "Can I try it on?", vi: "Em mặc thử được không ạ?" },
        { s: "A", en: "Of course. The changing room is over there.", vi: "Tất nhiên rồi. Phòng thử đồ ở đằng kia." },
        { s: "B", en: "It fits! I'll take it.", vi: "Vừa rồi ạ! Em lấy cái này." },
      ],
    },
    chat: {
      voice: "a", role: "Cô Kate, người bán hàng ở một tiệm quần áo tại London", opener: "Good afternoon! Welcome to my shop. Can I help you?", openerVi: "Chào em! Chào mừng đến cửa hàng của cô. Cô giúp gì được cho em?",
      goals: ["Nói em đang tìm món gì", "Hỏi giá", "Quyết định mua hoặc từ chối lịch sự"],
    },
    quiz: [
      { q: "Can I help you?", options: ["Yes, I'm looking for a hat.", "It's ten pounds.", "You're welcome."] },
      { q: "How much are these trainers?", options: ["They're twenty pounds.", "It's twenty pounds.", "They're blue."] },
      { q: "What colour would you like?", options: ["Red, please.", "Size ten.", "Two, please."] },
      { q: "Can I try it on?", options: ["Of course. The changing room is over there.", "It's five pounds.", "I'll take it."] },
    ],
    missions: [
      { where: "Ở cửa hàng lưu niệm tại nước ngoài, em muốn mua mũ.", says: "Hi! Are you looking for anything special?", saysVi: "Chào! Em đang tìm gì đặc biệt không?", todo: ["Nói món em cần", "Hỏi giá"], help: "Yes, I'm looking for a cap. How much is it?" },
      { where: "Áo em thử bị chật.", says: "How is it? Does it fit?", saysVi: "Áo thế nào? Có vừa không?", todo: ["Nói áo quá nhỏ", "Xin cỡ lớn hơn"], help: "It's too small. Do you have a bigger one?" },
      { where: "Một du khách ở chợ hỏi em giúp vì không hiểu giá.", says: "Excuse me, how much is this T-shirt?", saysVi: "Xin lỗi, cái áo này bao nhiêu tiền?", todo: ["Nói giá giúp du khách", "Nói áo đắt hay rẻ"], help: "It's one hundred thousand dong. It's cheap!" },
    ],
    homework: {
      task: "Dán giá lên 4 món đồ ở nhà rồi mở \"cửa hàng\": đóng cả người bán và người mua.",
      parent: "Làm khách hàng, hỏi con \"How much is this?\". Con trả lời giá và nói \"Here you are\" khi đưa đồ.",
    },
    plan: {
      warmup: { ask: "What are you wearing today?", vi: "Học sinh nhìn xuống và nói 1 món đồ kèm màu: \"a white T-shirt\"." },
      mistakes: [
        { wrong: "How much is these trainers?", right: "How much are these trainers?", why: "Đồ có đôi như trainers, trousers đi với are." },
        { wrong: "I'm looking a T-shirt.", right: "I'm looking for a T-shirt.", why: "Tìm đồ là look for, thiếu for thì sai nghĩa." },
      ],
      oneToOne: "Giáo viên là khách, đưa ngân sách 30 bảng. Học sinh bán được càng nhiều món càng tốt, rồi đổi vai.",
      group: "Chia nửa lớp mở quầy, nửa lớp cầm tiền giấy đi mua. Sau 5 phút, ai mua được 3 món mà còn tiền thì thắng.",
    },
  },
  {
    slug: "hoi-duong", level: 2, title: "Hỏi đường và chỉ đường", en: "Where is the library?",
    goal: "Hỏi đường lịch sự và chỉ đường bằng câu ngắn.",
    vocab: [
      { en: "library", vi: "thư viện", ipa: "/ˈlaɪbrəri/", pic: "📚" },
      { en: "hospital", vi: "bệnh viện", ipa: "/ˈhɒspɪtl/", pic: "🏥" },
      { en: "bus stop", vi: "trạm xe buýt", ipa: "/ˈbʌs stɒp/", pic: "🚏" },
      { en: "park", vi: "công viên", ipa: "/pɑːk/", pic: "🏞️" },
      { en: "traffic lights", vi: "đèn giao thông", ipa: "/ˈtræfɪk laɪts/", pic: "🚦" },
      { en: "turn left", vi: "rẽ trái", ipa: "/tɜːn ˈleft/", pic: "⬅️" },
      { en: "turn right", vi: "rẽ phải", ipa: "/tɜːn ˈraɪt/", pic: "➡️" },
      { en: "go straight", vi: "đi thẳng", ipa: "/ɡəʊ ˈstreɪt/", pic: "⬆️" },
    ],
    patterns: [
      { en: "Excuse me, where is the library?", vi: "Xin lỗi, thư viện ở đâu ạ?" },
      { en: "How do I get to the park?", vi: "Đi đến công viên thế nào ạ?" },
      { en: "Go straight and turn left.", vi: "Đi thẳng rồi rẽ trái." },
      { en: "It's next to the hospital.", vi: "Nó ở cạnh bệnh viện." },
      { en: "Is it far from here?", vi: "Nó có xa đây không?" },
    ],
    real: [
      { en: "Is there a cash machine near here?", vi: "Gần đây có cây rút tiền không?", reply: "Yes, there's one next to the park." },
      { en: "Can I walk there?", vi: "Tôi đi bộ tới đó được không?", reply: "Yes, it only takes ten minutes." },
      { en: "Could you show me on the map?", vi: "Em chỉ trên bản đồ giúp tôi được không?", reply: "Sure. We are here." },
    ],
    dialogue: {
      scene: "Một bạn du khách nhỏ tuổi hỏi đường Huy.", a: "Olivia", b: "Huy",
      lines: [
        { s: "A", en: "Excuse me, how do I get to the library?", vi: "Xin lỗi, đi đến thư viện thế nào vậy?" },
        { s: "B", en: "Go straight and turn left at the traffic lights.", vi: "Đi thẳng rồi rẽ trái ở chỗ đèn giao thông." },
        { s: "A", en: "Turn left at the traffic lights. OK.", vi: "Rẽ trái ở đèn giao thông. Được rồi." },
        { s: "B", en: "The library is next to the park.", vi: "Thư viện ở cạnh công viên." },
        { s: "A", en: "Is it far from here?", vi: "Nó có xa đây không?" },
        { s: "B", en: "No, it's about five minutes on foot.", vi: "Không, đi bộ khoảng năm phút." },
        { s: "A", en: "Great. Thank you very much!", vi: "Tuyệt. Cảm ơn bạn nhiều!" },
        { s: "B", en: "You're welcome. Have a nice day!", vi: "Không có gì. Chúc bạn một ngày vui!" },
      ],
    },
    chat: {
      voice: "b", role: "Bác Green, du khách người Mỹ bị lạc đường ở thành phố của em", opener: "Excuse me! I'm lost. How do I get to the park?", openerVi: "Xin lỗi cháu! Bác bị lạc. Đi đến công viên thế nào?",
      goals: ["Chỉ đường bằng go straight, turn left hoặc turn right", "Nói công viên ở cạnh cái gì", "Đáp lại lời cảm ơn"],
    },
    quiz: [
      { q: "Excuse me, where is the bus stop?", options: ["It's next to the park.", "It's a big bus.", "At seven o'clock."] },
      { q: "Is it far from here?", options: ["No, it's five minutes on foot.", "Turn left.", "Yes, please."] },
      { q: "Thank you very much!", options: ["You're welcome.", "Excuse me.", "It's over there."] },
      { q: "How do I get to the hospital?", options: ["Go straight and turn right.", "I'm not well.", "It's very big."] },
    ],
    missions: [
      { where: "Trước cổng trường, một du khách cầm bản đồ.", says: "Sorry, is there a toilet near here?", saysVi: "Xin lỗi, gần đây có nhà vệ sinh không?", todo: ["Chỉ đường bằng 2 bước", "Nói nó ở cạnh cái gì"], help: "Yes. Go straight and turn left. It's next to the bank." },
      { where: "Em bị lạc ở sân bay nước ngoài, gặp chú bảo vệ.", says: "Are you all right? Can I help you?", saysVi: "Cháu ổn không? Chú giúp gì được cháu?", todo: ["Nói em bị lạc", "Hỏi đường tới quầy thông tin"], help: "Yes, please. I'm lost. Where is the information desk?" },
      { where: "Một cô người nước ngoài muốn đi bộ tới chợ.", says: "Is the market far from here?", saysVi: "Chợ có xa đây không?", todo: ["Nói xa hay gần, đi mấy phút", "Chỉ hướng đi"], help: "No, it isn't. It's five minutes on foot. Turn right at the lights." },
    ],
    homework: {
      task: "Vẽ bản đồ từ nhà đến trường, rồi chỉ đường bằng tiếng Anh với ít nhất 3 câu.",
      parent: "Trên đường đi, hỏi con \"Left or right?\" ở mỗi ngã rẽ.",
    },
    plan: {
      warmup: { ask: "Stand up! Turn left. Turn right. Go straight.", vi: "Giáo viên hô, học sinh làm theo. Hô nhanh dần rồi mời một em lên hô thay." },
      mistakes: [
        { wrong: "Turn the left.", right: "Turn left.", why: "Turn left / turn right không có the." },
        { wrong: "Where is library?", right: "Where is the library?", why: "Địa điểm cả hai người cùng biết thì cần the." },
      ],
      oneToOne: "Mở bản đồ khu gần trường trên màn hình, học sinh dẫn giáo viên đi từ trường tới một nơi bí mật.",
      group: "Xếp bàn ghế thành \"thành phố\". Một em bịt mắt, bạn cùng cặp chỉ đường bằng tiếng Anh tới đích. Dọn vật cản trước khi chơi.",
    },
  },
  // ───────────── CẤP 3 ─────────────
  {
    slug: "di-kham-benh", level: 3, title: "Khi em không khoẻ", en: "What's the matter?",
    goal: "Nói mình đau ở đâu và hiểu lời dặn đơn giản.",
    vocab: [
      { en: "headache", vi: "đau đầu", ipa: "/ˈhedeɪk/", pic: "🤕" },
      { en: "fever", vi: "sốt", ipa: "/ˈfiːvə(r)/", pic: "🤒" },
      { en: "cold", vi: "cảm lạnh", ipa: "/kəʊld/", pic: "🤧" },
      { en: "toothache", vi: "đau răng", ipa: "/ˈtuːθeɪk/", pic: "🦷" },
      { en: "cough", vi: "ho", ipa: "/kɒf/", pic: "😷" },
      { en: "medicine", vi: "thuốc", ipa: "/ˈmedsn/", pic: "💊" },
      { en: "rest", vi: "nghỉ ngơi", ipa: "/rest/", pic: "😴" },
      { en: "warm water", vi: "nước ấm", ipa: "/wɔːm ˈwɔːtə(r)/", pic: "🫖" },
    ],
    patterns: [
      { en: "What's the matter?", vi: "Bạn bị làm sao vậy?" },
      { en: "I have a headache.", vi: "Mình bị đau đầu." },
      { en: "How long have you had it?", vi: "Bạn bị bao lâu rồi?" },
      { en: "You should drink more water.", vi: "Bạn nên uống nhiều nước hơn." },
      { en: "You shouldn't stay up late.", vi: "Bạn không nên thức khuya." },
      { en: "I hope you feel better soon.", vi: "Mong bạn sớm khoẻ lại." },
    ],
    real: [
      { en: "Are you OK? You look pale.", vi: "Em ổn không? Trông em nhợt nhạt.", reply: "I feel a bit sick." },
      { en: "Where does it hurt?", vi: "Em đau ở đâu?", reply: "It hurts here." },
      { en: "Do you need any help?", vi: "Em có cần giúp không?", reply: "Yes, please. Can you call my parents?" },
    ],
    dialogue: {
      scene: "Ở phòng y tế của trường.", a: "Nurse", b: "Peter",
      lines: [
        { s: "A", en: "Hello, Peter. What's the matter?", vi: "Chào Peter. Em bị làm sao vậy?" },
        { s: "B", en: "I don't feel well. I have a headache.", vi: "Em thấy không khoẻ. Em bị đau đầu." },
        { s: "A", en: "I'm sorry to hear that. How long have you had it?", vi: "Tội em quá. Em bị bao lâu rồi?" },
        { s: "B", en: "Since this morning. I have a cough, too.", vi: "Từ sáng nay ạ. Em còn bị ho nữa." },
        { s: "A", en: "Let me check. You don't have a fever.", vi: "Để cô xem. Em không bị sốt." },
        { s: "B", en: "That's good. What should I do?", vi: "May quá. Em nên làm gì ạ?" },
        { s: "A", en: "You should rest here and drink some warm water.", vi: "Em nên nghỉ ở đây và uống chút nước ấm." },
        { s: "B", en: "Thank you. Could you call my mum, please?", vi: "Em cảm ơn cô. Cô gọi mẹ giúp em được không ạ?" },
      ],
    },
    chat: {
      voice: "a", role: "Cô Helen, y tá người Úc ở trại hè quốc tế", opener: "Come in and sit down. You don't look well. What's the matter?", openerVi: "Vào ngồi đi em. Trông em không khoẻ. Em bị sao vậy?",
      goals: ["Nói em bị gì (tưởng tượng)", "Nói bị từ khi nào", "Hỏi em nên làm gì"],
    },
    quiz: [
      { q: "What's the matter?", options: ["I have a toothache.", "It's a tooth.", "I'm twelve years old."] },
      { q: "How long have you had it?", options: ["Since yesterday.", "Two metres.", "At the hospital."] },
      { q: "I have a bad cold.", options: ["You should stay warm and rest.", "You should eat ice cream.", "Congratulations!"] },
      { q: "I hope you feel better soon.", options: ["Thank you, that's kind.", "You're welcome.", "Yes, I hope."] },
    ],
    missions: [
      { where: "Ở trại hè quốc tế, bạn cùng phòng thấy em nằm mãi.", says: "You look tired. What's wrong?", saysVi: "Trông bạn mệt quá. Bạn sao thế?", todo: ["Nói em đau ở đâu", "Nhờ bạn gọi thầy cô"], help: "I have a stomachache. Can you call the teacher, please?" },
      { where: "Trong hiệu thuốc ở nước ngoài, em đi cùng mẹ và nói giúp mẹ.", says: "How long has she had the cough?", saysVi: "Mẹ cháu ho bao lâu rồi?", todo: ["Nói thời gian", "Hỏi mẹ nên làm gì"], help: "She has had it for three days. What should she do?" },
      { where: "Bạn nước ngoài bị ngã xe đạp trước mặt em.", says: "Ouch! My leg hurts!", saysVi: "Ái! Chân mình đau quá!", todo: ["Hỏi thăm bạn", "Khuyên bạn nghỉ và đề nghị giúp"], help: "Are you OK? You should sit down. I can get some help." },
    ],
    homework: {
      task: "Đóng vai bác sĩ khám cho một người nhà hoặc gấu bông: hỏi 2 câu và khuyên 2 câu với should / shouldn't.",
      parent: "Giả vờ bị đau đầu và nói \"I have a headache.\". Con hỏi thăm và khuyên bằng \"You should…\".",
    },
    plan: {
      warmup: { ask: "How are you feeling today?", vi: "Giáo viên diễn các triệu chứng (ôm đầu, ho, hắt hơi), học sinh đoán từ." },
      mistakes: [
        { wrong: "I'm headache.", right: "I have a headache.", why: "Tên bệnh, chỗ đau đi với have a." },
        { wrong: "You should to rest.", right: "You should rest.", why: "Sau should là động từ nguyên mẫu, không có to." },
      ],
      oneToOne: "Giáo viên bốc thẻ triệu chứng, học sinh làm bác sĩ, hỏi ít nhất 3 câu rồi cho 2 lời khuyên. Sau đó đổi vai.",
      group: "Phòng khám: nửa lớp làm bác sĩ ngồi yên, nửa lớp làm bệnh nhân đi khám 3 bác sĩ và chọn lời khuyên hay nhất.",
    },
  },
  {
    slug: "ru-ban-di-choi", level: 3, title: "Rủ bạn đi chơi", en: "Would you like to come?",
    goal: "Rủ bạn, hẹn giờ và từ chối mà bạn vẫn vui.",
    vocab: [
      { en: "cinema", vi: "rạp chiếu phim", ipa: "/ˈsɪnəmə/", pic: "🎬" },
      { en: "swimming pool", vi: "hồ bơi", ipa: "/ˈswɪmɪŋ puːl/", pic: "🏊" },
      { en: "picnic", vi: "buổi dã ngoại", ipa: "/ˈpɪknɪk/", pic: "🧺" },
      { en: "ticket", vi: "vé", ipa: "/ˈtɪkɪt/", pic: "🎟️" },
      { en: "weekend", vi: "cuối tuần", ipa: "/ˌwiːkˈend/", pic: "📅" },
      { en: "busy", vi: "bận", ipa: "/ˈbɪzi/", pic: "🏃" },
      { en: "popcorn", vi: "bắp rang", ipa: "/ˈpɒpkɔːn/", pic: "🍿" },
      { en: "message", vi: "tin nhắn", ipa: "/ˈmesɪdʒ/", pic: "💬" },
    ],
    patterns: [
      { en: "Are you free this weekend?", vi: "Cuối tuần này bạn rảnh không?" },
      { en: "Would you like to go to the cinema?", vi: "Bạn đi xem phim không?" },
      { en: "I'd love to!", vi: "Mình thích lắm!" },
      { en: "I'm sorry, I can't. I'm busy.", vi: "Tiếc quá, mình không đi được. Mình bận." },
      { en: "What time shall we meet?", vi: "Mấy giờ mình gặp nhau?" },
      { en: "How about two o'clock?", vi: "Hai giờ được không?" },
    ],
    real: [
      { en: "Do you want to hang out this weekend?", vi: "Cuối tuần này đi chơi không?", reply: "Sure! What do you want to do?" },
      { en: "Are you up for a game of football?", vi: "Đá một trận bóng không?", reply: "Yes, let's go!" },
      { en: "No worries. Maybe next time!", vi: "Không sao đâu. Để lần sau nhé!", reply: "Thanks for asking me!" },
    ],
    dialogue: {
      scene: "Chloe gọi điện rủ Alex đi chơi.", a: "Chloe", b: "Alex",
      lines: [
        { s: "A", en: "Hi, Alex! Are you free on Saturday?", vi: "Chào Alex! Thứ Bảy cậu rảnh không?" },
        { s: "B", en: "I'm sorry, I'm busy on Saturday. Why?", vi: "Tiếc quá, thứ Bảy tớ bận rồi. Sao thế?" },
        { s: "A", en: "I have two cinema tickets. How about Sunday?", vi: "Tớ có hai vé xem phim. Chủ Nhật thì sao?" },
        { s: "B", en: "Sunday is perfect. I'd love to go!", vi: "Chủ Nhật thì tuyệt. Tớ thích đi lắm!" },
        { s: "A", en: "Great! What time shall we meet?", vi: "Hay quá! Mấy giờ mình gặp nhau?" },
        { s: "B", en: "How about two o'clock at the bus stop?", vi: "Hai giờ ở trạm xe buýt được không?" },
        { s: "A", en: "Sounds good. Don't be late!", vi: "Được đó. Đừng đến muộn nhé!" },
        { s: "B", en: "I won't. I'll bring the popcorn.", vi: "Không đâu. Tớ sẽ mang bắp rang." },
      ],
    },
    chat: {
      voice: "b", role: "Ryan, bạn người Úc vừa chuyển đến gần nhà em", opener: "Hey! I'm so bored. Do you have any plans for this weekend?", openerVi: "Này! Mình chán quá. Cuối tuần này bạn có kế hoạch gì không?",
      goals: ["Rủ Ryan làm một việc", "Hẹn ngày và giờ", "Thống nhất nơi gặp (nơi tưởng tượng, ví dụ the park)"],
    },
    quiz: [
      { q: "Would you like to go swimming?", options: ["I'd love to!", "I'm swimming now.", "It's a big pool."] },
      { q: "What time shall we meet?", options: ["How about three o'clock?", "At the cinema.", "By bus."] },
      { q: "Are you free this weekend?", options: ["I'm sorry, I'm busy.", "No, it's ten pounds.", "Yes, the ticket is free."] },
      { q: "Don't be late!", options: ["Don't worry, I won't.", "Yes, I'm late every day.", "You're welcome."] },
    ],
    missions: [
      { where: "Bạn nước ngoài mới tới, cuối tuần chưa có kế hoạch.", says: "I don't have any plans this weekend.", saysVi: "Cuối tuần này mình chưa có kế hoạch gì.", todo: ["Rủ bạn làm một việc", "Hẹn giờ và chỗ gặp"], help: "Would you like to go to the cinema? Let's meet at two." },
      { where: "Bạn rủ em đúng lúc em bận.", says: "Do you want to go swimming tomorrow morning?", saysVi: "Sáng mai đi bơi không?", todo: ["Từ chối lịch sự và nói lý do", "Đề nghị ngày khác"], help: "I'd love to, but I have a class. How about Sunday?" },
      { where: "Bạn nhắn là sẽ tới trễ.", says: "Sorry! I'm going to be ten minutes late.", saysVi: "Xin lỗi! Mình sẽ trễ mười phút.", todo: ["Nói không sao", "Nói em đang đợi ở đâu"], help: "No worries! I'm waiting in front of the cinema." },
    ],
    homework: {
      task: "Ghi một \"tin nhắn thoại\" 20 giây rủ bạn đi chơi: đi đâu, ngày nào, mấy giờ, gặp ở đâu.",
      parent: "Cho con rủ bố mẹ đi chơi cuối tuần bằng tiếng Anh. Thử trả lời \"I'm busy\" để con đề nghị ngày khác.",
    },
    plan: {
      warmup: { ask: "What do you usually do at the weekend?", vi: "Mỗi em nói một hoạt động, không được trùng với bạn trước." },
      mistakes: [
        { wrong: "Would you like go to the cinema?", right: "Would you like to go to the cinema?", why: "Would you like + to + động từ." },
        { wrong: "I very like it.", right: "I like it very much. / I'd love to!", why: "Không đặt very trước động từ như tiếng Việt \"rất thích\"." },
      ],
      oneToOne: "Mỗi người viết lịch tuần riêng có 3 ô trống. Hỏi đáp để tìm ra giờ cả hai cùng rảnh.",
      group: "Mỗi em có một lịch tuần trống. Đi rủ các bạn cho đến khi kín 5 hoạt động với 5 bạn khác nhau.",
    },
  },
  {
    slug: "ke-chuyen-di-choi", level: 3, title: "Kể về một chuyến đi", en: "How was your trip?",
    goal: "Kể chuyện đã xảy ra bằng thì quá khứ đơn.",
    vocab: [
      { en: "beach", vi: "bãi biển", ipa: "/biːtʃ/", pic: "🏖️" },
      { en: "mountain", vi: "núi", ipa: "/ˈmaʊntən/", pic: "⛰️" },
      { en: "hotel", vi: "khách sạn", ipa: "/həʊˈtel/", pic: "🏨" },
      { en: "seafood", vi: "hải sản", ipa: "/ˈsiːfuːd/", pic: "🦐" },
      { en: "sandcastle", vi: "lâu đài cát", ipa: "/ˈsændkɑːsl/", pic: "🏰" },
      { en: "souvenir", vi: "quà lưu niệm", ipa: "/ˌsuːvəˈnɪə(r)/", pic: "🎁" },
      { en: "by plane", vi: "bằng máy bay", ipa: "/baɪ ˈpleɪn/", pic: "✈️" },
      { en: "take photos", vi: "chụp ảnh", ipa: "/teɪk ˈfəʊtəʊz/", pic: "📸" },
    ],
    patterns: [
      { en: "How was your trip?", vi: "Chuyến đi của bạn thế nào?" },
      { en: "Where did you go?", vi: "Bạn đã đi đâu?" },
      { en: "I went to the beach with my family.", vi: "Mình đi biển với gia đình." },
      { en: "What did you do there?", vi: "Bạn đã làm gì ở đó?" },
      { en: "We swam and ate seafood.", vi: "Nhà mình bơi và ăn hải sản." },
      { en: "It was amazing!", vi: "Tuyệt lắm!" },
    ],
    real: [
      { en: "Have you ever been to Ha Long Bay?", vi: "Em từng đến vịnh Hạ Long chưa?", reply: "Yes, I went there last summer." },
      { en: "What was the best part?", vi: "Phần nào em thích nhất?", reply: "The best part was the boat trip." },
      { en: "Is it worth visiting?", vi: "Chỗ đó có đáng đi không?", reply: "Definitely! You should go." },
    ],
    dialogue: {
      scene: "Đầu tuần, Grace hỏi Long về kỳ nghỉ.", a: "Grace", b: "Long",
      lines: [
        { s: "A", en: "Welcome back! How was your trip?", vi: "Chào mừng cậu trở lại! Chuyến đi thế nào?" },
        { s: "B", en: "It was amazing! I went to Da Nang.", vi: "Tuyệt lắm! Tớ đi Đà Nẵng." },
        { s: "A", en: "Lucky you! How did you get there?", vi: "Sướng thế! Cậu đi bằng gì?" },
        { s: "B", en: "We went by plane. It was my first time!", vi: "Nhà tớ đi máy bay. Lần đầu của tớ đó!" },
        { s: "A", en: "Were you scared?", vi: "Cậu có sợ không?" },
        { s: "B", en: "Only a little. Then we swam and built a sandcastle.", vi: "Chỉ một chút thôi. Rồi nhà tớ bơi và xây lâu đài cát." },
        { s: "A", en: "Did you take any photos?", vi: "Cậu có chụp ảnh không?" },
        { s: "B", en: "Yes, lots! And I bought you a souvenir.", vi: "Có, nhiều lắm! Và tớ mua quà lưu niệm cho cậu này." },
      ],
    },
    chat: {
      voice: "a", role: "Zoe, bạn người Canada học ở câu lạc bộ tiếng Anh", opener: "Hi! I didn't see you last weekend. Where did you go?", openerVi: "Chào bạn! Cuối tuần trước mình không thấy bạn. Bạn đã đi đâu vậy?",
      goals: ["Nói em đã đi đâu (thật hoặc tưởng tượng)", "Kể 2 việc em đã làm", "Nói cảm nhận về chuyến đi"],
    },
    quiz: [
      { q: "How was your trip?", options: ["It was great fun.", "By plane.", "I go every day."] },
      { q: "Where did you go?", options: ["We went to the mountains.", "We go tomorrow.", "It was sunny."] },
      { q: "What did you do there?", options: ["We swam and took photos.", "I'm a student.", "On Sunday."] },
      { q: "Did you like the food?", options: ["Yes, it was delicious.", "Yes, I'm hungry.", "At a hotel."] },
    ],
    missions: [
      { where: "Du khách trên xe buýt hỏi em nên đi đâu.", says: "Where did you go on your last holiday?", saysVi: "Kỳ nghỉ vừa rồi em đi đâu?", todo: ["Kể em đã đi đâu", "Nói vì sao nên tới đó"], help: "I went to Da Nang. The beach was beautiful. You should go!" },
      { where: "Bạn nước ngoài thấy ảnh em bên bãi biển.", says: "Wow, when did you take this photo?", saysVi: "Ồ, bạn chụp ảnh này lúc nào?", todo: ["Nói thời gian", "Kể 2 việc em đã làm"], help: "I took it last summer. We swam and ate seafood." },
      { where: "Bạn kể chuyến đi của mình bị hỏng.", says: "It rained every day. It was terrible!", saysVi: "Ngày nào cũng mưa. Chán kinh khủng!", todo: ["Tỏ ra thông cảm", "Hỏi bạn đã làm gì khi mưa"], help: "Oh no! That's a pity. What did you do?" },
    ],
    homework: {
      task: "Kể về một chuyến đi hoặc một ngày vui bằng 6 câu quá khứ, bắt đầu bằng \"Last…\".",
      parent: "Đưa con xem một tấm ảnh đi chơi cũ và hỏi \"Where did we go? What did we do?\".",
    },
    plan: {
      warmup: { ask: "Where did you go last weekend?", vi: "Mỗi em nói 1 nơi. Giáo viên ghi lên bảng: go → went, eat → ate, buy → bought." },
      mistakes: [
        { wrong: "I go to Da Nang last week.", right: "I went to Da Nang last week.", why: "Có last week thì động từ chia quá khứ." },
        { wrong: "Did you went there?", right: "Did you go there?", why: "Đã có did thì động từ trở về nguyên mẫu." },
      ],
      oneToOne: "Học sinh cho xem một ảnh thật trong máy, giáo viên hỏi 5 câu Wh-. Sau đó học sinh hỏi lại về ảnh của giáo viên.",
      group: "Hai sự thật, một lời nói dối: mỗi em kể 3 điều về chuyến đi, nhóm hỏi thêm để tìm điều không thật.",
    },
  },
  // ───────────── CẤP 4 ─────────────
  {
    slug: "neu-y-kien", level: 4, title: "Đồng ý hay không đồng ý", en: "In my opinion…",
    goal: "Nêu ý kiến, đưa lý do và phản đối lịch sự.",
    vocab: [
      { en: "opinion", vi: "ý kiến", ipa: "/əˈpɪnjən/", pic: "💭" },
      { en: "agree", vi: "đồng ý", ipa: "/əˈɡriː/", pic: "👍" },
      { en: "disagree", vi: "không đồng ý", ipa: "/ˌdɪsəˈɡriː/", pic: "👎" },
      { en: "useful", vi: "hữu ích", ipa: "/ˈjuːsfl/", pic: "🛠️" },
      { en: "distracting", vi: "gây mất tập trung", ipa: "/dɪˈstræktɪŋ/", pic: "📱" },
      { en: "reason", vi: "lý do", ipa: "/ˈriːzn/", pic: "❓" },
      { en: "rule", vi: "quy định", ipa: "/ruːl/", pic: "📜" },
      { en: "school uniform", vi: "đồng phục", ipa: "/ˌskuːl ˈjuːnɪfɔːm/", pic: "👔" },
    ],
    patterns: [
      { en: "What do you think about school uniforms?", vi: "Bạn nghĩ gì về đồng phục?" },
      { en: "In my opinion, phones are useful.", vi: "Theo mình, điện thoại rất hữu ích." },
      { en: "I agree with you because it saves time.", vi: "Mình đồng ý với bạn vì nó tiết kiệm thời gian." },
      { en: "I see your point, but I disagree.", vi: "Mình hiểu ý bạn, nhưng mình không đồng ý." },
      { en: "Can you give me an example?", vi: "Bạn cho mình một ví dụ được không?" },
    ],
    real: [
      { en: "What do you reckon?", vi: "Em thấy sao? (cách nói đời thường của \"What do you think?\")", reply: "I think it's a good idea." },
      { en: "Fair enough, but what about the cost?", vi: "Cũng có lý, nhưng còn chi phí thì sao?", reply: "Good point. I didn't think about that." },
      { en: "Do you prefer the city or the countryside?", vi: "Em thích thành phố hay nông thôn hơn?", reply: "I prefer the city because there is more to do." },
    ],
    dialogue: {
      scene: "Hai bạn bàn về việc dùng điện thoại trong lớp.", a: "Sophie", b: "Duc",
      lines: [
        { s: "A", en: "Should we use phones in class? What do you think?", vi: "Có nên dùng điện thoại trong lớp không? Cậu nghĩ sao?" },
        { s: "B", en: "In my opinion, phones are useful for learning.", vi: "Theo tớ, điện thoại hữu ích cho việc học." },
        { s: "A", en: "Can you give me an example?", vi: "Cậu cho tớ một ví dụ được không?" },
        { s: "B", en: "Sure. We can look up new words quickly.", vi: "Được chứ. Mình có thể tra từ mới rất nhanh." },
        { s: "A", en: "I see your point, but they can be distracting.", vi: "Tớ hiểu ý cậu, nhưng chúng dễ gây mất tập trung." },
        { s: "B", en: "That's true. Some students play games.", vi: "Đúng vậy. Vài bạn chơi trò chơi." },
        { s: "A", en: "So maybe we need a clear rule.", vi: "Vậy có lẽ mình cần một quy định rõ ràng." },
        { s: "B", en: "I agree. We should only use them when the teacher says so.", vi: "Tớ đồng ý. Mình chỉ nên dùng khi thầy cô cho phép." },
      ],
    },
    chat: {
      voice: "b", role: "Daniel, học sinh người Mỹ sang giao lưu với trường em", opener: "Let's debate! I think students should wear a uniform every day. What do you think?", openerVi: "Tranh biện nào! Mình nghĩ học sinh nên mặc đồng phục mỗi ngày. Bạn nghĩ sao?",
      goals: ["Nêu ý kiến của em", "Đưa ít nhất 1 lý do với because", "Đáp lại ý của Daniel một cách lịch sự"],
    },
    quiz: [
      { q: "What do you think about homework?", options: ["In my opinion, it's useful.", "I'm doing it at seven.", "It's in my bag."] },
      { q: "I think phones are distracting.", options: ["I see your point, but they're useful, too.", "I'm distracting you.", "Yes, it's my phone."] },
      { q: "Can you give me an example?", options: ["Sure. For example, we can look up words.", "Yes, I agree.", "No, you're wrong."] },
      { q: "Which sentence is the most polite?", options: ["I'm not sure I agree.", "You're wrong!", "That's a silly idea."] },
    ],
    missions: [
      { where: "Bạn nước ngoài nói về mạng xã hội.", says: "I think kids shouldn't have phones.", saysVi: "Mình nghĩ trẻ em không nên có điện thoại.", todo: ["Đồng ý hoặc không đồng ý", "Đưa ra 1 lý do"], help: "I see your point, but I don't agree. Phones help us learn." },
      { where: "Đoàn khách quốc tế thăm trường hỏi ý kiến em.", says: "What would you change about your school?", saysVi: "Em muốn thay đổi điều gì ở trường?", todo: ["Nói một điều em muốn đổi", "Giải thích vì sao"], help: "I think we need a bigger library because many students love reading." },
      { where: "Bạn chê món ăn em thích.", says: "Honestly, I don't like fish sauce.", saysVi: "Nói thật là mình không thích nước mắm.", todo: ["Tôn trọng ý kiến bạn", "Mời bạn thử theo cách khác"], help: "That's fine. It's strong, but try it with spring rolls!" },
    ],
    homework: {
      task: "Nói 45 giây về câu hỏi: \"Should students have homework every day?\" gồm 1 ý kiến, 2 lý do, 1 ví dụ.",
      parent: "Hỏi con \"Why?\" sau mỗi ý. Con cần trả lời bằng \"because\". Bố mẹ không cần sửa ngữ pháp.",
    },
    plan: {
      warmup: { ask: "Cats or dogs? Why?", vi: "Hai góc lớp là hai lựa chọn, học sinh chạy về góc mình chọn và nói 1 lý do." },
      mistakes: [
        { wrong: "I am agree with you.", right: "I agree with you.", why: "Agree là động từ, không dùng với am." },
        { wrong: "According to me, phones are useful.", right: "In my opinion, phones are useful.", why: "According to dùng để dẫn lời người khác, không dùng cho ý mình." },
      ],
      oneToOne: "Giáo viên luôn nói ngược ý học sinh trong 3 phút. Học sinh phải đáp lại lịch sự và có lý do mỗi lần.",
      group: "Tranh biện mini 2 đội: 2 phút chuẩn bị, mỗi em nói đúng một lượt, đội đối phương phải bắt đầu bằng \"I see your point, but…\".",
    },
  },
  {
    slug: "cho-loi-khuyen", level: 4, title: "Lắng nghe và cho lời khuyên", en: "If I were you…",
    goal: "Hỏi thăm bạn, khuyên nhủ và động viên.",
    vocab: [
      { en: "worried", vi: "lo lắng", ipa: "/ˈwʌrid/", pic: "😟" },
      { en: "stressed", vi: "căng thẳng", ipa: "/strest/", pic: "😫" },
      { en: "confident", vi: "tự tin", ipa: "/ˈkɒnfɪdənt/", pic: "😎" },
      { en: "exam", vi: "bài thi", ipa: "/ɪɡˈzæm/", pic: "💯" },
      { en: "advice", vi: "lời khuyên", ipa: "/ədˈvaɪs/", pic: "💡" },
      { en: "apologise", vi: "xin lỗi", ipa: "/əˈpɒlədʒaɪz/", pic: "🙏" },
      { en: "take a break", vi: "nghỉ giải lao", ipa: "/ˌteɪk ə ˈbreɪk/", pic: "☕" },
      { en: "make a plan", vi: "lập kế hoạch", ipa: "/ˌmeɪk ə ˈplæn/", pic: "🗓️" },
    ],
    patterns: [
      { en: "You look worried. What's wrong?", vi: "Trông bạn lo lắng. Có chuyện gì vậy?" },
      { en: "I'm stressed about the exam.", vi: "Mình căng thẳng vì bài thi." },
      { en: "If I were you, I would make a plan.", vi: "Nếu là bạn, mình sẽ lập kế hoạch." },
      { en: "Why don't you talk to your teacher?", vi: "Sao bạn không nói chuyện với cô giáo?" },
      { en: "Don't worry. You can do it!", vi: "Đừng lo. Bạn làm được mà!" },
    ],
    real: [
      { en: "I've had a really bad day.", vi: "Hôm nay của mình tệ thật.", reply: "Oh no! Do you want to talk about it?" },
      { en: "What would you do if you were me?", vi: "Nếu là mình thì bạn làm gì?", reply: "I would tell my parents first." },
      { en: "Thanks, that really helps.", vi: "Cảm ơn, giúp mình nhiều lắm.", reply: "No problem. I'm always here for you." },
    ],
    dialogue: {
      scene: "Ruby thấy Khoa ngồi một mình trong giờ ra chơi.", a: "Ruby", b: "Khoa",
      lines: [
        { s: "A", en: "You look worried, Khoa. What's wrong?", vi: "Trông cậu lo lắng thế, Khoa. Có chuyện gì vậy?" },
        { s: "B", en: "I'm stressed about the maths exam next week.", vi: "Tớ căng thẳng vì bài thi toán tuần sau." },
        { s: "A", en: "I understand. Which part is difficult for you?", vi: "Tớ hiểu mà. Phần nào khó với cậu?" },
        { s: "B", en: "Everything! I don't know where to start.", vi: "Tất cả! Tớ không biết bắt đầu từ đâu." },
        { s: "A", en: "If I were you, I would make a study plan first.", vi: "Nếu là cậu, tớ sẽ lập kế hoạch học trước." },
        { s: "B", en: "That's good advice. But I get tired easily.", vi: "Lời khuyên hay đó. Nhưng tớ dễ mệt lắm." },
        { s: "A", en: "Then take a break every thirty minutes. Why don't we study together?", vi: "Vậy cứ ba mươi phút thì nghỉ một lần. Hay mình học cùng nhau?" },
        { s: "B", en: "Really? Thank you! I feel more confident now.", vi: "Thật à? Cảm ơn cậu! Giờ tớ thấy tự tin hơn rồi." },
      ],
    },
    chat: {
      voice: "a", role: "Emily, bạn người Anh đang lo về bài nói trước trường", opener: "I have to give a talk in front of the whole school tomorrow. I'm so nervous! What should I do?", openerVi: "Ngày mai mình phải nói trước cả trường. Mình hồi hộp quá! Mình nên làm gì?",
      goals: ["Hỏi thăm hoặc nói em hiểu cảm giác của Emily", "Cho 2 lời khuyên", "Nói một câu động viên"],
    },
    quiz: [
      { q: "You look worried. What's wrong?", options: ["I'm stressed about my exam.", "You're right.", "I'm looking at you."] },
      { q: "I forgot my friend's birthday.", options: ["If I were you, I would apologise.", "Happy birthday to me!", "I'm twelve."] },
      { q: "I don't know where to start.", options: ["Why don't you make a plan first?", "It starts at nine.", "Start the car."] },
      { q: "I feel so nervous.", options: ["Don't worry. You can do it!", "You should be more nervous.", "Yes, that's my bag."] },
    ],
    missions: [
      { where: "Bạn nước ngoài nhớ nhà.", says: "I really miss my family.", saysVi: "Mình nhớ gia đình lắm.", todo: ["Hỏi thăm hoặc an ủi", "Khuyên bạn một việc"], help: "I'm sorry to hear that. Why don't you call them tonight?" },
      { where: "Bạn học tiếng Việt mãi không nhớ.", says: "Vietnamese is so hard! I want to give up.", saysVi: "Tiếng Việt khó quá! Mình muốn bỏ cuộc.", todo: ["Động viên bạn", "Khuyên bạn 2 cách học"], help: "Don't give up! You should practise every day. I can help you." },
      { where: "Bạn vừa làm hỏng đồ của người khác.", says: "I broke my friend's headphones. What should I do?", saysVi: "Mình làm hỏng tai nghe của bạn rồi. Làm sao đây?", todo: ["Khuyên bạn nói thật", "Nói một câu để bạn bớt lo"], help: "If I were you, I would tell the truth and say sorry. It'll be OK." },
    ],
    homework: {
      task: "Chọn 1 vấn đề (\"I can't sleep\", \"I lost my friend's book\") và ghi âm 3 lời khuyên bằng 3 mẫu câu khác nhau.",
      parent: "Kể cho con một chuyện nhỏ làm bố mẹ lo và nhờ con khuyên bằng tiếng Anh.",
    },
    plan: {
      warmup: { ask: "What do you do when you feel stressed?", vi: "Mỗi em nói một cách thư giãn. Không ép học sinh kể chuyện riêng tư." },
      mistakes: [
        { wrong: "She gave me an advice.", right: "She gave me some advice.", why: "Advice không đếm được, không có an và không thêm s." },
        { wrong: "If I were you, I will rest.", right: "If I were you, I would rest.", why: "Câu tưởng tượng dùng would, không dùng will." },
      ],
      oneToOne: "Giáo viên kể 3 tình huống tăng dần độ khó, học sinh khuyên bằng 3 mẫu khác nhau: should, If I were you, Why don't you.",
      group: "Hộp thư ẩn danh: mỗi em viết một vấn đề tưởng tượng, bốc ngẫu nhiên và cả nhóm cùng khuyên.",
    },
  },
  {
    slug: "uoc-mo-tuong-lai", level: 4, title: "Ước mơ và dự định", en: "What do you want to be?",
    goal: "Nói về nghề mơ ước, kế hoạch và trả lời phỏng vấn ngắn.",
    vocab: [
      { en: "engineer", vi: "kỹ sư", ipa: "/ˌendʒɪˈnɪə(r)/", pic: "👷" },
      { en: "designer", vi: "nhà thiết kế", ipa: "/dɪˈzaɪnə(r)/", pic: "🎨" },
      { en: "scientist", vi: "nhà khoa học", ipa: "/ˈsaɪəntɪst/", pic: "🧑‍🔬" },
      { en: "dream job", vi: "nghề mơ ước", ipa: "/ˈdriːm dʒɒb/", pic: "🌟" },
      { en: "skill", vi: "kỹ năng", ipa: "/skɪl/", pic: "🧩" },
      { en: "university", vi: "trường đại học", ipa: "/ˌjuːnɪˈvɜːsəti/", pic: "🎓" },
      { en: "volunteer", vi: "tình nguyện viên", ipa: "/ˌvɒlənˈtɪə(r)/", pic: "🤝" },
      { en: "teamwork", vi: "làm việc nhóm", ipa: "/ˈtiːmwɜːk/", pic: "👥" },
    ],
    patterns: [
      { en: "What do you want to be in the future?", vi: "Tương lai bạn muốn làm nghề gì?" },
      { en: "I'd like to be an engineer.", vi: "Mình muốn làm kỹ sư." },
      { en: "I'm good at solving problems.", vi: "Mình giỏi giải quyết vấn đề." },
      { en: "I'm going to study science at university.", vi: "Mình sẽ học khoa học ở đại học." },
      { en: "I want to help people.", vi: "Mình muốn giúp đỡ mọi người." },
    ],
    real: [
      { en: "What do you want to do when you're older?", vi: "Lớn lên em muốn làm gì?", reply: "I haven't decided yet, but I love science." },
      { en: "That sounds interesting! Tell me more.", vi: "Nghe thú vị đó! Kể thêm đi.", reply: "Well, I want to build robots that help people." },
      { en: "Would you like to study abroad?", vi: "Em có muốn đi du học không?", reply: "Yes, I'd love to study in another country." },
    ],
    dialogue: {
      scene: "Quân phỏng vấn vào câu lạc bộ khoa học của trường.", a: "Ms Clark", b: "Quan",
      lines: [
        { s: "A", en: "Welcome, Quan. Why do you want to join our science club?", vi: "Chào mừng Quân. Vì sao em muốn vào câu lạc bộ khoa học?" },
        { s: "B", en: "Because I'd like to be a scientist in the future.", vi: "Vì tương lai em muốn làm nhà khoa học ạ." },
        { s: "A", en: "That's great! What are you good at?", vi: "Hay quá! Em giỏi việc gì?" },
        { s: "B", en: "I'm good at solving problems, and I love teamwork.", vi: "Em giỏi giải quyết vấn đề và rất thích làm việc nhóm." },
        { s: "A", en: "Can you tell me about something you made?", vi: "Em kể về một thứ em từng làm được không?" },
        { s: "B", en: "Last year, I made a small robot with my friends.", vi: "Năm ngoái em làm một con rô-bốt nhỏ cùng các bạn." },
        { s: "A", en: "Impressive! Do you have any questions for me?", vi: "Ấn tượng đó! Em có câu hỏi nào cho cô không?" },
        { s: "B", en: "Yes. What are we going to do this term?", vi: "Dạ có. Học kỳ này câu lạc bộ sẽ làm gì ạ?" },
      ],
    },
    chat: {
      voice: "b", role: "Thầy Harris, giáo viên người Anh phỏng vấn thành viên câu lạc bộ", opener: "Good morning! Thank you for coming. Which school club would you like to join, and why?", openerVi: "Chào em! Cảm ơn em đã đến. Em muốn tham gia câu lạc bộ nào và vì sao?",
      goals: ["Nói câu lạc bộ em muốn vào và lý do", "Kể một điểm mạnh với I'm good at…", "Hỏi thầy Harris một câu"],
    },
    quiz: [
      { q: "What do you want to be in the future?", options: ["I'd like to be a designer.", "I was a baby.", "I'm at school."] },
      { q: "What are you good at?", options: ["I'm good at drawing.", "I'm good, thanks.", "At half past two."] },
      { q: "Why do you want to be a doctor?", options: ["Because I want to help people.", "Yes, I want to.", "At the hospital."] },
      { q: "Do you have any questions for me?", options: ["Yes. When does the club meet?", "I'm good at it.", "No, that's my book."] },
    ],
    missions: [
      { where: "Khách nước ngoài tới ngày hội hướng nghiệp ở trường.", says: "So, what's your dream job?", saysVi: "Vậy nghề mơ ước của em là gì?", todo: ["Nói nghề và lý do", "Hỏi về nghề của khách"], help: "I'd like to be a designer because I love drawing. What do you do?" },
      { where: "Em xin làm tình nguyện viên cho giải thể thao quốc tế.", says: "Why should we choose you?", saysVi: "Vì sao chúng tôi nên chọn em?", todo: ["Nói 2 điểm mạnh", "Nói em muốn học thêm điều gì"], help: "I'm friendly and I'm good at English. I want to learn teamwork." },
      { where: "Bạn nước ngoài lo vì chưa biết sau này làm gì.", says: "I have no idea what I want to be.", saysVi: "Mình không biết mình muốn làm nghề gì nữa.", todo: ["Nói điều đó bình thường", "Hỏi bạn thích hoặc giỏi việc gì"], help: "That's OK. We have time. What are you good at?" },
    ],
    homework: {
      task: "Quay video 1 phút \"My dream job\": nghề gì, vì sao, em giỏi gì, em sẽ làm gì để đạt được.",
      parent: "Làm người phỏng vấn và hỏi con 3 câu: \"What do you want to be?\", \"Why?\", \"What are you good at?\".",
    },
    plan: {
      warmup: { ask: "Can you name five jobs in thirty seconds?", vi: "Chia đội kể tên nghề, đội nào lặp lại hoặc chậm quá 3 giây thì dừng." },
      mistakes: [
        { wrong: "I want to become engineer.", right: "I want to become an engineer.", why: "Engineer bắt đầu bằng nguyên âm nên cần an." },
        { wrong: "I'm good at solve problems.", right: "I'm good at solving problems.", why: "Sau good at là danh từ hoặc V-ing." },
      ],
      oneToOne: "Phỏng vấn thử 5 phút, giáo viên ghi lại 2 điểm hay và 1 điểm cần sửa, học sinh trả lời lại lần hai.",
      group: "Ba em làm ban giám khảo, các em khác lần lượt phỏng vấn 1 phút. Giám khảo chọn thành viên và nói lý do.",
    },
  },
];

export const getSpeakingLesson = (slug: string) => SPEAKING_LESSONS.find((l) => l.slug === slug);

/** Mỗi bước = 1 màn hình; `minutes` cộng lại thành buổi học 90 phút. Id cũng là #hash để gửi link thẳng tới 1 bước. */
export const LESSON_MINUTES = 90;
/** Tổng phút của cả buổi khi tự học (cộng các self.minutes) */
export const SELF_MINUTES = 45;
export const SPEAKING_STEPS: SpeakingStep[] = [
  { id: "khoi-dong", name: "Khởi động", minutes: 8, say: ["Are you ready?", "Let's warm up!"], tip: "Hỏi câu khởi động, chấp nhận câu trả lời ngắn. Đọc to mục tiêu bài. Ôn 6 câu cứu nguy: giáo viên cố tình nói thật nhanh, học sinh phải dùng một câu cứu nguy để đáp.",
    self: { minutes: 4, tip: "Đọc to mục tiêu, trả lời câu hỏi khởi động bằng một câu. Nghe 6 câu cứu nguy và đọc theo." } },
  { id: "tu-vung", name: "Từ vựng", minutes: 12, say: ["Listen and repeat.", "What's this in English?"], tip: "Lượt 1: nghe 2 lần rồi đọc theo. Lượt 2: tắt nghĩa tiếng Việt, chỉ hình và hỏi. Lượt 3: mỗi em chọn một từ và đặt một câu của mình.",
    self: { minutes: 6, tip: "Nghe từng từ, đọc theo rồi bấm chấm điểm. Sau đó tắt nghĩa tiếng Việt, nhìn hình và tự nói lại." } },
  { id: "mau-cau", name: "Mẫu câu", minutes: 14, say: ["Repeat after me.", "Now change one word."], tip: "7 phút đầu: đọc cả lớp → từng nhóm → từng em, rồi thay một từ để thành câu thật của mình. 7 phút sau: phần câu người nước ngoài hay nói, giáo viên nói nhanh tự nhiên, học sinh đáp ngay.",
    self: { minutes: 8, tip: "Nghe, đọc từng câu tới khi được 80 điểm. Rồi thay một từ để thành câu thật của em." } },
  { id: "dong-vai", name: "Đóng vai", minutes: 14, say: ["Work in pairs.", "Now swap roles."], tip: "Lượt 1: nghe cả bài. Lượt 2: đọc theo vai rồi đổi vai. Lượt 3: ẩn câu của em. Lượt 4: đổi tên, tuổi, đồ vật trong bài thành thông tin thật của các em.",
    self: { minutes: 8, tip: "Máy đọc vai kia. Lượt đầu nhìn câu, lượt sau bật Ẩn câu rồi đổi vai." } },
  { id: "giai-lao", name: "Giải lao", minutes: 6, say: ["Stand up, everyone!", "Act it out!"], tip: "Cho học sinh uống nước, rồi đứng dậy diễn tả từ bằng động tác. Một em lên nhìn màn hình và diễn, cả lớp quay lưng lại rồi đoán bằng tiếng Anh.",
    self: { minutes: 2, tip: "Đứng dậy vươn vai. Nhìn từ hiện ra và nói to một câu có từ đó." } },
  { id: "noi-voi-ai", name: "Nói với AI", minutes: 10, say: ["Who wants to try?", "Speak up, please."], tip: "Dạy nhóm: mỗi em lên nói một lượt, các em khác nhắc bài. AI chưa nghe rõ thì gõ câu vào ô chữ. Đọc lại câu \"Nói tự nhiên hơn\" cùng cả lớp.",
    self: { minutes: 8, tip: "Nói chuyện với AI tới khi đạt đủ 3 mục tiêu, rồi đọc lại các câu đã sửa." } },
  { id: "nhiem-vu", name: "Nhiệm vụ thực tế", minutes: 12, say: ["Imagine you meet a foreigner.", "What do you say?"], tip: "Giáo viên đóng người nước ngoài, nói câu mở đầu rồi hỏi thêm tuỳ ý, không theo kịch bản. Mỗi tình huống 4 phút. Chỉ mở gợi ý khi các em thật sự bí.",
    self: { minutes: 5, tip: "Nghe câu mở đầu, bấm micro và đáp ngay. Nói xong mới so với câu gợi ý." } },
  { id: "tro-choi", name: "Trò chơi", minutes: 8, say: ["Hands up if you know!", "Well done!"], tip: "Dạy nhóm: chia hai đội, đội giơ tay trước được trả lời. Chế độ trình chiếu không tính giờ. Còn thời gian thì chơi lại, câu hỏi tự xáo.",
    self: { minutes: 3, tip: "Đúng từ 7 trên 9 câu là hoàn thành buổi học." } },
  { id: "ve-nha", name: "Bài về nhà", minutes: 6, say: ["What did you learn today?", "See you next time!"], tip: "Mỗi em nói một câu nhớ nhất hôm nay. Cho một em làm thử nhiệm vụ trước lớp, sau đó bấm sao chép tin nhắn để gửi phụ huynh.",
    self: { minutes: 1, tip: "Làm nhiệm vụ về nhà cùng bố mẹ và nghe lại các câu chính." } },
];

export const castOf = (l: SpeakingLesson): Cast => l.cast ?? { model: "a", a: "a", b: "b", real: ["b", "b", "b"], missions: ["b", "b", "b"] };

/** Tên file mp3 của 1 câu. Đoạn dài thì cắt tên: hệ thống file chỉ cho 255 ký tự. */
export const audioSrc = (text: string, voice: Voice = "a") => {
  const name = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/audio/speaking/${voice}/${name.length > 235 ? `${name.slice(0, 200)}-${name.length}` : name}.mp3`;
};

/** Mọi câu cần giọng đọc của các buổi (script tạo mp3 và script kiểm tra dùng chung). */
export function speakingAudioTexts(lessons = SPEAKING_LESSONS, rescue = RESCUE_PHRASES): { text: string; voice: Voice }[] {
  const seen = new Map<string, { text: string; voice: Voice }>();
  const add = (text: string, voice: Voice = "a") => seen.set(audioSrc(text, voice), { text, voice });
  rescue.forEach((r) => add(r.en));
  for (const l of lessons) {
    const c = castOf(l);
    l.real.forEach((r, i) => { add(r.en, c.real[i]); add(r.reply, c.model); });
    l.vocab.forEach((v) => add(v.en, c.model));
    l.patterns.forEach((p) => add(p.en, c.model));
    l.dialogue.lines.forEach((d) => add(d.en, d.s === "A" ? c.a : c.b));
    l.quiz.forEach((q) => add(q.q, c.model));
    l.missions.forEach((m, i) => add(m.says, c.missions[i]));
    add(l.chat.opener, c[l.chat.voice]);
  }
  return [...seen.values()];
}
