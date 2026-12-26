// IELTS Writing, phần Task 1: biểu đồ đường, biểu đồ cột/tròn/bảng, quy trình, bản đồ. Đề, số liệu và bài mẫu tự soạn.
import { compose, lesson, mc, model, rules, todo } from "./build";
import type { Block, CourseLesson } from "./types";

const C = "ielts-writing";
export type Essay = Extract<Block, { t: "essay" }>;
const short = (min: number, intro: string, prompt: string, facts: string, sample: string, ...checklist: string[]): Essay => ({ t: "essay", task: "GENERAL", min, intro, prompt, facts, sample, checklist });
const task1 = (intro: string, topic: string, facts: string, sample: string, ...checklist: string[]): Essay => ({
  t: "essay", task: "IELTS_TASK1", min: 150, intro, facts, sample, checklist,
  prompt: `${topic}\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\nWrite at least 150 words.`,
});
/** Buổi viết đủ bài: 20 phút cho bài viết như thi thật, tổng vẫn 40 */
const FULL = [3, 4, 7, 20, 4, 2];
type ChartB = Extract<Block, { t: "chart" }>;
const chart = (kind: ChartB["kind"], title: string, unit: string, max: number, x: string[], ...series: [string, number[]][]): ChartB => ({ t: "chart", kind, title, unit, max, x, series: series.map(([name, values]) => ({ name, values })) });
const facts = (b: ChartB) => `Data (${b.unit || "number"}): ${b.series.map((s) => `${s.name}: ${s.values.map((v, i) => `${v} in ${b.x[i]}`).join(", ")}`).join(". ")}.`;

const COFFEE = chart("line", "Cups of coffee and tea sold per day in one café, 2016–2024", "", 400, ["2016", "2018", "2020", "2022", "2024"], ["Coffee", [180, 240, 120, 290, 360]], ["Tea", [200, 190, 90, 150, 160]]);
const ENERGY = chart("line", "Share of electricity from four sources in one country, 1990–2020", "%", 80, ["1990", "2000", "2010", "2020"], ["Coal", [64, 52, 34, 12]], ["Gas", [18, 26, 36, 38]], ["Wind", [0, 2, 10, 32]], ["Water", [18, 20, 20, 18]]);
const VISIT = chart("line", "Visitors to three attractions in one city, 2012–2024 (thousands)", "", 400, ["2012", "2015", "2018", "2021", "2024"], ["Museum", [320, 300, 260, 110, 210]], ["Zoo", [180, 190, 200, 160, 195]], ["Old market", [60, 120, 210, 150, 340]]);
const LUNCH = chart("bar", "Where workers in two cities eat lunch, 2024", "%", 60, ["At a desk", "Canteen", "Restaurant", "At home"], ["Northport", [48, 22, 18, 12]], ["Eastville", [16, 41, 14, 29]]);
const TIMES = chart("table", "Average minutes per day spent on five activities, by age group", "", 0, ["Reading", "Sport", "Television", "Phone", "Cooking"], ["15–24", [12, 48, 55, 205, 14]], ["25–44", [18, 31, 92, 148, 41]], ["45–64", [29, 26, 140, 86, 58]], ["65+", [52, 34, 215, 40, 66]]);
const SPEND = chart("pie", "How an average family in one country spent its money", "%", 0, ["1985", "2025"], ["Food", [36, 18]], ["Housing", [22, 37]], ["Transport", [16, 15]], ["Other", [26, 30]]);
const INCOME = chart("bar", "Average weekly income of the same families (pounds)", "", 800, ["1985", "2025"], ["Income", [240, 720]]);
const PAPER: Block = { t: "process", title: "How used paper is recycled", steps: ["Used paper is collected from homes", "It is sorted by type", "It is mixed with water to make pulp", "Ink and staples are removed", "The pulp is pressed and dried", "New paper is wound into large rolls"] };
const SILK: Block = { t: "process", title: "How silk is made", steps: ["Silkworm eggs hatch in warm rooms", "The worms eat mulberry leaves for about four weeks", "Each worm spins a cocoon", "The cocoons are placed in hot water", "The threads are unwound and joined", "The silk is dyed", "The silk is woven into cloth"] };
const BEANS: Block = { t: "process", title: "How coffee is produced", steps: ["Ripe cherries are picked by hand", "Machines remove the skin and flesh", "The beans are washed", "They are dried in the sun for one to two weeks", "They are packed in sacks and shipped", "They are roasted", "They are ground", "The coffee is sold in packets"] };
const SALMON: Block = { t: "process", cycle: true, title: "The life cycle of the salmon", steps: ["Eggs are laid in the gravel of a river", "Tiny fish hatch in spring", "Young fish live in the river for one to three years", "They swim to the sea", "They grow into adults in the sea", "Adults return to the river where they were born"] };
const VILLAGE: Block = { t: "map", title: "The village of Stokeford in 1990 and today", panels: [
  { name: "1990", items: [["green", 4, 4, 38, 26, "Farmland"], ["water", 0, 58, 100, 12, "River"], ["road", 48, 0, 5, 58], ["building", 60, 8, 14, 10, "School"], ["building", 60, 36, 12, 8, "Shops"], ["green", 6, 36, 34, 18, "Woods"]] },
  { name: "Today", items: [["building", 4, 4, 38, 26, "Houses"], ["water", 0, 58, 100, 12, "River"], ["road", 48, 0, 5, 70, "Main Road"], ["building", 60, 8, 14, 10, "School"], ["building", 78, 8, 16, 10, "Sports hall"], ["building", 60, 32, 26, 14, "Supermarket"], ["green", 6, 36, 34, 18, "Woods"]] },
] };
const ISLAND: Block = { t: "map", title: "Gull Island before and after a hotel was built", panels: [
  { name: "Before", items: [["water", 0, 0, 100, 70], ["green", 12, 10, 76, 48], ["green", 60, 18, 22, 20, "Trees"], ["green", 20, 44, 40, 10, "Beach"]] },
  { name: "After", items: [["water", 0, 0, 100, 70], ["green", 12, 10, 76, 48], ["green", 68, 18, 14, 20, "Trees"], ["green", 20, 44, 40, 10, "Beach"], ["building", 34, 14, 20, 12, "Hotel"], ["road", 43, 26, 3, 18], ["building", 24, 30, 14, 7, "Huts"], ["road", 58, 56, 4, 12], ["building", 62, 58, 14, 6, "Pier"]] },
] };
const PARK: Block = { t: "map", title: "Linden Park in 2005 and today", panels: [
  { name: "2005", items: [["green", 0, 0, 100, 70], ["road", 47, 40, 5, 30, "Path"], ["water", 30, 16, 38, 22, "Lake"], ["building", 74, 48, 20, 12, "Car park"], ["green", 5, 48, 32, 16, "Rose garden"], ["building", 6, 8, 16, 10, "Café"]] },
  { name: "Today", items: [["green", 0, 0, 100, 70], ["road", 47, 0, 5, 70, "Path"], ["water", 56, 20, 22, 16, "Pond"], ["building", 74, 48, 20, 12, "Playground"], ["green", 5, 48, 32, 16, "Vegetables"], ["building", 24, 6, 18, 12, "Café"], ["building", 6, 28, 32, 12, "Theatre"]] },
] };

