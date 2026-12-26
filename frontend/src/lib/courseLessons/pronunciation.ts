// Phát âm, module 1, buổi 3–5 (buổi 2 ở pronunciation-01.ts)
import { lesson, mc } from "./build";
import type { CourseLesson } from "./types";

const COURSE = "phat-am";
const hear = (id: string, text: string, options: [string, string], answer: 0 | 1, why: string, voice: "a" | "b" = "b") => mc(id, "Bạn nghe thấy từ nào?", options, answer, why, { say: { text, voice } });
const spell = (labels: string[]) => (word: string, answer: number, why: string) => mc(`s-${word}`, word, labels, answer, why, { say: { text: word, voice: "a" } });
const E_A = spell(["/e/ như bed", "/æ/ như bad"]);
const TH = spell(["/θ/ như think", "/ð/ như this"]);
const SH = spell(["/ʃ/ như she", "/tʃ/ như cheap", "/dʒ/ như job"]);
const WARM = { t: "text" as const, body: ["Nghe từng từ rồi chọn. Sai cũng không sao, cuối buổi bạn quay lại đây nghe thêm lần nữa."] };
const PAIRS = "Nghe cả hai từ, đọc theo vài lần, rồi bấm ghi âm. Máy cho biết nó nghe ra từ nào trong cặp.";
const TEST = "6 câu nghe bằng giọng nam và 4 câu đọc to. Phần đọc ghi tối đa 15 giây mỗi câu, máy so từng từ.";

