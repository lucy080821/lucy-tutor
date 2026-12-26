// IELTS Reading, module 6 (Điền từ) và module 7 (Trả lời ngắn và sơ đồ).
import { fill, lesson, mc, passage, rules, todo, words } from "./build";
import type { CourseLesson } from "./types";
import { READING_X as X } from "./reading-extra";

const C = "ielts-reading";
const BANK = ["A  owners", "B  weight", "C  soap", "D  heat", "E  height", "F  speed", "G  paint"];

export const READING_4: CourseLesson[] = [
  lesson(C, "hoan-thanh-cau", "Hoàn thành câu", "Sau buổi này bạn đoán được loại từ cần điền và chép đúng số từ đề cho phép.", [
    [{
      t: "quiz", title: "Chỗ trống cần gì?", qs: [
        mc("k1", "The machine is made of ___.", ["Danh từ chỉ vật liệu", "Động từ", "Trạng từ"], 0, "Sau made of là một chất: steel, wood."),
        mc("k2", "The bird can ___ for three hours.", ["Danh từ", "Động từ nguyên thể", "Tính từ"], 1, "Sau can là động từ nguyên thể."),
        mc("k3", "Đề ghi NO MORE THAN TWO WORDS. Câu trả lời nào bị sai?", ["old stone bridge", "stone bridge", "bridge"], 0, "Ba từ là quá giới hạn, dù ý đúng."),
      ],
    }],
    [
      { t: "text", title: "Hai việc trước khi nhìn vào bài", body: ["Đọc giới hạn số từ trước tiên. Viết thừa một từ là mất điểm, dù đúng ý. Sau đó đọc cả câu có chỗ trống và đoán: cần danh từ, động từ hay tính từ, số ít hay số nhiều, là người, vật hay con số.", "Từ điền phải lấy nguyên từ bài. Không đổi thì, không đổi số ít thành số nhiều."] },
      rules("Dấu hiệu quanh chỗ trống",
        "a, an | Danh từ đếm được số ít. An thì từ bắt đầu bằng nguyên âm.",
        "many, several | Danh từ số nhiều, có -s.",
        "very, more | Tính từ.",
        "to, can, must | Động từ nguyên thể.",
        "by, with, of | Danh từ, hoặc động từ thêm -ing."),
      rules("Kiểm tra sau khi điền",
        "Đếm từ | A đứng trong câu hỏi rồi thì không chép lại. Từ có gạch nối tính là một từ.",
        "Đọc to cả câu | Nghe chướng tai thì xem lại ngữ pháp.",
        "Soát chính tả | Chép từng chữ cái, nhất là từ dài."),
    ],
    [{
      t: "quiz", title: "Đoán rồi điền", intro: "Tối đa 2 từ lấy từ bài.",
      passage: passage("The lift bridge", "The bridge at Danport rises to let ships pass. Two electric motors turn the wheels, but it is the heavy concrete blocks at each end that do most of the work. They balance the road, so little power is needed. In summer the metal expands, and firemen spray the bridge with cold water to stop it from sticking."),
      qs: [
        fill("t1", "The road is balanced by concrete ___.", ["blocks"], "Cần danh từ. Heavy concrete blocks … balance the road."),
        fill("t2", "Because of this, the bridge uses little ___.", ["power"], "Little đi với danh từ không đếm được: little power is needed."),
        fill("t3", "Hot weather makes the ___ of the bridge expand.", ["metal"], "In summer thành hot weather."),
        fill("t4", "The bridge is cooled with ___ from firemen.", ["cold water", "water"], "Spray the bridge with cold water. Hai từ là vừa đủ."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "1 bài, 8 câu điền, tối đa 2 từ lấy từ bài, 10 phút. Câu hỏi theo thứ tự bài.",
      passage: passage("The second life of a bottle",
        "Glass can be melted and shaped again and again without losing its quality. The ingredients of new glass, mainly sand, must be heated to around 1,500 degrees. Broken glass, known in the industry as cullet, melts more easily than these raw materials. As a rule, every ten per cent of cullet added to the mixture saves between two and three per cent of the energy.",
        "The journey begins at the collection point, where bottles are often separated by colour. This matters because the colour stays in the glass: a green bottle cannot become a clear one. At the factory the load passes over a moving belt while workers take out plastic bags and other large objects. Metal caps are removed, and the glass is crushed into small pieces.",
        "The most troublesome guest is the coffee cup. Ceramics look like glass, weigh about the same, and often arrive in the same bin. But they do not melt at the temperature of the furnace. A single piece may leave a small stone in the wall of a new bottle, which can then break when it is filled.",
        "To find these pieces, sorting machines shine light through the falling glass. Glass lets the light through and ceramic blocks it. When the light is blocked, a computer switches on a jet of air that blows the piece out of the stream. All this takes a fraction of a second.",
        "The clean cullet is then mixed with sand and melted. Within a few weeks the bottle may be back on a shelf. Where no bottle factory is close enough, crushed glass is sometimes used in road building, although this saves far less energy."),
      qs: [
        fill("1", "The main ingredient of new glass is ___.", ["sand"], "Mainly sand.", { evidence: "The ingredients of new glass, mainly sand, must be heated to around 1,500 degrees." }),
        fill("2", "Broken glass that is used again is called ___.", ["cullet"], "Known … as cullet thành is called.", { evidence: "Broken glass, known in the industry as cullet, melts more easily than these raw materials." }),
        fill("3", "Bottles are sorted according to ___ because it cannot be removed.", ["colour", "color"], "Separated by colour, the colour stays in the glass.", { evidence: "bottles are often separated by colour" }),
        fill("4", "Workers take out large objects such as plastic ___.", ["bags"], "Plastic đã có trong câu nên chỉ điền bags.", { evidence: "workers take out plastic bags and other large objects" }),
        fill("5", "Ceramics are a problem since they do not ___ in the furnace.", ["melt"], "Sau do not là động từ nguyên thể.", { evidence: "But they do not melt at the temperature of the furnace." }),
        fill("6", "A piece of ceramic can leave a small ___ in a new bottle.", ["stone"], "A small stone in the wall of a new bottle.", { evidence: "A single piece may leave a small stone in the wall of a new bottle" }),
        fill("7", "Unwanted pieces are pushed out by a jet of ___.", ["air"], "Blows the piece out thành pushed out.", { evidence: "a computer switches on a jet of air that blows the piece out of the stream" }),
        fill("8", "In some places crushed glass is used in ___.", ["road building"], "Hai từ, đúng giới hạn.", { evidence: "crushed glass is sometimes used in road building" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "melt | /melt/ | tan chảy | Glass melts in the furnace.",
      "ingredient | /ɪnˈɡriːdiənt/ | thành phần | Sand is the main ingredient.",
      "raw material | /ˌrɔː məˈtɪəriəl/ | nguyên liệu thô | Raw materials are heated.",
      "crush | /krʌʃ/ | nghiền | The glass is crushed.",
      "ceramic | /səˈræmɪk/ | gốm sứ | A ceramic cup does not melt.",
      "remove | /rɪˈmuːv/ | loại bỏ | Metal caps are removed."])],
    todo("Làm thêm trước buổi sau", "Chép 6 câu trong bài, xóa một từ ở mỗi câu. Ghi loại từ cần điền cạnh mỗi chỗ trống.", "Tập đếm: viết 5 cụm danh từ dài 3 từ rồi rút còn 2 từ mà vẫn đủ ý."),
  ]),

  lesson(C, "hoan-thanh-tom-tat", "Hoàn thành đoạn tóm tắt", "Sau buổi này bạn điền được đoạn tóm tắt, cả khi phải lấy từ trong bài lẫn khi chọn từ một danh sách cho sẵn.", [
    [{
      t: "quiz", title: "Hai kiểu đề", qs: [
        mc("k1", "Đề không cho danh sách từ. Bạn lấy từ ở đâu?", ["Tự nghĩ ra", "Chép đúng từ trong bài", "Dịch từ tiếng Việt"], 1, "Phải là từ có trong bài, đúng số từ cho phép."),
        mc("k2", "Đề cho danh sách A–G. Từ trong danh sách thường", ["giống hệt từ trong bài", "là từ cùng nghĩa với từ trong bài", "không liên quan tới bài"], 1, "Vì thế kiểu này kiểm tra vốn từ nhiều hơn."),
      ],
    }],
    [
      { t: "text", title: "Đoạn tóm tắt kể lại một phần của bài", body: ["Đoạn tóm tắt thường chỉ nói về một, hai đoạn trong bài, không phải cả bài. Việc đầu tiên là tìm ra phần đó. Tên của đoạn tóm tắt và câu đầu của nó sẽ chỉ chỗ cho bạn."] },
      rules("Khi phải lấy từ trong bài",
        "1. Khoanh vùng | Tìm nơi bắt đầu và kết thúc.",
        "2. Đoán loại từ | Như buổi trước.",
        "3. Dò theo thứ tự | Các chỗ trống gần như luôn theo thứ tự bài."),
      rules("Khi có danh sách từ",
        "1. Chia danh sách theo loại từ | Danh từ, động từ, tính từ. Mỗi chỗ trống chỉ còn 2, 3 lựa chọn.",
        "2. Thử nghĩa trước | Câu tóm tắt đọc lên phải hợp lý.",
        "3. Đối chiếu với bài | Hợp lý chưa đủ, phải đúng với bài."),
    ],
    [{
      t: "quiz", title: "Tóm tắt có danh sách", intro: "Chọn từ hợp với bài. Danh sách: rare, common, buy, sell, danger, comfort.",
      passage: passage("Ice from the lake", "Before refrigerators, ice was cut from frozen lakes in New England and shipped as far as India. Frederic Tudor lost money at first, for people in hot countries had never seen ice and did not know what to do with it. He gave it away to bars and hospitals. Once customers had tasted a cold drink, he said, they would never go back to a warm one."),
      qs: [
        mc("t1", "In hot countries, ice was ___ before Tudor's ships arrived.", ["rare", "common", "danger"], 0, "Had never seen ice. Danger là danh từ, không hợp ngữ pháp."),
        mc("t2", "Tudor did not ___ his ice to hospitals; he let them have it free.", ["buy", "sell", "comfort"], 1, "Gave it away: cho không, tức không bán."),
        mc("t3", "He believed that customers would get used to the ___ of cold drinks.", ["danger", "sell", "comfort"], 2, "Would never go back to a warm one: họ thích sự dễ chịu này."),
      ],
    }],
    [{
      t: "test", minutes: 11, match: "Hoàn thành tóm tắt bằng từ trong danh sách", intro: "Câu 1–4: hoàn thành tóm tắt bằng từ trong danh sách A–G. Câu 5–8: điền 1 từ lấy từ bài. 11 phút.",
      passage: passage("Eating by the river: how beavers changed a valley",
        "Four hundred years ago there were no beavers left in Britain. They had been hunted for their thick fur, which was made into hats, and for a scented oil used in perfume and medicine. The rivers they had shaped for thousands of years became straighter and faster.",
        "In 2008 a family of beavers appeared on the River Otter in Devon. Nobody knows who released them. The government first planned to catch them, but local people objected, and in 2015 a five-year trial began under the care of a wildlife trust and a university.",
        "Beavers are not strong swimmers against a fast current, and they feel unsafe in shallow water. So they build. A dam of branches and mud holds back the stream and makes a deep pond, in which they can hide the entrance to their home. The researchers counted these dams and measured the water above and below them.",
        "What they found pleased the villages downstream. After a storm, water left the beaver ponds slowly instead of arriving all at once, and the highest level of the flood was lower. Mud and farm chemicals sank to the bottom of the ponds, so the river below ran cleaner. There were more fish in the pools and more insects on the banks.",
        "A few people paid a price. Some fields became too wet for potatoes, and several apple trees were cut down in the night. The trust helped by placing pipes through certain dams and wire around trunks. In 2020 the government decided that the beavers could stay."),
      qs: [
        mc("1", "Beavers build dams because they do not like a river's ___", BANK, 5, "Not strong swimmers against a fast current: fast đổi thành speed.", { evidence: "Beavers are not strong swimmers against a fast current" }),
        mc("2", "After storms, the ponds reduce the ___ of the flood", BANK, 4, "The highest level … was lower: mức nước, tức height.", { evidence: "the highest level of the flood was lower" }),
        mc("3", "Some land became useless to its ___", BANK, 0, "Fields too wet for potatoes: người chịu thiệt là chủ đất.", { evidence: "Some fields became too wet for potatoes" }),
        fill("4", "In the past, beaver ___ was used for making hats.", ["fur"], "Thick fur, made into hats.", { evidence: "They had been hunted for their thick fur, which was made into hats" }),
        fill("5", "The trial on the River Otter lasted five ___.", ["years"], "A five-year trial. Sau five cần số nhiều: years.", { evidence: "in 2015 a five-year trial began" }),
        fill("6", "A dam creates a deep ___, where the animals hide the way into their home.", ["pond"], "Makes a deep pond.", { evidence: "A dam of branches and mud holds back the stream and makes a deep pond" }),
        fill("7", "Mud and farm ___ stayed at the bottom, so the river was cleaner.", ["chemicals"], "Farm chemicals sank to the bottom.", { evidence: "Mud and farm chemicals sank to the bottom of the ponds" }),
        fill("8", "To control the water, ___ were put through some of the dams.", ["pipes"], "Placing pipes through certain dams.", { evidence: "The trust helped by placing pipes through certain dams and wire around trunks." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "hunt | /hʌnt/ | săn bắt | Beavers were hunted for fur.",
      "current | /ˈkʌrənt/ | dòng chảy | The current is fast here.",
      "shallow | /ˈʃæləʊ/ | nông | The water is shallow.",
      "dam | /dæm/ | đập | They build a dam.",
      "downstream | /ˌdaʊnˈstriːm/ | phía hạ lưu | The village lies downstream.",
      "object | /əbˈdʒekt/ | phản đối | Local people objected to the plan."])],
    todo("Làm thêm trước buổi sau", "Viết đoạn tóm tắt 50 từ cho một bài báo bạn vừa đọc, rồi xóa 5 từ quan trọng.", "Tìm một từ cùng nghĩa cho mỗi từ đã xóa. Bạn vừa tự làm ra một danh sách từ như đề thi."),
  ]),

  X["dien-tu-khong-trung-chu"],
  X["dien-tu-dung-ngu-phap"],

  lesson(C, "hoan-thanh-ghi-chu", "Hoàn thành ghi chú, tính giờ", "Sau buổi này bạn làm 8 câu ghi chú trong 9 phút nhờ đi theo các đề mục.", [
    [{
      t: "quiz", title: "Đọc ghi chú", intro: "Ghi chú: “Early mines • tools made of ___ • light: burning sticks”", qs: [
        mc("k1", "Chỗ trống cần gì?", ["Một chất liệu", "Một con số", "Một động từ"], 0, "Tools made of: đồng, sắt, đá."),
        mc("k2", "Từ nào trong bài giúp bạn tìm nhanh nhất?", ["early", "tools", "burning sticks"], 1, "Tools là danh từ cụ thể, khó thay. Early có thể đổi thành first, ancient."),
      ],
    }],
    [
      { t: "text", title: "Đề mục là bản đồ", body: ["Ghi chú bỏ bớt mạo từ và động từ to be nên trông cụt. Bù lại, nó có đề mục, và mỗi đề mục ứng với một đoạn trong bài. Hãy ghép đề mục với đoạn trước khi điền."] },
      rules("Cách làm trong 9 phút",
        "1 phút đầu | Đọc hết ghi chú, ghép đề mục với đoạn.",
        "7 phút tiếp | Điền theo thứ tự. Câu nào quá 1 phút thì bỏ qua.",
        "1 phút cuối | Đếm từ, soát chính tả, điền nốt chỗ trống bằng từ hợp lý nhất."),
      rules("Khi ghi chú viết cụt",
        "Tự thêm từ thiếu | Tools made of ___ là The tools were made of ___.",
        "Dấu hai chấm | Sau nó là ví dụ hoặc giải thích.",
        "Dấu mũi tên | Kết quả hoặc bước tiếp theo."),
    ],
    [{
      t: "quiz", title: "Ghép đề mục rồi điền", intro: "Một từ lấy từ bài cho mỗi chỗ trống.",
      passage: passage("The first umbrellas for rain",
        "In ancient Egypt and China, umbrellas gave shade. They were carried by servants and showed that the owner was important.",
        "Jonas Hanway carried one through the rain in London around 1750. Coach drivers shouted at him, since they earned most when it was wet."),
      qs: [
        fill("t1", "Ancient use • protection from sun, sign of being ___", ["important"], "Being là was viết lại: the owner was important."),
        fill("t2", "Ancient use • held by ___", ["servants"], "Carried by đổi thành held by."),
        fill("t3", "London, 1750 • Hanway disliked by coach ___", ["drivers"], "Shouted at him cho thấy họ không ưa."),
      ],
    }],
    [{
      t: "test", minutes: 9, intro: "8 câu ghi chú, tối đa 2 từ hoặc 1 con số lấy từ bài, 9 phút.",
      passage: passage("Salt from the mountain",
        "High above the Austrian village of Hallstatt there is a mine that people have worked for about seven thousand years. It is often described as the oldest salt mine in the world. In the Bronze Age, miners cut long tunnels into the mountain with picks of bronze and carried the salt out in leather bags on their backs.",
        "Salt does more than give flavour. It draws water out of meat and fish, and without water the tiny organisms that cause decay cannot live. Before there were refrigerators, a village that had salt could keep food through the winter, and a village that had none had to buy it. This made Hallstatt rich. Graves near the mine contain gold, amber from the Baltic Sea and glass from the south.",
        "The same power has preserved the mine itself. Wood, rope and leather, which normally rot away, have survived in the dry and salty tunnels. In the early years of this century archaeologists uncovered a wooden staircase. By studying the rings in the timber, they showed that the trees had been cut down more than three thousand years ago. It is the oldest staircase of its kind known in Europe.",
        "Its design is surprisingly modern. The steps were not nailed. They sat in grooves in two long beams and could be turned, so that they stayed level even when the staircase was laid at a different angle. It could also be taken apart, carried to another tunnel and put together again.",
        "Nearly everything we know about the miners comes from what they left behind: a leather glove, a cooking pot, a cap. We do not know their names or their language. But we can say what they had for lunch, because it is still there: a thick stew of beans and barley."),
      qs: [
        fill("1", "Hallstatt mine • in use for about ___ years", ["seven thousand", "7,000", "7000"], "Số viết bằng chữ, bạn viết chữ hay số đều được.", { evidence: "there is a mine that people have worked for about seven thousand years" }),
        fill("2", "Bronze Age miners • salt carried in bags made of ___", ["leather"], "Leather bags thành bags made of leather.", { evidence: "carried the salt out in leather bags on their backs" }),
        fill("3", "Effect of salt • removes ___ from meat and fish", ["water"], "Draws water out thành removes water.", { evidence: "It draws water out of meat and fish" }),
        fill("4", "Wealth • gold, glass and amber found in ___", ["graves"], "Graves near the mine contain gold, amber.", { evidence: "Graves near the mine contain gold, amber from the Baltic Sea and glass from the south." }),
        fill("5", "Staircase • age known from the ___ in the wood", ["rings"], "By studying the rings in the timber. Timber đổi thành wood.", { evidence: "By studying the rings in the timber, they showed that the trees had been cut down more than three thousand years ago." }),
        fill("6", "Staircase • steps placed in ___, no nails used", ["grooves"], "They sat in grooves.", { evidence: "They sat in grooves in two long beams and could be turned" }),
        fill("7", "Staircase • could be moved to a different ___", ["tunnel"], "Carried to another tunnel.", { evidence: "carried to another tunnel and put together again" }),
        fill("8", "Miners' food • stew containing barley and ___", ["beans"], "Beans and barley, câu hỏi đảo thứ tự.", { evidence: "a thick stew of beans and barley" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "mine | /maɪn/ | mỏ | The mine is very old.",
      "preserve | /prɪˈzɜːv/ | bảo quản, giữ lại | Salt preserves food.",
      "decay | /dɪˈkeɪ/ | sự thối rữa | Salt stops decay.",
      "archaeologist | /ˌɑːkiˈɒlədʒɪst/ | nhà khảo cổ | Archaeologists found a staircase.",
      "beam | /biːm/ | thanh dầm | Two long beams held the steps.",
      "survive | /səˈvaɪv/ | còn lại, sống sót | The rope survived in the salt."])],
    todo("Trước khi sang module Trả lời ngắn và sơ đồ", "Đọc một bài lịch sử ngắn rồi viết ghi chú có 3 đề mục, mỗi đề mục 2 dòng.", "Làm lại bài hôm nay sau 3 ngày, mục tiêu 7 phút và không sai chính tả."),
  ]),

  lesson(C, "tra-loi-ngan", "Trả lời ngắn đúng số từ", "Sau buổi này bạn trả lời câu hỏi What, Where, Who, How long bằng vài từ lấy từ bài, không thừa chữ nào.", [
    [{
      t: "quiz", title: "Trả lời bao nhiêu chữ là đủ?", intro: "Bài nói: The ship carried 300 bags of rice. Đề: What did the ship carry? NO MORE THAN TWO WORDS.", qs: [
        mc("k1", "Câu trả lời nào được điểm?", ["It carried rice", "rice", "300 bags of rice"], 1, "Không cần viết thành câu. Hai đáp án kia quá 2 từ."),
        mc("k2", "Câu hỏi How long … ? cần gì?", ["Khoảng thời gian hoặc độ dài", "Một nơi chốn", "Một người"], 0, "Từ để hỏi cho biết loại đáp án."),
      ],
    }],
    [
      { t: "text", title: "Từ để hỏi nói hộ bạn loại đáp án", body: ["Dạng này giống điền từ, chỉ khác là câu hỏi viết đầy đủ. Câu hỏi đi theo thứ tự bài. Bạn không viết câu hoàn chỉnh, chỉ chép phần trả lời."] },
      rules("Từ để hỏi và loại đáp án",
        "What material, what kind | Danh từ chỉ chất, loại.",
        "Who, which group | Người, nhóm người.",
        "How often, how long | Con số kèm đơn vị: twice a day, three weeks.",
        "Where | Tên nơi. Chỉ chép tên, bỏ in, at nếu sợ thừa từ."),
      rules("Ba lỗi mất điểm oan",
        "Quá số từ | Bỏ a, the, about khi cần.",
        "Thiếu đơn vị | Hỏi how long thì three chưa đủ, phải là three weeks.",
        "Đổi từ | Dùng từ của bạn thay vì từ trong bài."),
    ],
    [{
      t: "quiz", title: "Tập trả lời", intro: "Tối đa 2 từ hoặc 1 con số.",
      passage: passage("The ice hotel", "Every November, about a hundred artists travel to a village in the far north of Sweden to build a hotel from river ice. Guests sleep on reindeer skins at minus five degrees. By May the building has melted, and the water returns to the river."),
      qs: [
        fill("t1", "Who builds the hotel each year?", ["artists", "a hundred artists"], "Hỏi who nên cần người. Artists là đủ."),
        fill("t2", "What do guests sleep on?", ["reindeer skins"], "Đúng 2 từ."),
        fill("t3", "In which month is the hotel gone?", ["May", "by May"], "By May the building has melted."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "1 bài, 8 câu hỏi ngắn, 10 phút. Mỗi câu trả lời tối đa 2 từ hoặc 1 con số lấy từ bài.",
      passage: passage("The ditch that built a city",
        "In 1817 the state of New York began to dig a canal from the Hudson River to Lake Erie, a distance of about 363 miles. There was no school of engineering in the country to train the builders. Judges and surveyors led the work and learned as they went along. Laughing newspapers named it “Clinton's Ditch”, after the governor, DeWitt Clinton, who had supported the plan for years.",
        "The first canal was a modest thing, forty feet wide and only four feet deep. The difficulty was the land, for the lake lies far higher than the river. Boats had to be lifted and lowered in locks, stone chambers with a gate at each end, and there were more than eighty of them. Where the canal met a river, it crossed above it on a stone bridge filled with water.",
        "The canal opened in October 1825. Clinton travelled along it to New York City and poured a barrel of lake water into the Atlantic. There was no telephone to announce his departure. Instead, cannons had been placed along the route, each within hearing of the next, and the news travelled by sound.",
        "The effect was immediate. A journey from Buffalo to New York that had taken about three weeks by wagon now took eight days, and the price of moving a ton of goods fell to a small part of what it had been. Farmers in the west could at last sell their wheat in the east. The charges paid by boats covered the cost of construction within nine years.",
        "Railways later took most of the trade, and today the canal is used chiefly by pleasure boats. But the line of towns that grew along its banks can still be seen on any map, and so can the city at its southern end, which became the busiest port in the country."),
      qs: [
        fill("1", "What did newspapers call the canal? Clinton's ___", ["Ditch"], "Tên được đặt để chê.", { evidence: "Laughing newspapers named it “Clinton's Ditch”" }),
        fill("2", "How deep was the first canal? ___", ["four feet", "4 feet"], "Cần cả đơn vị. Forty feet là bề rộng.", { evidence: "forty feet wide and only four feet deep" }),
        fill("3", "What were used to lift and lower the boats? ___", ["locks", "stone chambers"], "Lifted and lowered in locks.", { evidence: "Boats had to be lifted and lowered in locks" }),
        fill("4", "What did Clinton pour into the Atlantic? ___", ["lake water", "water"], "A barrel of lake water. Hai từ là đủ.", { evidence: "poured a barrel of lake water into the Atlantic" }),
        fill("5", "What were used to announce that he had left? ___", ["cannons"], "Cannons had been placed along the route.", { evidence: "Instead, cannons had been placed along the route" }),
        fill("6", "How long did the journey from Buffalo to New York take by canal? ___", ["eight days", "8 days"], "Three weeks là đi bằng xe ngựa.", { evidence: "now took eight days" }),
        fill("7", "What crop could western farmers now sell in the east? ___", ["wheat"], "Sell their wheat in the east.", { evidence: "Farmers in the west could at last sell their wheat in the east." }),
        fill("8", "What mainly uses the canal today? ___", ["pleasure boats", "boats"], "Chiefly đổi thành mainly.", { evidence: "today the canal is used chiefly by pleasure boats" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "canal | /kəˈnæl/ | kênh đào | They dug a long canal.",
      "surveyor | /səˈveɪə/ | người đo đạc đất | Surveyors led the work.",
      "goods | /ɡʊdz/ | hàng hóa | Boats carried goods.",
      "announce | /əˈnaʊns/ | thông báo | They announced the news.",
      "construction | /kənˈstrʌkʃn/ | việc xây dựng | Construction took eight years.",
      "trade | /treɪd/ | buôn bán | Railways took the trade."])],
    todo("Làm thêm trước buổi sau", "Đặt 6 câu hỏi cho bài hôm nay bằng 6 từ để hỏi khác nhau, rồi trả lời mỗi câu không quá 2 từ.", "Xem lại câu sai: do hiểu nhầm, thừa từ, thiếu đơn vị hay chính tả?"),
  ]),

  lesson(C, "bang-va-quy-trinh", "Bảng và quy trình", "Sau buổi này bạn điền được bảng so sánh và chuỗi các bước, dùng hàng, cột và thứ tự để dò cho nhanh.", [
    [{
      t: "quiz", title: "Đọc bảng trước khi điền", intro: "Bảng có 3 cột: Tên trà, Nhiệt độ nước, Thời gian. Hàng “Trà xanh, 80 độ, ___”.", qs: [
        mc("k1", "Chỗ trống cần gì?", ["Một loại trà", "Một khoảng thời gian", "Một nhiệt độ"], 1, "Tên cột cho biết: Thời gian."),
        mc("k2", "Dò từ nào trong bài?", ["green tea", "time", "water"], 0, "Tên hàng là từ dễ dò nhất."),
      ],
    }],
    [
      { t: "text", title: "Hàng, cột và mũi tên", body: ["Bảng cho bạn hai manh mối cho mỗi chỗ trống: tên hàng nói về cái gì, tên cột nói về mặt nào. Quy trình cho bạn thứ tự: bước sau nằm phía dưới bước trước, trừ khi bài kể ngược."] },
      rules("Với bảng",
        "1. Đọc tên cột | Để biết loại đáp án.",
        "2. Đọc các ô đã điền trong cùng cột | Đáp án sẽ cùng kiểu: cùng là danh từ, cùng có đơn vị.",
        "3. Dò tên hàng trong bài | Rồi đọc kỹ quanh đó."),
      rules("Với quy trình",
        "Từ chỉ thứ tự | first, then, next, once, before, after, finally.",
        "Bẫy thứ tự | Before being dried, the beans are washed: rửa trước, phơi sau, dù dried đứng trước trong câu.",
        "Câu bị động | The beans are washed: không cần biết ai rửa."),
    ],
    [{
      t: "quiz", title: "Sắp đúng thứ tự",
      passage: passage("Making paper by hand", "Before the pulp is poured into the tank, the bark is boiled for a day and beaten until it is soft. A frame is then dipped into the tank and lifted out with a thin layer on it. Once the sheet has been pressed, it is brushed onto a warm wall to dry."),
      qs: [
        mc("t1", "Bước đầu tiên là gì?", ["Đổ bột vào bể", "Đun vỏ cây", "Ép tờ giấy"], 1, "Before the pulp is poured: việc đun xảy ra trước."),
        fill("t2", "Bark boiled → beaten → ___ dipped into tank", ["frame", "a frame"], "A frame is then dipped."),
        fill("t3", "Sheet pressed → brushed onto a warm ___", ["wall"], "Once … pressed, it is brushed onto a warm wall."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "Câu 1–5: hoàn thành quy trình. Câu 6–8: hoàn thành bảng. Tối đa 2 từ lấy từ bài, 10 phút.",
      passage: passage("From pod to bar",
        "Cocoa pods grow straight out of the trunk of the tree. Workers cut them down with long knives, taking care not to damage the bark, and open them by hand. Inside, thirty to forty beans lie in a sweet white pulp. At this stage the beans taste bitter and nothing like chocolate.",
        "The flavour begins with decay. Beans and pulp are piled together under banana leaves and left for several days, up to about eight. The pulp turns to liquid and runs away, the pile grows hot, and chemical changes take place inside the beans. Farmers then spread them in the sun for a week or more, turning them often.",
        "At the factory the dry beans are roasted. Heat drives off the smell of vinegar left by the first stage and makes the shells brittle. A machine cracks the shells and a fan blows them away, leaving small pieces called nibs. These are ground until they become a thick paste, because more than half of their weight is fat.",
        "In 1879 the Swiss manufacturer Rodolphe Lindt found that if the paste was stirred for a very long time, it lost its rough feel and melted on the tongue. This step is known as conching. Finally the chocolate is slowly cooled and warmed again under close control, so that the fat sets in a way that gives a shiny surface and a clean snap.",
        "Differences between chocolates come mostly from what is added to the paste. Dark chocolate contains sugar and extra cocoa butter. Milk chocolate has milk powder as well, and tastes softer. White chocolate contains cocoa butter but none of the dark solids, which is why some people say that it is not chocolate at all."),
      qs: [
        fill("1", "Process: pods cut and opened → beans and pulp covered with banana ___ for several days", ["leaves"], "Under banana leaves.", { evidence: "Beans and pulp are piled together under banana leaves and left for several days" }),
        fill("2", "→ beans dried in the ___", ["sun"], "Spread them in the sun.", { evidence: "Farmers then spread them in the sun for a week or more" }),
        fill("3", "→ beans roasted → ___ cracked and blown away", ["shells"], "A machine cracks the shells and a fan blows them away.", { evidence: "A machine cracks the shells and a fan blows them away, leaving small pieces called nibs." }),
        fill("4", "→ nibs ground into a thick ___", ["paste"], "Ground until they become a thick paste.", { evidence: "These are ground until they become a thick paste" }),
        fill("5", "→ long stirring, a step called ___", ["conching"], "Known as conching. Chép đúng chính tả.", { evidence: "This step is known as conching." }),
        fill("6", "Table: Dark chocolate | contains sugar and extra ___", ["cocoa butter"], "Hai từ, dò hàng Dark chocolate.", { evidence: "Dark chocolate contains sugar and extra cocoa butter." }),
        fill("7", "Milk chocolate | also contains ___", ["milk powder"], "As well đổi thành also.", { evidence: "Milk chocolate has milk powder as well" }),
        fill("8", "White chocolate | does not contain dark ___", ["solids"], "None of the dark solids.", { evidence: "White chocolate contains cocoa butter but none of the dark solids" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "bitter | /ˈbɪtə/ | đắng | The beans taste bitter.",
      "pile | /paɪl/ | đống | The pile grows hot.",
      "roast | /rəʊst/ | rang | The beans are roasted.",
      "grind | /ɡraɪnd/ | xay, nghiền | They grind the beans.",
      "stir | /stɜː/ | khuấy | The paste is stirred for hours.",
      "brittle | /ˈbrɪtl/ | giòn | Heat makes the shells brittle."])],
    todo("Làm thêm trước buổi sau", "Tìm công thức nấu ăn bằng tiếng Anh, vẽ lại thành chuỗi mũi tên, mỗi bước không quá 4 từ.", "Làm bảng so sánh 3 loại đồ uống với 3 cột: Name, Made from, Served."),
  ]),

  X["tra-loi-ten-so-nam"],
  X["luu-do-cac-buoc"],

  lesson(C, "ghi-nhan-so-do", "Ghi nhãn sơ đồ, tính giờ", "Sau buổi này bạn ghi được nhãn cho sơ đồ của một thiết bị, dựa vào vị trí và đường đi, trong 9 phút.", [
    [{
      t: "quiz", title: "Từ chỉ vị trí", qs: [
        mc("k1", "The pipe runs through the centre of the tank.", ["Ống nằm bên ngoài bể", "Ống đi xuyên qua giữa bể", "Ống nằm dưới bể"], 1, "Through là xuyên qua, centre là giữa."),
        mc("k2", "A fan sits beneath the filter.", ["Quạt ở trên bộ lọc", "Quạt ở cạnh bộ lọc", "Quạt ở dưới bộ lọc"], 2, "Beneath là dưới."),
      ],
    }],
    [
      { t: "text", title: "Sơ đồ là một đoạn văn được vẽ ra", body: ["Một sơ đồ thường chỉ lấy từ một hoặc hai đoạn trong bài. Tìm tên thiết bị là tìm được đoạn đó. Sau đó đọc chậm và lần theo mô tả, từ đầu vào tới đầu ra.", "Ở đây sơ đồ được viết thành các nhãn theo thứ tự đường đi. Cách làm giống hệt khi có hình."] },
      rules("Từ cần thuộc",
        "Vị trí | above, below, beneath, inside, around, at the top, on either side.",
        "Nối với nhau | is attached to, is connected to, leads to.",
        "Chuyển động | rises, flows, passes through, enters, leaves.",
        "Chất liệu, hình dáng | a steel tower, a curved plate, a narrow tube."),
      rules("Cách làm",
        "1. Đọc các nhãn đã cho | Chúng là mốc để biết bạn đang ở đâu.",
        "2. Tìm đoạn mô tả | Dò tên thiết bị.",
        "3. Vẽ nhanh ra nháp | Vài nét là đủ, bạn sẽ không bị rối."),
    ],
    [{
      t: "quiz", title: "Lần theo mô tả", intro: "Tối đa 2 từ lấy từ bài.",
      passage: passage("A simple water filter", "Dirty water is poured in at the top of the barrel. It passes first through a layer of sand, which catches the largest pieces. Beneath the sand there is charcoal, which removes colour and smell. At the bottom, a cloth stops the charcoal from escaping, and clean water leaves through a tap in the side."),
      qs: [
        fill("t1", "Top layer: ___, catches large pieces", ["sand"], "First through a layer of sand."),
        fill("t2", "Second layer: ___, removes smell", ["charcoal"], "Beneath the sand there is charcoal."),
        fill("t3", "Way out: ___ in the side", ["tap", "a tap"], "Leaves through a tap in the side."),
      ],
    }],
    [{
      t: "test", minutes: 9, intro: "Câu 1–5: ghi nhãn các phần của thiết bị theo đường đi của nhiệt. Câu 6–8: trả lời ngắn. Tối đa 2 từ hoặc 1 con số, 9 phút.",
      passage: passage("A battery full of sand",
        "Wind and sunshine arrive when they like, not when we need them. On a windy night there may be more electricity than anyone can use, and on a still winter morning there may be far too little. Storing it is expensive. Most of the world's stored electricity is kept in a very old way: water is pumped up to a lake and allowed to run down again through a turbine.",
        "Finland is cold and mostly flat, so a young company there chose another path. In 2022 it completed a store in the town of Kankaanpää that holds heat instead of electricity. The material is not lithium or lead. It is ordinary sand, of a kind that builders do not want.",
        "From the outside the store is a tall steel tower. Cheap electricity warms a heater, and a fan blows air across it. The hot air is pushed through pipes that run up and down inside the sand, and the sand around them slowly reaches about 500 degrees. A thick jacket of insulation surrounds the whole tower, so that the heat can stay there for months.",
        "When the town needs warmth, the direction is changed. Cool air is blown through the same pipes and comes out hot. It passes through a heat exchanger, where it warms water without touching it, and the water flows away to houses, offices and the public swimming pool.",
        "The system has a clear limit. Turning the heat back into electricity is possible, but a great deal is lost on the way. In a country where buildings must be heated for more than half the year, this is not a serious fault. In a hot country the same tower would be far less useful, unless a factory next door needed heat all day."),
      qs: [
        fill("1", "Outside of the store: a tall tower made of ___", ["steel"], "A tall steel tower.", { evidence: "From the outside the store is a tall steel tower." }),
        fill("2", "A ___ moves air across the heater", ["fan"], "Blows air đổi thành moves air.", { evidence: "Cheap electricity warms a heater, and a fan blows air across it." }),
        fill("3", "Hot air travels through ___ inside the sand", ["pipes"], "Pushed through pipes.", { evidence: "The hot air is pushed through pipes that run up and down inside the sand" }),
        fill("4", "A layer of ___ around the tower keeps the heat in", ["insulation"], "A thick jacket of insulation surrounds the whole tower.", { evidence: "A thick jacket of insulation surrounds the whole tower, so that the heat can stay there for months." }),
        fill("5", "On the way out, air warms water in a heat ___", ["exchanger"], "Heat đã có sẵn, chỉ điền exchanger.", { evidence: "It passes through a heat exchanger, where it warms water without touching it" }),
        fill("6", "What is pumped up to a lake in the oldest method? ___", ["water"], "Water is pumped up to a lake.", { evidence: "water is pumped up to a lake and allowed to run down again through a turbine" }),
        fill("7", "About how hot does the sand become? ___ degrees", ["500"], "Reaches about 500 degrees.", { evidence: "the sand around them slowly reaches about 500 degrees" }),
        fill("8", "Which public building receives the heat? the swimming ___", ["pool"], "The public swimming pool.", { evidence: "the water flows away to houses, offices and the public swimming pool" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "store | /stɔː/ | tích trữ | It stores heat for months.",
      "tower | /ˈtaʊə/ | tháp | The sand is in a steel tower.",
      "insulation | /ˌɪnsjuˈleɪʃn/ | lớp cách nhiệt | Insulation keeps the heat in.",
      "surround | /səˈraʊnd/ | bao quanh | A thick jacket surrounds it.",
      "flow | /fləʊ/ | chảy | The water flows to the houses.",
      "limit | /ˈlɪmɪt/ | giới hạn | The system has a clear limit."])],
    todo("Trước khi làm đề thi thử", "Vẽ lại sơ đồ của bài hôm nay từ trí nhớ và ghi nhãn bằng tiếng Anh.", "Xem lại các buổi, chọn 2 dạng câu bạn còn sai nhiều và làm lại bài có chấm của hai dạng đó.", "Dành 60 phút không bị làm phiền cho đề thi thử đủ 40 câu."),
  ]),
];