export const WRITING_2: CourseLesson[] = [
  lesson(C, "t1-mo-bai-tong-quan", "Mở bài và câu tổng quan", "Sau buổi này bạn viết xong hai đoạn đầu của mọi bài Task 1 trong 5 phút.", [
    [COFFEE, { t: "quiz", title: "Nhìn 30 giây rồi trả lời", qs: [
      mc("k1", "Điều nào là xu hướng chính?", ["Năm 2018 quán bán 240 cốc cà phê.", "Cà phê bán chạy hơn hẳn về cuối, còn trà không lấy lại được mức cũ.", "Cả hai cùng tăng đều."], 1, "Câu đầu là chi tiết. Câu cuối bỏ qua cú giảm năm 2020."),
    ] }],
    [
      { t: "text", title: "Hai đoạn đầu gần như theo công thức", body: ["Đoạn 1 nói lại đề bằng từ của bạn, một câu. Đoạn 2 là tổng quan: **hai điều nổi bật nhất, không có con số**. Làm xong hai đoạn này là bạn đã chắc một phần điểm của tiêu chí Task Achievement."] },
      rules("Đổi cách nói ở mở bài",
        "shows | illustrates, gives information about, compares.",
        "the number of cups sold | how many cups were sold.",
        "from 2016 to 2024 | between 2016 and 2024, over an eight-year period.",
        "Giữ nguyên | Tên riêng, đơn vị, tên mục. **Đừng cố đổi** coffee thành một từ lạ."),
      rules("Tìm hai điều cho tổng quan",
        "Đầu so với cuối | Cái gì cao hơn, thấp hơn lúc bắt đầu.",
        "Vị trí | Mục nào **luôn cao nhất, thấp nhất**, có đổi chỗ không.",
        "Điểm lạ | Một năm tất cả cùng giảm, một mục đi ngược."),
      model("Mẫu cho biểu đồ quán cà phê", "Tổng quan không có số nào.",
        "Mở bài | The line graph illustrates how many cups of coffee and tea were sold each day in one café between 2016 and 2024.",
        "Tổng quan | Overall, coffee became by far the more popular drink, while sales of tea were lower at the end than at the beginning. Both fell sharply in 2020."),
    ],
    [{ t: "quiz", title: "Câu nào dùng được?", qs: [
      mc("c1", "Chọn mở bài tốt nhất.", ["This graph is about coffee and tea.", "The graph gives information about daily sales of coffee and tea in one café over an eight-year period.", "In 2016, 180 cups of coffee were sold."], 1, "Đủ ba thứ: cái gì, ở đâu, khi nào."),
      mc("c2", "Tổng quan nào mắc lỗi?", ["Overall, coffee sales doubled while tea sales fell.", "Overall, people prefer coffee because it is healthier.", "Overall, coffee overtook tea during the period."], 1, "Because it is healthier là lý do tự nghĩ, biểu đồ không nói."),
      mc("c3", "Tổng quan nên đặt ở đâu?", ["Ngay sau mở bài", "Giữa hai thân bài", "Không cần"], 0, "Đặt sớm thì giám khảo thấy ngay, và lỡ hết giờ vẫn đã có."),
    ] }, ENERGY, compose("Viết cho biểu đồ điện", "Nhìn biểu đồ nguồn điện ở trên.",
      "Viết mở bài, dùng compares. | The line graph compares the share of electricity that came from coal, gas, wind and water in one country between 1990 and 2020. | Đủ: đơn vị, 4 nguồn, nơi chốn, thời gian.",
      "Viết một câu tổng quan về than và gió. | Overall, coal lost its position as the main source, while wind power grew from almost nothing to become very important. | Không có con số.",
      "Thêm một câu về gas và water. | Gas rose to become the largest source, whereas the figure for water hardly changed. | whereas nối hai ý trái nhau.")],
    [VISIT, short(60, "Viết hai đoạn đầu cho biểu đồ trên: mở bài và tổng quan, 60 đến 90 từ. Không viết thân bài.", "The graph shows the number of visitors to three attractions in one city from 2012 to 2024. Write ONLY the introduction and the overview.", facts(VISIT),
      "The line graph gives information about how many people visited a museum, a zoo and an old market in one city between 2012 and 2024.\n\nOverall, the old market changed from the least popular of the three places to the most popular one, while the museum lost a large number of its visitors. The figures for the zoo were much more stable. It is also clear that all three attractions had fewer visitors in 2021 than three years earlier.",
      "Mở bài có đủ cái gì, ở đâu, khi nào chưa?", "Tổng quan có nêu ít nhất hai điều nổi bật không?", "Có con số nào lọt vào tổng quan không?", "Có lý do tự nghĩ không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết mở bài và tổng quan cho biểu đồ quán cà phê mà không nhìn mẫu.", "Tìm một biểu đồ trên báo, nói to câu tổng quan của nó."),
  ]),

  lesson(C, "t1-gom-nhom-so-lieu", "Biểu đồ đường: gom nhóm số liệu", "Sau buổi này bạn chia thân bài thành hai đoạn có lý, thay vì kể từng năm.", [
    [ENERGY, { t: "quiz", title: "Chia thế nào cho gọn?", qs: [
      mc("k1", "Bốn đường này nên chia thành hai đoạn thân bài ra sao?", ["Mỗi năm một đoạn", "Than và gió (thay đổi mạnh); gas và nước (tăng nhẹ, đứng yên)", "Mỗi nguồn một câu, viết liền"], 1, "Gom theo cách thay đổi giúp so sánh được."),
    ] }],
    [
      { t: "text", title: "Người đọc không cần mọi con số", body: ["Đề viết selecting: chọn. Một bài 150 từ chỉ chứa được **khoảng 7 đến 9 con số**. Chọn **số đầu, số cuối, đỉnh, đáy và chỗ hai đường cắt nhau**."] },
      rules("Ba cách gom nhóm",
        "Theo hướng | **Nhóm tăng, nhóm giảm**. Dễ nhất, dùng được cho phần lớn đề.",
        "Theo độ lớn | Hai mục cao, hai mục thấp.",
        "Theo thời gian | **Trước và sau một bước ngoặt**, khi mọi đường cùng đổi hướng."),
      rules("Câu gộp hai số liệu",
        "while, whereas | Coal fell to 12%, whereas wind rose to 32%.",
        "from … to … | rose from 18% to 38%.",
        "before + V-ing | peaked at 60% before falling.",
        "overtake | Gas overtook coal in 2010."),
      model("Hai thân bài cho biểu đồ điện", "8 con số cho cả bốn đường.",
        "Thân bài 1 | In 1990, coal produced 64% of all electricity, but its share fell steadily and was only 12% in 2020. Wind power moved in the opposite direction. It produced nothing at first, reached 10% in 2010 and then more than tripled to 32%.",
        "Thân bài 2 | The share of gas doubled from 18% to 36% by 2010, when it overtook coal, and it changed little after that. Water remained stable at around 20% throughout the period."),
    ],
    [{ t: "quiz", title: "Chọn và gộp", qs: [
      mc("c1", "Với biểu đồ điện, con số nào nên bỏ?", ["Than năm 1990", "Nước năm 2000", "Gió năm 2020"], 1, "Nước gần như không đổi, một câu around 20% là đủ."),
      mc("c2", "Coal fell to 12%, ___ wind rose to 32%.", ["whereas", "because", "so"], 0, "Hai xu hướng trái nhau."),
      mc("c3", "The figure peaked at 60% before ___ to 45%.", ["fell", "falling", "fall"], 1, "Sau before khi cùng chủ ngữ dùng V-ing."),
    ] }, COFFEE, compose("Gộp số liệu của quán cà phê", "Mỗi câu dùng ít nhất hai con số.",
      "Cà phê từ 2016 tới 2020. (rise, before + V-ing) | Coffee sales rose from 180 to 240 cups a day before falling to 120 in 2020. | Ba con số trong một câu.",
      "So sánh hai loại vào năm 2024. (while) | By 2024, the café was selling 360 cups of coffee a day, while the figure for tea was only 160. | the figure for tea tránh lặp cups of tea.")],
    [VISIT, short(80, "Viết hai đoạn thân bài cho biểu đồ, 80 đến 120 từ. Chọn nhiều nhất 9 con số.", "The graph shows the number of visitors to three attractions in one city from 2012 to 2024. Write ONLY the two body paragraphs, with figures.", facts(VISIT),
      "In 2012, the museum was the most popular attraction, with 320,000 visitors. This number fell gradually to 260,000 in 2018 and then dropped sharply to 110,000 in 2021. Although it recovered to 210,000 in 2024, it was still far below the level at the start.\n\nThe old market followed the opposite pattern. It attracted only 60,000 people in 2012, but it overtook the zoo in 2018 and reached 340,000 in 2024, which was the highest figure on the graph. Numbers at the zoo were steadier. They stayed between 160,000 and 200,000 during the whole period.",
      "Mỗi đoạn có một ý gom nhóm rõ không?", "Có nhớ đơn vị là nghìn người không?", "Có hơn 9 con số không? Nếu có, bỏ bớt.", "Có ít nhất một câu gộp hai số liệu không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Thử gom ba đường của bài hôm nay theo cách khác rồi so xem cách nào dễ đọc hơn.", "Học thuộc: overtake, peak at, remain stable, recover to."),
  ]),

  lesson(C, "t1-duong-150-tu", "Biểu đồ đường: viết đủ 150 từ", "Sau buổi này bạn viết trọn một bài biểu đồ đường trong 20 phút.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [
      mc("k1", "Thứ tự nào đúng?", ["Mở bài, tổng quan, thân bài 1, thân bài 2", "Mở bài, thân bài, kết luận nêu ý kiến", "Tổng quan, thân bài, kết luận"], 0, "Task 1 không cần kết luận riêng."),
      mc("k2", "Chia 20 phút thế nào?", ["Viết ngay cả 20 phút", "4 phút nhìn và gom nhóm, 13 phút viết, 3 phút soát", "10 phút viết nháp, 10 phút chép lại"], 1, "Không có giờ để chép lại."),
    ] }],
    [rules("Danh sách soát 3 phút cuối",
      "Thì | **Mốc đã qua: quá khứ**. Có by 2024 kể tới một mốc quá khứ: had + V3 hoặc quá khứ đơn đều được.",
      "Đơn vị | %, nghìn, triệu. Viết 260,000, đừng viết 260.",
      "Mạo từ | the number of visitors, the figure for the zoo.",
      "Số nhiều | visitors, figures, attractions."),
    { t: "text", body: ["Đủ 150 từ là yêu cầu, dài hơn 190 từ thì tốn giờ của Task 2. Nhắm **khoảng 160 đến 180**."] }],
    [chart("line", "Passengers using three types of transport in one city, 2000–2025 (millions a year)", "", 80, ["2000", "2005", "2010", "2015", "2020", "2025"], ["Bus", [68, 62, 55, 44, 24, 31]], ["Metro", [0, 12, 26, 41, 29, 58]], ["Taxi", [16, 18, 21, 24, 15, 20]]),
      compose("Lập dàn ý trong 4 phút", "Đây chính là biểu đồ của bài viết. Chỉ ghi ý, chưa viết bài.",
        "Hai điều nổi bật nhất là gì? | Metro replaced the bus as the main form of transport. All three fell in 2020. | Đây là tổng quan.",
        "Gom ba đường thành hai đoạn thế nào? | Body 1: bus down, metro up, crossing point. Body 2: taxi stable, and the fall in 2020. | Đoạn 1 có so sánh.",
        "Chọn 8 con số. | Bus 68, 44, 24, 31. Metro 0, 41, 58. Taxi about 20. | Số đầu, số cuối, đáy.")],
    [task1("Viết cả bài về biểu đồ ở bước trước, 20 phút.", "The graph shows the number of passengers using three types of transport in one city between 2000 and 2025.",
      "Data (millions of passengers a year) for 2000, 2005, 2010, 2015, 2020, 2025: Bus 68, 62, 55, 44, 24, 31. Metro 0, 12, 26, 41, 29, 58. Taxi 16, 18, 21, 24, 15, 20.",
      "The line graph illustrates how many passengers travelled by bus, metro and taxi in one city between 2000 and 2025.\n\nOverall, the metro replaced the bus as the most widely used form of transport, while the number of people taking taxis changed relatively little. All three figures dropped in 2020.\n\nIn 2000, buses carried 68 million passengers, and there was no metro. Over the next fifteen years, bus use fell steadily to 44 million. During the same period the metro grew quickly, from 12 million passengers in 2005 to 41 million in 2015, so that the two forms of transport were almost equal.\n\nIn 2020, the number of bus passengers fell to its lowest point, at 24 million, and the figure for the metro dropped to 29 million. However, their recovery was very different. The metro doubled to 58 million by 2025, whereas the bus only reached 31 million, which was less than half of its original level. Taxis carried between 15 and 24 million people a year throughout the period.",
      "Đủ 150 từ và 4 đoạn chưa?", "Tổng quan có nêu việc metro vượt bus không?", "Động từ đều ở quá khứ chưa?", "Mỗi con số có đơn vị million chưa?")],
    [{ t: "review" }],
    todo("Trước khi sang biểu đồ cột", "Sửa lại bài theo góp ý, chép 3 lỗi hay gặp vào một trang riêng.", "Viết lại bài sau một tuần, không nhìn bản cũ."),
  ], FULL),

  lesson(C, "t1-cau-so-sanh", "Câu so sánh trong Task 1", "Sau buổi này bạn so sánh hai con số bằng bốn kiểu câu khác nhau, đúng ngữ pháp.", [
    [LUNCH, { t: "quiz", title: "So sánh đúng chưa?", qs: [
      mc("k1", "Câu nào đúng với biểu đồ?", ["Workers in Northport are three times as likely to eat at a desk as those in Eastville.", "Workers in Northport eat lunch more than Eastville.", "Restaurants are the most popular in both cities."], 0, "48% so với 16% là gấp ba."),
    ] }],
    [
      { t: "text", title: "Biểu đồ một mốc thời gian", body: ["Nhiều biểu đồ cột chỉ có một năm. Không có gì tăng hay giảm. Lúc này **mọi câu đều là câu so sánh**, và nếu chỉ dùng higher than thì bài sẽ đơn điệu."] },
      rules("Bốn kiểu so sánh",
        "Hơn, kém | Canteens were more popular in Eastville than in Northport.",
        "Gấp mấy lần | twice as many as, three times as high as.",
        "Hơn nhất | The most common choice was, by far the largest.",
        "Bằng, gần bằng | a similar proportion, almost the same, slightly lower."),
      rules("Lỗi hay gặp",
        "So sai vế | Northport is higher than Eastville: thành phố không cao hơn. Viết **the figure for Northport is higher than that for Eastville**.",
        "the number và the percentage | Phần trăm thì dùng percentage hoặc proportion.",
        "Dư more | more higher là sai, chỉ higher."),
    ],
    [{ t: "quiz", title: "Chọn từ đúng", qs: [
      mc("c1", "The figure for Northport was higher than ___ for Eastville.", ["it", "that", "those"], 1, "that thay cho the figure."),
      mc("c2", "Twice ___ people chose the canteen.", ["as many", "more", "so much"], 0, "twice as many + danh từ đếm được số nhiều."),
      mc("c3", "18% và 14%: chọn cách nói đúng.", ["far more popular", "slightly more popular", "equally popular"], 1, "Chênh 4 điểm là một chút."),
    ] }, compose("So sánh số liệu bữa trưa", "Dùng biểu đồ ở bước Khởi động.",
      "Lựa chọn phổ biến nhất ở mỗi thành phố. (whereas) | The most common choice in Northport was eating at a desk, at 48%, whereas in Eastville it was the canteen, at 41%. | Hai mục đứng đầu trong một câu.",
      "Ăn ở nhà. (more than twice) | The proportion of people who ate at home was more than twice as high in Eastville as in Northport. | 29 so với 12.",
      "Nhà hàng. (similar) | A similar proportion of workers in both cities went to a restaurant. | Chênh ít thì gộp lại.")],
    [chart("bar", "How teenagers and adults in one town get their news, 2025", "%", 80, ["Social media", "Television", "Websites", "Radio"], ["Teenagers", [72, 14, 11, 3]], ["Adults", [26, 38, 22, 14]]),
      short(80, "Viết hai đoạn thân bài so sánh hai nhóm tuổi, 80 đến 120 từ. Dùng ít nhất ba kiểu so sánh.", "The chart shows how teenagers and adults in one town get their news. Write ONLY the two body paragraphs, making comparisons.",
        "Data (%): Teenagers: social media 72, television 14, websites 11, radio 3. Adults: social media 26, television 38, websites 22, radio 14.",
        "Social media was by far the most common source of news among teenagers. It was chosen by 72% of them, which was almost three times as high as the figure for adults, at 26%. For the older group, television was the most popular choice. Nearly four in ten adults used it, compared with only 14% of teenagers.\n\nThe other two sources were less important, but adults used both of them more. The proportion of adults who read news websites was 22%, exactly twice that of teenagers. Radio was the least popular source in both groups. While 14% of adults listened to it, just 3% of teenagers did.",
        "Có ít nhất ba kiểu so sánh khác nhau chưa?", "Có câu nào so sai vế không?", "Đã dùng percentage hoặc proportion thay cho number chưa?", "Đã nêu mục cao nhất của từng nhóm chưa?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết 5 câu so sánh hai người trong nhà bạn bằng 5 kiểu khác nhau.", "Ôn: twice as many as, by far, slightly, that of."),
  ]),

  lesson(C, "t1-bang-chon-so", "Bảng số liệu: chọn số nào để viết", "Sau buổi này bạn nhìn một bảng 20 con số và biết 8 con số nào đáng viết.", [
    [TIMES, { t: "quiz", title: "Tìm nhanh trong bảng", qs: [
      mc("k1", "Con số lớn nhất bảng thuộc về ai?", ["Nhóm 65+ xem ti vi", "Nhóm 15–24 dùng điện thoại", "Nhóm 45–64 xem ti vi"], 0, "215 phút, hơn 205 một chút."),
      mc("k2", "Hoạt động nào thay đổi ít nhất giữa các nhóm?", ["Phone", "Sport", "Television"], 1, "Từ 26 tới 48 phút."),
    ] }],
    [
      { t: "text", title: "Bảng là bài toán chọn", body: ["Bảng không có đường, có cột để nhìn. Người viết yếu sẽ chép hết từ trái sang phải. Người viết tốt **khoanh trước vài ô rồi mới viết**."] },
      rules("Khoanh ô nào?",
        "Lớn nhất, nhỏ nhất của cả bảng | Gần như luôn phải nhắc.",
        "Hàng có xu hướng rõ | Reading tăng dần theo tuổi, phone giảm dần.",
        "Ô đi ngược | Sport giảm rồi lại tăng ở nhóm 65+.",
        "Bỏ | Những số ở giữa không có gì đặc biệt."),
      model("Gom bảng này thành hai đoạn", "Không đoạn nào kể đủ 4 nhóm tuổi cho mọi hoạt động.",
        "Thân bài 1 | Screens took up the most time in every age group, but the type of screen was different. People aged 15 to 24 spent 205 minutes a day on their phones, about five times as long as those over 65. Television showed the opposite pattern, rising from 55 minutes in the youngest group to 215 in the oldest.",
        "Thân bài 2 | Reading and cooking also increased with age. The oldest group read for 52 minutes a day, compared with only 12 among the youngest. Sport was the exception: it fell from 48 to 26 minutes and then rose slightly after the age of 65."),
    ],
    [{ t: "quiz", title: "Viết hay bỏ?", qs: [
      mc("c1", "Ô nào đáng viết nhất?", ["25–44, Sport, 31", "15–24, Phone, 205", "45–64, Reading, 29"], 1, "Lớn thứ hai bảng và là đầu của một xu hướng."),
      mc("c2", "Tổng quan nào hợp với bảng?", ["Overall, older people spent more time on television, reading and cooking, while younger people preferred their phones.", "Overall, there are five activities and four age groups.", "Overall, 215 is the highest number."], 0, "Câu 2 không nói gì mới, câu 3 có số."),
      mc("c3", "Số phút tăng dần theo tuổi, viết thế nào?", ["increased with age", "increased by age", "increased of age"], 0, "increase with age là cụm cố định."),
    ] }, compose("Viết về nấu ăn và thể thao", "Nhìn bảng ở bước Khởi động.",
      "Nấu ăn theo tuổi. | The time spent on cooking increased with age, from 14 minutes a day in the youngest group to 66 in the oldest. | Chỉ cần số đầu và số cuối.",
      "Thể thao, có điểm lạ. | Sport was most popular among the youngest people, at 48 minutes, but those over 65 did more than the group before them. | Nêu ngoại lệ bằng but.")],
    [chart("table", "Four language schools: students, fees and results", "", 0, ["Students", "Fee per week (£)", "Hours per week", "Passed the exam (%)"], ["Ash", [640, 180, 20, 71]], ["Beech", [210, 320, 24, 88]], ["Cedar", [450, 210, 15, 64]], ["Elm", [95, 340, 25, 91]]),
      short(80, "Viết tổng quan và một đoạn thân bài, 80 đến 120 từ. Gạch bỏ ít nhất 6 con số không dùng.", "The table gives information about four language schools. Write the overview and ONE body paragraph.",
        "Data: Ash: 640 students, £180 a week, 20 hours, 71% passed. Beech: 210 students, £320, 24 hours, 88%. Cedar: 450 students, £210, 15 hours, 64%. Elm: 95 students, £340, 25 hours, 91%.",
        "Overall, the two smaller schools were more expensive, but they offered more hours of teaching and had better exam results than the two larger ones.\n\nElm was the smallest school, with only 95 students, and it charged the highest fee, at £340 a week. It also had the best results: 91% of its students passed the exam. The figures for Beech were similar. By contrast, Ash was the largest and cheapest school. It had 640 students, who paid £180 a week, and 71% of them passed. Cedar cost slightly more than Ash, but it gave the fewest hours and had the lowest pass rate, at 64%.",
        "Tổng quan có nói lên mối liên hệ giữa các cột không?", "Có nêu số lớn nhất, nhỏ nhất không?", "Có con số nào chép vào mà không để so sánh không?", "Mỗi số có đơn vị chưa?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Lấy bảng điểm hoặc bảng giá bất kỳ, khoanh 6 ô đáng viết và nói vì sao.", "Viết lại bài hôm nay, gom Ash và Cedar thành một câu."),
  ]),

  lesson(C, "t1-hai-bieu-do", "Hai biểu đồ trong một đề", "Sau buổi này bạn viết trọn một đề có hai biểu đồ và nối được chúng với nhau.", [
    [SPEND, INCOME, { t: "quiz", title: "Hai hình nói gì với nhau?", qs: [
      mc("k1", "Tỷ lệ chi cho đồ ăn giảm một nửa, còn thu nhập gấp ba. Vậy số tiền chi cho đồ ăn…", ["giảm", "tăng", "không đổi"], 1, "36% của 240 là khoảng 86, còn 18% của 720 là khoảng 130."),
    ] }],
    [
      rules("Cách xếp bài có hai biểu đồ",
        "Mở bài | Một câu, **nối bằng while**: The pie charts show …, while the bar chart gives …",
        "Tổng quan | Mỗi biểu đồ một điều nổi bật.",
        "Thân bài | **Mỗi biểu đồ một đoạn**. Câu cuối đoạn 2 nối hai hình nếu thấy liên hệ.",
        "Đừng | Tính toán phức tạp hay đoán lý do."),
      rules("Từ cho biểu đồ tròn", "account for, make up | Food accounted for 36% of spending.", "a third, a quarter, half | just over a third, nearly a fifth.", "the largest share | Housing took the largest share."),
    ],
    [{ t: "quiz", title: "Từ cho phần trăm", qs: [
      mc("c1", "Housing ___ 37% of all spending.", ["accounted for", "counted on", "made of"], 0, "account for + phần trăm."),
      mc("c2", "36% là khoảng bao nhiêu?", ["just over a third", "nearly half", "a quarter"], 0, "Một phần ba là 33%."),
    ] }, compose("Lập dàn ý 4 phút", "Đây là đề của bài viết, chỉ ghi ý.",
      "Tổng quan: mỗi biểu đồ một điều. | Housing replaced food as the largest cost. Income tripled. | Hai điều, hai hình.",
      "Đoạn 1 gồm những số nào? | Food 36 to 18, housing 22 to 37, transport and other almost the same. | 4 đến 5 con số.",
      "Đoạn 2 và câu nối? | Income 240 to 720. So families spent a smaller share on food although they had more money. | Chỉ nói điều nhìn thấy.")],
    [task1("Viết cả bài về hai biểu đồ, 20 phút.", "The pie charts show how an average family in one country spent its money in 1985 and 2025. The bar chart shows the average weekly income of these families.",
      "Data: 1985: food 36%, housing 22%, transport 16%, other 26%. 2025: food 18%, housing 37%, transport 15%, other 30%. Weekly income: £240 in 1985, £720 in 2025.",
      "The pie charts compare how an average family in one country spent its money in 1985 and 2025, while the bar chart shows how much these families earned each week.\n\nOverall, housing replaced food as the largest cost, and families had a much higher income at the end of the period.\n\nIn 1985, food accounted for just over a third of all spending, at 36%, and housing made up 22%. Forty years later the positions were reversed. The share spent on food had fallen by half to 18%, whereas housing took 37%. Transport changed very little and stayed at around 15%, and other costs rose slightly from 26% to 30%.\n\nTurning to income, the average family earned £240 a week in 1985. By 2025 this figure had tripled to £720. This means that, although families had more money to spend, a much larger part of it was used to pay for their homes.",
      "Mở bài có nhắc cả hai biểu đồ không?", "Tổng quan có điều nổi bật của từng hình không?", "Đã dùng account for hoặc make up chưa?", "Có đoán lý do không? Nếu có, bỏ đi.")],
    [{ t: "review" }],
    todo("Trước khi sang quy trình", "Sửa bài theo góp ý.", "Viết lại câu nối hai biểu đồ theo hai cách khác."),
  ], FULL),

  lesson(C, "t1-bi-dong-trinh-tu", "Câu bị động và từ chỉ trình tự", "Sau buổi này bạn tả từng bước của một quy trình bằng câu bị động đúng ngữ pháp.", [
    [PAPER, { t: "quiz", title: "Ai làm không quan trọng", qs: [
      mc("k1", "Vì sao đề quy trình dùng nhiều câu bị động?", ["Vì nghe trang trọng", "Vì ta quan tâm tới vật được làm ra, không phải người làm", "Vì đề bắt buộc"], 1, "The paper is collected: người thu gom là ai cũng được."),
    ] }],
    [
      { t: "text", title: "Không số liệu, không xu hướng", body: ["Đề quy trình không có gì tăng giảm. Bạn tả các bước theo thứ tự, ở **thì hiện tại đơn**, vì quy trình lúc nào cũng diễn ra như vậy."] },
      rules("Bị động hiện tại đơn", "Một vật | is + V3: The paper is sorted.", "Nhiều vật | are + V3: Staples are removed.", "Tự nó xảy ra | Dùng chủ động: The eggs hatch. The paper dries."),
      rules("Từ nối các bước", "Bắt đầu | First, To begin with, The process begins when", "Tiếp theo | Next, Then, After that, Once the paper has been sorted,", "Cùng lúc | At the same time, while", "Kết thúc | Finally, In the last stage"),
      { t: "text", body: ["Đừng mở câu nào cũng bằng Then. **Once + has been + V3** là cách nối hai bước vừa gọn vừa được điểm ngữ pháp."] },
    ],
    [{ t: "quiz", title: "Điền đúng dạng", qs: [
      mc("c1", "Ink and staples ___ from the pulp.", ["is removed", "are removed", "remove"], 1, "Hai thứ: are."),
      mc("c2", "Once the pulp has been ___, it is dried.", ["press", "pressing", "pressed"], 2, "has been + V3."),
      mc("c3", "The eggs ___ in warm rooms.", ["are hatched by", "hatch", "is hatched"], 1, "Trứng tự nở nên dùng chủ động."),
    ] }, compose("Tả quy trình giấy", "Nhìn sơ đồ ở bước Khởi động.",
      "Bước 1 và 2 trong một câu. | First, used paper is collected from homes and sorted by type. | Câu thứ hai bỏ is vì chung chủ ngữ.",
      "Bước 3 và 4, dùng Once. | Once it has been mixed with water to make pulp, ink and staples are removed. | it là used paper.",
      "Bước 5 và 6, dùng before. | Finally, the pulp is pressed and dried before the new paper is wound into large rolls. | wind, wound, wound: quấn.")],
    [SILK, short(80, "Tả 7 bước làm lụa thành một, hai đoạn, 80 đến 120 từ. Mỗi câu nên gộp hai bước.", "The diagram shows how silk is made. Describe the seven stages.", "Stages: eggs hatch in warm rooms; worms eat mulberry leaves for about four weeks; each worm spins a cocoon; cocoons are placed in hot water; threads are unwound and joined; silk is dyed; silk is woven into cloth.",
      "The process begins when silkworm eggs hatch in warm rooms. The young worms are fed mulberry leaves for about four weeks, and after that each of them spins a cocoon around itself.\n\nOnce the cocoons have been collected, they are placed in hot water, which makes the threads loose. The threads are then unwound and joined together to form longer ones. In the next stage, the silk is dyed in different colours. Finally, it is woven into cloth, which is ready to be sold or made into clothes.",
      "Mọi động từ ở hiện tại đơn chưa?", "is và are có khớp với chủ ngữ không?", "Có dùng Once + has/have been + V3 ít nhất một lần không?", "Có bỏ sót bước nào không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Tả cách nấu một món ăn bằng 6 câu bị động.", "Học V3: made, put, cut, ground, wound, woven, sent."),
  ]),

  lesson(C, "t1-gom-buoc", "Gom bước thành hai đoạn", "Sau buổi này bạn viết được tổng quan và chia quy trình thành hai phần có lý.", [
    [SALMON, { t: "quiz", title: "Chia ở đâu?", qs: [
      mc("k1", "Vòng đời cá hồi nên chia hai đoạn ở chỗ nào?", ["Trước và sau khi cá ra biển", "Ba bước đầu, ba bước cuối cho đều", "Không cần chia"], 0, "Đổi nơi sống là ranh giới tự nhiên."),
    ] }],
    [
      { t: "text", title: "Quy trình cũng cần tổng quan", body: ["Nhiều người bỏ tổng quan ở dạng này vì không thấy xu hướng. Hãy trả lời: **có mấy bước, bắt đầu bằng gì, kết thúc bằng gì, là đường thẳng hay vòng tròn**."] },
      rules("Tìm chỗ chia đoạn", "Đổi nơi | Ở nông trại, rồi ở nhà máy. Dưới sông, rồi ngoài biển.", "Đổi người làm | Làm bằng tay, rồi bằng máy.", "Đổi thể | Từ chất lỏng thành chất rắn."),
      model("Tổng quan mẫu", undefined,
        "Đường thẳng | Overall, there are six stages in the process, beginning with the collection of used paper and ending with new rolls that are ready to use.",
        "Vòng tròn | Overall, the salmon's life is a cycle with six stages, which take place both in fresh water and in the sea."),
      rules("Mở bài", "How + S + V | The diagram shows how silk is made.", "the stages | The diagram illustrates the stages in the production of silk."),
    ],
    [{ t: "quiz", title: "Kiểm tra tổng quan", qs: [
      mc("c1", "Tổng quan nào tốt nhất cho quy trình lụa?", ["Overall, silk is beautiful.", "Overall, the process has seven stages, from the hatching of eggs to the weaving of cloth.", "Overall, first the eggs hatch, then the worms eat leaves."], 1, "Câu 3 đã bắt đầu kể chi tiết."),
      mc("c2", "Quy trình lụa nên chia ở đâu?", ["Sau bước 3, khi có kén", "Sau bước 1", "Sau bước 6"], 0, "Trước đó là con tằm sống, sau đó là xử lý sợi."),
    ] }, compose("Viết cho vòng đời cá hồi", "Nhìn sơ đồ ở bước Khởi động.",
      "Mở bài. | The diagram illustrates the different stages in the life of a salmon. | illustrates thay shows.",
      "Câu nối sang đoạn 2. | After one to three years, the young fish leave the river and swim to the sea. | Đổi nơi sống.",
      "Câu cuối, nối lại vòng tròn. | Finally, the adults return to the river where they were born, and the cycle begins again. | the cycle begins again là câu nên thuộc.")],
    [{ t: "process", title: "How glass bottles are recycled", steps: ["Empty bottles are taken to a collection point", "A lorry carries them to a factory", "They are washed and sorted by colour", "They are crushed into small pieces", "The glass is melted in a very hot oven", "The liquid glass is shaped into new bottles", "The bottles are filled and sold in shops"], cycle: true },
      short(90, "Viết mở bài, tổng quan và hai đoạn thân bài ngắn, 90 đến 130 từ.", "The diagram shows how glass bottles are recycled. Summarise the process.", "Stages (a cycle): bottles taken to a collection point; carried by lorry to a factory; washed and sorted by colour; crushed; melted in a very hot oven; shaped into new bottles; filled and sold in shops, then the cycle starts again.",
        "The diagram illustrates how glass bottles are recycled.\n\nOverall, the process is a cycle with seven stages, which begins when empty bottles are collected and ends when new ones are sold in shops.\n\nFirst, people take their used bottles to a collection point, and a lorry carries them to a factory. There they are washed and sorted by colour.\n\nOnce they have been sorted, the bottles are crushed into small pieces, and the glass is melted in a very hot oven. While it is still liquid, it is shaped into new bottles. In the last stage, the bottles are filled and sold, and after they have been used the cycle can begin again.",
        "Tổng quan có số bước, điểm đầu, điểm cuối không?", "Hai đoạn chia ở chỗ hợp lý không?", "Có nói đây là vòng lặp không?", "Có câu nào mở bằng Then quá hai lần không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết tổng quan cho quy trình tái chế giấy ở buổi trước.", "Tìm một sơ đồ vòng đời của con vật, chỉ ra chỗ chia đoạn."),
  ]),

  lesson(C, "t1-quy-trinh-150-tu", "Quy trình: viết đủ 150 từ", "Sau buổi này bạn viết trọn một đề quy trình trong 20 phút mà không bị thiếu từ.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [
      mc("k1", "They ___ in the sun for one to two weeks.", ["dried", "are dried", "is drying"], 1, "Bị động, hiện tại đơn, số nhiều."),
      mc("k2", "Quy trình 8 bước, 150 từ. Làm sao đủ chữ mà không thêm thông tin sai?", ["Bịa thêm nhiệt độ", "Nói rõ mục đích đã thấy trong hình, thêm từ nối và mệnh đề which", "Chép lại đề hai lần"], 1, "Chỉ dùng những gì có trong sơ đồ."),
    ] }],
    [rules("Ba cách kéo dài câu mà vẫn đúng", "which | They are packed in sacks, which are then shipped abroad.", "so that, in order to | The beans are dried so that they can be transported.", "after, before | After the skin has been removed, the beans are washed."),
      { t: "text", body: ["Cẩn thận với mục đích: **chỉ viết khi nó hiển nhiên từ sơ đồ**. Đừng thêm số liệu hay lý do lạ."] }],
    [BEANS, compose("Lập dàn ý 4 phút", "Đây là sơ đồ của bài viết.",
      "Tổng quan: mấy bước, đầu, cuối, tay hay máy? | Eight stages, from picking the cherries to selling packets. | Có thể thêm: on the farm and in a factory.",
      "Chia đoạn ở đâu? | Body 1: steps 1 to 5, on the farm. Body 2: steps 6 to 8, after shipping. | Đổi nơi.",
      "Câu nào dùng Once? | Once the skin and flesh have been removed, the beans are washed. | Hai danh từ nên dùng have.")],
    [task1("Viết cả bài về quy trình làm cà phê, 20 phút.", "The diagram shows how coffee is produced.", "Stages: 1 ripe cherries are picked by hand; 2 machines remove the skin and flesh; 3 beans are washed; 4 dried in the sun for one to two weeks; 5 packed in sacks and shipped; 6 roasted; 7 ground; 8 sold in packets.",
      "The diagram illustrates the stages in the production of coffee, from the plant to the packet.\n\nOverall, the process consists of eight stages. It begins with the picking of ripe fruit and ends when the coffee is sold in packets. Most of the early work prepares the beans for transport, while the final stages change them into the product that customers buy.\n\nFirst, ripe coffee cherries are picked by hand. They are then put into machines which remove the skin and the flesh, so that only the beans are left. Once this has been done, the beans are washed. In the next stage, they are dried in the sun, which takes between one and two weeks. When they are completely dry, they are packed in sacks and shipped.\n\nAfter the beans have arrived, they are roasted. The roasted beans are then ground, and finally the coffee is put into packets, which are sold to customers.",
      "Đủ 8 bước chưa?", "is, are có khớp chủ ngữ không?", "Có ít nhất 3 kiểu từ nối khác nhau không?", "Có thông tin nào không có trong sơ đồ không?")],
    [{ t: "review" }],
    todo("Trước khi sang bản đồ", "Sửa bài theo góp ý.", "Kể lại quy trình cà phê bằng miệng trong 1 phút, không nhìn bài."),
  ], FULL),

  lesson(C, "t1-vi-tri-thay-doi", "Từ chỉ vị trí và thay đổi", "Sau buổi này bạn nói được cái gì ở đâu và đã đổi thành gì trên bản đồ.", [
    [VILLAGE, { t: "quiz", title: "Điều gì đã đổi?", qs: [
      mc("k1", "Đất trồng trọt đã trở thành gì?", ["Rừng", "Nhà ở", "Siêu thị"], 1, "Farmland ở phía tây bắc nay là Houses."),
      mc("k2", "Cái gì vẫn giữ nguyên?", ["The shops", "The school and the woods", "The farmland"], 1, "Trường và rừng còn nguyên chỗ."),
    ] }],
    [
      { t: "text", title: "Hai câu hỏi cho mỗi thứ trên bản đồ", body: ["**Nó ở đâu? Và chuyện gì đã xảy ra với nó?** Trả lời được hai câu này cho 6 đến 7 thứ là đủ thân bài."] },
      rules("Ở đâu", "Hướng | in the north-west, to the east of the road.", "So với vật khác | next to the school, opposite the shops, between the road and the woods.", "Dọc theo | along the river, on both sides of the road."),
      rules("Chuyện gì đã xảy ra", "Thay thế | The farmland was replaced by houses.", "Biến thành | was turned into, was converted into.", "Thêm mới | A sports hall was built, was added.", "Mất đi | was demolished (nhà), was cut down (cây).", "Mở rộng | was extended to the river, was enlarged.", "Giữ nguyên | remained unchanged."),
      { t: "text", body: ["**Đã có mốc năm trong quá khứ thì dùng was built. So với hôm nay thì has been built**. Chọn một cách rồi giữ cho cả bài."] },
    ],
    [{ t: "quiz", title: "Chọn từ đúng", qs: [
      mc("c1", "The farmland has been replaced ___ houses.", ["with by", "by", "to"], 1, "replaced by."),
      mc("c2", "Cây bị chặt thì dùng từ nào?", ["cut down", "demolished", "extended"], 0, "demolished dùng cho nhà cửa."),
      mc("c3", "The sports hall is ___ the school.", ["next to", "next", "near to by"], 0, "next to."),
    ] }, compose("Tả làng Stokeford", "Nhìn hai bản đồ ở bước Khởi động.",
      "Cửa hàng ở phía đông. | The small shops to the east of the road have been replaced by a large supermarket. | Có vị trí và thay đổi trong một câu.",
      "Con đường. | The main road has been extended to the south and now crosses the river. | extended to the south.",
      "Những gì không đổi. | The school and the woods have remained unchanged. | Gộp hai thứ.")],
    [ISLAND, short(80, "Tả những thay đổi trên đảo Gull, 80 đến 120 từ. Mỗi câu cần có vị trí hoặc hướng.", "The maps show Gull Island before and after a hotel was built. Describe the changes.", "Before: an island with trees in the east and a beach in the south, no buildings. After: a hotel in the north, a path from the hotel to the beach, small huts to the west of the path, a pier in the south-east, fewer trees in the east. The beach is unchanged.",
      "Before the hotel was built, there were no buildings on the island. There was a group of trees in the east and a beach along the south coast.\n\nSince then, the island has changed a great deal. A large hotel has been built in the north, and a path now leads from it to the beach. Several small huts have been added to the west of the path. In addition, a pier has been built in the south-east, so visitors can arrive by boat. Some of the trees in the east have been cut down, but the beach has remained unchanged.",
      "Mỗi thứ có vị trí chưa?", "Giữ một thì cho các thay đổi chưa?", "Có nhắc cái gì không đổi không?", "Có dùng ít nhất 4 động từ thay đổi khác nhau không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Tả khu bạn ở 10 năm trước và bây giờ bằng 6 câu.", "Ôn: demolish, convert into, extend, remain unchanged."),
  ]),

  lesson(C, "t1-truoc-va-sau", "Bản đồ trước và sau", "Sau buổi này bạn viết tổng quan cho bản đồ và chọn được cách chia đoạn.", [
    [PARK, { t: "quiz", title: "Ấn tượng chung", qs: [
      mc("k1", "Tổng quan nào hợp nhất với công viên này?", ["The park has more things for families and visitors, but its lake is smaller.", "The café moved to the north.", "The park is better now."], 0, "Câu 2 là chi tiết, câu 3 là ý kiến."),
    ] }],
    [
      { t: "text", title: "Tổng quan của bản đồ là một câu nhận xét chung", body: ["Hỏi: nơi này đông đúc hơn, hiện đại hơn, xanh hơn hay ít xanh hơn? Đất tự nhiên có nhường chỗ cho nhà cửa không? **Câu trả lời chính là tổng quan**."] },
      rules("Hai cách chia thân bài", "Theo khu vực | Đoạn 1: phía bắc. Đoạn 2: phía nam. **Hợp khi có nhiều thay đổi ở khắp nơi**.", "Theo bản đồ | Đoạn 1: lúc trước. Đoạn 2: bây giờ. **Hợp khi hai hình khác hẳn nhau**."),
      model("Tổng quan mẫu", undefined,
        "Làng | Overall, the village has become much larger and more modern, and most of its farmland has disappeared.",
        "Đảo | Overall, the island has been developed for tourists, although its beach has not been touched."),
      { t: "text", body: ["**Chia theo khu vực thường cho điểm cao hơn**, vì mỗi câu đều so sánh trước với sau. Chia theo bản đồ dễ thành hai danh sách rời nhau."] },
    ],
    [{ t: "quiz", title: "Xếp vào đoạn nào?", qs: [
      mc("c1", "Chia công viên theo bắc và nam. Nhà hát nằm ở đoạn nào?", ["Đoạn phía bắc", "Đoạn phía nam", "Mở bài"], 0, "Nhà hát ở nửa trên, phía tây."),
      mc("c2", "The car park ___ into a playground.", ["has turned", "has been turned", "is turning"], 1, "Bị động: có người đổi nó."),
    ] }, compose("Viết về công viên Linden", "Nhìn hai bản đồ ở bước Khởi động.",
      "Hồ nước. | The large lake in the centre has been replaced by a smaller pond to the east of the path. | Vị trí cũ và mới.",
      "Con đường. | The path, which used to stop at the lake, now runs through the whole park from north to south. | used to cho trạng thái cũ.",
      "Vườn hồng. | The rose garden in the south-west is now used for growing vegetables. | is now used for + V-ing.")],
    [PARK, short(90, "Viết tổng quan và một đoạn về nửa phía nam của công viên, rồi một đoạn về nửa phía bắc, 90 đến 130 từ.", "The maps show Linden Park in 2005 and today. Write the overview and two body paragraphs.", "2005: lake in the centre, path from the south to the lake, café in the north-west corner, rose garden in the south-west, car park in the south-east. Today: small pond east of the path, path runs through the whole park, café moved closer to the path in the north, open-air theatre in the west, vegetable garden in the south-west, playground in the south-east.",
      "Overall, the park now offers visitors far more to do, but it has less water and no space for cars.\n\nThe biggest changes are in the northern half. The large lake has been replaced by a small pond to the east of the path, and the path itself has been extended so that it now crosses the whole park. The café has been moved closer to it, and a theatre has been built in the west.\n\nIn the south, the car park has been turned into a playground. On the other side of the path, the old rose garden is now used for growing vegetables.",
      "Tổng quan có nhận xét chung không, hay lại kể một chi tiết?", "Hai đoạn chia theo khu vực rõ chưa?", "Mỗi câu có so trước với sau không?", "Có ý kiến khen chê không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết lại bài theo cách chia theo bản đồ, rồi so hai bản.", "Đọc lại danh sách động từ thay đổi, đặt câu với 5 từ."),
  ]),

  lesson(C, "t1-ban-do-150-tu", "Bản đồ: viết đủ 150 từ", "Sau buổi này bạn viết trọn một đề bản đồ trong 20 phút và sẵn sàng làm bài kiểm tra Task 1.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [
      mc("k1", "The old houses ___ last year.", ["were demolished", "have demolished", "were cut down"], 0, "Có last year: quá khứ đơn, bị động."),
      mc("k2", "Đề bản đồ có cần kết luận riêng không?", ["Có", "Không, tổng quan đã làm việc đó"], 1, "Dùng thời gian để soát lỗi."),
    ] }],
    [rules("Đủ 150 từ mà không lặp", "Đổi chủ ngữ | A supermarket has been built. Visitors can now … The area to the north is …", "Dùng which, where | a station, where buses leave for the city.", "Dùng there is, there are | Tối đa 2 lần.", "Gộp | Both the school and the church have remained."),
      { t: "text", body: ["Kế hoạch: **4 phút tìm và gom, 13 phút viết, 3 phút soát**. Khi soát, nhìn riêng một thứ: has hay have."] }],
    [{ t: "map", title: "The centre of Wexbridge in 1995 and today", panels: [
      { name: "1995", items: [["road", 0, 32, 100, 6, "High Street"], ["building", 6, 8, 24, 18, "Factory"], ["building", 40, 10, 16, 14, "Church"], ["green", 66, 6, 28, 20, "Field"], ["building", 6, 46, 24, 12, "Houses"], ["building", 40, 46, 20, 12, "Market"], ["building", 70, 46, 22, 14, "Bus station"]] },
      { name: "Today", items: [["road", 0, 32, 30, 6, "High Street"], ["green", 30, 32, 40, 6, "Walking area"], ["road", 70, 32, 30, 6], ["building", 6, 8, 24, 18, "Flats"], ["building", 40, 10, 16, 14, "Church"], ["building", 66, 6, 28, 20, "Hospital"], ["building", 6, 46, 24, 12, "Houses"], ["building", 36, 44, 32, 18, "Shopping centre"], ["building", 74, 46, 22, 14, "Bus station"]] },
    ] }, compose("Lập dàn ý 4 phút", "Đây là đề của bài viết.",
      "Tổng quan. | The town centre has become more modern and better for people on foot, and the factory and the field have gone. | Nhận xét chung cộng một, hai mất mát.",
      "Phía bắc High Street. | Factory to flats, field to hospital, church the same. | Đoạn 1.",
      "Con đường và phía nam. | Middle of the road closed to cars, market to shopping centre, houses and bus station the same. | Đoạn 2.")],
    [task1("Viết cả bài về trung tâm Wexbridge, 20 phút.", "The maps show the centre of the town of Wexbridge in 1995 and today.", "1995: High Street runs from west to east. North: factory (west), church (centre), field (east). South: houses (west), market (centre), bus station (east). Today: factory replaced by flats, field replaced by a hospital, the middle of High Street is a walking area without cars, market replaced by a larger shopping centre. Church, houses and bus station unchanged.",
      "The maps compare the centre of Wexbridge in 1995 with the same area today.\n\nOverall, the town centre has become more modern and more pleasant for people on foot. Industry has disappeared, and the only green space has been used for a new building.\n\nThe area to the north of High Street has changed the most. In 1995, there was a factory in the north-west, but it has been demolished and replaced by flats. On the opposite side, in the north-east, a hospital now stands on what used to be an open field. The church between them has remained unchanged.\n\nHigh Street itself, which runs from west to east, is no longer open to cars along its whole length. The middle section has been turned into a walking area. South of the road, the old market has been replaced by a larger shopping centre. Both the houses in the south-west and the bus station in the south-east are still in the same place.",
      "Đủ 150 từ và 4 đoạn chưa?", "Mỗi thứ có vị trí chưa?", "Đã nhắc những gì không đổi chưa?", "has been, have been đúng số ít, số nhiều chưa?")],
    [{ t: "review" }],
    todo("Trước bài kiểm tra Task 1", "Đọc lại lỗi AI đã chỉ ra ở 4 bài 150 từ, ghi 3 lỗi lặp lại nhiều nhất.", "Vào bài kiểm tra cuối Task 1 khi có đủ 20 phút yên tĩnh."),
  ], FULL),
];