export const PRONUNCIATION: CourseLesson[] = [
  lesson(COURSE, "bed-va-bad", "/e/ và /æ/: bed, bad", "Sau buổi này bạn nghe ra và đọc khác nhau được men với man, pen với pan.", [
    [WARM, {
      t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
        hear("k1", "bad", ["bed", "bad"], 1, "Miệng mở rộng: bad là tệ.", "a"),
        hear("k2", "men", ["men", "man"], 0, "Miệng mở vừa: men là những người đàn ông.", "a"),
        hear("k3", "pan", ["pen", "pan"], 1, "Miệng mở rộng: pan là cái chảo.", "a"),
        hear("k4", "said", ["said", "sad"], 0, "Viết ai nhưng đọc /e/: said là đã nói.", "a"),
      ],
    }],
    [
      { t: "text", title: "Khác nhau ở hàm dưới", body: ["Người Việt hay đọc cả bed và bad bằng âm e. Người nghe sẽ khó biết bạn nói một người đàn ông (man) hay nhiều người (men).", "Bí quyết nằm ở hàm: đọc /e/ thì miệng mở vừa, đọc /æ/ thì hạ hàm xuống thật thấp."] },
      {
        t: "sounds", items: [
          { ipa: "/e/", name: "Miệng mở vừa", mouth: "mid", how: "Gần với âm e của tiếng Việt nhưng gọn hơn. Môi thả lỏng, hai hàm răng cách nhau khoảng một ngón tay.", examples: ["bed", "men", "head"], spelling: "Hay viết là e, ea: pen, head. Có khi là ai, ie, a: said, friend, many." },
          { ipa: "/æ/", name: "Miệng mở rộng", mouth: "open", how: "Bắt đầu như đọc e, rồi hạ hàm xuống thấp hơn nữa, hướng về phía a. Môi kéo nhẹ sang hai bên.", examples: ["bad", "man", "cat"], spelling: "Gần như luôn viết là a đứng giữa hai phụ âm: bag, hand, black." },
        ],
      },
      { t: "rules", title: "Tự kiểm tra trong 10 giây", items: [
        { name: "Đặt tay dưới cằm", desc: "Đọc bed rồi bad. Khi đọc bad, cằm phải đẩy tay bạn xuống thấp hơn." },
        { name: "Đọc liền e, bad, a", desc: "Âm trong bad nằm giữa e và a của tiếng Việt. Nếu nghe giống hệt e là hàm chưa hạ đủ." },
        { name: "Giữ âm cuối", desc: "bed và bad đều kết thúc bằng /d/. Chạm đầu lưỡi vào lợi trên rồi mới dừng." },
      ] },
    ],
    [
      {
        t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
          [{ en: "bed", ipa: "/bed/", vi: "giường" }, { en: "bad", ipa: "/bæd/", vi: "tệ" }],
          [{ en: "men", ipa: "/men/", vi: "những người đàn ông" }, { en: "man", ipa: "/mæn/", vi: "người đàn ông" }],
          [{ en: "pen", ipa: "/pen/", vi: "bút" }, { en: "pan", ipa: "/pæn/", vi: "chảo" }],
          [{ en: "said", ipa: "/sed/", vi: "đã nói" }, { en: "sad", ipa: "/sæd/", vi: "buồn" }],
          [{ en: "send", ipa: "/send/", vi: "gửi" }, { en: "sand", ipa: "/sænd/", vi: "cát" }],
          [{ en: "beg", ipa: "/beɡ/", vi: "cầu xin" }, { en: "bag", ipa: "/bæɡ/", vi: "túi" }],
        ],
      },
      {
        t: "quiz", title: "Nhìn chữ, đoán âm", intro: "Chọn xong hãy bấm Nghe để kiểm tra.", qs: [
          E_A("head", 0, "ea ở đây đọc là /e/: /hed/."), E_A("hand", 1, "a giữa hai phụ âm: /hænd/."),
          E_A("many", 0, "Viết a nhưng đọc /e/: /ˈmeni/."), E_A("friend", 0, "ie ở đây đọc là /e/: /frend/."),
          E_A("black", 1, "a giữa hai phụ âm: /blæk/."), E_A("bread", 0, "ea ở đây đọc là /e/: /bred/."),
        ],
      },
    ],
    [{
      t: "test", minutes: 10, intro: TEST, qs: [
        hear("1", "I saw the man at the bus stop.", ["men", "man"], 1, "man /mæn/ là một người. Câu nào cũng đúng ngữ pháp nên phải dựa vào âm."),
        hear("2", "Can you pass me the pan?", ["pan", "pen"], 0, "pan /pæn/ là cái chảo, miệng mở rộng."),
        hear("3", "Where did you buy this jam?", ["gem", "jam"], 1, "jam /dʒæm/ là mứt. gem /dʒem/ là viên đá quý."),
        hear("4", "Look at that kettle.", ["kettle", "cattle"], 0, "kettle /ˈketl/ là ấm đun nước. cattle /ˈkætl/ là gia súc."),
        hear("5", "He lost his bet.", ["bat", "bet"], 1, "bet /bet/ là vụ cá cược, miệng mở vừa."),
        hear("6", "Put it in the bag.", ["bag", "beg"], 0, "bag /bæɡ/ là túi. beg /beɡ/ là cầu xin."),
      ],
      read: [
        { en: "My b{e}st fri{e}nd h<a>s a bl<a>ck c<a>t.", vi: "Bạn thân của tôi có một con mèo đen." },
        { en: "The m<a>n s{ai}d he was s<a>d.", vi: "Người đàn ông nói anh ấy buồn." },
        { en: "T{e}n m{e}n c<a>rried the b{e}d b<a>ck.", vi: "Mười người đàn ông khiêng chiếc giường về." },
        { en: "There is j<a>m and br{ea}d in the r{e}d b<a>g.", vi: "Có mứt và bánh mì trong chiếc túi đỏ." },
      ],
    }],
    [{ t: "review" }],
    [
      { t: "lines", title: "Đọc theo 3 câu này mỗi ngày", intro: "Chỗ gạch liền là /e/, chỗ gạch chấm là /æ/. Để ý cằm hạ xuống ở chỗ gạch chấm.", items: [
        { en: "My d<a>d h<a>d a b<a>d h{ea}dache.", vi: "Bố tôi bị đau đầu nặng." },
        { en: "S{e}nd me the m<a>p, please.", vi: "Gửi tôi bản đồ nhé." },
        { en: "{E}very S<a>turday I m{e}t my fri{e}nds.", vi: "Thứ Bảy nào tôi cũng gặp bạn bè." },
      ] },
      { t: "todo", title: "Trước buổi 4", items: ["Đọc 3 câu trên với một tay đặt dưới cằm.", "Nghe lại 4 từ ở phần Khởi động. Lần này phải đúng cả 4.", "Tìm 5 từ có a giữa hai phụ âm trong bài bạn đang học và đọc to."] },
    ],
  ]),

  lesson(COURSE, "think-va-this", "/θ/ và /ð/: think, this", "Sau buổi này bạn đặt lưỡi đúng chỗ cho hai âm th, không đọc thành t, đ hay s.", [
    [WARM, {
      t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
        hear("k1", "three", ["three", "tree"], 0, "Có hơi thổi qua lưỡi: three là số ba.", "a"),
        hear("k2", "sink", ["think", "sink"], 1, "Tiếng xì sắc hơn: sink là bồn rửa, chìm.", "a"),
        hear("k3", "they", ["day", "they"], 1, "Âm mềm, lưỡi giữa răng: they là họ.", "a"),
        hear("k4", "tank", ["thank", "tank"], 1, "Âm bật dứt khoát: tank là bể chứa.", "a"),
      ],
    }],
    [
      { t: "text", title: "Chữ th của tiếng Anh không phải th của tiếng Việt", body: ["Trong tiếng Việt, th là âm t bật hơi, lưỡi nằm sau răng. Trong tiếng Anh, đầu lưỡi phải ló ra giữa hai hàm răng. Bạn sẽ thấy hơi kỳ, nhưng đó là đúng.", "Có hai âm cùng viết là th. Vị trí lưỡi giống nhau, chỉ khác ở cổ họng: một âm không rung, một âm có rung."] },
      {
        t: "sounds", items: [
          { ipa: "/θ/", name: "Cổ họng không rung", mouth: "teeth", how: "Đặt nhẹ đầu lưỡi giữa hai hàm răng, thổi hơi ra đều. Giữ được hơi thật lâu là đúng.", examples: ["think", "three", "month"], spelling: "Phần lớn danh từ, động từ, tính từ và số: think, thin, bath, thirty." },
          { ipa: "/ð/", name: "Cổ họng rung", mouth: "teeth", how: "Lưỡi đặt y như trên, nhưng cho cổ họng rung. Đặt tay lên cổ, bạn phải thấy rung.", examples: ["this", "they", "mother"], spelling: "Các từ nhỏ hay gặp: the, this, that, they, then. Và th giữa hai nguyên âm: mother, weather." },
        ],
      },
      { t: "rules", title: "Tự kiểm tra trong 10 giây", items: [
        { name: "Soi gương", desc: "Đọc think. Phải nhìn thấy đầu lưỡi giữa hai hàm răng." },
        { name: "Giữ âm 3 giây", desc: "Âm th tiếng Anh kéo dài được. Nếu chỉ bật ra rồi hết, bạn đang đọc t hoặc đ." },
        { name: "Đặt tay lên cổ", desc: "Đọc think: không rung lúc bắt đầu. Đọc this: rung ngay từ đầu." },
      ] },
    ],
    [
      {
        t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
          [{ en: "three", ipa: "/θriː/", vi: "số ba", also: ["3"] }, { en: "tree", ipa: "/triː/", vi: "cái cây" }],
          [{ en: "think", ipa: "/θɪŋk/", vi: "nghĩ" }, { en: "sink", ipa: "/sɪŋk/", vi: "bồn rửa; chìm", also: ["sync"] }],
          [{ en: "thank", ipa: "/θæŋk/", vi: "cảm ơn" }, { en: "tank", ipa: "/tæŋk/", vi: "bể chứa; xe tăng" }],
          [{ en: "mouth", ipa: "/maʊθ/", vi: "miệng" }, { en: "mouse", ipa: "/maʊs/", vi: "con chuột" }],
          [{ en: "they", ipa: "/ðeɪ/", vi: "họ" }, { en: "day", ipa: "/deɪ/", vi: "ngày" }],
          [{ en: "then", ipa: "/ðen/", vi: "sau đó" }, { en: "den", ipa: "/den/", vi: "hang thú" }],
        ],
      },
      {
        t: "quiz", title: "Rung hay không rung?", intro: "Chọn xong hãy bấm Nghe để kiểm tra.", qs: [
          TH("thirty", 0, "Con số dùng /θ/: /ˈθɜːti/."), TH("brother", 1, "th giữa hai nguyên âm: /ˈbrʌðə/."),
          TH("month", 0, "Danh từ, th ở cuối: /mʌnθ/."), TH("weather", 1, "th giữa hai nguyên âm: /ˈweðə/."),
          TH("bath", 0, "Danh từ, th ở cuối: /bɑːθ/."), TH("those", 1, "Từ nhỏ hay gặp: /ðəʊz/."),
        ],
      },
    ],
    [{
      t: "test", minutes: 10, intro: TEST, qs: [
        hear("1", "Is he thinking?", ["sinking", "thinking"], 1, "thinking /ˈθɪŋkɪŋ/ là đang nghĩ. sinking là đang chìm."),
        hear("2", "Give me the thin one.", ["thin", "tin"], 0, "thin /θɪn/ là mỏng, có hơi kéo dài ở đầu từ."),
        hear("3", "Look at that mouse.", ["mouth", "mouse"], 1, "mouse /maʊs/ kết thúc bằng tiếng xì sắc."),
        hear("4", "What is the theme?", ["theme", "team"], 0, "theme /θiːm/ là chủ đề. team /tiːm/ là đội."),
        hear("5", "Show me the path.", ["path", "pass"], 0, "path /pɑːθ/ là lối đi, tiếng cuối mềm. pass /pɑːs/ là vé vào cửa."),
        hear("6", "The animals are breathing.", ["breeding", "breathing"], 1, "breathing /ˈbriːðɪŋ/ là đang thở. breeding là đang sinh sản."),
      ],
      read: [
        { en: "I {th}ink <th>at is my bro<th>er.", vi: "Tôi nghĩ đó là anh tôi." },
        { en: "{Th}ank you for <th>e {th}ree books.", vi: "Cảm ơn bạn vì ba quyển sách." },
        { en: "My bir{th}day is <th>is mon{th}.", vi: "Sinh nhật tôi trong tháng này." },
        { en: "<Th>e wea<th>er is better in <th>e nor{th}.", vi: "Thời tiết ở miền bắc đẹp hơn." },
      ],
    }],
    [{ t: "review" }],
    [
      { t: "lines", title: "Đọc theo 3 câu này mỗi ngày", intro: "Chỗ gạch liền là /θ/, không rung. Chỗ gạch chấm là /ð/, có rung.", items: [
        { en: "My mo<th>er has {th}irty-{th}ree plants.", vi: "Mẹ tôi có ba mươi ba chậu cây." },
        { en: "<Th>ose coats are {th}ick and warm.", vi: "Những chiếc áo khoác đó dày và ấm." },
        { en: "Bo{th} of <th>em {th}ought about it.", vi: "Cả hai người họ đều đã nghĩ về việc đó." },
      ] },
      { t: "todo", title: "Trước buổi 5", items: ["Đọc 3 câu trên trước gương. Chỗ nào có th cũng phải nhìn thấy đầu lưỡi.", "Đếm to từ thirty tới thirty-nine, mỗi ngày một lần.", "Nghe lại 4 từ ở phần Khởi động. Lần này phải đúng cả 4."] },
    ],
  ]),

  lesson(COURSE, "she-cheap-job", "/ʃ/, /tʃ/, /dʒ/: she, cheap, job", "Sau buổi này bạn phân biệt được ba âm cần chu môi, và không còn lẫn shoes với choose, joke với choke.", [
    [WARM, {
      t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
        hear("k1", "choose", ["shoes", "choose"], 1, "Có tiếng bật ở đầu: choose là chọn.", "a"),
        hear("k2", "wash", ["wash", "watch"], 0, "Hơi ra đều ở cuối: wash là rửa.", "a"),
        hear("k3", "joke", ["choke", "joke"], 1, "Cổ họng rung: joke là câu đùa.", "a"),
        hear("k4", "cheap", ["cheap", "jeep"], 0, "Không rung: cheap là rẻ.", "a"),
      ],
    }],
    [
      { t: "text", title: "Ba âm, một hình môi", body: ["Cả ba âm đều cần chu môi về phía trước. Người Việt hay bỏ qua bước này nên she nghe thành si, cheap nghe thành chíp.", "Khác nhau ở hai điểm: có chặn hơi rồi bật ra không, và cổ họng có rung không."] },
      {
        t: "sounds", items: [
          { ipa: "/ʃ/", name: "Hơi ra đều", mouth: "round", how: "Chu môi và thổi như khi bảo người khác im lặng: suỵt. Kéo dài được bao lâu cũng được.", examples: ["she", "shop", "fish"], spelling: "Hay viết là sh. Có khi là ti, ci, ch: station, special, machine." },
          { ipa: "/tʃ/", name: "Chặn rồi bật", mouth: "round", how: "Chạm đầu lưỡi vào lợi trên để chặn hơi, rồi bật ra thành suỵt thật ngắn. Môi vẫn chu. Cổ họng không rung.", examples: ["cheap", "chair", "watch"], spelling: "Hay viết là ch, tch: chair, kitchen. Có khi là ture: picture." },
          { ipa: "/dʒ/", name: "Chặn, bật và rung", mouth: "round", how: "Làm y như âm giữa nhưng cho cổ họng rung. Đừng đọc thành d hay gi của tiếng Việt.", examples: ["job", "jam", "bridge"], spelling: "Hay viết là j, dge. Có khi là g trước e, i, y: large, giant." },
        ],
      },
      { t: "rules", title: "Tự kiểm tra trong 10 giây", items: [
        { name: "Giơ tay trước miệng", desc: "she: gió nhẹ và đều. cheap: một luồng gió bật mạnh." },
        { name: "Đặt tay lên cổ", desc: "cheap rồi jeep. Chỉ jeep mới rung ngay từ đầu." },
        { name: "Nhìn môi", desc: "Đọc cả ba từ, môi phải chu ra trước. Nếu môi nằm yên là chưa đúng." },
      ] },
    ],
    [
      {
        t: "pairs", title: "Nghe từng cặp rồi đọc", intro: PAIRS, items: [
          [{ en: "shoes", ipa: "/ʃuːz/", vi: "đôi giày" }, { en: "choose", ipa: "/tʃuːz/", vi: "chọn", also: ["chews"] }],
          [{ en: "wash", ipa: "/wɒʃ/", vi: "rửa" }, { en: "watch", ipa: "/wɒtʃ/", vi: "xem; đồng hồ" }],
          [{ en: "ship", ipa: "/ʃɪp/", vi: "con tàu" }, { en: "chip", ipa: "/tʃɪp/", vi: "miếng khoai chiên" }],
          [{ en: "cheap", ipa: "/tʃiːp/", vi: "rẻ" }, { en: "jeep", ipa: "/dʒiːp/", vi: "xe jeep" }],
          [{ en: "choke", ipa: "/tʃəʊk/", vi: "nghẹn" }, { en: "joke", ipa: "/dʒəʊk/", vi: "câu đùa" }],
          [{ en: "rich", ipa: "/rɪtʃ/", vi: "giàu" }, { en: "ridge", ipa: "/rɪdʒ/", vi: "sống núi" }],
        ],
      },
      {
        t: "quiz", title: "Nhìn chữ, đoán âm", intro: "Chú ý các chữ ti, ture, dge, ch, tch, ge. Chọn xong hãy bấm Nghe để kiểm tra.", qs: [
          SH("station", 0, "ti trước on đọc là /ʃ/: /ˈsteɪʃn/."), SH("picture", 1, "ture đọc là /tʃə/: /ˈpɪktʃə/."),
          SH("bridge", 2, "dge đọc là /dʒ/: /brɪdʒ/."), SH("machine", 0, "Từ gốc Pháp, ch đọc là /ʃ/: /məˈʃiːn/."),
          SH("kitchen", 1, "tch đọc là /tʃ/: /ˈkɪtʃɪn/."), SH("large", 2, "g trước e cuối từ: /lɑːdʒ/."),
        ],
      },
    ],
    [{
      t: "test", minutes: 10, intro: TEST, qs: [
        hear("1", "Can you watch the dog?", ["wash", "watch"], 1, "watch /wɒtʃ/ là trông chừng, có tiếng bật ở cuối. wash là tắm rửa."),
        hear("2", "I think he's joking.", ["choking", "joking"], 1, "joking /ˈdʒəʊkɪŋ/ là đang đùa. choking là đang bị nghẹn, nghe nhầm là to chuyện."),
        hear("3", "Look at those ships.", ["ships", "chips"], 0, "ships /ʃɪps/ là những con tàu, hơi ra đều."),
        hear("4", "What is the batch number?", ["badge", "batch"], 1, "batch /bætʃ/ là lô hàng, cuối từ không rung. badge /bædʒ/ là huy hiệu."),
        hear("5", "Can you cash it?", ["cash", "catch"], 0, "cash it /kæʃ/ là đổi nó ra tiền mặt. catch it là bắt lấy nó."),
        hear("6", "That was a cheap car.", ["cheap", "jeep"], 0, "cheap /tʃiːp/ là rẻ, không rung ở đầu từ."),
      ],
      read: [
        { en: "{Sh}e bought a <ch>eap [j]acket.", vi: "Cô ấy mua một chiếc áo khoác rẻ." },
        { en: "The <ch>ildren wat<ch>ed a fi{sh}ing {sh}ow.", vi: "Bọn trẻ xem chương trình câu cá." },
        { en: "[J]ohn <ch>an[g]ed his [j]ob in [J]une.", vi: "John đổi việc hồi tháng Sáu." },
        { en: "{Sh}e is wa{sh}ing di{sh}es in the ki<tch>en.", vi: "Cô ấy đang rửa bát trong bếp." },
      ],
    }],
    [{ t: "review" }],
    [
      { t: "lines", title: "Đọc theo 3 câu này mỗi ngày", intro: "Gạch liền là /ʃ/, gạch chấm là /tʃ/, gạch sóng là /dʒ/. Chỗ nào cũng phải chu môi.", items: [
        { en: "Whi<ch> {sh}oes did you <ch>oose?", vi: "Bạn đã chọn đôi giày nào?" },
        { en: "I would like oran[ge] [j]uice and fre{sh} fi{sh}.", vi: "Tôi muốn nước cam và cá tươi." },
        { en: "The tea<ch>er {sh}owed us an old bri[dge].", vi: "Thầy cô chỉ cho chúng tôi một cây cầu cổ." },
      ] },
      { t: "todo", title: "Trước khi sang module 2", items: ["Đọc 3 câu trên trước gương, nhìn môi chu ra.", "Làm lại bài có chấm của các buổi 2 đến 5. Phần nghe đúng 5/6 trở lên là bạn sẵn sàng.", "Chọn âm bạn thấy khó nhất trong module và đọc lại các cặp từ của buổi đó mỗi ngày trong một tuần."] },
    ],
  ]),
];
