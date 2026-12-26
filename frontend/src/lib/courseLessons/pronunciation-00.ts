// Phát âm, module 1 (miễn phí, không cần tài khoản): làm quen ngữ âm và bảng IPA. Buổi ngắn khoảng 20 phút.
import { fill, lesson, mc, todo } from "./build";
import { hears, lines, moduleTest, pairs, rows, says } from "./pronunciation-kit";
import type { Block, CourseLesson, Question } from "./types";

type Ipa = Extract<Block, { t: "ipa" }>;
const SHORT = [2, 5, 6, 5, 1, 1];
const start = (slug: string, title: string, goal: string, blocks: Parameters<typeof lesson>[4], minutes = SHORT) => lesson("phat-am", slug, title, goal, blocks, minutes);
const talk = (...body: string[]): Block => ({ t: "text", body });
const explain = (title: string, ...body: string[]): Block => ({ t: "text", title, body });
const hearIpa = (id: string, text: string, options: string[], answer: number, why: string) => mc(id, "Bạn nghe thấy phiên âm nào?", options, answer, why, { say: { text, voice: "b" } });
const beats = (id: string, word: string, n: number, why: string, voice: "a" | "b" = "a") => mc(id, `Từ ${word} có mấy âm tiết?`, ["1", "2", "3", "4"], n - 1, why, { say: { text: word, voice } });
const strong = (id: string, word: string, options: string[], answer: number, why: string, voice: "a" | "b" = "a") => mc(id, `Trong ${word}, chỗ nào đọc mạnh nhất?`, options, answer, why, { say: { text: word, voice } });
const quiz = (title: string, intro: string | undefined, qs: Question[]): Block => ({ t: "quiz", title, intro, qs });
const test = (intro: string, qs: Question[], read: string[]): Block[] => [{ t: "test", minutes: 5, intro: `${intro} Phần đọc ghi tối đa 15 giây mỗi câu.`, qs, read: says(read) }];

export const VOWELS: Ipa["groups"] = [
  { name: "Nguyên âm đơn", note: "12 âm. Miệng giữ nguyên một hình. Dấu ː nghĩa là đọc dài.", items: ["iː|sh{ee}p|con cừu", "ɪ|sh{i}p|con tàu", "ʊ|b{oo}k|quyển sách", "uː|f{oo}d|đồ ăn", "e|b{e}d|giường", "ə|{a}bout|về, khoảng", "ɜː|b{ir}d|con chim", "ɔː|d{oor}|cánh cửa", "æ|b{a}d|tệ", "ʌ|c{u}p|cái cốc", "ɑː|c{ar}|ô tô", "ɒ|h{o}t|nóng"] },
  { name: "Nguyên âm đôi", note: "8 âm. Miệng trượt từ hình này sang hình kia. Với /ʊə/, nhiều người Anh nay đọc thành /ɔː/.", items: ["ɪə|h{ere}|ở đây", "eɪ|d{ay}|ngày", "ʊə|c{ure}|chữa khỏi", "ɔɪ|b{oy}|cậu bé", "əʊ|g{o}|đi", "eə|h{air}|tóc", "aɪ|m{y}|của tôi", "aʊ|n{ow}|bây giờ"] },
];
export const CONSONANTS: Ipa["groups"] = [
  { name: "Phụ âm không rung", note: "9 âm. Đặt tay lên cổ họng, không thấy rung.", items: ["p|{p}en|bút", "t|{t}ea|trà", "tʃ|{ch}eap|rẻ", "k|{k}ey|chìa khóa", "f|{f}ish|cá", "θ|{th}ink|nghĩ", "s|{s}it|ngồi", "ʃ|{sh}e|cô ấy", "h|{h}ouse|ngôi nhà"] },
  { name: "Phụ âm rung", note: "15 âm. Đặt tay lên cổ họng, thấy rung.", items: ["b|{b}ag|túi", "d|{d}og|con chó", "dʒ|{j}ob|công việc", "ɡ|{g}reen|màu xanh lá", "v|{v}ery|rất", "ð|{th}is|cái này", "z|{z}oo|sở thú", "ʒ|vi{si}on|tầm nhìn", "m|{m}an|người đàn ông", "n|{n}o|không", "ŋ|si{ng}|hát", "l|{l}eg|cái chân", "r|{r}ed|màu đỏ", "w|{w}et|ướt", "j|{y}es|vâng"] },
];

