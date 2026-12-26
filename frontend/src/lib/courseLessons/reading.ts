// IELTS Reading, module 1, buổi 2–4 (buổi 1 ở reading-01.ts)
import { fill, lesson, mc } from "./build";
import type { CourseLesson } from "./types";

const COURSE = "ielts-reading";

export const READING: CourseLesson[] = [
  lesson(COURSE, "quet-tim-chi-tiet", "Quét tìm chi tiết", "Sau buổi này bạn tìm được con số, tên riêng, mốc thời gian trong bài mà không đọc lại từ đầu.", [
    [
      {
        t: "quiz", title: "Tìm nhanh trong bảng giới thiệu", intro: "Đọc câu hỏi trước, rồi mới nhìn vào đoạn văn. Đừng đọc cả đoạn.",
        passage: { title: "City Science Museum", paras: [{ text: "The museum opens at 9.30 from Tuesday to Sunday and closes at 5.00. On Thursdays it stays open until 8.00 in the evening. Adult tickets cost £12 and students pay £7. Children under six enter free. The star show lasts 35 minutes and starts at 11.00, 1.00 and 3.00. The café on the second floor serves hot food until 2.30." }] },
        qs: [
          mc("k1", "Bảo tàng mở cửa muộn vào thứ mấy?", ["Tuesday", "Thursday", "Sunday"], 1, "Bạn tìm tên ngày viết hoa: On Thursdays it stays open until 8.00."),
          fill("k2", "Vé học sinh, sinh viên giá bao nhiêu bảng?", ["7", "£7", "seven"], "Mắt dò ký hiệu £, có 2 chỗ. Chỗ đứng cạnh students là £7."),
          fill("k3", "Buổi chiếu sao dài bao nhiêu phút?", ["35", "35 minutes", "thirty-five"], "Dò chữ minutes, chỉ có một chỗ: lasts 35 minutes."),
        ],
      },
    ],
    [
      { t: "text", title: "Quét khác đọc lướt ở đâu", body: ["**Đọc lướt là đọc nhanh cả đoạn để nắm ý chính**. **Quét là bạn đã biết mình tìm gì**, rồi đưa mắt chạy qua chữ cho tới khi gặp nó, giống như tìm tên mình trong danh sách lớp.", "Muốn quét nhanh, bạn cần **một từ dễ nhìn thấy từ xa**. Chọn đúng từ đó là xong một nửa."] },
      {
        t: "rules", title: "Từ nào dễ dò", items: [
          { name: "Con số, năm, giá tiền", desc: "Khác hẳn chữ thường nên mắt bắt được ngay. Nhưng **số cũng có thể viết bằng chữ**: four years." },
          { name: "Tên người, tên nơi chốn", desc: "Viết hoa và **gần như không bao giờ bị thay bằng từ khác**." },
          { name: "Danh từ riêng của chủ đề", desc: "Những từ như glass, volcano, piano khó thay, nên **thường giữ nguyên**." },
          { name: "Động từ, tính từ thông dụng", desc: "**Đừng dò những từ này**. Đề hỏi begin, bài viết start. Đề hỏi large, bài viết huge." },
        ],
      },
      {
        t: "rules", title: "Bốn bước cho mỗi câu", items: [
          { name: "1. Gạch từ dễ dò", desc: "Trong câu hỏi, chọn 1 hoặc 2 từ theo bảng trên." },
          { name: "2. Đoán loại đáp án", desc: "**Chỗ trống cần số, tên người hay một đồ vật?** Biết trước thì dừng mắt đúng chỗ." },
          { name: "3. Đưa mắt chạy", desc: "Không đọc từng câu. Gặp từ cần tìm thì dừng." },
          { name: "4. Đọc kỹ câu đó và câu bên cạnh", desc: "Đáp án thường nằm ngay trong 2 câu này." },
        ],
      },
      {
        t: "demo", title: "In what year did the lighthouse get electric light?",
        sentences: [
          { text: "The lighthouse on Gull Island was built in 1834.", keep: false },
          { text: "For many years it burned oil, and two keepers lived there all year.", keep: false },
          { text: "Electric light arrived in 1926, and one keeper was sent home.", keep: true },
          { text: "In 1988 a computer took over the work, and the last keeper left.", keep: false },
        ],
        note: "Có 3 con số năm nên chỉ dò số là chưa đủ. Dò thêm electric thì chỉ còn 1 câu: 1926. Chữ get trong câu hỏi đã đổi thành arrived.",
      },
    ],
    [
      {
        t: "quiz", title: "Nên dò từ nào?", qs: [
          mc("t1", "How many people visited the garden in 2019?", ["people", "visited", "2019"], 2, "Con số nổi bật nhất. People và visited có thể đổi thành tourists, came."),
          mc("t2", "What did Dr Nguyen find under the floor?", ["find", "Dr Nguyen", "under"], 1, "Tên riêng viết hoa và không bị thay. Find dễ đổi thành discovered."),
          mc("t3", "What problem did the piano maker have at first?", ["piano", "problem", "at first"], 0, "Piano khó có từ khác thay. Problem có thể thành difficulty, at first có thể thành in the beginning."),
        ],
      },
      {
        t: "quiz", title: "Tìm 5 chi tiết trong 3 đoạn", intro: "Thử làm trong 4 phút. Chép đúng chữ trong bài, tối đa 2 từ hoặc 1 con số.",
        passage: {
          title: "A railway across the mountains", paras: [
            { label: "A", text: "The Highland Line runs for 264 kilometres between the port of Marlo and the town of Easton. Engineers began work in 1897, but heavy snow and a lack of money stopped them twice. The first passenger train finally crossed the mountains in May 1908." },
            { label: "B", text: "The hardest part of the job was the Corran Tunnel. It is only 1.8 kilometres long, but it took four years to dig. Around 600 people worked there, and many of them came from Italy." },
            { label: "C", text: "Today the line carries about 90,000 passengers a year. Most are tourists who want to see Lake Orrin from the window. The journey takes five and a half hours, and the best views are on the left side if you travel from Marlo." },
          ],
        },
        qs: [
          fill("s1", "The railway is ___ kilometres long.", ["264"], "Đoạn A có 264 kilometres, đoạn B có 1.8 kilometres. 1.8 là độ dài đường hầm."),
          fill("s2", "The first passengers crossed the mountains in the year ___.", ["1908"], "1897 là năm khởi công. First passenger train đi cùng 1908."),
          fill("s3", "Workers needed ___ years to dig the tunnel.", ["four", "4"], "Dò Tunnel. Số ở đây viết bằng chữ: four years."),
          fill("s4", "Many of the tunnel workers were from ___.", ["Italy"], "Đang cần tên một nơi, nên dò chữ viết hoa: many of them came from Italy."),
          fill("s5", "People who start in Marlo should sit on the ___ side.", ["left"], "Dò Marlo. Có ở đoạn A và đoạn C, đoạn C mới nói về chỗ ngắm cảnh: on the left side."),
        ],
      },
    ],
    [
      {
        t: "test", minutes: 10,
        intro: "1 bài đọc, 8 câu, 10 phút. Câu 1–6: điền tối đa 2 từ hoặc 1 con số lấy từ bài. Câu 7–8: chọn đáp án. Câu hỏi điền đi theo thứ tự của bài.",
        passage: {
          title: "The woman who drew the sea floor", paras: [
            { label: "A", text: "In 1948 Marie Tharp took a job at a research laboratory in New York. She had degrees in geology and mathematics, but her first duties were small ones: she checked numbers and made drawings for the men in the team." },
            { label: "B", text: "Soon she began to work with Bruce Heezen, who was collecting information about the depth of the Atlantic Ocean. Ships sent sound down to the sea floor and measured how long it took to come back. In those days women were not allowed on the research ships, so Heezen sailed and Tharp stayed in the office with his results." },
            { label: "C", text: "She turned thousands of these numbers into drawings by hand. In 1952 she noticed something strange. A deep valley ran along the middle of the underwater mountains. It suggested that the sea floor was slowly pulling apart. Heezen did not believe her at first." },
            { label: "D", text: "The answer came from earthquakes. Another worker in the same laboratory was marking the places where earthquakes happened under the ocean. When the two maps were put together, the earthquakes lined up with Tharp's valley. Heezen changed his mind." },
            { label: "E", text: "Their map of the North Atlantic appeared in 1957. Twenty years later they finished a map of all the oceans, painted by the Austrian artist Heinrich Berann. Many people have seen it on classroom walls without knowing Tharp's name. She died in 2006, after receiving several awards late in life." },
          ],
        },
        qs: [
          fill("1", "Tharp started work at a laboratory in New York in the year ___.", ["1948"], "Dò tên New York, bạn tới câu đầu đoạn A: “In 1948 Marie Tharp took a job at a research laboratory in New York”. Đề đổi took a job thành started work, nghĩa như nhau.\nCác năm 1952, 1957 và 2006 gắn với chuyện khác: phát hiện thung lũng, in bản đồ, bà mất.", { evidence: "In 1948 Marie Tharp took a job at a research laboratory in New York." }),
          fill("2", "She had studied geology and ___.", ["mathematics"], "Dò chữ geology, bạn thấy “degrees in geology and mathematics” (bằng địa chất và toán). Đề đổi had degrees in thành had studied. Từ còn lại sau and là mathematics.\nViết maths là chưa chép đúng chữ trong bài, hãy giữ nguyên mathematics.", { evidence: "She had degrees in geology and mathematics" }),
          fill("3", "The ships measured the depth of the ocean by using ___.", ["sound"], "Đoạn B: “Ships sent sound down to the sea floor and measured how long it took to come back”. Tàu gửi âm thanh xuống đáy, đo thời gian dội lại để biết độ sâu. Sau by using cần thứ được dùng, tức sound.", { evidence: "Ships sent sound down to the sea floor and measured how long it took to come back." }),
          fill("4", "Women could not travel on the ___.", ["research ships", "ships"], "Đoạn B: “women were not allowed on the research ships” (phụ nữ không được lên tàu nghiên cứu). Đề đổi were not allowed thành could not.\nNhớ chữ s: bài viết ships, số nhiều.", { evidence: "In those days women were not allowed on the research ships" }),
          fill("5", "Tharp noticed a deep ___ in the middle of the underwater mountains.", ["valley"], "Dò cụm underwater mountains ở đoạn C: “A deep valley ran along the middle of the underwater mountains”. Deep đã có sẵn trong đề, từ đứng ngay sau nó là valley (thung lũng).", { evidence: "A deep valley ran along the middle of the underwater mountains." }),
          fill("6", "Information about ___ showed that Tharp was right.", ["earthquakes"], "Câu này không có từ nào dễ dò, nên dựa vào thứ tự: câu trước ở đoạn C, câu này phải ở sau đó. Đầu đoạn D: “The answer came from earthquakes”. Các điểm động đất trùng với thung lũng của Tharp, nên chứng minh bà đúng.\nCần số nhiều: earthquakes.", { evidence: "the earthquakes lined up with Tharp's valley" }),
          mc("7", "When was the map of all the oceans finished?", ["1952", "1957", "1977", "2006"], 2, "Bài không viết thẳng năm này, bạn phải cộng: bản đồ Bắc Đại Tây Dương ra năm 1957, “Twenty years later” (20 năm sau) mới xong bản đồ mọi đại dương. 1957 + 20 = 1977.\n1957: là bản đồ của riêng Bắc Đại Tây Dương.\n1952: là lúc bà thấy thung lũng.\n2006: là năm bà mất.", { evidence: "Twenty years later they finished a map of all the oceans" }),
          mc("8", "Who did not believe Tharp at first?", ["Bruce Heezen", "Heinrich Berann", "The worker who studied earthquakes"], 0, "Đoạn C viết “Heezen did not believe her at first” (lúc đầu Heezen không tin bà).\nHeinrich Berann: là họa sĩ vẽ bản đồ, bài không nói ông nghĩ gì.\nThe worker who studied earthquakes: bản đồ của người này lại giúp chứng minh Tharp đúng.", { evidence: "Heezen did not believe her at first." }),
        ],
      },
    ],
    [
      { t: "review" },
      {
        t: "words", title: "Từ nên nhớ trong bài", items: [
          { en: "laboratory", ipa: "/ləˈbɒrətri/", vi: "phòng thí nghiệm", ex: "She took a job at a research laboratory." },
          { en: "duty", ipa: "/ˈdjuːti/", vi: "nhiệm vụ", ex: "Her first duties were small ones." },
          { en: "depth", ipa: "/depθ/", vi: "độ sâu", ex: "They measured the depth of the ocean." },
          { en: "measure", ipa: "/ˈmeʒə/", vi: "đo", ex: "They measured how long it took." },
          { en: "valley", ipa: "/ˈvæli/", vi: "thung lũng", ex: "A deep valley ran along the middle." },
          { en: "earthquake", ipa: "/ˈɜːθkweɪk/", vi: "động đất", ex: "Earthquakes happened under the ocean." },
          { en: "notice", ipa: "/ˈnəʊtɪs/", vi: "nhận thấy", ex: "She noticed something strange." },
          { en: "award", ipa: "/əˈwɔːd/", vi: "giải thưởng", ex: "She received several awards." },
        ],
      },
    ],
    [{ t: "todo", title: "Làm thêm trước buổi 3", items: ["Mở một trang tiếng Anh có nhiều số liệu, ví dụ trang giới thiệu một bảo tàng hoặc một thành phố.", "Tự đặt 5 câu hỏi về năm, giá tiền, tên người. Hôm sau quay lại tìm đáp án và bấm giờ.", "Mục tiêu: dưới 20 giây cho mỗi chi tiết."] }],
  ]),

  lesson(COURSE, "doan-nghia-tu", "Đoán nghĩa từ theo ngữ cảnh", "Sau buổi này bạn gặp từ lạ mà không dừng lại, vì đoán được nghĩa đủ dùng từ những chữ xung quanh.", [
    [
      {
        t: "quiz", title: "Ba từ này không có thật", intro: "Từ in trong ngoặc kép là từ bịa. Bạn vẫn đoán được nghĩa, thử xem.",
        qs: [
          mc("k1", "I was so “drobby” that I drank three glasses of water.", ["buồn ngủ", "khát", "no"], 1, "Uống ba cốc nước là kết quả. Khát mới dẫn tới kết quả đó."),
          mc("k2", "The box was too “mannel” to lift, so we left it there.", ["nặng", "đẹp", "rẻ"], 0, "Không nhấc nổi nên để lại, vậy là nặng."),
          mc("k3", "She “tilped” the window because a cold wind was coming in.", ["mở", "lau", "đóng"], 2, "Gió lạnh thổi vào nên cô ấy đóng cửa sổ."),
        ],
      },
    ],
    [
      { t: "text", title: "Bạn không cần biết hết từ", body: ["Bài Reading luôn có từ khó, kể cả với người bản xứ. Đề không kiểm tra bạn thuộc bao nhiêu từ, mà xem bạn có **hiểu bài khi thiếu vài từ** hay không.", "Trước hết hãy hỏi: **từ này có cần cho câu hỏi không?** Nếu không, đọc tiếp. Nếu cần, tìm một trong năm manh mối dưới đây."] },
      {
        t: "rules", title: "Năm loại manh mối", items: [
          { name: "Giải thích ngay cạnh", desc: "Sau **that is, called, or**, hoặc giữa hai dấu phẩy: a dam, that is, a wall across a river." },
          { name: "Ví dụ", desc: "Sau **such as, for example**: citrus fruits, such as lemons and oranges." },
          { name: "Ý ngược lại", desc: "Sau **but, unlike, however**: Unlike his timid sister, Tom is not afraid of anyone." },
          { name: "Nguyên nhân và kết quả", desc: "Sau **so, because, so … that**: The road was so slippery that three cars crashed." },
          { name: "Các mảnh của từ", desc: "**un- và -less là không, re- là làm lại, over- là quá mức**, -er thường là người hoặc máy." },
        ],
      },
      {
        t: "demo", title: "Reticent nghĩa là gì?",
        sentences: [
          { text: "Ana is a reticent person.", keep: false },
          { text: "Unlike her talkative brother, she lets other people speak first.", keep: true },
          { text: "Last year she started a new job in Hue.", keep: false },
          { text: "At meetings she only says a few words, even when she has good ideas.", keep: true },
        ],
        note: "Unlike cho biết Ana ngược với người anh nói nhiều. Câu cuối thêm bằng chứng: chỉ nói vài từ. Vậy reticent là ít nói, kín đáo. Đoán được tới đó là đủ làm bài.",
      },
    ],
    [
      {
        t: "quiz", title: "Đoán nghĩa và tìm manh mối", qs: [
          mc("g1", "The soil was so arid that nothing could grow there. (arid)", ["màu mỡ", "khô cằn", "ẩm ướt"], 1, "So … that: không cây nào mọc được là kết quả của đất khô cằn."),
          mc("g2", "Nocturnal animals, such as owls and bats, look for food after dark. (nocturnal)", ["hoạt động ban đêm", "biết bay", "ăn thịt"], 0, "After dark là sau khi trời tối. Cú và dơi biết bay, nhưng câu này nói về thời gian."),
          mc("g3", "The old bridge was fragile, but the new one is very strong. (fragile)", ["dài", "đắt", "yếu, dễ hỏng"], 2, "But báo ý ngược với very strong."),
          mc("g4", "Factories discarded the plastic, and much of it ended up in the river. (discarded)", ["tái chế", "vứt bỏ", "mua"], 1, "Nhựa trôi ra sông vì nhà máy vứt nó đi."),
          mc("g5", "The medicine alleviated her pain, so she could finally sleep. (alleviated)", ["làm giảm", "gây ra", "che giấu"], 0, "So she could sleep: bớt đau nên ngủ được."),
        ],
      },
      {
        t: "quiz", title: "Ghép các mảnh của từ", qs: [
          mc("m1", "overcrowded", ["quá đông", "vắng người", "ở trên cao"], 0, "over- là quá mức, crowd là đám đông."),
          mc("m2", "unpredictable", ["đã đoán đúng", "không đoán trước được", "nói lại lần nữa"], 1, "un- là không, predict là đoán trước, -able là có thể."),
          mc("m3", "rebuild", ["xây lại", "phá bỏ", "xây trước"], 0, "re- là làm lại, build là xây."),
        ],
      },
    ],
    [
      {
        t: "test", minutes: 10,
        intro: "1 bài đọc, 8 câu, 10 phút. Mỗi câu hỏi nghĩa của một từ hoặc cụm từ trong bài. Đừng tra từ điển, hãy tìm manh mối trong câu đó và câu bên cạnh.",
        passage: {
          title: "What wasps taught us about paper", paras: [
            { label: "A", text: "For hundreds of years, Europeans made paper from rags, that is, old pieces of cotton and linen cloth. People called rag collectors walked from door to door to gather them." },
            { label: "B", text: "By the 1700s more people could read, and printers needed far more paper than before. Rags became scarce. Prices rose, and some paper mills had to close because they could not find enough material." },
            { label: "C", text: "In 1719 a French scientist, René de Réaumur, wrote about wasps. He had watched these insects and seen that they scraped tiny pieces of wood from trees and fences. They chewed the wood until it was soft and moist, and then spread it in thin layers to build their nests. When it dried, the nest looked and felt like paper." },
            { label: "D", text: "Réaumur suggested that people could make paper from wood too, but he never produced any himself. His idea was neglected for more than a hundred years. In the 1840s two inventors, one in Germany and one in Canada, separately found ways to turn wood into pulp, a wet mass that can be pressed into sheets." },
            { label: "E", text: "Wood was abundant, so paper soon became cheap. Newspapers and school books, once a luxury, were now within the reach of ordinary families." },
          ],
        },
        qs: [
          mc("1", "rags (đoạn A)", ["old pieces of cloth", "sheets of paper", "people who sell things"], 0, "Ngay sau rags có “that is” (tức là), báo lời giải thích: “old pieces of cotton and linen cloth” (những mảnh vải cũ).\nsheets of paper: giấy là thứ làm ra từ rags, không phải rags.\npeople who sell things: người đi thu gom gọi là rag collectors.", { evidence: "Europeans made paper from rags, that is, old pieces of cotton and linen cloth." }),
          mc("2", "scarce (đoạn B)", ["dirty", "hard to find", "old-fashioned"], 1, "Nhìn kết quả ở câu sau: giá tăng, nhà máy đóng cửa vì “could not find enough material” (không tìm đủ nguyên liệu). Vậy scarce là khan hiếm, khó tìm.\ndirty và old-fashioned: vải bẩn hay lỗi thời không làm giá tăng.", { evidence: "they could not find enough material" }),
          mc("3", "scraped (đoạn C)", ["cut down whole trees", "painted the surface", "removed small bits from the surface"], 2, "Ong “scraped tiny pieces of wood from trees and fences”: lấy đi những mẩu gỗ tí hon từ bề mặt. Chữ tiny pieces là manh mối.\ncut down whole trees: con ong không chặt nổi cả cây, và tiny pieces nói ngược lại.\npainted the surface: sơn là thêm vào, còn from cho thấy lấy ra.", { evidence: "they scraped tiny pieces of wood from trees and fences" }),
          mc("4", "moist (đoạn C)", ["slightly wet", "very hard", "dark in colour"], 0, "Moist đi cặp với soft (mềm), và sau đó bài viết “When it dried” (khi nó khô). Cái gì khô lại thì trước đó phải ướt.\nvery hard: trái với soft.\ndark in colour: đoạn không nói về màu.", { evidence: "They chewed the wood until it was soft and moist" }),
          mc("5", "neglected (đoạn D)", ["given no attention", "used everywhere", "kept secret"], 0, "Ý tưởng bị neglected hơn một trăm năm, tới thập niên 1840 mới có người làm. Tức là không ai để ý tới nó.\nused everywhere: ngược lại, chưa ai dùng.\nkept secret: Réaumur đã viết ra cho mọi người đọc, nên không phải bí mật.", { evidence: "His idea was neglected for more than a hundred years." }),
          mc("6", "pulp (đoạn D)", ["a kind of machine", "a soft wet material", "a dry sheet of wood"], 1, "Nghĩa nằm ngay sau dấu phẩy: “pulp, a wet mass that can be pressed into sheets” (một khối ướt ép được thành tờ).\na kind of machine: pulp là thứ làm từ gỗ, không phải máy.\na dry sheet of wood: bài nói wet, và tờ giấy là bước sau.", { evidence: "pulp, a wet mass that can be pressed into sheets" }),
          mc("7", "abundant (đoạn E)", ["existing in large amounts", "expensive to cut", "difficult to carry"], 0, "Abundant đứng trước “so paper soon became cheap” (nên giấy nhanh chóng rẻ). Giấy rẻ được là vì gỗ có rất nhiều.\nexpensive to cut và difficult to carry: nếu vậy giấy phải đắt lên, ngược với chữ so.", { evidence: "Wood was abundant, so paper soon became cheap." }),
          mc("8", "within the reach of (đoạn E)", ["on a high shelf for", "written by", "possible to buy for"], 2, "Trước kia báo và sách là “once a luxury” (từng là thứ xa xỉ), nay thì ngược lại: gia đình bình thường mua được.\non a high shelf for: đây là nghĩa đen của reach (với tới), không hợp với luxury.\nwritten by: gia đình đọc sách, không viết sách.", { evidence: "were now within the reach of ordinary families" }),
        ],
      },
    ],
    [
      { t: "review" },
      {
        t: "words", title: "Từ nên nhớ trong bài", items: [
          { en: "gather", ipa: "/ˈɡæðə/", vi: "gom, thu nhặt", ex: "They walked from door to door to gather rags." },
          { en: "scarce", ipa: "/skeəs/", vi: "khan hiếm", ex: "Rags became scarce." },
          { en: "insect", ipa: "/ˈɪnsekt/", vi: "côn trùng", ex: "He watched these insects." },
          { en: "layer", ipa: "/ˈleɪə/", vi: "lớp", ex: "They spread it in thin layers." },
          { en: "neglect", ipa: "/nɪˈɡlekt/", vi: "bỏ mặc, không để ý", ex: "His idea was neglected." },
          { en: "abundant", ipa: "/əˈbʌndənt/", vi: "dồi dào", ex: "Wood was abundant." },
          { en: "luxury", ipa: "/ˈlʌkʃəri/", vi: "thứ xa xỉ", ex: "Books were once a luxury." },
          { en: "ordinary", ipa: "/ˈɔːdnri/", vi: "bình thường", ex: "Ordinary families could buy books." },
        ],
      },
    ],
    [{ t: "todo", title: "Làm thêm trước buổi 4", items: ["Đọc một bài tiếng Anh ngắn và gạch 5 từ lạ.", "Với mỗi từ, ghi nghĩa bạn đoán và loại manh mối đã dùng.", "Đoán xong cả 5 từ mới tra từ điển. Đúng ý chính là được, không cần trùng từng chữ."] }],
  ]),

  lesson(COURSE, "cau-dai-chu-ngu-dong-tu", "Câu dài: tìm chủ ngữ và động từ chính", "Sau buổi này bạn gỡ được một câu ba dòng thành một câu ngắn chỉ có ai, làm gì.", [
    [
      {
        t: "quiz", title: "Ai làm việc này?", qs: [
          mc("k1", "The man who lives next to my parents and their three dogs is a pilot. Ai là phi công?", ["bố mẹ tôi", "người đàn ông", "chủ của ba con chó"], 1, "Từ who tới dogs chỉ mô tả người đàn ông. Bỏ đi còn: The man is a pilot."),
          mc("k2", "The keys to the office near the station are on my desk. Thứ gì ở trên bàn?", ["chìa khóa", "văn phòng", "nhà ga"], 0, "To the office và near the station là phần thêm. The keys are on my desk."),
        ],
      },
    ],
    [
      { t: "text", title: "Câu dài chỉ là câu ngắn mặc thêm áo", body: ["Mỗi câu có một **khung chính: ai hoặc cái gì, và làm gì hoặc thế nào**. Người viết học thuật chèn thêm thông tin vào giữa, nên chủ ngữ và động từ bị đẩy ra xa nhau.", "Bạn chỉ cần tháo từng lớp áo ra, **đọc khung chính**, rồi mới mặc lại."] },
      {
        t: "rules", title: "Tháo ba lớp áo", items: [
          { name: "Cụm bắt đầu bằng giới từ", desc: "of, in, on, with, near, from… The price of houses in small towns has risen: **khung là The price has risen**." },
          { name: "Cụm who, which, that", desc: "Chúng mô tả danh từ đứng ngay trước. **Che lại tới khi gặp động từ thứ hai**." },
          { name: "Phần nằm giữa hai dấu phẩy", desc: "The bridge, built in 1902, is closed: **khung là The bridge is closed**." },
        ],
      },
      { t: "text", title: "Khi chủ ngữ không phải một danh từ", body: ["Chủ ngữ có thể là cả một cụm hành động: Learning to cook saves money. Hoặc cả một mệnh đề: What she said surprised me. Khi câu mở đầu bằng V-ing hoặc What, **hãy đi tìm động từ chính trước**."] },
      {
        t: "demo", title: "Thu gọn một câu ba dòng",
        sentences: [
          { text: "The small wooden boats", keep: true },
          { text: "that fishermen in this village have used for centuries", keep: false },
          { text: "are slowly disappearing", keep: true },
          { text: "because young people prefer faster ones made of plastic.", keep: false },
        ],
        note: "Khung: The small wooden boats are slowly disappearing. Những chiếc thuyền gỗ đang dần biến mất. Nắm được khung rồi, bạn đọc tiếp phần because để biết lý do.",
      },
    ],
    [
      {
        t: "quiz", title: "Tìm chủ ngữ hoặc động từ chính", qs: [
          mc("c1", "The price of houses in small towns has risen. Chủ ngữ chính là gì?", ["The price", "houses", "small towns"], 0, "Has đi với danh từ số ít, nên không thể là houses hay towns."),
          mc("c2", "Students who work at night often miss their morning classes. Động từ chính là gì?", ["work", "miss", "morning"], 1, "Work nằm trong cụm who. Khung: Students miss their classes."),
          mc("c3", "The bridge, built by a French company in 1902, connects the two halves of the city. Động từ chính là gì?", ["built", "company", "connects"], 2, "Built nằm giữa hai dấu phẩy, chỉ mô tả cây cầu."),
          mc("c4", "Learning to cook simple meals helps teenagers save money. Chủ ngữ chính là gì?", ["simple meals", "Learning to cook simple meals", "teenagers"], 1, "Cả cụm V-ing làm chủ ngữ, tính là số ít nên động từ là helps."),
          mc("c5", "What surprised the doctors most was the speed of her recovery. Động từ chính là gì?", ["surprised", "was", "speed"], 1, "What surprised the doctors most là chủ ngữ. Động từ chính là was."),
        ],
      },
      {
        t: "quiz", title: "Bản rút gọn nào đúng?", qs: [
          mc("r1", "Researchers from three universities who followed 2,000 families for ten years found that children who ate dinner with their parents did better at school.", ["Families found better schools.", "Researchers found that children did better.", "Universities followed the researchers."], 1, "Che from three universities và who followed… for ten years. Còn: Researchers found that children did better at school."),
          mc("r2", "Although the first results were disappointing, the team, which had already spent most of its money, decided to continue.", ["The team decided to continue.", "The results decided to continue.", "The team was disappointing."], 0, "Although mở ra ý phụ. Which… nằm giữa hai dấu phẩy. Khung: the team decided to continue."),
        ],
      },
    ],
    [
      {
        t: "test", minutes: 10,
        intro: "1 bài đọc có nhiều câu dài, 8 câu, 10 phút. Gặp câu dài, tìm khung chính trước. Câu 3 và câu 7 điền 1 từ lấy từ bài.",
        passage: {
          title: "A wall made of trees", paras: [
            { label: "A", text: "The Sahara, which is already the largest hot desert in the world, has been growing towards the south. Land in the Sahel, a dry region that stretches across Africa just below the desert, has become harder to farm, and many families who once lived there have moved to the cities." },
            { label: "B", text: "In 2007 the African Union, an organisation that represents the countries of Africa, started a project called the Great Green Wall. The plan that the leaders first agreed on was simple: a line of trees, 8,000 kilometres long and about 15 kilometres wide, would run from Senegal in the west to Djibouti in the east." },
            { label: "C", text: "Planting trees in such a dry place, however, turned out to be difficult. Many of the young trees that workers planted far from villages died because nobody was there to water them." },
            { label: "D", text: "Farmers in Niger, who had little money for new plants, had already found a cheaper answer. Instead of planting, they protected the small trees that grew naturally from old roots in their fields. The trees that they saved gave shade to the crops, kept water in the soil and provided wood that families could sell." },
            { label: "E", text: "The project has therefore changed. What began as a wall of trees is now a collection of many local projects, each of which is designed for the land and the people around it." },
          ],
        },
        qs: [
          mc("1", "According to paragraph A, what has become harder to farm?", ["the Sahara", "land in the Sahel", "land near the cities"], 1, "Bỏ phần giữa hai dấu phẩy, câu còn: “Land in the Sahel … has become harder to farm”. Chủ ngữ là đất ở Sahel.\nthe Sahara: câu trước nói sa mạc này đang lan rộng, không nói khó trồng trọt hơn.\nland near the cities: thành phố chỉ là nơi các gia đình chuyển tới.", { evidence: "Land in the Sahel, a dry region that stretches across Africa just below the desert, has become harder to farm" }),
          mc("2", "Who started the Great Green Wall?", ["farmers in Niger", "the government of Senegal", "the African Union"], 2, "Khung câu ở đoạn B: “the African Union … started a project”. Phần giữa chỉ giải thích tổ chức này là gì.\nthe government of Senegal: Senegal chỉ là điểm bắt đầu của hàng cây.\nfarmers in Niger: họ xuất hiện ở đoạn D, với một cách làm khác.", { evidence: "In 2007 the African Union, an organisation that represents the countries of Africa, started a project called the Great Green Wall." }),
          fill("3", "At first, the leaders wanted to plant one long ___ of trees.", ["line"], "Bài nói kế hoạch là “a line of trees”, dài 8.000 km. Trước chỗ trống là long (dài), sau là of trees, nên cần danh từ line.\nĐừng điền wall: đề hỏi thứ gồm nhiều cây trong kế hoạch lúc đầu, và đoạn B dùng đúng cụm a line of trees.", { evidence: "a line of trees, 8,000 kilometres long" }),
          mc("4", "Why did many of the young trees die?", ["There was nobody to water them.", "Workers planted them too close to villages.", "Animals ate them."], 0, "Đoạn C nói rõ sau because: “nobody was there to water them” (không có ai ở đó để tưới).\n“too close to villages”: ngược hẳn, bài viết far from villages (xa làng).\n“Animals ate them”: bài không nhắc động vật.", { evidence: "died because nobody was there to water them" }),
          mc("5", "Who had little money for new plants?", ["the workers", "farmers in Niger", "families in the cities"], 1, "“Farmers in Niger, who had little money for new plants”: who luôn mô tả danh từ đứng ngay trước nó, ở đây là nông dân Niger.\nthe workers: là người trồng cây ở đoạn C.\nfamilies in the cities: ở đoạn A, không nói họ có ít tiền.", { evidence: "Farmers in Niger, who had little money for new plants" }),
          mc("6", "What did the farmers protect?", ["trees that grew by themselves", "trees from other countries", "crops that needed shade"], 0, "Đoạn D: họ bảo vệ “the small trees that grew naturally from old roots” (cây nhỏ tự mọc từ rễ cũ). Naturally đổi thành by themselves.\ntrees from other countries: bài nói họ không trồng cây mới.\ncrops that needed shade: cây trồng hưởng bóng mát là kết quả, không phải thứ họ bảo vệ.", { evidence: "they protected the small trees that grew naturally from old roots in their fields" }),
          fill("7", "The trees gave ___ to the crops.", ["shade"], "Câu dài nhưng chủ ngữ vẫn là The trees, theo sau là ba động từ gave, kept, provided. Phần đầu: “gave shade to the crops” (cho cây trồng bóng mát), khớp y câu hỏi.\nWater đi với kept, wood đi với provided, nên không điền vào đây.", { evidence: "The trees that they saved gave shade to the crops" }),
          mc("8", "What is the Great Green Wall today?", ["one wall from west to east", "many projects in different places", "a plan that has ended"], 1, "Khung câu: “What began as a wall of trees is now a collection of many local projects”. Sau is là hiện tại: nhiều dự án địa phương.\none wall from west to east: đó là kế hoạch lúc đầu (began as).\na plan that has ended: bài nói dự án đã thay đổi, không nói chấm dứt.", { evidence: "What began as a wall of trees is now a collection of many local projects" }),
        ],
      },
    ],
    [
      { t: "review" },
      {
        t: "words", title: "Từ nên nhớ trong bài", items: [
          { en: "region", ipa: "/ˈriːdʒən/", vi: "vùng", ex: "The Sahel is a dry region." },
          { en: "stretch", ipa: "/stretʃ/", vi: "trải dài", ex: "It stretches across Africa." },
          { en: "represent", ipa: "/ˌreprɪˈzent/", vi: "đại diện", ex: "It represents the countries of Africa." },
          { en: "root", ipa: "/ruːt/", vi: "rễ cây", ex: "Small trees grew from old roots." },
          { en: "shade", ipa: "/ʃeɪd/", vi: "bóng râm", ex: "The trees gave shade to the crops." },
          { en: "crop", ipa: "/krɒp/", vi: "cây trồng, vụ mùa", ex: "Crops need water." },
          { en: "soil", ipa: "/sɔɪl/", vi: "đất trồng", ex: "They kept water in the soil." },
          { en: "provide", ipa: "/prəˈvaɪd/", vi: "cung cấp", ex: "The trees provided wood." },
        ],
      },
    ],
    [
      {
        t: "compose", title: "Rút gọn hai câu", intro: "Viết lại chỉ phần khung chính, tối đa 6 từ, rồi so với câu mẫu.",
        items: [
          { cue: "The old theatre in the centre of town, which closed twenty years ago, has become a library.", sample: "The old theatre has become a library.", note: "Bỏ in the centre of town và cụm which." },
          { cue: "Drinking a glass of water before every meal can help people who want to lose weight.", sample: "Drinking water can help people.", note: "Chủ ngữ là cả cụm Drinking a glass of water before every meal." },
        ],
      },
      { t: "todo", title: "Trước khi sang module 2", items: ["Chọn 5 câu dài nhất trong một bài báo tiếng Anh, gạch chân chủ ngữ và động từ chính.", "Làm lại bài có chấm của cả 4 buổi. Đạt 6/8 câu trở lên là bạn sẵn sàng."] },
    ],
  ]),
];
