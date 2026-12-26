// Phát âm, module 2 (âm cuối) và buổi đầu của module 3 (trọng âm từ, các buổi sau ở pronunciation-stress.ts)
import { lesson, mc, todo } from "./build";
import type { Block, CourseLesson } from "./types";

const hear = (id: string, text: string, options: string[], answer: number, why: string, voice: "a" | "b" = "b") => mc(id, "Bạn nghe thấy từ nào?", options, answer, why, { say: { text, voice } });
const pickSound = (labels: string[]) => (word: string, answer: number, why: string) => mc(`s-${word}`, word, labels, answer, why, { say: { text: word, voice: "a" } });
const S = pickSound(["/s/", "/z/", "/ɪz/"]);
const ED = pickSound(["/t/", "/d/", "/ɪd/"]);
const BEAT = pickSound(["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"]);
const PAIRS = "Nghe cả hai từ, đọc theo vài lần, rồi bấm ghi âm. Máy cho biết nó nghe ra từ nào trong cặp.";
const warm = (body: string): Block => ({ t: "text", body: [body] });
const DAILY = "Đọc theo 3 câu này mỗi ngày";

export const PRONUNCIATION_2: CourseLesson[] = [
  lesson("phat-am", "am-cuoi", "Âm cuối /t/, /d/, /k/, /p/", "Sau buổi này bạn không còn nuốt âm cuối, và người nghe phân biệt được seat với seed, back với bag.", [
    [warm("Từ buổi này, để ý phần đuôi của từ. Nghe từng từ rồi chọn."), { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
      hear("k1", "like", ["lie", "like"], 1, "Có /k/ ở cuối: like là thích.", "a"),
      hear("k2", "seed", ["seat", "seed"], 1, "Nguyên âm kéo dài, cuối rung nhẹ: seed là hạt giống.", "a"),
      hear("k3", "back", ["back", "bag"], 0, "Nguyên âm gọn, cuối bật hơi: back là lưng, phía sau.", "a"),
      hear("k4", "lab", ["lap", "lab"], 1, "Mím môi, nguyên âm kéo dài: lab là phòng thí nghiệm.", "a"),
    ] }],
    [
      { t: "text", title: "Vì sao người Việt hay mất âm cuối?", body: ["Tiếng Việt cũng có p, t, c ở cuối từ như họp, hát, học. Nhưng ta chỉ khép miệng lại rồi thôi, không bật hơi. Tiếng Việt cũng không có d, b, g ở cuối, nên seat và seed dễ thành một.", "Trong tiếng Anh, âm cuối mang nghĩa. Bỏ /k/ thì like (thích) thành lie (nói dối)."] },
      { t: "rules", title: "Đặt miệng cho từng âm", items: [
        { name: "/p/ và /b/", desc: "Mím hai môi chặn hơi. /p/ bật hơi nhẹ, /b/ rung cổ họng: lap, lab." },
        { name: "/t/ và /d/", desc: "Chạm đầu lưỡi vào lợi trên. /t/ bật hơi nhẹ, /d/ rung cổ họng: seat, seed." },
        { name: "/k/ và /ɡ/", desc: "Nâng cuống lưỡi chạm vòm miệng phía sau. /k/ bật hơi nhẹ, /ɡ/ rung: back, bag." },
      ] },
      { t: "rules", title: "Mẹo: nghe nguyên âm, không chỉ nghe đuôi", items: [
        { name: "Trước /p, t, k/", desc: "Nguyên âm ngắn gọn lại: seat, back, lap." },
        { name: "Trước /b, d, ɡ/", desc: "Nguyên âm kéo dài hơn: seed, bag, lab. Đây là dấu hiệu người nghe dựa vào rất nhiều." },
        { name: "Đừng thêm ơ", desc: "Bật hơi thật nhẹ. like không phải là lai-cờ." },
      ] },
    ],
    [
      { t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
        [{ en: "seat", ipa: "/siːt/", vi: "chỗ ngồi" }, { en: "seed", ipa: "/siːd/", vi: "hạt giống", also: ["cede"] }],
        [{ en: "back", ipa: "/bæk/", vi: "lưng" }, { en: "bag", ipa: "/bæɡ/", vi: "túi" }],
        [{ en: "lap", ipa: "/læp/", vi: "đùi; vòng chạy" }, { en: "lab", ipa: "/læb/", vi: "phòng thí nghiệm" }],
        [{ en: "feet", ipa: "/fiːt/", vi: "hai bàn chân", also: ["feat"] }, { en: "feed", ipa: "/fiːd/", vi: "cho ăn" }],
        [{ en: "like", ipa: "/laɪk/", vi: "thích" }, { en: "lie", ipa: "/laɪ/", vi: "nói dối" }],
        [{ en: "week", ipa: "/wiːk/", vi: "tuần", also: ["weak"] }, { en: "we", ipa: "/wiː/", vi: "chúng tôi" }],
      ] },
      { t: "lines", title: "Đọc cả câu, đủ đuôi", intro: "Chỗ gạch liền là âm không rung, chỗ gạch chấm là âm rung.", items: [
        { en: "I li{ke} the re<d> ha{t}.", vi: "Tôi thích cái mũ đỏ." },
        { en: "Pu{t} the boo{k} in the ba<g>.", vi: "Bỏ quyển sách vào túi." },
        { en: "We nee<d> a goo<d> ma{p}.", vi: "Chúng ta cần một tấm bản đồ tốt." },
      ] },
    ],
    [{ t: "test", minutes: 10, intro: "6 câu nghe và 4 câu đọc to. Khi nghe, để ý nguyên âm dài hay ngắn trước âm cuối. Phần đọc ghi tối đa 15 giây mỗi câu.", qs: [
      hear("1", "Please don't lose the card.", ["cart", "card"], 1, "card /kɑːd/ là tấm thẻ, nguyên âm dài. cart /kɑːt/ là xe đẩy."),
      hear("2", "Put it on my back.", ["back", "bag"], 0, "back /bæk/ là lưng, nguyên âm gọn. bag là cái túi."),
      hear("3", "Where is the rope?", ["robe", "rope"], 1, "rope /rəʊp/ là dây thừng, môi bật hơi. robe /rəʊb/ là áo choàng."),
      hear("4", "This seed is very small.", ["seat", "seed"], 1, "seed /siːd/ là hạt giống, nguyên âm dài."),
      hear("5", "I don't have the code.", ["coat", "code"], 1, "code /kəʊd/ là mã số. coat /kəʊt/ là áo khoác."),
      hear("6", "They have a new dog.", ["dock", "dog"], 1, "dog /dɒɡ/ là con chó. dock /dɒk/ là bến tàu."),
    ], read: [
      { en: "My frien<d> ha<d> a ba<d> wee{k}.", vi: "Bạn tôi có một tuần tệ." },
      { en: "Ta{ke} the roa<d> on the righ{t}.", vi: "Đi con đường bên phải." },
      { en: "Please sto{p} an<d> loo{k} a{t} the ma{p}.", vi: "Làm ơn dừng lại và xem bản đồ." },
      { en: "He pu{t} the brea<d> ba{ck} in the ba<g>.", vi: "Anh ấy bỏ bánh mì lại vào túi." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Đọc chậm trước, đủ đuôi rồi mới nhanh dần.", items: [
        { en: "I wal{k} to wor{k} every wee{k}.", vi: "Tuần nào tôi cũng đi bộ đi làm." },
        { en: "The foo<d> was goo<d> an<d> chea{p}.", vi: "Đồ ăn ngon và rẻ." },
        { en: "Goo<d> nigh{t}, slee{p} well.", vi: "Chúc ngủ ngon." },
      ] },
      ...todo("Trước buổi 7", "Đọc 3 câu trên, giơ tay trước miệng. Âm /p/, /t/, /k/ phải có chút gió.", "Tìm 5 từ kết thúc bằng d và 5 từ kết thúc bằng t trong bài bạn đang học, đọc to từng cặp.", "Nghe lại 4 từ ở phần Khởi động. Lần này phải đúng cả 4."),
    ],
  ]),

  lesson("phat-am", "duoi-s-es", "Đuôi -s và -es", "Sau buổi này bạn biết khi nào đọc /s/, /z/, /ɪz/ và không bỏ quên đuôi khi nói số nhiều.", [
    [warm("Một âm nhỏ ở cuối cho biết một hay nhiều. Nghe rồi chọn."), { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
      hear("k1", "books", ["book", "books"], 1, "Có tiếng xì ở cuối: nhiều quyển sách.", "a"),
      hear("k2", "phone", ["phone", "phones"], 0, "Dừng ở /n/: một chiếc điện thoại.", "a"),
      hear("k3", "boxes", ["box", "boxes"], 1, "Thêm hẳn một âm tiết: những chiếc hộp.", "a"),
      hear("k4", "eyes", ["ice", "eyes"], 1, "Đuôi rung /z/, nguyên âm dài: đôi mắt.", "a"),
    ] }],
    [
      { t: "text", title: "Một chữ s, ba cách đọc", body: ["Đuôi -s dùng cho số nhiều (books), động từ ngôi thứ ba (she works) và sở hữu (Anna's). Cả ba đều theo chung một quy tắc.", "Hãy nhìn vào âm đứng ngay trước s, không phải chữ cái. Ví dụ laugh viết gh nhưng đọc /f/."] },
      { t: "rules", title: "Quy tắc", items: [
        { name: "/ɪz/ thêm một âm tiết", desc: "Sau các âm có tiếng xì: /s/, /z/, /ʃ/, /ʒ/, /tʃ/, /dʒ/. Ví dụ: buses, dishes, watches, pages." },
        { name: "/s/ không rung", desc: "Sau các âm không rung /p/, /t/, /k/, /f/, /θ/. Ví dụ: maps, cats, books, laughs, months." },
        { name: "/z/ có rung", desc: "Sau tất cả các âm còn lại, kể cả nguyên âm. Ví dụ: dogs, phones, cars, days." },
      ] },
      { t: "rules", title: "Hai lỗi hay gặp", items: [
        { name: "Bỏ hẳn đuôi", desc: "two book. Người nghe vẫn đoán được, nhưng trong bài thi nói đây là lỗi ngữ pháp rõ nhất." },
        { name: "Đọc mọi chữ s thành /s/", desc: "eyes thành ice, plays thành place. Đặt tay lên cổ: đuôi /z/ phải rung." },
      ] },
    ],
    [
      { t: "quiz", title: "Đuôi này đọc thế nào?", intro: "Đọc to từ gốc, để ý âm cuối, rồi chọn. Chọn xong bấm Nghe để kiểm tra.", qs: [
        S("maps", 0, "map kết thúc bằng /p/ không rung: /mæps/."), S("dogs", 1, "dog kết thúc bằng /ɡ/ rung: /dɒɡz/."),
        S("watches", 2, "watch kết thúc bằng /tʃ/: /ˈwɒtʃɪz/."), S("cars", 1, "Trước s là nguyên âm: /kɑːz/."),
        S("laughs", 0, "gh ở đây đọc /f/: /lɑːfs/."), S("pages", 2, "page kết thúc bằng /dʒ/: /ˈpeɪdʒɪz/."),
      ] },
      { t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
        [{ en: "cat", ipa: "/kæt/", vi: "một con mèo" }, { en: "cats", ipa: "/kæts/", vi: "những con mèo" }],
        [{ en: "phone", ipa: "/fəʊn/", vi: "một chiếc điện thoại" }, { en: "phones", ipa: "/fəʊnz/", vi: "những chiếc điện thoại" }],
        [{ en: "box", ipa: "/bɒks/", vi: "một chiếc hộp" }, { en: "boxes", ipa: "/ˈbɒksɪz/", vi: "những chiếc hộp" }],
        [{ en: "price", ipa: "/praɪs/", vi: "giá tiền" }, { en: "prize", ipa: "/praɪz/", vi: "giải thưởng", also: ["pries"] }],
        [{ en: "place", ipa: "/pleɪs/", vi: "nơi chốn" }, { en: "plays", ipa: "/pleɪz/", vi: "chơi; vở kịch" }],
        [{ en: "ice", ipa: "/aɪs/", vi: "đá lạnh" }, { en: "eyes", ipa: "/aɪz/", vi: "đôi mắt" }],
      ] },
    ],
    [{ t: "test", minutes: 10, intro: "6 câu nghe và 4 câu đọc to. Câu nào cũng đúng ngữ pháp với cả hai từ, nên phải dựa vào tai. Phần đọc ghi tối đa 15 giây mỗi câu.", qs: [
      hear("1", "Did you see the cars?", ["car", "cars"], 1, "Đuôi /z/ kéo dài sau nguyên âm: cars."),
      hear("2", "Please close the window.", ["window", "windows"], 0, "Dừng ở nguyên âm: chỉ một cửa sổ."),
      hear("3", "I found the boxes.", ["box", "boxes"], 1, "Thêm âm tiết /ɪz/: boxes."),
      hear("4", "Tell me about the prize.", ["price", "prize"], 1, "prize /praɪz/ là giải thưởng, đuôi rung. price /praɪs/ là giá tiền."),
      hear("5", "She lost her keys.", ["key", "keys"], 1, "Đuôi /z/: keys, chùm chìa khóa."),
      hear("6", "I like the place.", ["place", "plays"], 0, "place /pleɪs/ là nơi chốn, đuôi xì gọn. plays /pleɪz/ có rung."),
    ], read: [
      { en: "She play<s> with her cat{s} and dog<s>.", vi: "Cô ấy chơi với mèo và chó của mình." },
      { en: "My brother work{s} in two shop{s}.", vi: "Anh tôi làm ở hai cửa hàng." },
      { en: "He wash[es] the dish[es] after lunch.", vi: "Anh ấy rửa bát sau bữa trưa." },
      { en: "There are three bus[es] and five car<s>.", vi: "Có ba chiếc xe buýt và năm ô tô." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Gạch liền là /s/, gạch chấm là /z/, gạch sóng là /ɪz/.", items: [
        { en: "She like{s} old book{s} and map{s}.", vi: "Cô ấy thích sách và bản đồ cũ." },
        { en: "My friend<s> live in big citie<s>.", vi: "Bạn tôi sống ở các thành phố lớn." },
        { en: "He watch[es] two match[es] every week.", vi: "Tuần nào anh ấy cũng xem hai trận đấu." },
      ] },
      ...todo("Trước buổi 8", "Nhìn quanh phòng, đếm to 10 món đồ ở số nhiều: two chairs, three books.", "Kể 5 việc một người trong nhà làm mỗi ngày, bắt đầu bằng She hoặc He. Đừng quên đuôi -s.", "Muốn tra thêm từ, dùng công cụ Cách phát âm đuôi -ed, -s/-es trong menu Công cụ."),
    ],
  ]),

  lesson("phat-am", "duoi-ed", "Đuôi -ed", "Sau buổi này bạn đọc đúng ba kiểu đuôi -ed và không đọc walked thành walk-ed.", [
    [warm("Đuôi -ed cho biết chuyện đã xảy ra. Nghe rồi chọn."), { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
      hear("k1", "played", ["play", "played"], 1, "Có /d/ ở cuối: đã chơi.", "a"),
      hear("k2", "wanted", ["want", "wanted"], 1, "Thêm hẳn một âm tiết: đã muốn.", "a"),
      hear("k3", "walk", ["walk", "walked"], 0, "Dừng ở /k/: đi bộ, hiện tại.", "a"),
      hear("k4", "needed", ["need", "needed"], 1, "Hai âm tiết: đã cần.", "a"),
    ] }],
    [
      { t: "text", title: "Phần lớn đuôi -ed không thêm âm tiết", body: ["Nhiều người đọc walked thành hai âm tiết vì nhìn thấy chữ e. Thật ra walked chỉ có một âm tiết: /wɔːkt/.", "Chỉ khi động từ kết thúc bằng âm /t/ hoặc /d/, đuôi -ed mới thành một âm tiết riêng, vì nếu không thì không đọc ra được."] },
      { t: "rules", title: "Quy tắc", items: [
        { name: "/ɪd/ thêm một âm tiết", desc: "Sau /t/ và /d/. Ví dụ: wanted, started, needed, decided." },
        { name: "/t/ không rung", desc: "Sau các âm không rung /p/, /k/, /f/, /s/, /ʃ/, /tʃ/, /θ/. Ví dụ: stopped, walked, laughed, missed, washed, watched." },
        { name: "/d/ có rung", desc: "Sau tất cả các âm còn lại. Ví dụ: played, called, lived, opened." },
      ] },
      { t: "rules", title: "Đọc cho dễ", items: [
        { name: "Mượn từ sau", desc: "Nếu từ sau bắt đầu bằng nguyên âm, kéo /t/ hoặc /d/ sang đó: looked at nghe như look-tat." },
        { name: "Tính từ ngoại lệ", desc: "Vài tính từ vẫn đọc /ɪd/ dù không theo quy tắc: naked (trần truồng), wicked (độc ác)." },
      ] },
    ],
    [
      { t: "quiz", title: "Đuôi này đọc thế nào?", intro: "Đọc to động từ gốc, để ý âm cuối, rồi chọn. Chọn xong bấm Nghe để kiểm tra.", qs: [
        ED("stopped", 0, "stop kết thúc bằng /p/ không rung: /stɒpt/."), ED("called", 1, "call kết thúc bằng /l/ rung: /kɔːld/."),
        ED("started", 2, "start kết thúc bằng /t/: /ˈstɑːtɪd/."), ED("laughed", 0, "gh ở đây đọc /f/: /lɑːft/."),
        ED("decided", 2, "decide kết thúc bằng /d/: /dɪˈsaɪdɪd/."), ED("opened", 1, "open kết thúc bằng /n/ rung: /ˈəʊpənd/."),
      ] },
      { t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
        [{ en: "walk", ipa: "/wɔːk/", vi: "đi bộ" }, { en: "walked", ipa: "/wɔːkt/", vi: "đã đi bộ" }],
        [{ en: "play", ipa: "/pleɪ/", vi: "chơi" }, { en: "played", ipa: "/pleɪd/", vi: "đã chơi" }],
        [{ en: "want", ipa: "/wɒnt/", vi: "muốn" }, { en: "wanted", ipa: "/ˈwɒntɪd/", vi: "đã muốn" }],
        [{ en: "need", ipa: "/niːd/", vi: "cần", also: ["knead", "kneed"] }, { en: "needed", ipa: "/ˈniːdɪd/", vi: "đã cần", also: ["kneaded"] }],
        [{ en: "cook", ipa: "/kʊk/", vi: "nấu ăn" }, { en: "cooked", ipa: "/kʊkt/", vi: "đã nấu ăn" }],
        [{ en: "watch", ipa: "/wɒtʃ/", vi: "xem" }, { en: "watched", ipa: "/wɒtʃt/", vi: "đã xem" }],
      ] },
    ],
    [{ t: "test", minutes: 10, intro: "6 câu nghe và 4 câu đọc to. Bạn phải nghe ra hiện tại hay quá khứ. Phần đọc ghi tối đa 15 giây mỗi câu.", qs: [
      hear("1", "They walked in the park.", ["walk", "walked"], 1, "/t/ nối sang in: walk-tin. Chuyện đã qua."),
      hear("2", "I need a new phone.", ["need", "needed"], 0, "Chỉ một âm tiết: need, đang cần."),
      hear("3", "We played outside.", ["play", "played"], 1, "/d/ nối sang outside: play-doutside."),
      hear("4", "They wanted a table.", ["want", "wanted"], 1, "Hai âm tiết: wanted."),
      hear("5", "I watch a lot of films.", ["watch", "watched"], 0, "Không có /t/ trước a: watch, thói quen hiện tại."),
      hear("6", "We called every day.", ["call", "called"], 1, "/d/ nối sang every: called."),
    ], read: [
      { en: "I look{ed} at the map and ask{ed} for help.", vi: "Tôi xem bản đồ và hỏi nhờ giúp." },
      { en: "We play<ed> games and watch{ed} a film.", vi: "Chúng tôi chơi trò chơi và xem phim." },
      { en: "She want[ed] a table but need[ed] a chair.", vi: "Cô ấy muốn cái bàn nhưng lại cần cái ghế." },
      { en: "He clean<ed> the room and wash{ed} the car.", vi: "Anh ấy dọn phòng và rửa xe." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Gạch liền là /t/, gạch chấm là /d/, gạch sóng là /ɪd/.", items: [
        { en: "I work{ed} late and miss{ed} the bus.", vi: "Tôi làm về muộn và lỡ xe buýt." },
        { en: "We stay<ed> at home and listen<ed> to music.", vi: "Chúng tôi ở nhà và nghe nhạc." },
        { en: "The film start[ed] at eight and end[ed] at ten.", vi: "Phim bắt đầu lúc tám giờ và hết lúc mười giờ." },
      ] },
      ...todo("Trước buổi 9", "Kể to 5 việc bạn làm hôm qua bằng động từ có đuôi -ed: I cooked, I called…", "Với mỗi động từ, nói xem đuôi đọc /t/, /d/ hay /ɪd/.", "Đếm âm tiết khi đọc walked, watched, stopped. Từ nào cũng chỉ có một."),
    ],
  ]),

  lesson("phat-am", "trong-am-tu", "Trọng âm từ: nghe ra âm tiết mạnh", "Sau buổi này bạn nghe ra và đọc được âm tiết mạnh trong một từ dài, và đọc nhẹ những âm tiết còn lại.", [
    [warm("Mỗi từ dài có một âm tiết nổi hơn hẳn. Đọc thầm, đoán xem là âm tiết nào, chọn rồi mới nghe."), { t: "quiz", title: "Âm tiết nào mạnh nhất?", qs: [
      BEAT("coffee", 0, "COF-fee: /ˈkɒfi/."),
      BEAT("hotel", 1, "ho-TEL: /həʊˈtel/."),
      BEAT("banana", 1, "ba-NA-na: /bəˈnɑːnə/."),
    ] }],
    [
      { t: "text", title: "Tiếng Việt đọc đều, tiếng Anh thì không", body: ["Trong tiếng Việt, âm tiết nào cũng rõ ngang nhau. Trong tiếng Anh, một âm tiết được đọc dài hơn, to hơn và cao hơn. Các âm tiết khác bị thu nhỏ lại, nguyên âm thường biến thành /ə/.", "Nhấn sai chỗ khó hiểu hơn cả đọc sai một âm, vì người nghe nhận ra từ qua nhịp của nó."] },
      { t: "rules", title: "Xem trước các quy tắc, mỗi buổi sau học kỹ một nhóm", items: [
        { name: "Danh từ, tính từ 2 âm tiết", desc: "Phần lớn nhấn âm tiết 1: TA-ble, MO-ney, HAP-py. Ngoại lệ hay gặp: hotel, idea, asleep." },
        { name: "Động từ 2 âm tiết", desc: "Nhiều từ nhấn âm tiết 2: be-GIN, re-LAX, de-CIDE. Nhưng O-pen, AN-swer, VI-sit nhấn âm tiết 1." },
        { name: "Đuôi -tion, -sion, -ic, -ity", desc: "Nhấn ngay trước đuôi: edu-CA-tion, de-CI-sion, fan-TAS-tic, a-BI-lity." },
        { name: "Danh từ ghép", desc: "Nhấn phần đầu: AIR-port, BUS stop, HOME-work." },
        { name: "Không chắc", desc: "Tra từ điển và tìm dấu ˈ. Quy tắc nào cũng có ngoại lệ." },
      ] },
      { t: "rules", title: "Cùng cách viết, đổi trọng âm đổi nghĩa", items: [
        { name: "record", desc: "REC-ord là danh từ, bản ghi. re-CORD là động từ, ghi lại." },
        { name: "present", desc: "PRES-ent là món quà. pre-SENT là trình bày." },
        { name: "increase", desc: "IN-crease là sự tăng. in-CREASE là tăng lên." },
      ] },
    ],
    [
      { t: "words", title: "Nghe rồi đọc theo, vỗ tay vào âm tiết mạnh", items: [
        { en: "computer", ipa: "/kəmˈpjuːtə/", vi: "máy tính", ex: "com-PU-ter" },
        { en: "photograph", ipa: "/ˈfəʊtəɡrɑːf/", vi: "bức ảnh", ex: "PHO-to-graph" },
        { en: "photography", ipa: "/fəˈtɒɡrəfi/", vi: "nhiếp ảnh", ex: "pho-TOG-ra-phy" },
        { en: "education", ipa: "/ˌedʒuˈkeɪʃn/", vi: "giáo dục", ex: "ed-u-CA-tion" },
        { en: "important", ipa: "/ɪmˈpɔːtnt/", vi: "quan trọng", ex: "im-POR-tant" },
        { en: "hospital", ipa: "/ˈhɒspɪtl/", vi: "bệnh viện", ex: "HOS-pi-tal" },
      ] },
      { t: "quiz", title: "Âm tiết nào mạnh nhất?", intro: "Dùng quy tắc để đoán, chọn xong hãy nghe.", qs: [
        BEAT("fantastic", 1, "Đuôi -ic, nhấn ngay trước: fan-TAS-tic."), BEAT("decision", 1, "Đuôi -sion, nhấn ngay trước: de-CI-sion."),
        BEAT("homework", 0, "Danh từ ghép, nhấn phần đầu: HOME-work."), BEAT("begin", 1, "Động từ 2 âm tiết: be-GIN."),
        BEAT("family", 0, "FAM-i-ly: /ˈfæməli/."), BEAT("understand", 2, "un-der-STAND: /ˌʌndəˈstænd/."),
      ] },
    ],
    [{ t: "test", minutes: 10, intro: "7 câu về trọng âm, bấm nghe bao nhiêu lần cũng được, và 4 câu đọc to. Máy kiểm tra được bạn đọc đủ từ, còn độ mạnh nhẹ thì bạn tự so với giọng mẫu.", qs: [
      ...([["1", "tomorrow", 1, "to-MOR-row: /təˈmɒrəʊ/."], ["2", "vegetable", 0, "VEG-ta-ble: /ˈvedʒtəbl/."], ["3", "information", 2, "Đuôi -tion, nhấn ngay trước: in-for-MA-tion."], ["4", "engineer", 2, "Đuôi -eer thường tự nhận trọng âm: en-gi-NEER."], ["5", "ability", 1, "Đuôi -ity, nhấn ngay trước: a-BI-lity."]] as [string, string, number, string][])
        .map(([id, word, answer, why]) => mc(id, `Âm tiết nào mạnh nhất trong ${word}?`, ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], answer, why, { say: { text: word, voice: "a" } })),
      mc("6", "They want to record a song. Từ record nhấn ở đâu?", ["REC-ord", "re-CORD"], 1, "Ở đây record là động từ, ghi lại, nên nhấn âm tiết 2.", { say: { text: "They want to record a song.", voice: "b" } }),
      mc("7", "She gave me a present. Từ present nhấn ở đâu?", ["PRES-ent", "pre-SENT"], 0, "Ở đây present là danh từ, món quà, nên nhấn âm tiết 1.", { say: { text: "She gave me a present.", voice: "b" } }),
    ], read: [
      { en: "I need more infor{ma}tion about the ho{tel}.", vi: "Tôi cần thêm thông tin về khách sạn." },
      { en: "Edu{ca}tion is im{por}tant for my {fam}ily.", vi: "Giáo dục quan trọng với gia đình tôi." },
      { en: "We will de{cide} to{mor}row {mor}ning.", vi: "Sáng mai chúng tôi sẽ quyết định." },
      { en: "The engi{neer} has a new com{pu}ter.", vi: "Kỹ sư có một chiếc máy tính mới." },
    ] }],
    [{ t: "review" }],
    [
      { t: "lines", title: DAILY, intro: "Chỗ gạch chân đọc dài và to hơn hẳn. Phần còn lại đọc nhẹ và nhanh.", items: [
        { en: "To{mor}row is a {hol}iday.", vi: "Mai là ngày nghỉ." },
        { en: "The {hos}pital is near the {air}port.", vi: "Bệnh viện ở gần sân bay." },
        { en: "It was a fan{tas}tic ex{pe}rience.", vi: "Đó là một trải nghiệm tuyệt vời." },
      ] },
      ...todo("Trước buổi sau", "Chọn 10 từ dài trong bài bạn đang học, tra dấu ˈ, rồi đọc to và vỗ tay vào âm tiết mạnh.", "Từ nay khi học từ mới, ghi luôn trọng âm bên cạnh nghĩa.", "Mở một bài hát bạn thích, tìm 5 từ dài và chỉ ra âm tiết được ngân dài nhất."),
    ],
  ]),
];