export const PRONUNCIATION_00: CourseLesson[] = [
  start("vi-sao-hoc-ngu-am", "Vì sao nên học phát âm, giới thiệu khóa học", "Sau buổi này bạn biết phát âm giúp gì cho mình, khóa học đi theo đường nào và mỗi buổi học ra sao.", [
    [talk("Ba câu hỏi nhỏ trước khi học. Cứ đọc thầm từng từ theo cách bạn vẫn đọc rồi chọn."), quiz("Chữ viết có cho biết cách đọc không?", undefined, [
      mc("k1", "Bốn từ tea, bread, great, learn đều có chữ ea. Có mấy cách đọc ea?", ["1 cách", "2 cách", "4 cách"], 2, "Mỗi từ một kiểu: /tiː/, /bred/, /ɡreɪt/, /lɜːn/."),
      mc("k2", "Cặp từ nào đọc giống hệt nhau?", ["here và hear", "heart và heard", "live (sống) và life"], 0, "here và hear đều đọc là /hɪə/. Hai cặp kia nhìn gần giống nhưng đọc khác."),
      mc("k3", "Từ nào có chữ k không được đọc lên?", ["keep", "know", "kind"], 1, "know đọc là /nəʊ/, giống hệt no."),
    ])],
    [
      explain("Vì sao phát âm quan trọng?", "Bạn có thể thuộc nhiều từ và nắm chắc ngữ pháp mà người nghe vẫn hỏi lại, vì họ không nhận ra từ bạn vừa nói. Phát âm là **phần nối giữa từ bạn biết và từ người khác nghe được**.", "Mục tiêu của khóa này là **nói rõ để ai cũng hiểu**. Bạn không cần nói giống hệt người Anh hay người Mỹ, và có giọng Việt là chuyện bình thường."),
      rows("Học phát âm được gì?",
        "Người khác hiểu ngay | Gọi soup (súp) mà nghe thành soap (xà phòng) là câu chuyện rẽ sang hướng khác. **Sai một âm có thể thành một từ khác**.",
        "Nghe tốt hơn | Nếu bạn vẫn đọc sai một từ trong đầu, bạn khó nhận ra nó khi người khác đọc đúng. **Sửa cách đọc là sửa luôn tai nghe**.",
        "Tự học được từ mới | Biết đọc phiên âm thì **tra từ điển là đọc được**, không phải chờ ai đọc mẫu.",
        "Có ích khi đi thi | Trong IELTS Speaking, phát âm là một trong bốn tiêu chí chấm, chiếm **một phần tư điểm**."),
      rows("Khóa học đi theo đường nào?",
        "Module 1 | Làm quen: bảng IPA, cách đặt môi lưỡi, âm tiết, trọng âm. Học tự do, không cần tài khoản.",
        "Module 2 đến 5 | Học lần lượt 44 âm, mỗi buổi 2 âm dễ nhầm với nhau. Cuối module có bài kiểm tra.",
        "Module 6 | Âm cuối, đuôi -s, đuôi -ed và trọng âm của từ dài.",
        "Module 7 | Nói cả câu cho tự nhiên: nhấn, nối âm, đọc nhẹ, lên xuống giọng."),
    ],
    [
      rows("Mỗi buổi có 6 bước",
        "Khởi động | Nghe thử xem tai bạn đang ở đâu.",
        "Bài giảng ngắn | Biết đặt môi và lưỡi ở đâu.",
        "Luyện từng bước | **Nghe mẫu, đọc theo, ghi âm**. Máy cho biết nó nghe ra từ gì.",
        "Làm bài có chấm | Vài câu nghe và vài câu đọc to.",
        "Chữa bài | Xem vì sao đúng, vì sao sai.",
        "Bài về nhà | Vài câu đọc mỗi ngày, chừng 5 phút."),
      lines("Thử micro ngay bây giờ", "Bấm nghe, đọc theo rồi ghi âm. Trình duyệt sẽ hỏi quyền dùng micro, bạn chọn Cho phép. Từ nào máy chưa nghe ra sẽ được đánh dấu. Lưu ý: máy chỉ đoán chữ nên thỉnh thoảng nghe nhầm.", ["Hello, my name is Anna. | Xin chào, tôi tên là Anna.", "I want to speak clearly. | Tôi muốn nói rõ ràng."]),
    ],
    test("5 câu hỏi và 2 câu đọc to.", [
      mc("1", "Mục tiêu của khóa này là gì?", ["Nói giống hệt người Anh", "Nói rõ để ai cũng hiểu", "Thuộc nhiều từ vựng"], 1, "Có giọng Việt vẫn ổn, miễn là người nghe nhận ra từ bạn nói."),
      mc("2", "Vì sao đọc đúng lại giúp nghe tốt hơn?", ["Vì nói nhanh hơn", "Vì âm trong đầu bạn khớp với âm người ta nói", "Vì biết thêm nghĩa của từ"], 1, "Bạn nhận ra một từ khi nó giống bản bạn đang nhớ. Nhớ sai thì nghe không ra."),
      mc("3", "Hai từ nào đọc giống hệt nhau?", ["no và know", "tea và bread", "live và leave"], 0, "Chữ k trong know không đọc: cả hai là /nəʊ/."),
      ...hears("n", "b", ["soup | soup, soap | soup | soup /suːp/ là súp. soap /səʊp/ là xà phòng.", "ship | sheep, ship | ship | ship /ʃɪp/ là con tàu, âm ngắn. Buổi học hai âm này nằm ở đầu module 2."]),
    ], ["This is my first lesson. | Đây là buổi học đầu tiên của tôi.", "I learn a little every day. | Tôi học một ít mỗi ngày."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Chọn một giờ cố định để luyện, ví dụ ngay sau bữa sáng.", "Dùng điện thoại ghi lại 30 giây bạn nói tiếng Anh về bản thân. Giữ file này, tới cuối khóa bạn nghe lại để so."),
  ]),

  start("bang-ipa-nguyen-am", "Bảng IPA: 20 nguyên âm", "Sau buổi này bạn hiểu bảng IPA là gì và nhận ra ký hiệu của 20 nguyên âm.", [
    [talk("Nghe từng từ rồi chọn. Chưa biết ký hiệu cũng cứ đoán."), quiz("Nguyên âm dài hay ngắn?", "Dấu ː đứng sau một ký hiệu nghĩa là âm đó kéo dài.", [
      mc("k1", "Từ food có âm nào?", ["/uː/ dài", "/ʊ/ ngắn"], 0, "food /fuːd/: âm u kéo dài.", { say: { text: "food", voice: "a" } }),
      mc("k2", "Từ sit có âm nào?", ["/iː/ dài", "/ɪ/ ngắn"], 1, "sit /sɪt/: âm gọn.", { say: { text: "sit", voice: "a" } }),
      mc("k3", "Từ car có âm nào?", ["/ɑː/ dài", "/ʌ/ ngắn"], 0, "car /kɑː/: há miệng, kéo dài.", { say: { text: "car", voice: "a" } }),
    ])],
    [
      explain("Bảng IPA là gì?", "Tiếng Anh có 26 chữ cái nhưng khoảng 44 âm, nên chữ viết không đủ để ghi cách đọc. IPA là bộ ký hiệu ghi âm: **mỗi ký hiệu chỉ đứng cho một âm**. Từ điển đặt phiên âm giữa hai dấu gạch chéo, ví dụ sheep /ʃiːp/.", "**Khóa này dùng giọng Anh**. Giọng Mỹ có vài âm khác, nhưng bảng ký hiệu đọc theo cùng một cách. Buổi này học nguyên âm, buổi sau học phụ âm."),
      { t: "ipa", title: "20 nguyên âm, bấm vào ô nào nghe ô đó", intro: "Máy đọc một từ có âm đó, chữ gạch chân là chỗ mang âm. Bấm nghe hết một lượt, chưa cần nhớ ngay.", groups: VOWELS },
    ],
    [
      rows("6 ký hiệu nhìn lạ", "/æ/ | a trong bad. Miệng mở rộng, nằm giữa e và a.", "/ʌ/ | u trong cup. Gần với ă của tiếng Việt.", "/ɒ/ | o trong hot. Gọn, môi hơi tròn.", "/ɔː/ | oor trong door. Môi tròn, kéo dài.", "/ɜː/ | ir trong bird. Âm ơ kéo dài.", "/ə/ | a trong about. Âm ơ rất ngắn và nhẹ, **gặp nhiều nhất trong tiếng Anh**."),
      quiz("Phiên âm này là từ nào?", "Quên ký hiệu nào thì quay lại bảng ở bước trước.", [
        mc("p1", "/bed/", ["bad", "bed", "bird"], 1, "/e/ là e trong bed: cái giường."),
        mc("p2", "/bɜːd/", ["bed", "bad", "bird"], 2, "/ɜː/ là âm ơ dài: bird, con chim."),
        mc("p3", "/naɪt/", ["night", "net", "Nate"], 0, "/aɪ/ là âm ai, chữ gh không đọc: night, ban đêm."),
        mc("p4", "/ˈmʌni/", ["many", "money", "Monday"], 1, "/ʌ/ như trong cup: money, tiền. many là /ˈmeni/."),
        mc("p5", "/bəʊt/", ["bought", "boat", "about"], 1, "/əʊ/ như trong go: boat, con thuyền."),
        mc("p6", "/haʊs/", ["house", "horse", "hose"], 0, "/aʊ/ như trong now: house, ngôi nhà."),
      ]),
    ],
    test("7 câu hỏi và 2 câu đọc to. Bạn được mở lại bảng IPA ở bước trước.", [
      hearIpa("1", "cup", ["/kʌp/", "/kæp/"], 0, "cup /kʌp/, cái cốc. /kæp/ là cap, mũ lưỡi trai."),
      hearIpa("2", "now", ["/nəʊ/", "/naʊ/"], 1, "now /naʊ/, bây giờ. /nəʊ/ là no hoặc know."),
      hearIpa("3", "food", ["/fʊt/", "/fuːd/"], 1, "food /fuːd/, âm dài. /fʊt/ là foot, bàn chân."),
      mc("4", "Dấu ː trong /uː/ nghĩa là gì?", ["Đọc mạnh", "Đọc dài", "Không đọc"], 1, "Dấu ː nghĩa là kéo dài âm đứng ngay trước nó."),
      mc("5", "/deɪ/ là từ nào?", ["day", "die", "dear"], 0, "/eɪ/ như trong day: ngày. die là /daɪ/."),
      mc("6", "/hɒt/ là từ nào?", ["hat", "heart", "hot"], 2, "/ɒ/ là o gọn: hot, nóng."),
      mc("7", "Nguyên âm đôi là gì?", ["Âm đọc hai lần", "Miệng trượt từ hình này sang hình kia", "Hai chữ cái đứng cạnh nhau"], 1, "Ví dụ /aɪ/ trong my: bắt đầu há miệng rồi khép về i."),
    ], ["The b{oo}k is in my c{ar}. | Quyển sách ở trong ô tô của tôi.", "The b{ir}d is on the b{oa}t. | Con chim đậu trên thuyền."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Mở lại bảng 20 nguyên âm, nghe hết một lượt và đọc theo.", "Chép ra giấy những ký hiệu bạn vẫn quên."),
  ], [2, 7, 5, 6, 1, 1]),

  start("bang-ipa-phu-am", "Bảng IPA: 24 phụ âm và cách tra từ điển", "Sau buổi này bạn đọc được phiên âm trong từ điển, kể cả của một từ chưa gặp bao giờ.", [
    [talk("Phần lớn ký hiệu phụ âm giống chữ cái bạn đã biết. Thử đoán ba từ này."), quiz("Phiên âm này là từ nào?", undefined, [
      mc("k1", "/leɡ/", ["leg", "log", "lake"], 0, "Ký hiệu nào cũng gần với chữ viết: leg, cái chân."),
      mc("k2", "/jes/", ["yes", "Jess", "chess"], 0, "/j/ là âm y: yes. Còn Jess là /dʒes/."),
      mc("k3", "/ʃɒp/", ["chop", "shop", "sharp"], 1, "/ʃ/ là sh, /ɒ/ là o gọn: shop, cửa hàng."),
    ])],
    [
      { t: "ipa", title: "24 phụ âm, bấm vào ô nào nghe ô đó", intro: "Phụ âm chia hai nhóm theo cổ họng rung hay không. Vừa nghe vừa đặt tay lên cổ và đọc theo.", groups: CONSONANTS },
      rows("8 ký hiệu nhìn lạ", "/ʃ/ | sh trong she", "/ʒ/ | si trong vision, giống /ʃ/ nhưng cổ họng rung", "/tʃ/ | ch trong cheap", "/dʒ/ | j trong job", "/θ/ | th trong think, không rung", "/ð/ | th trong this, có rung", "/ŋ/ | ng trong sing", "/j/ | y trong yes. Đừng nhầm với chữ j."),
    ],
    [
      rows("Cách đọc phiên âm của từ computer", "Dấu ˈ | **Âm tiết ngay sau dấu này đọc mạnh nhất**: kəm-PJUː-tə.", "Dấu ː | Âm ngay trước dấu này đọc dài: /uː/.", "Ký hiệu /ə/ | Âm ơ rất ngắn và nhẹ, **chỉ có ở âm tiết không nhấn**.", "Chữ không đọc | Chữ r ở cuối computer không có trong phiên âm giọng Anh, **nên không đọc**."),
      rows("Tra từ điển trong 4 bước", "1. Chọn đúng từ điển | Cambridge, Oxford và Longman đều có bản miễn phí trên web, có phiên âm và giọng đọc.", "2. Tìm nhãn UK | **UK là giọng Anh, US là giọng Mỹ**. Khóa này theo UK.", "3. Tự đọc trước | Đọc phiên âm từ trái sang phải, **tìm dấu ˈ để biết nhấn vào đâu**.", "4. Rồi mới bấm loa | So với bản bạn vừa đọc. **Tự đoán trước sẽ nhớ lâu hơn** nghe luôn."),
      quiz("Đọc phiên âm, tìm từ", "Đọc chậm từng ký hiệu từ trái sang phải.", [
        mc("p1", "/θɪn/", ["tin", "thin", "sin"], 1, "/θ/ là th không rung: thin, mỏng."),
        mc("p2", "/tʃeə/", ["share", "chair", "there"], 1, "/tʃ/ là ch, /eə/ như trong hair: chair, cái ghế."),
        mc("p3", "/dʒʌst/", ["dust", "just", "chest"], 1, "/dʒ/ là j: just, chỉ, vừa mới. dust là /dʌst/."),
        mc("p4", "/lɒŋ/", ["long", "lunch", "loan"], 0, "/ŋ/ là ng ở cuối: long, dài."),
        mc("p5", "/ˈjeləʊ/", ["jelly", "hello", "yellow"], 2, "/j/ là y, /əʊ/ ở cuối: yellow, màu vàng. jelly là /ˈdʒeli/."),
      ]),
    ],
    test("7 câu về phiên âm và 2 câu đọc to. Được mở lại bảng như khi tra từ điển.", [
      mc("1", "/wɜːk/ là từ nào?", ["walk", "week", "work"], 2, "/ɜː/ là ơ dài: work, làm việc. walk là /wɔːk/."),
      mc("2", "/ʃuː/ là từ nào?", ["shoe", "chew", "zoo"], 0, "/ʃ/ là sh: shoe, chiếc giày. chew là /tʃuː/."),
      mc("3", "/ðen/ là từ nào?", ["den", "ten", "then"], 2, "/ð/ là th có rung: then, sau đó."),
      mc("4", "/ˈvɪʒn/ là từ nào?", ["vision", "fishing", "visit"], 0, "/ʒ/ là si trong vision: tầm nhìn."),
      mc("5", "Trong /bəˈnɑːnə/ (banana), âm tiết nào đọc mạnh nhất?", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 1, "Dấu ˈ đứng ngay trước nɑː, nên âm tiết 2 mạnh nhất."),
      hearIpa("6", "job", ["/dʒɒb/", "/jɒb/"], 0, "Chữ j đọc là /dʒ/. Ký hiệu /j/ là âm y trong yes."),
      fill("7", "/ɡriːn/ là từ ___.", ["green"], "/ɡ/ là g, /iː/ là ee: green, màu xanh lá."),
    ], ["This is my green bag. | Đây là chiếc túi màu xanh lá của tôi.", "The shop is near my house. | Cửa hàng ở gần nhà tôi."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Tra 5 từ bạn hay dùng, đọc phiên âm trước rồi mới bấm nghe.", "Mỗi ngày mở lại bảng 44 âm một lần, nghe hết một nhóm."),
  ], [2, 8, 7, 6, 1, 1]),

  start("moi-luoi-hoi-rung", "Môi, lưỡi, hơi và độ rung", "Sau buổi này bạn biết bốn thứ tạo ra một âm, và tự sửa được khi đọc chưa đúng.", [
    [talk("Đặt hai ngón tay lên cổ họng. Kéo dài sssss rồi zzzzz. **Một âm làm tay bạn rung, một âm thì không**. Đó là khác biệt duy nhất giữa hai âm này."), quiz("Âm nào làm cổ họng rung?", undefined, [
      mc("k1", "/f/ trong fish hay /v/ trong very?", ["/f/", "/v/"], 1, "Hình miệng giống nhau, chỉ /v/ có rung."),
      mc("k2", "/m/ trong man có rung không?", ["Có", "Không"], 0, "Ngân mmmm sẽ thấy rung rõ. Mọi nguyên âm cũng đều rung."),
    ])],
    [
      explain("Mỗi âm là một tư thế", "Đọc sai thường không phải vì khó, mà vì **môi hoặc lưỡi đang đặt theo tiếng Việt**. Khi một âm nghe chưa đúng, hãy hỏi lần lượt bốn câu dưới đây."),
      rows("Bốn câu hỏi để tự sửa", "Môi | **Kéo ngang, thả lỏng hay chu tròn?** Đọc she phải chu môi, đọc see thì kéo ngang.", "Lưỡi | **Đầu lưỡi ở đâu?** Giữa hai hàm răng khi đọc think, chạm lợi trên khi đọc tea.", "Hơi | **Chặn lại rồi bật ra, hay thổi đều?** /t/ bật một cái là hết, /s/ kéo dài được.", "Độ rung | **Cổ họng có rung không?** /s/ không rung, /z/ có rung."),
      { t: "sounds", items: [
        { ipa: "/p/", name: "Chặn hơi bằng môi", mouth: "closed", how: "Mím hai môi, dồn hơi rồi bật ra. Để tay trước miệng, bạn thấy một luồng gió.", examples: ["pen", "map"], spelling: "Cùng cách chặn rồi bật: /t/, /k/, /b/, /d/, /ɡ/." },
        { ipa: "/f/", name: "Hơi lách qua khe hẹp", mouth: "lip", how: "Răng trên chạm nhẹ môi dưới, thổi hơi đều. Giữ được bao lâu tùy hơi của bạn.", examples: ["fish", "five"], spelling: "Cùng cách thổi đều: /s/, /ʃ/, /θ/, /v/, /z/." },
      ] },
    ],
    [
      rows("8 cặp cùng tư thế, chỉ khác độ rung", "Không rung | /p/  /t/  /k/  /f/  /θ/  /s/  /ʃ/  /tʃ/", "Có rung | /b/  /d/  /ɡ/  /v/  /ð/  /z/  /ʒ/  /dʒ/"),
      pairs(["fan /fæn/ cái quạt | van /væn/ xe tải nhỏ", "sip /sɪp/ nhấp một ngụm | zip /zɪp/ khóa kéo", "pack /pæk/ đóng gói | back /bæk/ lưng", "cold /kəʊld/ lạnh | gold /ɡəʊld/ vàng"], "Đặt tay lên cổ khi đọc từ thứ hai."),
    ],
    test("6 câu hỏi và 2 câu đọc to.", [
      mc("1", "Âm nào phải chu môi?", ["/s/ trong see", "/ʃ/ trong she", "/t/ trong tea"], 1, "/ʃ/ cần chu môi về phía trước. Không chu môi, she nghe thành see."),
      mc("2", "Đọc think, đầu lưỡi nằm ở đâu?", ["Giữa hai hàm răng", "Sau răng dưới", "Chạm vòm miệng"], 0, "Soi gương phải thấy đầu lưỡi ló ra."),
      mc("3", "Âm nào kéo dài được?", ["/p/", "/t/", "/f/"], 2, "/p/ và /t/ bật ra là hết. /f/ thổi đều được."),
      mc("4", "/z/ khác /s/ ở điểm nào?", ["Môi", "Lưỡi", "Độ rung"], 2, "Môi và lưỡi giống hệt nhau, chỉ khác cổ họng."),
      ...hears("n", "b", ["van | fan, van | van | van /væn/ là xe tải nhỏ, có rung ngay từ đầu.", "gold | cold, gold | gold | gold /ɡəʊld/ là vàng. cold là lạnh."]),
    ], ["{F}ive {f}i{sh} in the sea. | Năm con cá dưới biển.", "The <v>an is <v>ery cold. | Chiếc xe tải nhỏ rất lạnh."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Đọc 8 cặp âm theo cột, tay đặt trên cổ họng.", "Đọc she, see, tea trước gương và nhìn môi thay đổi."),
  ]),

  start("am-tiet", "Âm tiết: đếm nhịp của từ", "Sau buổi này bạn đếm đúng số âm tiết và không thêm âm ơ vào giữa hay cuối từ.", [
    [talk("**Âm tiết là một nhịp**. Tiếng Việt viết mỗi tiếng một nhịp, tiếng Anh thì nhiều nhịp dính liền trong một từ. Nghe và gõ tay theo."), quiz("Có mấy nhịp?", undefined, [
      beats("k1", "banana", 3, "ba-na-na: 3 nhịp."), beats("k2", "stop", 1, "Chỉ một nhịp. Đừng đọc thành sờ-tóp."), beats("k3", "money", 2, "mo-ney: 2 nhịp."),
    ])],
    [
      explain("Đếm nguyên âm bạn nghe thấy, đừng đếm chữ", "**Mỗi âm tiết có đúng một âm nguyên âm**. cake có hai chữ nguyên âm là a và e, nhưng chỉ nghe một âm /eɪ/, nên là một âm tiết.", "Người Việt hay làm sai số nhịp theo hai kiểu: **chèn thêm ơ vào giữa các phụ âm**, hoặc **đọc cả chữ e câm ở cuối**."),
      rows("Bốn mẹo đếm", "Cằm hạ xuống | Đặt tay dưới cằm. **Mỗi lần cằm hạ là một âm tiết**.", "e cuối từ thường câm | like, phone, table: **chữ e cuối không thêm nhịp**. (table có 2 nhịp là nhờ âm /l/.)", "Phụ âm đứng liền thì đọc liền | stop, green, play: **không chèn ơ**. Kéo dài sss rồi vào top: sss-top.", "Nhiều từ dài bị rút ngắn | chocolate **chỉ có 2 nhịp** /ˈtʃɒklət/, vegetable có 3 nhịp /ˈvedʒtəbl/."),
    ],
    [
      quiz("Từ này có mấy âm tiết?", "Đoán trước, rồi bấm nghe và gõ nhịp.", [
        beats("p1", "school", 1, "s dính liền: /skuːl/, 1 nhịp."), beats("p2", "chocolate", 2, "/ˈtʃɒklət/: choc-late, chữ o ở giữa không đọc."), beats("p3", "computer", 3, "com-pu-ter: 3 nhịp."),
        beats("p4", "clothes", 1, "/kləʊðz/: 1 nhịp dù chữ dài."), beats("p5", "information", 4, "in-for-ma-tion: 4 nhịp."), beats("p6", "people", 2, "peo-ple: 2 nhịp."),
      ]),
      lines("Đọc liền, không thêm ơ", "Chỗ gạch chân là các phụ âm phải đọc liền nhau.", ["{St}op at the {bl}ue {sch}ool. | Dừng ở ngôi trường màu xanh dương.", "{Pl}ease {dr}ive {sl}owly. | Làm ơn lái xe chậm."]),
    ],
    test("6 câu nghe đếm nhịp và 2 câu đọc to.", [
      beats("1", "street", 1, "Ba phụ âm str đọc liền: 1 nhịp.", "b"), beats("2", "hospital", 3, "hos-pi-tal: 3 nhịp.", "b"), beats("3", "orange", 2, "o-range /ˈɒrɪndʒ/: 2 nhịp.", "b"),
      beats("4", "helped", 1, "/helpt/: đuôi -ed ở đây không thêm nhịp.", "b"), beats("5", "vegetable", 3, "/ˈvedʒtəbl/: 3 nhịp.", "b"), beats("6", "television", 4, "te-le-vi-sion: 4 nhịp.", "b"),
    ], ["My {sm}all {sch}ool is on this {str}eet. | Ngôi trường nhỏ của tôi ở phố này.", "I like {fr}esh orange juice. | Tôi thích nước cam tươi."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Chọn 10 từ trong bài đang học, vỗ tay theo số âm tiết.", "Đọc to speak, street, blue, please. Mỗi từ chỉ vỗ một lần."),
  ]),

  start("trong-am-va-am-o", "Trọng âm và âm /ə/", "Sau buổi này bạn nhìn dấu ˈ là biết nhấn vào đâu, và đọc nhẹ được những chỗ còn lại.", [
    [talk("Trong từ có từ hai âm tiết trở lên, **luôn có một chỗ đọc mạnh hơn hẳn**. Nghe và tìm chỗ đó."), quiz("Chỗ nào mạnh nhất?", undefined, [
      strong("k1", "teacher", ["TEA-cher", "tea-CHER"], 0, "Nhấn đầu: /ˈtiːtʃə/."), strong("k2", "about", ["A-bout", "a-BOUT"], 1, "Nhấn sau: /əˈbaʊt/."), strong("k3", "hotel", ["HO-tel", "ho-TEL"], 1, "Nhấn sau: /həʊˈtel/."),
    ])],
    [
      explain("Mạnh một chỗ, nhẹ những chỗ còn lại", "Tiếng Việt đọc tiếng nào cũng rõ như nhau. Tiếng Anh thì không. **Nhấn sai chỗ, người nghe có thể không nhận ra từ**, dù từng âm đều đúng."),
      rows("Đọc mạnh là thế nào?", "To hơn | Nói rõ hơn các âm tiết khác.", "Dài hơn | Giữ nguyên âm lâu hơn một chút.", "Cao hơn | Giọng nhích lên ở âm tiết đó."),
      { t: "sounds", items: [{ ipa: "/ə/", name: "Âm ơ lười", mouth: "relaxed", how: "Thả lỏng hết: môi, lưỡi, hàm. Phát ra tiếng ơ thật ngắn và nhỏ rồi đi tiếp ngay.", examples: ["about", "teacher", "banana"], spelling: "Chữ nào cũng có thể đọc thành /ə/ khi không nhấn: about, problem, doctor, support." }] },
    ],
    [
      quiz("Phiên âm cho biết chỗ nhấn", "Tìm dấu ˈ. Âm tiết đứng ngay sau nó là chỗ mạnh.", [
        strong("p1", "doctor /ˈdɒktə/", ["DOC-tor", "doc-TOR"], 0, "Dấu ˈ ở đầu. tor chỉ còn là /tə/."), strong("p2", "today /təˈdeɪ/", ["TO-day", "to-DAY"], 1, "Dấu ˈ trước deɪ. to chỉ còn là /tə/."),
        strong("p3", "tomorrow /təˈmɒrəʊ/", ["TO-morrow", "to-MO-rrow", "tomo-RROW"], 1, "Dấu ˈ trước mɒ."), strong("p4", "family /ˈfæməli/", ["FA-mily", "fa-MI-ly", "fami-LY"], 0, "Dấu ˈ ở đầu."),
      ].map((q) => ({ ...q, say: { ...q.say!, text: q.say!.text.split(" ")[0] } }))),
      lines("Đọc mạnh và đọc lười", "Gạch liền là chỗ mạnh, gạch chấm là /ə/ thật nhẹ.", ["The t{ea}ch<er> is <a>w{ay} t<o>d{ay}. | Hôm nay giáo viên đi vắng.", "I <a>gr{ee} with the d{o}ct<or>. | Tôi đồng ý với bác sĩ."]),
    ],
    test("6 câu nghe và 2 câu đọc to.", [
      strong("1", "computer", ["COM-pu-ter", "com-PU-ter", "com-pu-TER"], 1, "/kəmˈpjuːtə/: nhấn giữa.", "b"), strong("2", "answer", ["AN-swer", "an-SWER"], 0, "/ˈɑːnsə/: nhấn đầu, chữ w không đọc.", "b"),
      strong("3", "police", ["PO-lice", "po-LICE"], 1, "/pəˈliːs/: nhấn sau.", "b"), strong("4", "hospital", ["HOS-pi-tal", "hos-PI-tal", "hos-pi-TAL"], 0, "/ˈhɒspɪtl/: nhấn đầu.", "b"),
      mc("5", "Trong banana, chữ a nào đọc rõ là /ɑː/?", ["Chữ thứ nhất", "Chữ thứ hai", "Chữ thứ ba"], 1, "/bəˈnɑːnə/: hai chữ còn lại chỉ là /ə/."), mc("6", "Âm /ə/ có bao giờ nằm ở âm tiết đọc mạnh không?", ["Có", "Không"], 1, "/ə/ chỉ có ở âm tiết nhẹ. Âm ơ đọc mạnh là /ɜː/ như trong bird."),
    ], ["My d{o}ct<or> <a>rr{i}ved t<o>d{ay}. | Bác sĩ của tôi đến hôm nay.", "The c<o>mp{u}t<er> is <a>bout ten years old. | Chiếc máy tính khoảng mười năm tuổi."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Tra 5 từ dài, khoanh dấu ˈ rồi đọc to, chỗ mạnh thì vỗ tay.", "Đọc teacher, doctor, sister, number. Đuôi nào cũng chỉ là ơ rất nhẹ."),
  ]),

  start("chu-cam", "Chữ câm và một chữ nhiều cách đọc", "Sau buổi này bạn nhận ra những chữ không đọc, và biết khi nào không nên tin vào mặt chữ.", [
    [talk("Mỗi từ dưới đây có một chữ viết ra nhưng không đọc. Đoán trước rồi bấm nghe."), quiz("Chữ nào câm?", undefined, [
      mc("k1", "listen", ["l", "s", "t"], 2, "/ˈlɪsn/: chữ t không đọc.", { say: { text: "listen", voice: "a" } }),
      mc("k2", "island", ["i", "s", "d"], 1, "/ˈaɪlənd/: chữ s không đọc.", { say: { text: "island", voice: "a" } }),
      mc("k3", "answer", ["n", "s", "w"], 2, "/ˈɑːnsə/: chữ w không đọc.", { say: { text: "answer", voice: "a" } }),
    ])],
    [
      explain("Chữ viết cũ, cách đọc mới", "Cách viết tiếng Anh gần như đứng yên từ vài trăm năm trước, còn cách đọc thì đổi. Vì vậy có chữ còn trên giấy mà không ai đọc nữa. **Đa số đi theo nhóm** nên không phải học từng từ."),
      rows("Các nhóm chữ câm hay gặp", "k trước n | know, knee, knife", "w trước r | write, wrong, wrist", "b sau m, trước t | climb, comb, doubt", "gh sau i và ei | night, light, eight", "l trước k, m, d | walk, calm, could. Không phải lúc nào cũng vậy: milk, cold vẫn đọc l.", "t trong st giữa từ | listen, castle, Christmas"),
      rows("Một chữ, nhiều âm", "a | cat /æ/, car /ɑː/, cake /eɪ/, about /ə/, water /ɔː/", "o | hot /ɒ/, go /əʊ/, do /uː/, son /ʌ/, women /ɪ/", "c | cat /k/, city /s/. **Trước e, i, y thường đọc /s/**.", "ough | though /ðəʊ/, through /θruː/, enough /ɪˈnʌf/, bought /bɔːt/"),
    ],
    [
      quiz("Chữ nào câm?", "Chọn xong hãy bấm nghe để kiểm tra.", ([["knife", "k, n, f", 0, "/naɪf/: k trước n không đọc."], ["climb", "c, m, b", 2, "/klaɪm/: b sau m không đọc."], ["write", "w, r, t", 0, "/raɪt/: w trước r không đọc, nên giống hệt right."], ["half", "h, l, f", 1, "/hɑːf/: l không đọc."], ["castle", "c, s, t", 2, "/ˈkɑːsl/: t không đọc."]] as const)
        .map(([w, o, at, why]) => mc(`s-${w}`, w, o.split(", "), at, why, { say: { text: w, voice: "a" } }))),
      quiz("Từ nào đọc khác hai từ kia?", "Nhìn chữ thì giống nhau, đọc lên mới biết.", [
        mc("p1", "Chữ o", ["hot", "son", "shop"], 1, "son là /sʌn/, giống hệt sun. hot và shop có /ɒ/."),
        mc("p2", "Chữ ea", ["tea", "bread", "cheap"], 1, "bread là /bred/. tea và cheap có /iː/."),
        mc("p3", "Chữ oo", ["food", "moon", "book"], 2, "book là /bʊk/, âm ngắn. Hai từ kia là /uː/."),
        mc("p4", "Chữ c", ["city", "cake", "coat"], 0, "c trước i đọc /s/: /ˈsɪti/."),
      ]),
    ],
    test("6 câu hỏi và 2 câu đọc to.", [
      mc("1", "Từ nào có chữ w câm?", ["wet", "wrong", "west"], 1, "/rɒŋ/: w trước r không đọc."),
      mc("2", "write đọc giống từ nào?", ["white", "right", "ride"], 1, "Cả hai đều là /raɪt/."),
      mc("3", "Từ nào vẫn đọc chữ l?", ["walk", "could", "cold"], 2, "cold là /kəʊld/. walk là /wɔːk/, could là /kʊd/."),
      mc("4", "Từ nào có /f/ dù không có chữ f?", ["enough", "though", "night"], 0, "enough là /ɪˈnʌf/. Hai từ kia gh câm."),
      ...hears("n", "b", ["knee | knee, key | knee | knee /niː/ là đầu gối, k không đọc.", "comb | come, comb | comb | comb /kəʊm/ là cái lược, b không đọc. come là /kʌm/."]),
    ], ["I {k}now the {w}rong ans{w}er. | Tôi biết câu trả lời sai.", "We wa{l}ked to the cas{t}le at ni{gh}t. | Chúng tôi đi bộ tới lâu đài vào ban đêm."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Đọc to: knee, knife, write, climb, listen, half. Không để lọt chữ câm nào.", "Trong bài đang học, tìm 3 từ viết một kiểu đọc một kiểu và tra phiên âm."),
  ]),

  start("loi-nguoi-viet-hay-mac", "7 lỗi phát âm người Việt hay mắc", "Sau buổi này bạn biết mình đang mắc lỗi nào trong 7 lỗi hay gặp, và buổi nào sẽ sửa nó.", [
    [talk("Lỗi phát âm phần lớn đến từ **thói quen của tiếng Việt**, không phải vì bạn kém. Biết lỗi nào là của mình thì sửa nhanh hơn nhiều."), quiz("Bạn nghe thấy từ nào?", undefined, hears("k", "a", [
      "like | lie, like | like | Có /k/ ở cuối. Bỏ nó đi thì thích thành nói dối.", "three | tree, three | three | Lưỡi giữa răng, có hơi thổi: số ba.", "see | she, see | see | Môi kéo ngang: nhìn thấy.",
    ]))],
    [
      rows("7 lỗi hay gặp",
        "1. Nuốt âm cuối | like nghe thành lai, five thành fai. Lỗi này làm **người nghe phải hỏi lại nhiều nhất**.",
        "2. th thành t hoặc đ | think thành tink, they thành đây. **Đầu lưỡi phải ra giữa hai hàm răng**.",
        "3. Không phân biệt dài và ngắn | sheep và ship đọc như nhau.",
        "4. sh thành s | she thành see vì không chu môi.",
        "5. Chèn ơ giữa phụ âm | school thành sờ-kun, please thành pờ-li.",
        "6. Đọc đều đều | Tiếng nào cũng mạnh như nhau, nên người nghe không bắt được chỗ quan trọng.",
        "7. Lẫn l và n | light thành night. Tùy vùng, nhiều người không mắc lỗi này."),
      explain("Sửa theo thứ tự nào?", "Bắt đầu từ lỗi làm sai nghĩa: **âm cuối, dài và ngắn, th**. Trọng âm sửa song song vì từ nào cũng cần. Những khác biệt nhỏ khác cứ để sau."),
    ],
    [
      pairs(["like /laɪk/ thích | lie /laɪ/ nói dối", "three /θriː/ số ba +3 | tree /triː/ cái cây", "sheep /ʃiːp/ con cừu | ship /ʃɪp/ con tàu", "she /ʃiː/ cô ấy | see /siː/ nhìn thấy +sea", "light /laɪt/ ánh sáng | night /naɪt/ ban đêm +knight", "play /pleɪ/ chơi | pay /peɪ/ trả tiền"], "Cặp nào máy nghe nhầm nhiều lần, ghi lại: đó là lỗi của bạn."),
      rows("Lỗi của bạn được sửa ở đâu?", "Âm cuối | Module 6, buổi Âm cuối", "th | Module 4, buổi /θ/ và /ð/", "Dài và ngắn | Module 2, cả sáu buổi", "sh và s | Module 5, buổi /ʃ/ và /ʒ/", "Chèn ơ | Buổi Âm tiết của module này", "Đọc đều đều | Module 6 buổi Trọng âm từ, module 7", "l và n | Module 5, buổi /m/ và /n/"),
    ],
    test("6 câu nghe và 3 câu đọc to. Từ nào máy nghe chưa ra ở phần đọc thường là lỗi của bạn.", hears("", "b", [
      "I like it. | lie, like | like | Có /k/ nối sang it.", "It's a tree. | tree, three | tree | tree /triː/: âm bật gọn ở đầu.", "Is it light? | night, light | light | Đầu lưỡi chạm lợi trên, hơi ra hai bên: light là sáng.",
      "Look at that ship. | sheep, ship | ship | Âm ngắn và lơi: con tàu.", "Can you see? | she, see | see | Môi kéo ngang: see, nhìn thấy.", "I'll pay now. | play, pay | pay | Không có /l/: pay, trả tiền.",
    ]), ["{Th}ink about the last ni{ght}. | Hãy nghĩ về đêm vừa rồi.", "{Sh}e li{kes} the red ship. | Cô ấy thích con tàu màu đỏ.", "Plea{se} spea{k} slowly. | Làm ơn nói chậm."]),
    [{ t: "review" }],
    todo("Trước buổi sau", "Viết ra 2 lỗi bạn mắc nhiều nhất, dán ở chỗ hay nhìn thấy.", "Nghe lại bản ghi 30 giây ở buổi 1, đánh dấu những chỗ có 2 lỗi đó."),
  ]),

  start("cach-tu-luyen", "Cách tự luyện mỗi ngày", "Sau buổi này bạn có một bài tập 10 phút mỗi ngày, tự luyện được mà không cần ai kèm.", [
    [talk("Phát âm giống tập thể thao: **mỗi ngày một ít tốt hơn dồn cả buổi** vào cuối tuần."), quiz("Bạn nghĩ sao?", undefined, [
      mc("k1", "Cách nào giúp sửa phát âm nhanh hơn?", ["Nghe thật nhiều, không cần đọc", "Đọc theo, ghi âm, nghe lại", "Đọc thầm trong đầu"], 1, "Phải nói ra và nghe lại chính mình thì mới biết sai ở đâu."),
      mc("k2", "Nên luyện thế nào?", ["10 phút mỗi ngày", "70 phút vào Chủ nhật"], 0, "Môi và lưỡi cần lặp lại đều đặn để thành thói quen."),
    ])],
    [
      explain("Nghe, nhại, ghi, so", "Đây là vòng lặp dùng cho mọi buổi trong khóa. Mỗi vòng chỉ cần một câu ngắn."),
      rows("Bốn bước với một câu", "1. Nghe | Nghe 2 lần, chưa đọc. Để ý chỗ mạnh và âm cuối.", "2. Nhại | Đọc đè lên giọng mẫu, **bắt chước cả nhịp**. Chưa kịp thì nghe bản chậm.", "3. Ghi | Tắt mẫu, tự đọc và ghi âm.", "4. So | Nghe mẫu rồi nghe mình. Tìm **đúng một chỗ khác nhất**, sửa chỗ đó rồi ghi lại."),
      rows("Bài tập 10 phút", "2 phút đầu | Khởi động miệng: đọc iː, ɑː, uː, đổi môi thật rõ. Rồi đọc p, t, k bật hơi.", "3 phút | Một cặp từ khó của bạn, mỗi từ 10 lần.", "4 phút | Ba câu trong phần Bài về nhà, theo vòng nghe, nhại, ghi, so.", "1 phút cuối | Nói tự do hai câu về hôm nay, có dùng âm vừa luyện."),
    ],
    [
      lines("Làm thử một vòng", "Với mỗi câu: nghe 2 lần, đọc đè lên mẫu, rồi mới ghi âm. Gạch liền là chỗ mạnh.", ["Could you {say} that a{gain}, please? | Bạn nói lại được không?", "I'm {learn}ing to speak {clear}ly. | Tôi đang học nói cho rõ.", "It {takes} a little {time} every {day}. | Mỗi ngày mất một chút thời gian."]),
      rows("Những điều hay làm nản", "Nghe giọng mình thấy lạ | Ai cũng vậy. Vài lần là quen.", "Máy nghe nhầm dù bạn đọc đúng | Máy chỉ đoán chữ. Đọc lại chậm và gần micro hơn. **Nhầm 3 lần liền thì mới coi là lỗi**.", "Mãi không thấy tiến bộ | So với **bản ghi tháng trước**, đừng so với hôm qua."),
    ],
    test("5 câu hỏi và 3 câu đọc to. Phần đọc chính là một vòng luyện.", [
      mc("1", "Bước đầu tiên với một câu mới là gì?", ["Ghi âm ngay", "Nghe, chưa đọc", "Tra nghĩa từng từ"], 1, "Nghe trước để biết chỗ mạnh và âm cuối."),
      mc("2", "Khi so hai bản ghi, nên sửa mấy chỗ một lần?", ["Tất cả", "Một chỗ khác nhất"], 1, "Sửa một chỗ thì làm được. Sửa hết một lượt thì dễ bỏ cuộc."),
      mc("3", "Máy nghe nhầm từ của bạn một lần. Nên làm gì?", ["Kết luận mình đọc sai", "Đọc lại chậm và rõ hơn", "Bỏ qua từ đó"], 1, "Máy cũng nhầm. Lặp lại nhiều lần mới đáng lo."),
      mc("4", "Đọc đè lên giọng mẫu giúp bạn bắt chước điều gì nhất?", ["Nhịp và chỗ nhấn", "Nghĩa của câu", "Cách viết"], 0, "Đọc đè buộc bạn theo kịp nhịp của câu."),
      mc("5", "Từ again nhấn vào đâu?", ["A-gain", "a-GAIN"], 1, "/əˈɡen/: chữ a đầu chỉ là /ə/.", { say: { text: "again", voice: "b" } }),
    ], ["I speak English for ten minutes a day. | Tôi nói tiếng Anh mười phút mỗi ngày.", "Listen first, then speak. | Nghe trước, rồi nói.", "I can hear my mistakes now. | Giờ tôi nghe ra lỗi của mình."]),
    [{ t: "review" }],
    todo("Từ hôm nay", "Làm bài tập 10 phút trong 3 ngày liền, cùng một giờ.", "Chọn một người bạn thích nghe, tải một đoạn 1 phút của họ để nhại mỗi tuần."),
  ]),

  moduleTest({
    slug: "kiem-tra-module-1", title: "Ôn tập và kiểm tra module 1", exam: "phat-am-1",
    goal: "Xem lại bảng IPA, âm tiết, trọng âm và chữ câm, rồi làm bài kiểm tra trước khi học từng âm.",
    remind: [
      rows("Tóm tắt cả module", "Phiên âm | Nằm giữa hai dấu gạch chéo. **ˈ là chỗ nhấn, ː là đọc dài**.", "44 âm | **20 nguyên âm** (12 đơn, 8 đôi) và **24 phụ âm** (9 không rung, 15 rung).", "Khi đọc chưa đúng | Hỏi lần lượt: môi, lưỡi, hơi, độ rung.", "Âm tiết | **Đếm âm nguyên âm nghe thấy, không đếm chữ**. Không chèn ơ.", "Trọng âm | **Một chỗ to, dài, cao hơn**. Các chỗ còn lại thường thành /ə/.", "Chữ câm | k trước n, w trước r, b sau m, gh sau i."),
      { t: "ipa", title: "Bảng 44 âm", intro: "Bấm nghe lại những ô bạn còn quên.", groups: [...VOWELS, ...CONSONANTS] },
    ],
    practice: [quiz("Luyện lại nhanh", undefined, [
      mc("p1", "/ʃiːp/ là từ nào?", ["ship", "sheep", "cheap"], 1, "/ʃ/ là sh, /iː/ là âm dài: sheep, con cừu."), mc("p2", "/ˈsɪti/ là từ nào?", ["city", "sitting", "sixty"], 0, "Chữ c đọc /s/: city, thành phố."),
      beats("p3", "clothes", 1, "/kləʊðz/: 1 nhịp."), strong("p4", "about", ["A-bout", "a-BOUT"], 1, "/əˈbaʊt/."),
      mc("p5", "Âm nào không làm cổ họng rung?", ["/z/", "/m/", "/k/"], 2, "/k/ không rung. Bạn cùng cặp của nó là /ɡ/."),
    ])],
    qs: [
      mc("1", "/kiː/ là từ nào?", ["key", "kick", "kay"], 0, "/iː/ dài: key, chìa khóa."), mc("2", "/tʃiːp/ là từ nào?", ["sheep", "cheap", "jeep"], 1, "/tʃ/ là ch: cheap, rẻ."),
      mc("3", "/jet/ là từ nào?", ["jet", "yet", "get"], 1, "/j/ là âm y: yet, chưa. jet là /dʒet/."), mc("4", "/ˈdɒktə/ là từ nào?", ["doctor", "daughter", "duck"], 0, "/ɒ/ rồi /ə/ nhẹ ở cuối: doctor, bác sĩ."),
      hearIpa("5", "ship", ["/ʃiːp/", "/ʃɪp/"], 1, "Âm ngắn: ship."), hearIpa("6", "cup", ["/kʌp/", "/kæp/"], 0, "/ʌ/ gần với ă: cup."),
      beats("7", "hospital", 3, "hos-pi-tal.", "b"), beats("8", "helped", 1, "/helpt/, đuôi -ed không thêm nhịp.", "b"),
      strong("9", "computer", ["COM-pu-ter", "com-PU-ter", "com-pu-TER"], 1, "/kəmˈpjuːtə/.", "b"), strong("10", "answer", ["AN-swer", "an-SWER"], 0, "/ˈɑːnsə/.", "b"),
      mc("11", "Từ nào có chữ k câm?", ["kind", "knife", "keep"], 1, "k trước n không đọc: /naɪf/."), mc("12", "/v/ khác /f/ ở điểm nào?", ["Hình môi", "Chỗ đặt lưỡi", "Độ rung"], 2, "Cùng tư thế, chỉ /v/ có rung."),
    ],
    read: ["The shop is near my house. | Cửa hàng ở gần nhà tôi.", "My doctor arrived today. | Bác sĩ của tôi đến hôm nay.", "I like fresh orange juice. | Tôi thích nước cam tươi.", "Please speak slowly. | Làm ơn nói chậm."],
    home: ["Đạt rồi thì sang module 2: học từng nguyên âm, bắt đầu với sheep và ship.", "Câu nào sai, quay lại đúng buổi đó và làm lại phần Làm bài có chấm.", "Từ module 2 bạn cần đăng nhập bằng email, miễn phí, để web nhớ tiến độ."],
  }, [2, 5, 4, 12, 1, 1]),
];
