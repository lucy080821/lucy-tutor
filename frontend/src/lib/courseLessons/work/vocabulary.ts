// Module Từ vựng của khóa người đi làm: 8 chủ đề × 12 từ + bài thi. Mỗi dòng: từ | phiên âm | nghĩa | câu ví dụ | dịch câu.
// Câu ví dụ phải chứa nguyên dạng của từ: bài điền từ được tạo tự động từ đó (checkCourses.mjs kiểm tra).
import { WORK_BASE } from "../../speaking/workBase";
import { fill } from "../build";
import type { CourseLesson, Word } from "../types";
import { ask, base, exam, hear, num } from "./build";
import { EXTRA_2 } from "./extra-2";

const words = (raw: string): Word[] => raw.trim().split("\n").map((line) => {
  const [en, ipa, vi, ex, exVi] = line.split("|").map((s) => s.trim());
  return { en, ipa, vi, ex, exVi };
});

const TOPICS: [slug: string, list: Word[]][] = [
  ["tu-vung-cong-ty", words(`
headquarters | /ˌhedˈkwɔːtəz/ | trụ sở chính | Our headquarters is in Da Nang. | Trụ sở chính của chúng tôi ở Đà Nẵng.
staff | /stɑːf/ | nhân viên (nói chung) | We have a staff of fifty. | Chúng tôi có năm mươi nhân viên.
full-time | /ˌfʊl ˈtaɪm/ | toàn thời gian | I work full-time from Monday to Friday. | Tôi làm toàn thời gian từ thứ Hai tới thứ Sáu.
report to | /rɪˈpɔːt tə/ | báo cáo cho, dưới quyền | I report to the sales director. | Tôi báo cáo cho giám đốc kinh doanh.
deal with | /ˈdiːl wɪð/ | xử lý, phụ trách | I deal with customer orders. | Tôi xử lý đơn hàng của khách.
responsibility | /rɪˌspɒnsəˈbɪləti/ | trách nhiệm | Training is my main responsibility. | Đào tạo là trách nhiệm chính của tôi.
co-worker | /ˈkəʊ wɜːkə(r)/ | đồng nghiệp | My co-worker sits next to me. | Đồng nghiệp ngồi cạnh tôi.
shift | /ʃɪft/ | ca làm việc | She is on the night shift this week. | Tuần này cô ấy làm ca đêm.
overtime | /ˈəʊvətaɪm/ | làm thêm giờ | We worked overtime to finish the order. | Chúng tôi làm thêm giờ để xong đơn hàng.
industry | /ˈɪndəstri/ | ngành | I'm new to the food industry. | Tôi mới vào ngành thực phẩm.
supplier | /səˈplaɪə(r)/ | nhà cung cấp | We need a new supplier for paper. | Chúng tôi cần nhà cung cấp giấy mới.
day off | /ˌdeɪ ˈɒf/ | ngày nghỉ | Can I take a day off on Friday? | Thứ Sáu tôi nghỉ một ngày được không?`)],
  ["tu-vung-email", words(`
attach | /əˈtætʃ/ | đính kèm | I forgot to attach the file. | Tôi quên đính kèm tập tin.
reply | /rɪˈplaɪ/ | trả lời | Please reply before noon. | Vui lòng trả lời trước buổi trưa.
forward | /ˈfɔːwəd/ | chuyển tiếp | Could you forward that email to me? | Bạn chuyển tiếp email đó cho tôi nhé?
subject line | /ˈsʌbdʒɪkt laɪn/ | dòng tiêu đề email | Keep the subject line short. | Dòng tiêu đề nên ngắn.
draft | /drɑːft/ | bản nháp | This is only a first draft. | Đây mới chỉ là bản nháp đầu.
follow up | /ˌfɒləʊ ˈʌp/ | hỏi lại, theo dõi tiếp | I'm writing to follow up on our call. | Tôi viết để tiếp nối cuộc gọi của chúng ta.
confirm | /kənˈfɜːm/ | xác nhận | Can you confirm the address? | Bạn xác nhận địa chỉ được không?
regarding | /rɪˈɡɑːdɪŋ/ | về việc | I have a question regarding the invoice. | Tôi có câu hỏi về hóa đơn.
as soon as possible | /əz ˈsuːn əz ˈpɒsəbl/ | càng sớm càng tốt | Please call me as soon as possible. | Gọi cho tôi càng sớm càng tốt.
reminder | /rɪˈmaɪndə(r)/ | lời nhắc | This is a friendly reminder about the form. | Đây là lời nhắc nhẹ về tờ đơn.
look forward to | /ˌlʊk ˈfɔːwəd tə/ | mong chờ | We look forward to meeting you. | Chúng tôi mong được gặp bạn.
in advance | /ɪn ədˈvɑːns/ | trước | Thank you in advance for your help. | Cảm ơn trước vì bạn đã giúp.`)],
  ["tu-vung-hop", words(`
agenda | /əˈdʒendə/ | chương trình họp | What's on the agenda today? | Hôm nay chương trình họp có gì?
deadline | /ˈdedlaɪn/ | hạn chót | The deadline is next Thursday. | Hạn chót là thứ Năm tuần sau.
update | /ˈʌpdeɪt/ | thông tin cập nhật | Could you give us a quick update? | Bạn cập nhật nhanh cho mọi người nhé?
postpone | /pəˈspəʊn/ | hoãn lại | Let's postpone the meeting until Monday. | Hoãn cuộc họp tới thứ Hai nhé.
run late | /ˌrʌn ˈleɪt/ | bị trễ | Sorry, we might run late today. | Xin lỗi, hôm nay có thể chúng tôi trễ.
schedule | /ˈʃedjuːl/ | lịch làm việc | My schedule is full this week. | Tuần này lịch của tôi kín rồi.
priority | /praɪˈɒrəti/ | việc ưu tiên | Safety is our top priority. | An toàn là ưu tiên hàng đầu.
suggestion | /səˈdʒestʃən/ | gợi ý, đề xuất | I'd like to make a suggestion. | Tôi muốn đưa ra một đề xuất.
decision | /dɪˈsɪʒn/ | quyết định | We need a decision by Friday. | Chúng ta cần quyết định trước thứ Sáu.
take notes | /ˌteɪk ˈnəʊts/ | ghi chép | Who can take notes today? | Hôm nay ai ghi chép được?
point out | /ˌpɔɪnt ˈaʊt/ | chỉ ra | I'd like to point out one risk. | Tôi muốn chỉ ra một rủi ro.
wrap up | /ˌræp ˈʌp/ | kết thúc, tổng kết | Let's wrap up in five minutes. | Mình kết thúc trong năm phút nữa nhé.`)],
  ["tu-vung-cong-tac", words(`
boarding pass | /ˈbɔːdɪŋ pɑːs/ | thẻ lên máy bay | Please show me your boarding pass. | Vui lòng cho xem thẻ lên máy bay.
luggage | /ˈlʌɡɪdʒ/ | hành lý | My luggage hasn't arrived. | Hành lý của tôi chưa tới.
delay | /dɪˈleɪ/ | sự chậm trễ | There's a two-hour delay. | Bị trễ hai tiếng.
check in | /ˌtʃek ˈɪn/ | làm thủ tục, nhận phòng | I'd like to check in, please. | Tôi muốn nhận phòng.
receipt | /rɪˈsiːt/ | biên lai | Could I have a receipt, please? | Cho tôi xin biên lai được không?
pick up | /ˌpɪk ˈʌp/ | đón | I'll pick up the clients at the airport. | Tôi sẽ đón khách ở sân bay.
round trip | /ˌraʊnd ˈtrɪp/ | chuyến khứ hồi | How much is a round trip to Hue? | Vé khứ hồi đi Huế bao nhiêu?
aisle seat | /ˈaɪl siːt/ | ghế sát lối đi | I'd prefer an aisle seat. | Tôi thích ghế sát lối đi hơn.
traffic jam | /ˈtræfɪk dʒæm/ | kẹt xe | I'm stuck in a traffic jam. | Tôi đang bị kẹt xe.
reservation | /ˌrezəˈveɪʃn/ | việc đặt chỗ trước | I have a reservation under Nguyen. | Tôi đã đặt chỗ tên Nguyễn.
exchange rate | /ɪksˈtʃeɪndʒ reɪt/ | tỷ giá | What's the exchange rate today? | Hôm nay tỷ giá bao nhiêu?
expenses | /ɪkˈspensɪz/ | chi phí công tác | The company pays my travel expenses. | Công ty trả chi phí đi lại của tôi.`)],
  ["tu-vung-tiep-khach", words(`
recommend | /ˌrekəˈmend/ | gợi ý, giới thiệu | What do you recommend here? | Ở đây bạn gợi ý món gì?
starter | /ˈstɑːtə(r)/ | món khai vị | Shall we share a starter? | Mình gọi chung một món khai vị nhé?
vegetarian | /ˌvedʒəˈteəriən/ | ăn chay, món chay | Do you have any vegetarian dishes? | Ở đây có món chay không?
allergic | /əˈlɜːdʒɪk/ | bị dị ứng | I'm allergic to peanuts. | Tôi dị ứng đậu phộng.
spicy | /ˈspaɪsi/ | cay | Is this soup very spicy? | Súp này có cay lắm không?
local dish | /ˌləʊkl ˈdɪʃ/ | món địa phương | You should try this local dish. | Bạn nên thử món địa phương này.
bill | /bɪl/ | hóa đơn (ở quán) | Could we have the bill, please? | Cho chúng tôi thanh toán nhé.
my treat | /ˌmaɪ ˈtriːt/ | để tôi mời | Put your wallet away. It's my treat. | Cất ví đi. Để tôi mời.
cheers | /tʃɪəz/ | nâng ly, chúc sức khỏe | Cheers! Here's to our new project. | Nâng ly nào! Chúc dự án mới của chúng ta.
guest | /ɡest/ | khách mời | We have a guest from Japan tonight. | Tối nay chúng tôi có khách từ Nhật.
host | /həʊst/ | chủ nhà, người tiếp đón | Thank you for being a great host. | Cảm ơn bạn đã tiếp đón chu đáo.
small talk | /ˈsmɔːl tɔːk/ | chuyện xã giao | I'm not very good at small talk. | Tôi không giỏi nói chuyện xã giao.`)],
  ["tu-vung-tien", words(`
quote | /kwəʊt/ | báo giá | Could you send me a quote? | Bạn gửi tôi báo giá nhé?
invoice | /ˈɪnvɔɪs/ | hóa đơn (đòi thanh toán) | We sent the invoice on Monday. | Chúng tôi đã gửi hóa đơn hôm thứ Hai.
deposit | /dɪˈpɒzɪt/ | tiền đặt cọc | We ask for a thirty percent deposit. | Chúng tôi yêu cầu đặt cọc ba mươi phần trăm.
budget | /ˈbʌdʒɪt/ | ngân sách | That's over our budget. | Mức đó vượt ngân sách của chúng tôi.
profit | /ˈprɒfɪt/ | lợi nhuận | We made a small profit last year. | Năm ngoái chúng tôi có lãi một chút.
afford | /əˈfɔːd/ | đủ tiền chi trả | We can't afford a bigger office. | Chúng tôi không đủ tiền thuê văn phòng lớn hơn.
refund | /ˈriːfʌnd/ | tiền hoàn lại | I'd like a full refund. | Tôi muốn được hoàn tiền toàn bộ.
contract | /ˈkɒntrækt/ | hợp đồng | Please read the contract carefully. | Vui lòng đọc kỹ hợp đồng.
sign | /saɪn/ | ký | Where should I sign? | Tôi ký ở đâu?
bank transfer | /ˈbæŋk trænsfɜː(r)/ | chuyển khoản | Can I pay by bank transfer? | Tôi trả bằng chuyển khoản được không?
due date | /ˈdjuː deɪt/ | ngày đến hạn | The due date is the tenth of May. | Ngày đến hạn là mùng mười tháng Năm.
bulk order | /ˌbʌlk ˈɔːdə(r)/ | đơn đặt số lượng lớn | Is there a discount for a bulk order? | Đặt số lượng lớn có được giảm giá không?`)],
  ["tu-vung-khach-hang", words(`
complain | /kəmˈpleɪn/ | phàn nàn | Some customers complain about the noise. | Vài khách phàn nàn về tiếng ồn.
faulty | /ˈfɔːlti/ | bị lỗi | The charger was faulty. | Bộ sạc bị lỗi.
warranty | /ˈwɒrənti/ | bảo hành | It has a two-year warranty. | Sản phẩm bảo hành hai năm.
out of stock | /ˌaʊt əv ˈstɒk/ | hết hàng | Sorry, that size is out of stock. | Xin lỗi, cỡ đó hết hàng rồi.
track | /træk/ | theo dõi (đơn hàng) | You can track your parcel online. | Bạn theo dõi bưu kiện trên mạng được.
misunderstanding | /ˌmɪsʌndəˈstændɪŋ/ | sự hiểu lầm | I think there's been a misunderstanding. | Tôi nghĩ đã có hiểu lầm.
inconvenience | /ˌɪnkənˈviːniəns/ | sự bất tiện | We're sorry for the inconvenience. | Chúng tôi xin lỗi vì sự bất tiện này.
sort out | /ˌsɔːt ˈaʊt/ | giải quyết | Let me sort out this problem. | Để tôi giải quyết vấn đề này.
feedback | /ˈfiːdbæk/ | ý kiến phản hồi | Thank you for your feedback. | Cảm ơn ý kiến của bạn.
satisfied | /ˈsætɪsfaɪd/ | hài lòng | Are you satisfied with our service? | Bạn hài lòng với dịch vụ chứ?
policy | /ˈpɒləsi/ | chính sách | What's your return policy? | Chính sách đổi trả của bạn thế nào?
look into | /ˌlʊk ˈɪntə/ | tìm hiểu, kiểm tra | I'll look into it right away. | Tôi sẽ kiểm tra ngay.`)],
  ["tu-vung-nghe-nghiep", words(`
apply for | /əˈplaɪ fə(r)/ | nộp đơn xin | I'd like to apply for this job. | Tôi muốn ứng tuyển công việc này.
candidate | /ˈkændɪdət/ | ứng viên | She's the best candidate so far. | Tới giờ cô ấy là ứng viên tốt nhất.
salary | /ˈsæləri/ | lương | The salary is paid monthly. | Lương trả hằng tháng.
benefits | /ˈbenɪfɪts/ | phúc lợi | The benefits include health insurance. | Phúc lợi có cả bảo hiểm y tế.
strength | /streŋθ/ | điểm mạnh | My biggest strength is planning. | Điểm mạnh nhất của tôi là lập kế hoạch.
promotion | /prəˈməʊʃn/ | thăng chức | He got a promotion last month. | Tháng trước anh ấy được thăng chức.
pay rise | /ˈpeɪ raɪz/ | tăng lương | I'm going to ask for a pay rise. | Tôi định xin tăng lương.
resign | /rɪˈzaɪn/ | từ chức, xin nghỉ việc | She decided to resign in June. | Cô ấy quyết định nghỉ việc vào tháng Sáu.
hire | /ˈhaɪə(r)/ | tuyển | We want to hire two engineers. | Chúng tôi muốn tuyển hai kỹ sư.
background | /ˈbækɡraʊnd/ | quá trình học tập, làm việc | Tell me about your background. | Hãy kể về quá trình học tập và làm việc của bạn.
achievement | /əˈtʃiːvmənt/ | thành tích | What achievement are you proud of? | Bạn tự hào về thành tích nào?
career | /kəˈrɪə(r)/ | sự nghiệp | I started my career in banking. | Tôi bắt đầu sự nghiệp ở ngành ngân hàng.`)],
];

