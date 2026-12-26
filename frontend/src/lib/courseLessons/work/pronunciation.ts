// Module Phát âm của khóa người đi làm: 6 buổi + bài thi. Dấu {..} <..> [..] trong câu đọc: xem `plain` ở types.ts
import { WORK_BASE } from "../../speaking/workBase";
import type { CourseLesson } from "../types";
import { ask, base, exam, hear, num } from "./build";
import { EXTRA_1 } from "./extra-1";

const PAIRS = "Nghe cả hai từ, đọc theo vài lần, rồi bấm ghi âm. Máy cho biết nó nghe ra từ nào trong cặp.";
const CHECK = "Chọn xong hãy bấm Nghe để kiểm tra.";
const WARM = { t: "text" as const, body: ["Nghe rồi chọn. Sai cũng không sao, phần này chỉ để biết tai bạn đang ở đâu."] };
/** Nhìn chữ đoán cách đọc: chọn xong mới nghe được */
const look = (labels: string[]) => (word: string, answer: number, why: string) => hear(word, labels, answer, why, "a", word);
const S = look(["/s/", "/z/", "/ɪz/"]);
const ED = look(["/t/", "/d/", "/ɪd/"]);
const V = look(["/iː/ như seat", "/ɪ/ như sit", "/e/ như men", "/æ/ như man"]);
const C = look(["/θ/ như think", "/ʃ/ như share", "/tʃ/ như chair", "/dʒ/ như job"]);
const BEAT = look(["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"]);

