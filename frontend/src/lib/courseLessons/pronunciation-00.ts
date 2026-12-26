// Phát âm, buổi mở đầu: vì sao học ngữ âm, đọc bảng IPA
import { fill, lesson, mc, todo } from "./build";

const hearIpa = (id: string, text: string, options: string[], answer: number, why: string) => mc(id, "Bạn nghe thấy phiên âm nào?", options, answer, why, { say: { text, voice: "b" } });

export const PRONUNCIATION_00 = lesson("phat-am", "vi-sao-hoc-ngu-am", "Vì sao học ngữ âm, làm quen bảng IPA", "Sau buổi này bạn biết ngữ âm giúp gì cho mình, và nhìn phiên âm trong từ điển là đọc được một từ lạ.", [
  [
    { t: "text", body: ["Ba câu hỏi nhỏ trước khi học. Cứ đọc thầm từng từ theo cách bạn vẫn đọc rồi chọn."] },
    { t: "quiz", title: "Chữ viết có cho biết cách đọc không?", qs: [
      mc("k1", "Bốn từ tea, bread, great, learn đều có chữ ea. Có mấy cách đọc ea?", ["1 cách", "2 cách", "4 cách"], 2, "Mỗi từ một kiểu: /tiː/, /bred/, /ɡreɪt/, /lɜːn/."),
      mc("k2", "Cặp từ nào đọc giống hệt nhau?", ["here và hear", "heart và heard", "live (sống) và life"], 0, "here và hear đều đọc là /hɪə/. Hai cặp kia nhìn gần giống nhưng đọc khác."),
      mc("k3", "Từ nào có chữ k không được đọc lên?", ["keep", "know", "kind"], 1, "know đọc là /nəʊ/, giống hệt no."),
    ] },
  ],
  [
    { t: "text", title: "Vì sao ngữ âm quan trọng?", body: ["Bạn có thể thuộc nhiều từ và nắm chắc ngữ pháp mà người nghe vẫn hỏi lại, vì họ không nhận ra từ bạn vừa nói. Ngữ âm là phần nối giữa từ bạn biết và từ người khác nghe được.", "Mục tiêu của khóa này là nói rõ để ai cũng hiểu. Bạn không cần nói giống hệt người Anh hay người Mỹ, và có giọng Việt là chuyện bình thường."] },
    { t: "rules", title: "Học ngữ âm được gì?", items: [
      { name: "Người khác hiểu ngay", desc: "Gọi soup (súp) mà nghe thành soap (xà phòng) là câu chuyện rẽ sang hướng khác. Sai một âm có thể thành một từ khác." },
      { name: "Nghe tốt hơn", desc: "Nếu bạn vẫn đọc sai một từ trong đầu, bạn khó nhận ra nó khi người khác đọc đúng. Sửa cách đọc là sửa luôn tai nghe." },
      { name: "Tự học được từ mới", desc: "Biết đọc phiên âm thì tra từ điển là đọc được, không phải chờ ai đọc mẫu." },
      { name: "Có ích khi đi thi", desc: "Trong IELTS Speaking, phát âm là một trong bốn tiêu chí chấm, chiếm một phần tư điểm." },
    ] },
    { t: "text", title: "Bảng IPA là gì?", body: ["Tiếng Anh có 26 chữ cái nhưng khoảng 44 âm, nên chữ viết không đủ để ghi cách đọc. IPA là bộ ký hiệu ghi âm: mỗi ký hiệu chỉ đứng cho một âm. Từ điển đặt phiên âm giữa hai dấu gạch chéo, ví dụ sheep /ʃiːp/.", "Khóa này dùng giọng Anh. Giọng Mỹ có vài âm khác, nhưng bảng ký hiệu đọc theo cùng một cách."] },
    { t: "ipa", title: "44 âm, bấm vào ô nào nghe ô đó", intro: "Máy đọc một từ có âm đó, chữ gạch chân là chỗ mang âm. Bấm thử mỗi nhóm vài ô, chưa cần nhớ hết.", groups: [
      { name: "Nguyên âm đơn", note: "12 âm. Miệng giữ nguyên một hình. Dấu ː nghĩa là đọc dài.", items: ["iː|sh{ee}p|con cừu", "ɪ|sh{i}p|con tàu", "ʊ|b{oo}k|quyển sách", "uː|f{oo}d|đồ ăn", "e|b{e}d|giường", "ə|{a}bout|về, khoảng", "ɜː|b{ir}d|con chim", "ɔː|d{oor}|cánh cửa", "æ|b{a}d|tệ", "ʌ|c{u}p|cái cốc", "ɑː|c{ar}|ô tô", "ɒ|h{o}t|nóng"] },
      { name: "Nguyên âm đôi", note: "8 âm. Miệng trượt từ hình này sang hình kia. Với /ʊə/, nhiều người Anh nay đọc thành /ɔː/.", items: ["ɪə|h{ere}|ở đây", "eɪ|d{ay}|ngày", "ʊə|c{ure}|chữa khỏi", "ɔɪ|b{oy}|cậu bé", "əʊ|g{o}|đi", "eə|h{air}|tóc", "aɪ|m{y}|của tôi", "aʊ|n{ow}|bây giờ"] },
      { name: "Phụ âm không rung", note: "9 âm. Đặt tay lên cổ họng, không thấy rung.", items: ["p|{p}en|bút", "t|{t}ea|trà", "tʃ|{ch}eap|rẻ", "k|{k}ey|chìa khóa", "f|{f}ish|cá", "θ|{th}ink|nghĩ", "s|{s}it|ngồi", "ʃ|{sh}e|cô ấy", "h|{h}ouse|ngôi nhà"] },
      { name: "Phụ âm rung", note: "15 âm. Đặt tay lên cổ họng, thấy rung.", items: ["b|{b}ag|túi", "d|{d}og|con chó", "dʒ|{j}ob|công việc", "ɡ|{g}reen|màu xanh lá", "v|{v}ery|rất", "ð|{th}is|cái này", "z|{z}oo|sở thú", "ʒ|vi{si}on|tầm nhìn", "m|{m}an|người đàn ông", "n|{n}o|không", "ŋ|si{ng}|hát", "l|{l}eg|cái chân", "r|{r}ed|màu đỏ", "w|{w}et|ướt", "j|{y}es|vâng"] },
    ] },
  ],
  [
    { t: "rules", title: "8 ký hiệu phụ âm nhìn lạ", items: [
      { name: "/ʃ/", desc: "sh trong she" }, { name: "/ʒ/", desc: "si trong vision, giống /ʃ/ nhưng cổ họng rung" },
      { name: "/tʃ/", desc: "ch trong cheap" }, { name: "/dʒ/", desc: "j trong job" },
      { name: "/θ/", desc: "th trong think, không rung" }, { name: "/ð/", desc: "th trong this, có rung" },
      { name: "/ŋ/", desc: "ng trong sing" }, { name: "/j/", desc: "y trong yes. Đừng nhầm với chữ j." },
    ] },
    { t: "rules", title: "Cách đọc một phiên âm: computer /kəmˈpjuːtə/", items: [
      { name: "Dấu ˈ", desc: "Âm tiết ngay sau dấu này đọc mạnh nhất: kəm-PJUː-tə." },
      { name: "Dấu ː", desc: "Âm ngay trước dấu này đọc dài: /uː/." },
      { name: "Ký hiệu /ə/", desc: "Âm ơ rất ngắn và nhẹ. Đây là âm gặp nhiều nhất trong tiếng Anh, chỉ có ở âm tiết không nhấn." },
      { name: "Chữ không đọc", desc: "Chữ r ở cuối computer không có trong phiên âm giọng Anh, nên không đọc." },
    ] },
    { t: "quiz", title: "Phiên âm này là từ nào?", intro: "Đọc chậm từng ký hiệu từ trái sang phải. Quên ký hiệu nào thì quay lại bảng ở bước trước.", qs: [
      mc("p1", "/ʃɒp/", ["chop", "shop", "sharp"], 1, "/ʃ/ là sh, /ɒ/ là o ngắn: shop, cửa hàng."),
      mc("p2", "/jes/", ["yes", "Jess", "chess"], 0, "/j/ là âm y: yes. Còn Jess là /dʒes/."),
      mc("p3", "/θɪn/", ["tin", "thin", "sin"], 1, "/θ/ là th không rung: thin, mỏng."),
      mc("p4", "/bɜːd/", ["bed", "bad", "bird"], 2, "/ɜː/ là âm ơ dài: bird, con chim."),
      mc("p5", "/naɪt/", ["night", "net", "Nate"], 0, "/aɪ/ là âm ai, chữ gh không đọc: night, ban đêm."),
      mc("p6", "/ˈmʌni/", ["many", "money", "Monday"], 1, "/ʌ/ như trong cup: money, tiền. many là /ˈmeni/."),
    ] },
  ],
  [{
    t: "test", minutes: 10, intro: "10 câu về phiên âm và 3 câu đọc to. Bạn được mở lại bảng IPA ở bước trước, giống như khi tra từ điển. Phần đọc ghi tối đa 15 giây mỗi câu.", qs: [
      mc("1", "/tʃeə/ là từ nào?", ["share", "chair", "there"], 1, "/tʃ/ là ch, /eə/ như trong hair: chair, cái ghế."),
      mc("2", "/dʒʌst/ là từ nào?", ["dust", "just", "chest"], 1, "/dʒ/ là j: just, chỉ, vừa mới. dust là /dʌst/."),
      mc("3", "/wɜːk/ là từ nào?", ["walk", "week", "work"], 2, "/ɜː/ là ơ dài: work, làm việc. walk là /wɔːk/."),
      mc("4", "/lɒŋ/ là từ nào?", ["long", "lunch", "loan"], 0, "/ŋ/ là ng ở cuối: long, dài."),
      mc("5", "Trong /bəˈnɑːnə/ (banana), âm tiết nào đọc mạnh nhất?", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 1, "Dấu ˈ đứng ngay trước nɑː, nên âm tiết 2 mạnh nhất."),
      hearIpa("6", "ship", ["/ʃiːp/", "/ʃɪp/"], 1, "ship /ʃɪp/, âm ngắn. Bản dài /ʃiːp/ là sheep."),
      hearIpa("7", "food", ["/fʊt/", "/fuːd/"], 1, "food /fuːd/, âm dài. /fʊt/ là foot, bàn chân."),
      hearIpa("8", "cup", ["/kʌp/", "/kæp/"], 0, "cup /kʌp/, cái cốc. /kæp/ là cap, mũ lưỡi trai."),
      hearIpa("9", "now", ["/nəʊ/", "/naʊ/"], 1, "now /naʊ/, bây giờ. /nəʊ/ là no hoặc know."),
      fill("10", "/ɡriːn/ là từ ___.", ["green"], "/ɡ/ là g, /iː/ là ee: green, màu xanh lá."),
    ],
    read: [
      { en: "This is my green bag.", vi: "Đây là chiếc túi màu xanh lá của tôi." },
      { en: "The shop is near my house.", vi: "Cửa hàng ở gần nhà tôi." },
      { en: "I think the food is good.", vi: "Tôi nghĩ đồ ăn ngon." },
    ],
  }],
  [{ t: "review" }],
  [
    { t: "words", title: "5 từ hay bị đọc theo chữ viết", items: [
      { en: "island", ipa: "/ˈaɪlənd/", vi: "hòn đảo", ex: "Chữ s không đọc." },
      { en: "listen", ipa: "/ˈlɪsn/", vi: "nghe", ex: "Chữ t không đọc." },
      { en: "clothes", ipa: "/kləʊðz/", vi: "quần áo", ex: "Một âm tiết." },
      { en: "vegetable", ipa: "/ˈvedʒtəbl/", vi: "rau", ex: "Ba âm tiết." },
      { en: "receipt", ipa: "/rɪˈsiːt/", vi: "biên lai", ex: "Chữ p không đọc." },
    ] },
    ...todo("Trước buổi 2", "Tra 5 từ bạn hay dùng trong từ điển, đọc phiên âm trước rồi mới bấm nghe.", "Mỗi ngày mở lại bảng 44 âm một lần, nghe hết một nhóm.", "Ghi lại những ký hiệu bạn vẫn quên. Bốn buổi tiếp theo sẽ luyện các âm người Việt hay nhầm."),
  ],
]);