/** Câu nghe từ, chọn nghĩa: 2 đáp án sai lấy từ các từ cách đều trong cùng chủ đề */
const meaning = (list: Word[], i: number) => {
  const w = list[i], at = i % 3;
  const wrong = [list[(i + 4) % 12].vi, list[(i + 7) % 12].vi];
  return hear(w.en, [...wrong.slice(0, at), w.vi, ...wrong.slice(at)], at, `${w.en} ${w.ipa}: ${w.vi}.`, "a", "Bạn nghe thấy từ nào? Chọn nghĩa.");
};
/** Che từ trong câu ví dụ, chỉ để lại chữ cái đầu */
const blank = (w: Word) => fill("", `${w.ex.replace(new RegExp(`\\b${w.en}\\b`, "i"), "___")} (${w.vi}, bắt đầu bằng chữ ${w.en[0]})`, [w.en], w.exVi);

export const WORK_VOCABULARY: CourseLesson[] = [
  ...TOPICS.map(([slug, list], n) => base(slug, [
    n === 0
      ? [{ t: "text", title: "Vì sao học thẻ rồi còn phải ôn?", body: ["Học 12 từ hôm nay, vài ngày sau bạn sẽ quên quá nửa. **Ôn lại đúng lúc sắp quên** thì nhớ lâu hơn nhiều so với học dồn một lần.", "Bạn chỉ cần bấm Nhớ hoặc Chưa nhớ. Nhớ thì từ đó quay lại **sau 1 ngày, 6 ngày, rồi thưa dần**. Quên thì mai gặp lại."] }]
      : [{ t: "cards", mode: "review", words: TOPICS.slice(0, n).flatMap(([, l]) => l) }],
    [{ t: "cards", mode: "learn", words: list }],
    [
      { t: "quiz", title: "Nghe từ, chọn nghĩa", qs: num("n", [0, 2, 4, 7, 9, 11].map((i) => meaning(list, i))) },
      { t: "quiz", title: "Điền từ còn thiếu", intro: "Gõ lại từ vừa học. Từ ghép thì gõ đủ cả cụm.", qs: num("d", [1, 3, 5, 6, 8, 10].map((i) => blank(list[i]))) },
    ],
    [{ t: "lines", title: "Nói thành câu", intro: "Nghe, nói theo, rồi ghi âm. Sau đó thay thông tin thành của bạn.", items: [0, 4, 7, 9].map((i) => ({ en: list[i].ex, vi: list[i].exVi })) }],
    [{ t: "todo", title: "Trong hôm nay", items: ["Chọn 3 từ trong 12 từ và nói 3 câu về công việc thật của bạn.", "Ngày mai mở Phòng Gym Từ Vựng ở thanh bên trong trang Khóa của tôi, ôn những từ tới hạn. Mỗi ngày khoảng 5 phút."] }],
  ], { ...EXTRA_2[slug], test: [...[1, 3, 5, 8, 10].map((i) => meaning(list, i)), ...[0, 2, 4, 7, 9].map((i) => blank(list[i]))] })),
  exam(WORK_BASE[2].exam, {
    minutes: 12, intro: "8 câu điền từ, 8 câu chọn từ và 4 câu nghe, trộn cả 8 chủ đề. Đúng từ 14 câu là đạt. Hết giờ vẫn nộp được, thi lại bao nhiêu lần cũng được.",
    qs: num("t", [
      fill("", "The ___ for this project is Friday at five. (hạn chót)", ["deadline"], "deadline: hạn chót."),
      fill("", "I'm sorry, I forgot to ___ the document to my email. (đính kèm)", ["attach"], "attach: đính kèm."),
      fill("", "Customers must pay a 20% ___ before we start. (tiền đặt cọc)", ["deposit"], "deposit: tiền đặt cọc."),
      fill("", "That model is out of ___ until next month. (hết hàng)", ["stock"], "out of stock: hết hàng."),
      fill("", "She got a ___ and now leads the team. (thăng chức)", ["promotion"], "promotion: thăng chức."),
      fill("", "I'm ___ to seafood, so I'll have the chicken. (dị ứng)", ["allergic"], "allergic to: dị ứng với."),
      fill("", "Keep the ___ from the taxi so the company can pay you back. (biên lai)", ["receipt"], "receipt: biên lai, chữ p câm."),
      fill("", "I ___ to the head of marketing. (báo cáo cho, dưới quyền)", ["report"], "report to: báo cáo cho."),
      ask("We can't meet tomorrow. Let's ___ the meeting until Tuesday.", ["postpone", "attach", "afford"], 0, "postpone: hoãn lại."),
      ask("That price is over our ___. Can you do better?", ["agenda", "budget", "receipt"], 1, "budget: ngân sách."),
      ask("I'm calling to ___ on the email I sent last week.", ["wrap up", "sort out", "follow up"], 2, "follow up on: hỏi lại, theo dõi tiếp."),
      ask("Don't worry, the phone is still under ___.", ["warranty", "refund", "benefits"], 0, "under warranty: còn bảo hành."),
      ask("Put your card away. This is my ___.", ["host", "treat", "bill"], 1, "my treat: để tôi mời."),
      ask("I'd prefer an ___ seat so I can get up easily.", ["aisle", "agenda", "achievement"], 0, "aisle seat: ghế sát lối đi."),
      ask("Three ___ came for the interview this morning.", ["suppliers", "candidates", "shifts"], 1, "candidate: ứng viên."),
      ask("What's the main ___ of your job?", ["exchange rate", "inconvenience", "responsibility"], 2, "responsibility: trách nhiệm."),
      hear("invoice", ["lời mời", "hóa đơn đòi thanh toán", "giọng nói"], 1, "invoice /ˈɪnvɔɪs/: hóa đơn đòi thanh toán.", "b", "Bạn nghe thấy từ nào? Chọn nghĩa."),
      hear("luggage", ["hành lý", "ngôn ngữ", "bữa trưa"], 0, "luggage /ˈlʌɡɪdʒ/: hành lý.", "b", "Bạn nghe thấy từ nào? Chọn nghĩa."),
      hear("priority", ["sự riêng tư", "giải thưởng", "việc ưu tiên"], 2, "priority /praɪˈɒrəti/: việc ưu tiên.", "b", "Bạn nghe thấy từ nào? Chọn nghĩa."),
      hear("resign", ["thiết kế lại", "xin nghỉ việc", "ký tên"], 1, "resign /rɪˈzaɪn/: xin nghỉ việc, chữ g câm.", "b", "Bạn nghe thấy từ nào? Chọn nghĩa."),
    ]),
  }),
];