export const WORK_PRONUNCIATION: CourseLesson[] = [
  base("am-cuoi", [
    [WARM, { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: num("k", [
      hear("bag", ["back", "bag"], 1, "Có rung ở cuối: bag là cái túi."),
      hear("price", ["price", "prize"], 0, "Kết thúc bằng /s/: price là giá, prize là giải thưởng."),
      hear("light", ["lie", "light"], 1, "Có âm /t/ chặn lại ở cuối: light là đèn, nhẹ."),
      hear("card", ["cart", "card"], 1, "Kết thúc bằng /d/: card là thẻ."),
    ]) }],
    [
      { t: "text", title: "Thiếu âm cuối là thành từ khác", body: ["Tiếng Việt khép âm cuối rất nhẹ, nên **người Việt hay bỏ mất nó** khi nói tiếng Anh. Khi đó right, ride và rice nghe giống hệt nhau và người nghe phải đoán.", "Đây là lỗi nên sửa đầu tiên. Chỉ cần **bật nhẹ âm cuối ra**, bạn đã dễ nghe hơn hẳn."] },
      { t: "rules", title: "Ba việc cần làm", items: [
        { name: "Bật hơi nhẹ ở cuối", desc: "Đọc back, để tay trước miệng: phải thấy một chút hơi. **Đừng thêm âm ờ** thành back-ờ." },
        { name: "/t/ ngắn, /d/ dài", desc: "Nguyên âm trước /t/, /k/, /s/ **đọc ngắn**. Trước /d/, /g/, /z/ **kéo dài hơn**: right ngắn, ride dài." },
        { name: "Hai phụ âm thì đọc cả hai", desc: "Next có /k/, /s/, /t/. **Nói chậm từng âm rồi nhanh dần**: neks, nekst." },
      ] },
    ],
    [
      { t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
        [{ en: "back", ipa: "/bæk/", vi: "lưng; trở lại" }, { en: "bag", ipa: "/bæɡ/", vi: "túi" }],
        [{ en: "right", ipa: "/raɪt/", vi: "đúng", also: ["write"] }, { en: "ride", ipa: "/raɪd/", vi: "đi xe" }],
        [{ en: "cart", ipa: "/kɑːt/", vi: "xe đẩy" }, { en: "card", ipa: "/kɑːd/", vi: "thẻ" }],
        [{ en: "price", ipa: "/praɪs/", vi: "giá" }, { en: "prize", ipa: "/praɪz/", vi: "giải thưởng" }],
        [{ en: "light", ipa: "/laɪt/", vi: "đèn; nhẹ" }, { en: "lie", ipa: "/laɪ/", vi: "nói dối" }],
        [{ en: "week", ipa: "/wiːk/", vi: "tuần", also: ["weak"] }, { en: "we", ipa: "/wiː/", vi: "chúng tôi" }],
      ] },
      { t: "quiz", title: "Từ này kết thúc bằng âm gì?", intro: `Đừng nhìn chữ, hãy nghĩ tới âm. ${CHECK}`, qs: num("s", [
        look(["/k/", "/s/", "/z/"])("office", 1, "Chữ c ở cuối đọc là /s/: /ˈɒfɪs/."),
        look(["/s/", "/z/", "không có gì"])("because", 1, "Chữ s ở đây đọc là /z/: /bɪˈkɒz/."),
        look(["/f/", "/ɡ/", "không có gì"])("laugh", 0, "gh ở đây đọc là /f/: /lɑːf/."),
        look(["/b/", "/m/", "/p/"])("climb", 1, "Chữ b câm: /klaɪm/."),
      ]) },
    ],
    [{ t: "lines", title: "Đọc cả câu", intro: "Bật nhẹ âm cuối ở những chỗ gạch chân.", items: [
      { en: "I'll sen{d} you the pri{ce} li{st} nex{t} wee{k}.", vi: "Tuần sau tôi sẽ gửi bạn bảng giá." },
      { en: "Can I tal{k} to you abou{t} the budge{t}?", vi: "Tôi nói chuyện với bạn về ngân sách được không?" },
      { en: "Please pu{t} your ba{g} on tha{t} des{k}.", vi: "Bạn để túi lên cái bàn kia nhé." },
      { en: "We nee{d} to finis{h} this repor{t} tonigh{t}.", vi: "Chúng ta cần làm xong báo cáo này tối nay." },
    ] }],
    [{ t: "todo", title: "Trong hôm nay", items: ["Đọc to 5 tên phòng ban hoặc sản phẩm ở công ty bạn, bật rõ âm cuối.", "Ghi âm câu Can I talk to you about the budget, nghe lại xem đủ ba âm /k/, /t/, /t/ chưa."] }],
  ], EXTRA_1["am-cuoi"]),

  base("duoi-s-va-ed", [
    [WARM, { t: "quiz", title: "Hiện tại hay quá khứ, một hay nhiều?", qs: num("k", [
      hear("We worked late.", ["We work late.", "We worked late."], 1, "Có /t/ sau work: việc đã xảy ra.", "a", "Bạn nghe thấy câu nào?"),
      hear("I need the files.", ["I need the file.", "I need the files."], 1, "Có /z/ ở cuối: nhiều tập tin.", "a", "Bạn nghe thấy câu nào?"),
      hear("They want a discount.", ["They want a discount.", "They wanted a discount."], 0, "Không có /ɪd/: đang muốn, ở hiện tại.", "a", "Bạn nghe thấy câu nào?"),
    ]) }],
    [
      { t: "text", title: "Đuôi nhỏ, nghĩa lớn", body: ["Bỏ -s là mất số nhiều. Bỏ -ed là việc hôm qua thành việc hằng ngày. Cách đọc phụ thuộc vào **âm đứng ngay trước nó, không phải chữ**."] },
      { t: "rules", title: "-s có ba cách đọc", items: [
        { name: "/ɪz/, thêm một âm tiết", desc: "Sau /s/, /z/, /ʃ/, /tʃ/, /dʒ/: prices, dishes, watches, changes." },
        { name: "/s/", desc: "Sau /p/, /t/, /k/, /f/, /θ/: shops, reports, clocks." },
        { name: "/z/", desc: "Sau **mọi âm còn lại**: files, customers, days, goes." },
      ] },
      { t: "rules", title: "-ed cũng có ba cách đọc", items: [
        { name: "/ɪd/, thêm một âm tiết", desc: "Chỉ sau /t/ và /d/: wanted, needed." },
        { name: "/t/", desc: "Sau /p/, /k/, /f/, /s/, /ʃ/, /tʃ/: helped, worked, finished." },
        { name: "/d/", desc: "Sau mọi âm còn lại: called, changed, agreed." },
      ] },
    ],
    [
      { t: "quiz", title: "Đuôi -s đọc là gì?", intro: CHECK, qs: num("s", [
        S("reports", 0, "Trước nó là /t/, nên đọc /s/."), S("customers", 1, "Trước nó là nguyên âm, nên đọc /z/."),
        S("offices", 2, "Trước nó là /s/, nên thêm một âm tiết."), S("emails", 1, "Trước nó là /l/, nên đọc /z/."), S("changes", 2, "Trước nó là /dʒ/, nên thêm một âm tiết."),
      ]) },
      { t: "quiz", title: "Đuôi -ed đọc là gì?", intro: CHECK, qs: num("e", [
        ED("worked", 0, "Trước nó là /k/, nên đọc /t/. Không đọc work-ked."), ED("called", 1, "Trước nó là /l/, nên đọc /d/."),
        ED("wanted", 2, "Trước nó là /t/, nên thêm một âm tiết."), ED("finished", 0, "Trước nó là /ʃ/, nên đọc /t/."), ED("changed", 1, "Trước nó là /dʒ/, nên đọc /d/."),
      ]) },
    ],
    [{ t: "lines", title: "Đọc cả câu", intro: "Gạch liền: chỉ thêm một phụ âm. Gạch chấm: thêm hẳn một âm tiết.", items: [
      { en: "She work{ed} in two offic<es> last year.", vi: "Năm ngoái cô ấy làm ở hai văn phòng." },
      { en: "He call{ed} me and ask{ed} about the pric<es>.", vi: "Anh ấy gọi cho tôi và hỏi về giá." },
      { en: "They want<ed> some chang<es>, and we agre{ed}.", vi: "Họ muốn vài thay đổi và chúng tôi đồng ý." },
      { en: "Our customer{s} need<ed> the report{s} on Monday.", vi: "Khách hàng của chúng tôi cần báo cáo hôm thứ Hai." },
    ] }],
    [{ t: "todo", title: "Trong hôm nay", items: ["Kể to 5 việc bạn đã làm hôm qua, mỗi việc một động từ đuôi -ed.", "Muốn tra từ khác, mở công cụ Cách phát âm -ed, -s, -es trong menu Công cụ."] }],
  ], EXTRA_1["duoi-s-va-ed"]),

  base("nguyen-am-de-nham", [
    [WARM, { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: num("k", [
      hear("sit", ["seat", "sit"], 1, "Âm ngắn, miệng thả lỏng: sit là ngồi."),
      hear("sheep", ["sheep", "ship"], 0, "Âm dài và căng: sheep là con cừu."),
      hear("man", ["men", "man"], 1, "Miệng mở rộng: man là một người đàn ông."),
      hear("bed", ["bed", "bad"], 0, "Miệng mở vừa: bed là cái giường."),
    ]) }],
    [
      { t: "text", title: "Tiếng Việt có một âm, tiếng Anh có hai", body: ["Người Việt hay đọc leave và live giống nhau, men và man giống nhau. **I want to live here (tôi muốn sống ở đây) dễ thành I want to leave here** (tôi muốn rời khỏi đây)."] },
      { t: "sounds", items: [
        { ipa: "/iː/", name: "Dài, căng", mouth: "wide", how: "Kéo khóe môi sang hai bên như đang cười, giữ âm lâu một chút.", examples: ["sheep", "seat", "feel"], spelling: "Hay viết ee, ea: meeting, team." },
        { ipa: "/ɪ/", name: "Ngắn, lỏng", mouth: "relaxed", how: "Thả lỏng môi, âm nằm giữa i và ê của tiếng Việt, đọc gọn.", examples: ["ship", "sit", "fill"], spelling: "Hay viết i: list, big, visit." },
        { ipa: "/e/", name: "Miệng mở vừa", mouth: "mid", how: "Gần với âm e của tiếng Việt nhưng gọn hơn.", examples: ["bed", "men", "pen"], spelling: "Hay viết e, ea: desk, head." },
        { ipa: "/æ/", name: "Miệng mở rộng", mouth: "open", how: "Bắt đầu như đọc e rồi hạ hàm thật thấp, hướng về phía a.", examples: ["bad", "man", "hand"], spelling: "Hay viết a giữa hai phụ âm: manager, plan." },
      ] },
    ],
    [
      { t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
        [{ en: "sheep", ipa: "/ʃiːp/", vi: "con cừu" }, { en: "ship", ipa: "/ʃɪp/", vi: "con tàu" }],
        [{ en: "seat", ipa: "/siːt/", vi: "chỗ ngồi" }, { en: "sit", ipa: "/sɪt/", vi: "ngồi" }],
        [{ en: "feel", ipa: "/fiːl/", vi: "cảm thấy" }, { en: "fill", ipa: "/fɪl/", vi: "làm đầy", also: ["phil"] }],
        [{ en: "men", ipa: "/men/", vi: "những người đàn ông" }, { en: "man", ipa: "/mæn/", vi: "người đàn ông" }],
        [{ en: "bed", ipa: "/bed/", vi: "giường" }, { en: "bad", ipa: "/bæd/", vi: "tệ" }],
        [{ en: "send", ipa: "/send/", vi: "gửi" }, { en: "sand", ipa: "/sænd/", vi: "cát" }],
      ] },
      { t: "quiz", title: "Nhìn chữ, đoán âm", intro: CHECK, qs: num("s", [
        V("team", 0, "ea ở đây đọc /iː/: /tiːm/."), V("busy", 1, "Viết u nhưng đọc /ɪ/: /ˈbɪzi/."), V("friend", 2, "ie ở đây đọc /e/: /frend/."),
        V("plan", 3, "a giữa hai phụ âm đọc /æ/: /plæn/."), V("many", 2, "Viết a nhưng đọc /e/: /ˈmeni/."), V("people", 0, "eo ở đây đọc /iː/: /ˈpiːpl/."),
      ]) },
    ],
    [{ t: "lines", title: "Đọc cả câu", intro: "Gạch liền là âm dài /iː/, gạch chấm là /ɪ/, gạch sóng là /æ/.", items: [
      { en: "Pl{ea}se s<i>t down. Th<i>s s{ea}t <i>s fr{ee}.", vi: "Mời ngồi. Ghế này còn trống." },
      { en: "I l<i>ve near the office, so I l{ea}ve home at eight.", vi: "Tôi sống gần văn phòng nên tám giờ mới ra khỏi nhà." },
      { en: "The m[a]nager h[a]s a b[a]ckup pl[a]n.", vi: "Quản lý có kế hoạch dự phòng." },
      { en: "We n{ee}d to m{ee}t the t{ea}m th<i>s w{ee}k.", vi: "Tuần này chúng ta cần gặp cả nhóm." },
    ] }],
    [{ t: "todo", title: "Trong hôm nay", items: ["Đọc leave, live, men, man trước gương và nhìn miệng đổi hình.", "Muốn học kỹ từng âm, vào khóa Phát âm trong trang Khóa học."] }],
  ], EXTRA_1["nguyen-am-de-nham"]),

  base("phu-am-kho", [
    [WARM, { t: "quiz", title: "Bạn nghe thấy từ nào?", qs: num("k", [
      hear("three", ["three", "tree"], 0, "Có hơi thổi qua đầu lưỡi: three là số ba."),
      hear("wash", ["watch", "wash"], 1, "Hơi kéo dài, không bật: wash là rửa."),
      hear("choke", ["joke", "choke"], 1, "Không rung cổ họng: choke là nghẹn."),
      hear("they", ["they", "day"], 0, "Lưỡi ở giữa hai hàm răng: they là họ."),
    ]) }],
    [
      { t: "text", title: "Nhìn lưỡi và môi", body: ["Bốn nhóm âm này không có trong tiếng Việt chuẩn, nên ta hay thay bằng t, đ, s, ch hoặc gi. **Soi gương là cách sửa nhanh nhất**."] },
      { t: "sounds", items: [
        { ipa: "/θ/ /ð/", name: "th", mouth: "teeth", how: "Ló nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi. think không rung cổ họng, this có rung.", examples: ["think", "three", "this"], spelling: "Luôn viết là th: month, weather." },
        { ipa: "/ʃ/", name: "sh", mouth: "pout", how: "Chu môi, thổi hơi dài như bảo người khác giữ im lặng.", examples: ["she", "shop", "wash"], spelling: "sh, và ti, ci trong station, special." },
        { ipa: "/tʃ/", name: "ch", mouth: "pout", how: "Chu môi như sh, nhưng chặn hơi lại rồi mới bật ra.", examples: ["chair", "cheap", "watch"], spelling: "ch, tch, và tu trong picture." },
        { ipa: "/dʒ/", name: "j", mouth: "pout", how: "Y như ch nhưng cổ họng rung.", examples: ["job", "joke", "large"], spelling: "j, và g trước e, i: manager." },
      ] },
    ],
    [
      { t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
        [{ en: "three", ipa: "/θriː/", vi: "số ba", also: ["3"] }, { en: "tree", ipa: "/triː/", vi: "cái cây" }],
        [{ en: "think", ipa: "/θɪŋk/", vi: "nghĩ" }, { en: "sink", ipa: "/sɪŋk/", vi: "bồn rửa; chìm", also: ["sync"] }],
        [{ en: "they", ipa: "/ðeɪ/", vi: "họ" }, { en: "day", ipa: "/deɪ/", vi: "ngày" }],
        [{ en: "watch", ipa: "/wɒtʃ/", vi: "xem; đồng hồ" }, { en: "wash", ipa: "/wɒʃ/", vi: "rửa" }],
        [{ en: "share", ipa: "/ʃeə(r)/", vi: "chia sẻ" }, { en: "chair", ipa: "/tʃeə(r)/", vi: "ghế" }],
        [{ en: "joke", ipa: "/dʒəʊk/", vi: "câu đùa" }, { en: "choke", ipa: "/tʃəʊk/", vi: "nghẹn" }],
      ] },
      { t: "quiz", title: "Trong từ này có âm nào?", intro: CHECK, qs: num("s", [
        C("month", 0, "th ở cuối, không rung: /mʌnθ/."), C("station", 1, "ti ở đây đọc /ʃ/: /ˈsteɪʃn/."), C("picture", 2, "tu ở đây đọc /tʃ/: /ˈpɪktʃə(r)/."),
        C("manager", 3, "g trước e đọc /dʒ/: /ˈmænɪdʒə(r)/."), C("machine", 1, "Từ gốc Pháp, ch đọc /ʃ/: /məˈʃiːn/."), C("bridge", 3, "dge ở cuối đọc /dʒ/: /brɪdʒ/."),
      ]) },
    ],
    [{ t: "lines", title: "Đọc cả câu", intro: "Gạch liền là th, gạch chấm là sh và ch, gạch sóng là j.", items: [
      { en: "I {th}ink {th}e {th}ird option is better.", vi: "Tôi nghĩ phương án thứ ba tốt hơn." },
      { en: "Could you <sh>are {th}e <ch>art, please?", vi: "Bạn chia sẻ biểu đồ được không?" },
      { en: "My mana[g]er <ch>an[g]ed {th}e a[g]enda.", vi: "Quản lý của tôi đã đổi chương trình họp." },
      { en: "{Th}ank you for joining us {th}is mon{th}.", vi: "Cảm ơn bạn đã tham gia cùng chúng tôi tháng này." },
    ] }],
    [{ t: "todo", title: "Trong hôm nay", items: ["Đọc thank you mười lần trước gương, lần nào cũng phải thấy đầu lưỡi.", "Tìm 3 từ có ch và 3 từ có sh trong email công việc, đọc to từng từ."] }],
  ], EXTRA_1["phu-am-kho"]),

  base("trong-am-tu", [
    [{ t: "text", body: ["Nghe từng từ và tìm âm tiết được đọc to, dài và cao hơn. Đó là trọng âm."] }, { t: "quiz", title: "Trọng âm rơi vào đâu?", qs: num("k", [
      hear("manager", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 0, "MA-na-ger.", "a", "Nghe từ: ma-na-ger"),
      hear("department", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 1, "de-PART-ment.", "a", "Nghe từ: de-part-ment"),
      hear("engineer", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 2, "en-gi-NEER.", "a", "Nghe từ: en-gi-neer"),
    ]) }],
    [
      { t: "text", title: "Nhấn sai thì từ đúng cũng thành khó nghe", body: ["Tiếng Việt đọc các tiếng đều nhau. Tiếng Anh thì một âm tiết nổi hẳn lên, các âm còn lại đọc nhẹ và nhanh, thường thành âm ơ. **Người nghe nhận ra từ nhờ âm tiết nổi đó**."] },
      { t: "rules", title: "Quy tắc dùng được ngay", items: [
        { name: "Danh từ, tính từ 2 âm tiết", desc: "**Thường nhấn âm đầu**: OFfice, CLIent, BUsy. Có ngoại lệ: hoTEL, adVICE." },
        { name: "Động từ 2 âm tiết", desc: "Thường nhấn âm sau: aGREE, conFIRM, reDUCE." },
        { name: "Đuôi -tion, -sion, -ic", desc: "**Nhấn âm tiết ngay trước đuôi**: presenTAtion, deCIsion, ecoNOmic." },
        { name: "Đuôi -ee, -eer", desc: "Nhấn vào chính đuôi: traiNEE, engiNEER." },
        { name: "Danh từ và động từ viết giống nhau", desc: "a REcord (bản ghi), to reCORD (ghi lại). an INcrease, to inCREASE." },
      ] },
    ],
    [{ t: "quiz", title: "Đoán trọng âm", intro: CHECK, qs: num("s", [
      BEAT("company", 0, "COM-pa-ny."), BEAT("customer", 0, "CUS-to-mer."), BEAT("position", 1, "po-SI-tion: ngay trước đuôi -tion."),
      BEAT("represent", 2, "re-pre-SENT."), BEAT("experience", 1, "ex-PE-ri-ence."), BEAT("confirm", 1, "Động từ hai âm tiết: con-FIRM."),
      BEAT("schedule", 0, "SCHE-dule."), BEAT("volunteer", 2, "Đuôi -eer: vo-lun-TEER."), BEAT("discount", 0, "Danh từ hai âm tiết: DIS-count."), BEAT("develop", 1, "de-VE-lop."),
    ]) }],
    [{ t: "lines", title: "Đọc cả câu", intro: "Đọc to và dài hơn ở chỗ gạch chân, các chỗ khác lướt nhẹ.", items: [
      { en: "The {ma}nager con{firmed} the {sche}dule.", vi: "Quản lý đã xác nhận lịch." },
      { en: "Our de{part}ment has a presen{ta}tion to{mo}rrow.", vi: "Ngày mai phòng tôi có buổi thuyết trình." },
      { en: "This {com}pany de{ve}lops {soft}ware for ho{tels}.", vi: "Công ty này phát triển phần mềm cho khách sạn." },
      { en: "We need a de{ci}sion from the {cus}tomer.", vi: "Chúng tôi cần khách hàng quyết định." },
    ] }],
    [{ t: "todo", title: "Trong hôm nay", items: ["Tra trọng âm của chức danh, phòng ban và ngành của bạn, rồi đọc to 10 lần.", "Từ nay học từ mới thì ghi luôn âm tiết được nhấn, ví dụ inVOICE hay INvoice? Đáp án: INvoice."] }],
  ], EXTRA_1["trong-am-tu"]),

  base("nhip-cau-va-noi-am", [
    [{ t: "text", body: ["Nghe từng câu rồi chọn. Người bản xứ nối từ và lướt từ nhỏ, nên câu quen cũng có thể nghe lạ."] }, { t: "quiz", title: "Bạn nghe thấy gì?", qs: num("k", [
      hear("Can I help you?", ["Can I help you?", "Can't I help you?"], 0, "Can đọc lướt thành /kən/ và nối với I: ca-nai.", "a", "Câu nào vừa được nói?"),
      hear("Pick it up.", ["Pick up.", "Pick it up."], 1, "Ba từ dính lại: pi-ki-tup.", "a", "Câu nào vừa được nói?"),
      hear("I'd like a cup of tea.", ["I'd like a cup of tea.", "I like a cup of tea."], 0, "Có /d/ rất nhẹ sau I: tôi muốn, lịch sự.", "a", "Câu nào vừa được nói?"),
    ]) }],
    [
      { t: "text", title: "Nói theo cụm, không theo từng từ", body: ["Đọc rời từng từ nghe như máy và làm người nghe mệt. **Ba thói quen** dưới đây giúp câu trôi hơn mà không cần nói nhanh."] },
      { t: "rules", title: "Ba thói quen", items: [
        { name: "Nhấn từ mang ý", desc: "**Danh từ, động từ chính, tính từ, con số được nhấn**. The, a, to, of, can, for đọc lướt. I can SEND it on FRIday." },
        { name: "Nối phụ âm với nguyên âm", desc: "**Từ trước kết thúc bằng phụ âm, từ sau bắt đầu bằng nguyên âm** thì đọc dính: turn it off thành tur-ni-toff." },
        { name: "Xuống giọng để kết", desc: "**Câu kể và câu hỏi Wh- xuống giọng ở cuối**. **Câu hỏi yes, no lên giọng**: Are you READY?" },
        { name: "Nhấn để sửa thông tin", desc: "It's on TUESday, not THURSday. **Nhấn đúng chỗ cần sửa**, người nghe hiểu ngay." },
      ] },
    ],
    [{ t: "quiz", title: "Chọn cách nói tự nhiên", qs: num("s", [
      ask("Câu I'd like to book a table for two. Từ nào được nhấn?", ["to, a, for", "book, table, two", "I'd, to, a"], 1, "Nhấn từ mang ý: đặt gì, cho mấy người."),
      ask("Are you free on Monday? Cuối câu lên hay xuống giọng?", ["Lên giọng", "Xuống giọng"], 0, "Câu hỏi yes, no thường lên giọng ở cuối."),
      ask("Where do you work? Cuối câu lên hay xuống giọng?", ["Lên giọng", "Xuống giọng"], 1, "Câu hỏi Wh- thường xuống giọng ở cuối."),
      ask("Chỗ nào nối âm được trong câu: Send it to Anna.", ["Send it", "it to", "to Anna"], 0, "Phụ âm /d/ gặp nguyên âm /ɪ/: sen-dit."),
      ask("Khách nói: So it's fifteen dollars? Thật ra là năm mươi. Bạn nhấn vào đâu?", ["It's fifty DOLLARS.", "No, it's FIFty.", "NO it's fifty dollars."], 1, "Nhấn đúng phần sai. Fifty nhấn âm đầu, fifteen thường nhấn âm sau."),
      ask("Từ can trong I can help you thường đọc thế nào?", ["Rõ như từ can't", "Lướt nhẹ, gần như cần"], 1, "Can đọc nhẹ, can't đọc rõ và dài. Nhấn can dễ bị nghe thành can't."),
    ]) }],
    [{ t: "lines", title: "Đọc cả câu", intro: "Nhấn ở chỗ gạch liền. Chỗ gạch sóng là hai từ đọc dính vào nhau.", items: [
      { en: "I can {send} it on {Fri}day after{noon}.", vi: "Tôi có thể gửi chiều thứ Sáu." },
      { en: "Could you tur[n it] {off}, please?", vi: "Bạn tắt nó đi được không?" },
      { en: "I'll {check} i[t a]nd get {back} to you.", vi: "Tôi sẽ kiểm tra rồi báo lại bạn." },
      { en: "It's on {Tues}day, not {Thurs}day.", vi: "Là thứ Ba, không phải thứ Năm." },
    ] }],
    [{ t: "todo", title: "Trước khi thi", items: ["Chọn một câu bạn hay nói ở chỗ làm, gạch chân từ mang ý, rồi nói lại 5 lần.", "Xem lại phần Luyện từng từ của buổi bạn thấy khó nhất, rồi vào bài thi cuối module."] }],
  ], EXTRA_1["nhip-cau-va-noi-am"]),

  exam(WORK_BASE[0].exam, {
    minutes: 12, intro: "12 câu nghe và 6 câu đọc to. Mỗi câu đọc ghi tối đa 15 giây, máy so từng từ, thiếu âm cuối là mất điểm. Cần 70/100 để đạt, thi lại bao nhiêu lần cũng được.",
    qs: num("t", [
      hear("I need a new bag.", ["back", "bag"], 1, "bag /bæɡ/ kết thúc bằng /ɡ/, nguyên âm kéo dài hơn.", "b"),
      hear("What was the prize?", ["price", "prize"], 1, "prize /praɪz/ kết thúc bằng /z/: giải thưởng.", "b"),
      hear("Can I see your card?", ["card", "cart"], 0, "card /kɑːd/ kết thúc bằng /d/, nguyên âm dài.", "b"),
      hear("We finished at six.", ["We finish at six.", "We finished at six."], 1, "Có /t/ sau finish: đã xong.", "b", "Bạn nghe thấy câu nào?"),
      hear("Please check the prices.", ["Please check the price.", "Please check the prices."], 1, "Thêm một âm tiết /ɪz/: nhiều mức giá.", "b", "Bạn nghe thấy câu nào?"),
      hear("I want to live here.", ["leave", "live"], 1, "live /lɪv/ ngắn và lỏng: sống ở đây.", "b"),
      hear("I saw the man at the bus stop.", ["men", "man"], 1, "man /mæn/ miệng mở rộng: một người.", "b"),
      hear("Can you feel it?", ["fill", "feel"], 1, "feel /fiːl/ dài và căng: cảm thấy.", "b"),
      hear("I'd like to share this one.", ["share", "chair"], 0, "share /ʃeə/ hơi kéo dài, không bật.", "b"),
      hear("There are three in the garden.", ["three", "tree"], 0, "three /θriː/: đầu lưỡi giữa hai hàm răng.", "b"),
      hear("presentation", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3", "Âm tiết 4"], 2, "Đuôi -tion: nhấn ngay trước đuôi, pre-sen-TA-tion.", "b", "Trọng âm của từ bạn nghe rơi vào đâu?"),
      hear("engineer", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 2, "Đuôi -eer: en-gi-NEER.", "b", "Trọng âm của từ bạn nghe rơi vào đâu?"),
    ]),
    read: [
      { en: "I need the price list for next week.", vi: "Tôi cần bảng giá cho tuần sau." },
      { en: "She worked late and finished both reports.", vi: "Cô ấy làm muộn và xong cả hai báo cáo." },
      { en: "Please leave your bag on that seat.", vi: "Bạn để túi trên ghế kia nhé." },
      { en: "I think they changed the third page.", vi: "Tôi nghĩ họ đã đổi trang thứ ba." },
      { en: "The manager wants a decision this month.", vi: "Quản lý muốn có quyết định trong tháng này." },
      { en: "Let me check and get back to you.", vi: "Để tôi kiểm tra rồi báo lại bạn." },
    ],
  }),
];
