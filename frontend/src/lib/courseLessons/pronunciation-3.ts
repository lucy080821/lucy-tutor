// Phát âm, module 7: nói liền mạch cả câu
import { fill, lesson, mc, todo } from "./build";
import type { Block, CourseLesson } from "./types";

type V = "a" | "b";
const ask = (id: string, q: string, text: string, options: string[], answer: number, why: string, voice: V = "b") => mc(id, q, options, answer, why, { say: { text, voice } });
/** Nghe rồi chép phần còn thiếu; `text` là cả câu */
const dictate = (id: string, q: string, text: string, accept: string[], why: string, voice: V = "b") => fill(id, q, accept, why, { say: { text, voice } });
const warm = (body: string): Block => ({ t: "text", body: [body] });
const DAILY = "Đọc theo 3 câu này mỗi ngày";
const NOTE = "Máy kiểm tra được bạn đọc đủ từ. Nhịp và giọng thì bạn tự so với giọng mẫu.";
const TUNE = ["Lên giọng ↗", "Xuống giọng ↘"];

export const PRONUNCIATION_3: CourseLesson[] = [
  lesson("phat-am", "trong-am-cau", "Trọng âm câu", "Sau buổi này bạn biết nhấn vào từ mang nghĩa và đọc lướt những từ nhỏ, câu nói có nhịp hẳn lên.", [
    [warm("Nghe từng câu. Hai từ nào nổi lên rõ nhất?"), { t: "quiz", title: "Từ nào nổi nhất?", qs: [
      ask("k1", "The shop is closed.", "The shop is closed.", ["the, is", "shop, closed"], 1, "shop và closed mang nghĩa, the và is chỉ nối câu.", "a"),
      ask("k2", "I need some water.", "I need some water.", ["need, water", "I, some"], 0, "Chỉ cần nghe được need và water là đã hiểu.", "a"),
      ask("k3", "She works at a bank.", "She works at a bank.", ["at, a", "works, bank"], 1, "works và bank mang nghĩa.", "a"),
    ] }],
    [
      { t: "text", title: "Tiếng Anh có từ mạnh, từ nhẹ", body: ["Tiếng Việt đọc các tiếng khá đều nhau. Nếu mang nhịp đó sang tiếng Anh, câu nghe như đếm từng từ, và **người nghe không biết từ nào quan trọng**.", "Hãy tưởng tượng bạn gửi một tin nhắn thật ngắn: SHOP CLOSED. NEED WATER. **Những từ bạn giữ lại chính là những từ cần nhấn**."] },
      { t: "rules", title: "Nhấn từ nào?", items: [
        { name: "Từ mang nghĩa: nhấn", desc: "**Danh từ, động từ chính, tính từ, trạng từ, từ để hỏi, từ phủ định**: bank, works, cheap, never, where, don't." },
        { name: "Từ nối câu: đọc lướt", desc: "a, the, to, of, at, and, but, is, are, can, my, him. **Đọc nhanh và nhẹ**." },
        { name: "Từ mới nhất mạnh nhất", desc: "Khi câu nói bình thường, **từ mang nghĩa cuối cùng thường mạnh nhất**: She works at a BANK." },
      ] },
      { t: "rules", title: "Đổi chỗ nhấn là đổi ý", items: [
        { name: "I ordered TEA.", desc: "Tôi gọi trà, không phải cà phê." },
        { name: "I ORDERED tea.", desc: "Tôi gọi rồi mà, sao chưa thấy đâu." },
        { name: "I ordered tea. (nhấn I)", desc: "Là tôi gọi, không phải người khác." },
      ] },
    ],
    [
      { t: "quiz", title: "Trả lời câu hỏi này thì nhấn từ nào?", intro: "Từ trả lời đúng điều người ta hỏi phải mạnh nhất. Chọn xong hãy nói to câu trả lời.", qs: [
        mc("p1", "Hỏi: Who called? Đáp: Anna called.", ["Anna", "called"], 0, "Người ta hỏi ai, nên nhấn Anna."),
        mc("p2", "Hỏi: When are you leaving? Đáp: I'm leaving on Monday.", ["leaving", "Monday"], 1, "Người ta hỏi khi nào, nên nhấn Monday."),
        mc("p3", "Hỏi: Is this your bag? Đáp: No, it's her bag.", ["her", "bag"], 0, "Ai cũng biết đang nói về cái túi. Điều mới là của ai."),
        mc("p4", "Hỏi: Did you walk here? Đáp: No, I drove here.", ["drove", "here"], 0, "Bạn đang sửa lại cách đi, nên nhấn drove."),
      ] },
      { t: "lines", title: "Gõ nhịp rồi đọc", intro: "Gõ tay xuống bàn ở từ gạch chân. Các từ khác nhét vào giữa hai lần gõ, dù một hay ba từ.", items: [
        { en: "{Cats} eat {fish}.", vi: "Mèo ăn cá." },
        { en: "The {cats} will eat the {fish}.", vi: "Lũ mèo sẽ ăn con cá." },
        { en: "I {want} to {go} to the {park}.", vi: "Tôi muốn ra công viên." },
        { en: "He {never} {drinks} {coffee}.", vi: "Anh ấy không bao giờ uống cà phê." },
      ] },
    ],
    [{ t: "test", minutes: 10, intro: `6 câu hỏi và 4 câu đọc to. ${NOTE}`, qs: [
      ask("1", "Trong câu này, hai từ nào được nhấn?", "The train is late.", ["the, is", "train, late"], 1, "train là danh từ, late là tính từ."),
      ask("2", "Trong câu này, từ nào đọc lướt?", "We waited for the bus.", ["waited", "for", "bus"], 1, "for là giới từ, chỉ nối câu."),
      ask("3", "Trong câu này, từ nào đọc lướt?", "I can't find my keys.", ["can't", "my", "keys"], 1, "my đọc lướt. can't là phủ định nên luôn nhấn."),
      mc("4", "Hỏi: Where did you buy it? Đáp: I bought it in Hanoi. Nhấn từ nào mạnh nhất?", ["bought", "Hanoi"], 1, "Người ta hỏi ở đâu, nên nhấn Hanoi."),
      mc("5", "Hỏi: Is your sister a nurse? Đáp: No, my brother is a nurse. Nhấn từ nào mạnh nhất?", ["brother", "nurse"], 0, "Nghề đã nói rồi. Điều cần sửa là người, nên nhấn brother."),
      mc("6", "Bạn gọi cà phê nóng nhưng nhận cà phê đá. Nói: I asked for a hot coffee. Nhấn từ nào mạnh nhất?", ["asked", "hot", "coffee"], 1, "Điểm khác nhau là nóng, nên nhấn hot."),
    ], read: [
      { en: "The {food} was {cheap} and {good}.", vi: "Đồ ăn rẻ và ngon." },
      { en: "I {want} to {learn} to {drive}.", vi: "Tôi muốn học lái xe." },
      { en: "She {works} at a {school} in the {city}.", vi: "Cô ấy làm ở một trường học trong thành phố." },
      { en: "We {don't} have {time} for {lunch}.", vi: "Chúng ta không có thời gian ăn trưa." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Gõ tay ở từ gạch chân.", items: [
        { en: "The {weather} is {nice} to{day}.", vi: "Hôm nay thời tiết đẹp." },
        { en: "{Where} did you {put} my {phone}?", vi: "Bạn để điện thoại của tôi ở đâu?" },
        { en: "I'm {looking} for a {quiet} {place} to {work}.", vi: "Tôi đang tìm một chỗ yên tĩnh để làm việc." },
      ] },
      ...todo("Trước buổi sau", "Chọn một đoạn 5 câu, gạch chân từ mang nghĩa rồi đọc to, gõ nhịp vào từ đó.", "Nói câu I ordered tea ba lần, mỗi lần nhấn một từ khác nhau.", "Dùng điện thoại ghi lại giọng mình, nghe xem có phân biệt được từ mạnh và từ nhẹ không."),
    ],
  ]),

  lesson("phat-am", "noi-am", "Nối âm", "Sau buổi này bạn nối được các từ liền nhau, và nghe ra những cụm nói dính vào nhau.", [
    [warm("Người bản xứ không dừng giữa các từ. Nghe rồi viết lại đủ các từ bạn nghe được."), { t: "quiz", title: "Nghe và chép", qs: [
      dictate("k1", "Please ___.", "Please turn it off.", ["turn it off"], "Nghe như tur-ni-toff: turn it off.", "a"),
      dictate("k2", "I'd like ___.", "I'd like an apple.", ["an apple"], "Nghe như a-napple: an apple.", "a"),
      dictate("k3", "Can you ___?", "Can you pick it up?", ["pick it up"], "Nghe như pi-ki-tup: pick it up.", "a"),
    ] }],
    [
      { t: "text", title: "Ranh giới từ biến mất khi nói", body: ["Trên giấy có khoảng trắng giữa các từ, **trong lời nói thì không**. Đây là lý do bạn đọc thì hiểu mà nghe lại không ra.", "Nối âm không phải nói nhanh. Bạn vẫn nói chậm được, chỉ là **không ngắt hơi giữa các từ trong cùng một cụm**."] },
      { t: "rules", title: "Ba kiểu nối hay gặp", items: [
        { name: "Phụ âm sang nguyên âm", desc: "**Kéo phụ âm cuối sang từ sau**: turn off thành tur-noff, an egg thành a-negg. Đây là kiểu gặp nhiều nhất." },
        { name: "Hai phụ âm giống nhau", desc: "**Đọc một lần nhưng giữ lâu hơn**: good day, big game, this story." },
        { name: "Nguyên âm sang nguyên âm", desc: "Chèn một âm lướt nhỏ. **Sau môi tròn là /w/**: go out nghe như go-wout. **Sau môi dẹt là /j/**: I am nghe như I-yam." },
      ] },
      { t: "rules", title: "Lưu ý", items: [
        { name: "Nhìn âm, không nhìn chữ", desc: "an hour nối được vì chữ h không đọc. a university không nối kiểu này vì từ sau bắt đầu bằng âm /j/." },
        { name: "Âm r trong giọng Anh", desc: "Bình thường r cuối từ không đọc, nhưng **trước nguyên âm thì hiện ra**: far away nghe như fa-raway." },
        { name: "Âm cuối phải có trước đã", desc: "Nếu bạn **nuốt âm cuối thì không có gì để nối**. Xem lại buổi Âm cuối nếu cần." },
      ] },
    ],
    [
      { t: "lines", title: "Đọc từ chậm tới liền", intro: "Chỗ gạch chân là chỗ nối, đọc như một từ. Nghe bản chậm trước rồi nghe bản thường.", items: [
        { en: "Tur{n i}{t o}ff the light.", vi: "Tắt đèn đi." },
        { en: "Ca{n I} ha{ve a} cu{p o}{f t}ea?", vi: "Cho tôi một tách trà được không?" },
        { en: "It'{s a} goo{d d}ay to g{o o}ut.", vi: "Hôm nay là ngày đẹp để ra ngoài." },
        { en: "Loo{k a}{t a}ll of them.", vi: "Hãy nhìn tất cả bọn họ." },
      ] },
      { t: "quiz", title: "Chỗ này nối kiểu nào?", qs: [
        mc("p1", "an orange", ["Phụ âm sang nguyên âm", "Hai phụ âm giống nhau", "Nguyên âm sang nguyên âm"], 0, "/n/ kéo sang: a-norange."),
        mc("p2", "big garden", ["Phụ âm sang nguyên âm", "Hai phụ âm giống nhau", "Nguyên âm sang nguyên âm"], 1, "Một âm /ɡ/ giữ lâu hơn."),
        mc("p3", "do it", ["Phụ âm sang nguyên âm", "Hai phụ âm giống nhau", "Nguyên âm sang nguyên âm"], 2, "Môi tròn ở do, chèn /w/: do-wit."),
        mc("p4", "see it", ["Phụ âm sang nguyên âm", "Hai phụ âm giống nhau", "Nguyên âm sang nguyên âm"], 2, "Môi dẹt ở see, chèn /j/: see-yit."),
        mc("p5", "an hour", ["Phụ âm sang nguyên âm", "Hai phụ âm giống nhau", "Nguyên âm sang nguyên âm"], 0, "Chữ h không đọc, nên /n/ nối thẳng sang: a-nour."),
      ] },
    ],
    [{ t: "test", minutes: 10, intro: `6 câu nghe và chép, 4 câu đọc to. Mỗi chỗ trống có 2 hoặc 3 từ, viết đủ từng từ. ${NOTE}`, qs: [
      dictate("1", "Can you ___ for me?", "Can you fill it in for me?", ["fill it in"], "fi-li-tin: fill it in, điền vào giúp."),
      dictate("2", "I'll ___ later.", "I'll pick you up later.", ["pick you up"], "pick you up: đón bạn. you nối sang up bằng âm /w/."),
      dictate("3", "We live in ___.", "We live in an old house.", ["an old house"], "a-nold house: an old house."),
      dictate("4", "Don't ___.", "Don't give up.", ["give up"], "gi-vup: give up, bỏ cuộc."),
      dictate("5", "She has ___ friends.", "She has a lot of friends.", ["a lot of"], "a-lo-tof: a lot of, nhiều."),
      dictate("6", "Please ___ here.", "Please sit down over here.", ["sit down over"], "down kéo /n/ sang over: dow-nover."),
    ], read: [
      { en: "Pu{t i}{t o}n the table.", vi: "Đặt nó lên bàn." },
      { en: "I wa{nt a}{n a}pple a{nd a}{n e}gg.", vi: "Tôi muốn một quả táo và một quả trứng." },
      { en: "Le{t's e}a{t o}ut tonight.", vi: "Tối nay mình đi ăn ngoài nhé." },
      { en: "He work{s i}{n a}{n o}ffice.", vi: "Anh ấy làm việc trong một văn phòng." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Đọc chậm nhưng không ngắt ở chỗ gạch chân.", items: [
        { en: "I'll thin{k a}bou{t i}t.", vi: "Tôi sẽ nghĩ về việc đó." },
        { en: "Wa{ke u}p, i{t's e}ight o'clock.", vi: "Dậy đi, tám giờ rồi." },
        { en: "Ta{ke o}{ff y}our shoes, please.", vi: "Làm ơn cởi giày ra." },
      ] },
      ...todo("Trước buổi sau", "Chép 3 câu trên ra giấy, vẽ cung nối giữa các từ rồi đọc theo cung.", "Mở một đoạn hội thoại bạn có lời thoại, tìm 5 chỗ người nói nối âm.", "Học mới động từ như pick up, turn off thì đọc cả cụm một hơi."),
    ],
  ]),

  lesson("phat-am", "dang-yeu", "Dạng yếu: can, to, of", "Sau buổi này bạn đọc nhẹ được những từ nhỏ, và phân biệt can với can't khi nghe.", [
    [warm("Những từ nhỏ hay trôi qua rất nhanh. Nghe rồi điền một từ."), { t: "quiz", title: "Nghe và điền từ nhỏ", qs: [
      dictate("k1", "She's one ___ my friends.", "She's one of my friends.", ["of"], "of đọc nhẹ là /əv/.", "a"),
      dictate("k2", "I'm going ___ the shop.", "I'm going to the shop.", ["to"], "to đọc nhẹ là /tə/.", "a"),
      ask("k3", "Bạn nghe thấy từ nào?", "I can swim.", ["can", "can't"], 0, "can lướt qua, swim mới là từ mạnh.", "a"),
    ] }],
    [
      { t: "text", title: "Một từ, hai cách đọc", body: ["Các từ nhỏ như can, to, of có một **dạng mạnh khi đứng riêng và một dạng yếu khi nằm trong câu**. Từ điển thường ghi cả hai.", "Phần lớn thời gian người ta dùng dạng yếu, và **nguyên âm gần như luôn thành /ə/**. Đọc dạng mạnh ở mọi chỗ không sai, nhưng câu nghe cứng và người nghe tưởng bạn đang nhấn từ đó."] },
      { t: "rules", title: "Các từ gặp nhiều nhất", items: [
        { name: "can", desc: "Mạnh /kæn/, yếu /kən/: I can SWIM." }, { name: "to", desc: "Mạnh /tuː/, yếu /tə/: I want to GO." },
        { name: "of", desc: "Mạnh /ɒv/, yếu /əv/: a cup of TEA." }, { name: "and", desc: "Mạnh /ænd/, yếu /ən/: fish and CHIPS." },
        { name: "for", desc: "Mạnh /fɔː/, yếu /fə/: wait for ME." }, { name: "at", desc: "Mạnh /æt/, yếu /ət/: at HOME." },
        { name: "him, her", desc: "Trong câu thường **mất âm h**: tell him nghe như tel-lim." },
      ] },
      { t: "rules", title: "Khi nào đọc dạng mạnh?", items: [
        { name: "Ở cuối câu", desc: "Yes, I CAN. What are you looking AT?" },
        { name: "Khi muốn nhấn", desc: "I CAN do it! (Tôi làm được thật mà.)" },
        { name: "Dạng phủ định", desc: "**can't luôn mạnh**: /kɑːnt/ giọng Anh. Nghe thấy âm a dài và rõ là can't." },
      ] },
    ],
    [
      { t: "quiz", title: "can hay can't?", intro: "Đừng cố nghe chữ t. Để ý âm a: lướt qua là can, dài và rõ là can't.", qs: [
        ask("p1", "Bạn nghe thấy từ nào?", "I can't drive.", ["can", "can't"], 1, "Âm /ɑː/ dài: can't."),
        ask("p2", "Bạn nghe thấy từ nào?", "She can speak French.", ["can", "can't"], 0, "/kən/ lướt qua, speak và French mới mạnh."),
        ask("p3", "Bạn nghe thấy từ nào?", "We can't stay long.", ["can", "can't"], 1, "Âm /ɑː/ dài: can't."),
        ask("p4", "Bạn nghe thấy từ nào?", "You can sit here.", ["can", "can't"], 0, "/kən/ lướt qua."),
      ] },
      { t: "lines", title: "Đọc nhẹ từ gạch chấm", intro: "Từ gạch liền đọc mạnh. Từ gạch chấm đọc thật nhanh, nguyên âm chỉ còn /ə/.", items: [
        { en: "A {cup} <of> {tea}, please.", vi: "Cho tôi một tách trà." },
        { en: "I {want} <to> {go} {home}.", vi: "Tôi muốn về nhà." },
        { en: "We <can> {meet} <at> {seven}.", vi: "Chúng ta có thể gặp lúc bảy giờ." },
        { en: "This is <for> {you} <and> your {mother}.", vi: "Cái này cho bạn và mẹ bạn." },
      ] },
    ],
    [{ t: "test", minutes: 10, intro: `7 câu nghe và 4 câu đọc to. Bài này nghe từ nhỏ, nên nghe bản chậm nếu cần. ${NOTE}`, qs: [
      ask("1", "Bạn nghe thấy từ nào?", "He can come tomorrow.", ["can", "can't"], 0, "/kən/ lướt qua: anh ấy đến được."),
      ask("2", "Bạn nghe thấy từ nào?", "I can't see it.", ["can", "can't"], 1, "Âm /ɑː/ dài: không nhìn thấy."),
      ask("3", "Bạn nghe thấy từ nào?", "Tell him to wait.", ["him", "them", "her"], 0, "him thường mất h, còn /ɪm/: tel-lim."),
      dictate("4", "He was ___ home all day.", "He was at home all day.", ["at"], "at đọc nhẹ là /ət/."),
      dictate("5", "I bought bread ___ milk.", "I bought bread and milk.", ["and"], "and đọc nhẹ là /ən/."),
      dictate("6", "This letter is ___ you.", "This letter is for you.", ["for"], "for đọc nhẹ là /fə/."),
      dictate("7", "I need a bottle ___ water.", "I need a bottle of water.", ["of"], "of đọc nhẹ là /əv/."),
    ], read: [
      { en: "I <can> {help} you <at> the {weekend}.", vi: "Cuối tuần tôi giúp bạn được." },
      { en: "She {went} <to> the {shop} <for> {milk}.", vi: "Cô ấy ra cửa hàng mua sữa." },
      { en: "He {can't} {find} a {pair} <of> {shoes}.", vi: "Anh ấy không tìm được đôi giày nào." },
      { en: "We {have} <to> {wait} <for> the {bus}.", vi: "Chúng ta phải đợi xe buýt." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Từ gạch chấm đọc nhẹ hẳn đi.", items: [
        { en: "It's {time} <to> {go} <to> {bed}.", vi: "Đến giờ đi ngủ rồi." },
        { en: "I <can> {cook}, but I {can't} {bake}.", vi: "Tôi biết nấu ăn nhưng không biết làm bánh." },
        { en: "{Lots} <of> {people} {live} <and> {work} here.", vi: "Rất nhiều người sống và làm việc ở đây." },
      ] },
      ...todo("Trước buổi sau", "Nói 5 việc bạn làm được và 5 việc bạn không làm được, đổi giữa can và can't.", "Nghe một đoạn hội thoại ngắn, đếm số lần có từ to, of, and. Để ý chúng nhẹ tới mức nào.", "Đọc lại 3 câu của buổi Nối âm, lần này đọc nhẹ các từ nhỏ."),
    ],
  ]),

  lesson("phat-am", "ngu-dieu", "Ngữ điệu lên và xuống", "Sau buổi này bạn biết khi nào lên giọng, khi nào xuống giọng, và nói nghe lịch sự, chắc chắn hơn.", [
    [warm("Từ giống hệt nhau, chỉ khác giọng ở cuối câu. Nghe rồi chọn."), { t: "quiz", title: "Đang kể hay đang hỏi?", qs: [
      ask("k1", "Người này đang làm gì?", "You're from London?", ["Kể", "Hỏi"], 1, "Giọng đi lên ở London: đang hỏi lại cho chắc.", "a"),
      ask("k2", "Người này đang làm gì?", "You're from London.", ["Kể", "Hỏi"], 0, "Giọng đi xuống ở London: nói một điều đã biết.", "b") /* phải khác giọng k1: tên file mp3 không phân biệt dấu ? */,
    ] }],
    [
      { t: "text", title: "Giọng lên xuống nằm ở cả câu, không ở từng từ", body: ["Tiếng Việt dùng cao thấp để phân biệt từ: ma, má, mạ. **Tiếng Anh dùng cao thấp để cho biết thái độ**: đã nói xong chưa, chắc hay chưa chắc, đang kể hay đang hỏi.", "Chỗ đổi giọng nằm ở **từ được nhấn cuối cùng**. Phần trước đó giữ bình thường. Người Việt hay thêm dấu sắc cho mọi âm cuối, nghe như đang hỏi suốt."] },
      { t: "rules", title: "Xuống giọng ↘: đã xong, chắc chắn", items: [
        { name: "Câu kể", desc: "I live in Hue. ↘" },
        { name: "Câu hỏi có từ để hỏi", desc: "Where do you live? ↘ Dễ sai: **nhiều người nghĩ câu hỏi nào cũng lên giọng**." },
        { name: "Yêu cầu, lời chào", desc: "Come in. ↘ Good morning. ↘" },
      ] },
      { t: "rules", title: "Lên giọng ↗: chưa xong, đang chờ", items: [
        { name: "Câu hỏi có hoặc không", desc: "Do you like tea? ↗ Is it far? ↗" },
        { name: "Liệt kê, chưa tới mục cuối", desc: "I need eggs ↗, milk ↗ and bread. ↘" },
        { name: "Hỏi chọn một trong hai", desc: "Tea ↗ or coffee? ↘" },
      ] },
      { t: "rules", title: "Câu hỏi đuôi: hai giọng, hai ý", items: [
        { name: "It's cold, isn't it? ↘", desc: "Bạn đã biết là lạnh, chỉ chờ người kia đồng ý." },
        { name: "It's on Monday, isn't it? ↗", desc: "Bạn không chắc, đang hỏi thật." },
      ] },
    ],
    [
      { t: "quiz", title: "Cuối câu này lên hay xuống?", intro: "Chọn theo quy tắc trước, rồi bấm nghe để so.", qs: [
        ask("p1", "Where are you going?", "Where are you going?", TUNE, 1, "Có từ để hỏi where nên xuống giọng."),
        ask("p2", "Are you ready?", "Are you ready?", TUNE, 0, "Trả lời bằng yes hoặc no nên lên giọng."),
        ask("p3", "I finished my homework.", "I finished my homework.", TUNE, 1, "Câu kể nên xuống giọng."),
        ask("p4", "Can I help you?", "Can I help you?", TUNE, 0, "Câu hỏi có hoặc không nên lên giọng, nghe thân thiện."),
        ask("p5", "What's your name?", "What's your name?", TUNE, 1, "Có từ để hỏi what nên xuống giọng."),
      ] },
      { t: "lines", title: "Nghe rồi bắt chước giọng", intro: "Đưa tay lên hoặc xuống theo mũi tên khi đọc.", items: [
        { en: "Do you like tea? ↗", vi: "Bạn có thích trà không?" },
        { en: "Where do you work? ↘", vi: "Bạn làm việc ở đâu?" },
        { en: "I need eggs ↗, milk ↗ and bread. ↘", vi: "Tôi cần trứng, sữa và bánh mì." },
        { en: "Would you like tea ↗ or coffee? ↘", vi: "Bạn muốn trà hay cà phê?" },
      ] },
    ],
    [{ t: "test", minutes: 10, intro: `7 câu về ngữ điệu và 4 câu đọc to. ${NOTE}`, qs: [
      ask("1", "Người này đang làm gì?", "She's already left?", ["Kể", "Hỏi"], 1, "Giọng đi lên ở cuối: ngạc nhiên và hỏi lại."),
      ask("2", "Người này đang làm gì?", "He's coming tonight.", ["Kể", "Hỏi"], 0, "Giọng đi xuống ở cuối: thông báo."),
      ask("3", "Người này đang làm gì?", "It's finished?", ["Kể", "Hỏi"], 1, "Giọng đi lên ở cuối: hỏi lại cho chắc."),
      mc("4", "How much is this? Cuối câu lên hay xuống?", TUNE, 1, "Có từ để hỏi how nên xuống giọng."),
      mc("5", "Is there a bank near here? Cuối câu lên hay xuống?", TUNE, 0, "Câu hỏi có hoặc không nên lên giọng."),
      mc("6", "We have apples, oranges and bananas. Giọng ở oranges lên hay xuống?", TUNE, 0, "Chưa liệt kê xong nên vẫn lên. Tới bananas mới xuống."),
      mc("7", "Bạn không nhớ rõ giờ họp và muốn hỏi thật: It's at three, isn't it? Giọng ở isn't it lên hay xuống?", TUNE, 0, "Hỏi thật thì lên giọng. Xuống giọng là bạn đã chắc rồi."),
    ], read: [
      { en: "Is this your first visit? ↗", vi: "Đây là lần đầu bạn tới à?" },
      { en: "What time does it open? ↘", vi: "Mấy giờ thì mở cửa?" },
      { en: "I bought a shirt ↗, a hat ↗ and some shoes. ↘", vi: "Tôi mua một áo sơ mi, một cái mũ và một đôi giày." },
      { en: "Shall we walk ↗ or take the bus? ↘", vi: "Mình đi bộ hay đi xe buýt?" },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Gộp cả khóa: đủ âm cuối, nhấn từ mang nghĩa, nối âm, rồi mới tới giọng lên xuống.", items: [
        { en: "Can I have the menu, please? ↗", vi: "Cho tôi xem thực đơn được không?" },
        { en: "How long have you lived here? ↘", vi: "Bạn sống ở đây bao lâu rồi?" },
        { en: "It was a lovely day ↗, so we went for a walk. ↘", vi: "Hôm đó trời đẹp nên chúng tôi đi dạo." },
      ] },
      ...todo("Bạn đã xong khóa Phát âm", "Ghi âm mình kể về một ngày bình thường trong 1 phút. Nghe lại, tìm 3 chỗ muốn sửa.", "Tuần sau ghi lại đúng chủ đề đó rồi so hai bản.", "Muốn dùng ngay vào hội thoại, học tiếp khóa Giao tiếp hoặc IELTS Speaking ở trang Khóa học."),
    ],
  ]),
];
