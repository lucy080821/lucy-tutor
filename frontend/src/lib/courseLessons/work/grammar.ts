// Module Ngữ pháp để nói của khóa người đi làm: 8 buổi + bài thi
import { WORK_BASE } from "../../speaking/workBase";
import { fill as rawFill } from "../build";
import type { CourseLesson, Question } from "../types";
import { ask, base, exam, num } from "./build";
import { EXTRA_1 } from "./extra-1";

const gap = (q: string, accept: string[], why: string) => rawFill("", q, accept, why);
const row = (name: string, desc: string) => ({ name, desc });
const say = (en: string, vi: string) => ({ en, vi });
const own = (cue: string, sample: string, note?: string) => ({ cue, sample, note });

type G = { warm: Question[]; intro: string[]; rules: { name: string; desc: string }[]; traps: { name: string; desc: string }[]; drill: Question[]; lines: { en: string; vi: string }[]; write: ReturnType<typeof own>[]; todo: string };
const gram = (slug: string, title: string, g: G) => base(slug, [
  [{ t: "quiz", title: "Bạn chọn câu nào?", intro: "Chọn theo cảm giác trước, quy tắc ở bước sau.", qs: num("k", g.warm) }],
  [{ t: "text", title, body: g.intro }, { t: "rules", title: "Cách dùng", items: g.rules }, { t: "rules", title: "Lỗi hay gặp", items: g.traps }],
  [{ t: "quiz", title: "Bài tập", intro: "Câu có chỗ trống thì gõ từ còn thiếu, dạng của động từ trong ngoặc phải tự đổi. Viết tắt hay viết đủ đều được.", qs: num("b", g.drill) }],
  [{ t: "lines", title: "Nói thành câu", intro: "Nghe, nói theo, rồi ghi âm. Nói tới khi không cần nhìn chữ.", items: g.lines }],
  [{ t: "compose", title: "Viết về chính bạn", intro: "Tự viết rồi so với câu mẫu. Sau đó đọc to câu của bạn.", items: g.write }, { t: "todo", title: "Trong hôm nay", items: [g.todo] }],
], EXTRA_1[slug]);

export const WORK_GRAMMAR: CourseLesson[] = [
  gram("hien-tai-don-va-tiep-dien", "Thường ngày hay ngay lúc này?", {
    warm: [
      ask("Đồng nghiệp mới hỏi bạn làm nghề gì.", ["I work in sales.", "I'm working in sales now.", "I am work in sales."], 0, "Công việc là chuyện lâu dài, dùng hiện tại đơn."),
      ask("Khách gọi đúng lúc bạn đang họp.", ["I have a meeting every day.", "I'm having a meeting right now.", "I have meeting."], 1, "Việc đang diễn ra, dùng am/is/are + V-ing."),
    ],
    intro: ["Hiện tại đơn nói về điều **đúng lâu dài hoặc lặp lại**. Hiện tại tiếp diễn nói về điều **đang xảy ra hoặc chỉ tạm thời** trong giai đoạn này.", "Tiếng Việt dùng chung một động từ cho cả hai, nên bạn phải tự hỏi: **chuyện này luôn vậy, hay chỉ lúc này?**"],
    rules: [row("I work, she works", "**Thói quen, lịch cố định, sự thật**. Đi với every day, usually, on Mondays."), row("I'm working, she's working", "**Đang làm, hoặc tạm thời**. Đi với now, at the moment, this week."), row("know, want, need, like", "Động từ chỉ trạng thái, **không dùng dạng -ing**: I need, không nói I'm needing.")],
    traps: [row("Quên -s", "She works here, không phải she work here."), row("Thừa am", "I agree, không phải I am agree."), row("Quên do/does khi phủ định", "**He doesn't work here**, không phải he not work here.")],
    drill: [
      gap("She ___ (work) from home on Fridays.", ["works"], "Thứ Sáu nào cũng vậy, chủ ngữ she nên thêm -s."),
      gap("Sorry, I can't talk. I ___ (drive).", ["am driving", "I'm driving", "'m driving"], "Đang lái xe ngay lúc nói."),
      ask("We ___ a new app this month.", ["test", "are testing", "tests"], 1, "Chỉ trong tháng này, tạm thời nên dùng tiếp diễn."),
      gap("My boss ___ (not / like) long emails.", ["doesn't like", "does not like"], "Like chỉ trạng thái, chủ ngữ là một người nên dùng doesn't."),
      ask("What ___ your company do?", ["is", "do", "does"], 2, "Hỏi về hoạt động thường ngày của một công ty: does."),
      ask("Chọn câu đúng.", ["I'm needing your help.", "I need your help.", "I need help your."], 1, "Need không dùng dạng -ing."),
      gap("They ___ (stay) at the Hilton this week.", ["are staying", "they're staying", "'re staying"], "Chỉ ở tuần này, tạm thời."),
      ask("Chọn câu đúng.", ["He usually arrives at eight.", "He is usually arrive at eight.", "He usually arrive at eight."], 0, "Thói quen, chủ ngữ he nên thêm -s."),
    ],
    lines: [say("I work in marketing, but I'm helping the sales team this week.", "Tôi làm marketing, nhưng tuần này tôi đang giúp nhóm kinh doanh."), say("She usually answers emails in the morning.", "Cô ấy thường trả lời email vào buổi sáng."), say("We're looking for a new supplier at the moment.", "Hiện chúng tôi đang tìm nhà cung cấp mới."), say("He doesn't work on Saturdays.", "Anh ấy không làm việc thứ Bảy.")],
    write: [own("Công việc của bạn là gì, hằng ngày làm gì?", "I work in accounting. I check invoices and write reports every day."), own("Tuần này bạn đang bận việc gì?", "This week I'm preparing a presentation for a new client.")],
    todo: "Lúc nghỉ trưa, nhìn quanh văn phòng và nói thầm 5 câu về việc mọi người đang làm.",
  }),
  gram("qua-khu-don", "Xong rồi, có thời điểm rõ ràng", {
    warm: [
      ask("Sếp hỏi hôm qua bạn làm gì.", ["I meet the client yesterday.", "I met the client yesterday.", "I have met the client yesterday."], 1, "Có yesterday nên dùng quá khứ đơn."),
      ask("Hỏi cuối tuần của đồng nghiệp.", ["Did you have a good weekend?", "Did you had a good weekend?", "Do you had a good weekend?"], 0, "Đã có did thì động từ về nguyên mẫu."),
    ],
    intro: ["Việc đã xong ở một thời điểm trong quá khứ thì **động từ phải đổi dạng**, dù câu đã có yesterday hay last week.", "Động từ có quy tắc thêm -ed. Những động từ hay dùng nhất lại bất quy tắc, nên **học thuộc 15 từ đầu tiên** là nói được phần lớn câu chuyện công việc."],
    rules: [row("called, finished, agreed", "Động từ có quy tắc: thêm -ed hoặc -d."), row("go-went, have-had, do-did, get-got, make-made", "Bất quy tắc nên thuộc trước."), row("send-sent, meet-met, tell-told, say-said, take-took", "Hay gặp ở chỗ làm."), row("didn't + nguyên mẫu, did + nguyên mẫu?", "I didn't send it. Did you send it?"), row("was / were", "Quá khứ của be: I was late. They were busy.")],
    traps: [row("Quên đổi động từ", "Yesterday I went, không phải yesterday I go."), row("Đổi hai lần", "I didn't go, không phải I didn't went."), row("Thêm did với be", "Were you busy, không phải did you busy.")],
    drill: [
      gap("We ___ (sign) the contract last Friday.", ["signed"], "Có last Friday, động từ có quy tắc."),
      gap("I ___ (send) you the file an hour ago.", ["sent"], "Send bất quy tắc: sent."),
      ask("I ___ see your message until this morning.", ["didn't", "don't", "wasn't"], 0, "Phủ định trong quá khứ với động từ thường: didn't."),
      ask("___ the meeting useful?", ["Did", "Was", "Were"], 1, "Useful là tính từ nên dùng be, the meeting số ít: was."),
      gap("She ___ (tell) me about the delay yesterday.", ["told"], "Tell bất quy tắc: told."),
      gap("Did they ___ (agree) with your idea?", ["agree"], "Sau did, động từ giữ nguyên mẫu."),
      ask("Chọn câu đúng.", ["He didn't came to work.", "He didn't come to work.", "He not came to work."], 1, "Sau didn't là nguyên mẫu."),
      gap("We ___ (have) a problem with the printer last week.", ["had"], "Have đổi thành had."),
    ],
    lines: [say("I met two new clients last week.", "Tuần trước tôi gặp hai khách mới."), say("We didn't finish on time, but we told them early.", "Chúng tôi không xong đúng hạn, nhưng đã báo họ sớm."), say("Did you get my email yesterday?", "Hôm qua bạn có nhận được email của tôi không?"), say("The meeting was long, but it went well.", "Cuộc họp dài nhưng diễn ra tốt đẹp.")],
    write: [own("Kể một việc bạn làm xong tuần trước.", "Last week I finished the sales report and sent it to my manager."), own("Kể một việc không như ý.", "The supplier didn't deliver on time, so we called another one.", "Có so để nối nguyên nhân và cách xử lý.")],
    todo: "Tối nay kể lại ngày của bạn bằng 5 câu, mỗi câu một động từ quá khứ khác nhau.",
  }),
  gram("hien-tai-hoan-thanh", "Quá khứ, nhưng còn liên quan tới bây giờ", {
    warm: [
      ask("Bạn vào công ty 3 năm trước và vẫn đang làm.", ["I work here for three years.", "I've worked here for three years.", "I worked here since three years."], 1, "Kéo dài tới giờ: have + V3 với for."),
      ask("Hỏi kinh nghiệm: từng tới Singapore chưa?", ["Have you ever been to Singapore?", "Did you ever been to Singapore?", "Are you ever go to Singapore?"], 0, "Hỏi trải nghiệm, không cần biết lúc nào."),
    ],
    intro: ["Dùng **have/has + V3** khi điều quan trọng là **kết quả hoặc kinh nghiệm ở hiện tại**, không phải lúc nào xảy ra.", "Hễ **nói rõ thời điểm** (yesterday, in 2023, two days ago) thì quay về **quá khứ đơn**."],
    rules: [row("I've worked here for two years", "Bắt đầu trong quá khứ, giờ vẫn tiếp tục."), row("for + khoảng thời gian", "for two years, for a long time."), row("since + mốc bắt đầu", "since 2023, since Monday."), row("just, already, yet", "I've just sent it. I've already paid. I haven't finished yet."), row("ever, never", "Have you ever...? I've never...")],
    traps: [row("Có mốc đã qua mà vẫn dùng have", "**I sent it yesterday**, không phải I've sent it yesterday."), row("Lẫn for và since", "for three months, since March."), row("Dùng V2 thay V3", "I've done it, không phải I've did it.")],
    drill: [
      ask("I've known him ___ 2020.", ["for", "since", "from"], 1, "2020 là mốc bắt đầu: since."),
      ask("She has been a manager ___ six months.", ["for", "since", "in"], 0, "Six months là khoảng thời gian: for."),
      gap("I have just ___ (send) the invoice.", ["sent"], "V3 của send là sent."),
      gap("We haven't ___ (receive) the payment yet.", ["received"], "Sau haven't là V3."),
      ask("I ___ to the client yesterday.", ["have spoken", "spoke", "have spoke"], 1, "Có yesterday nên dùng quá khứ đơn."),
      gap("Have you ever ___ (give) a presentation in English?", ["given"], "V3 của give là given."),
      ask("A: Can we start? B: Not yet. Tom ___.", ["hasn't arrived", "didn't arrived", "hasn't arrive"], 0, "Tới giờ vẫn chưa: hasn't + V3."),
      gap("He has already ___ (do) the report.", ["done"], "V3 của do là done."),
    ],
    lines: [say("I've worked in this industry since I left university.", "Tôi làm trong ngành này từ khi ra trường."), say("Have you finished the slides yet?", "Bạn làm xong slide chưa?"), say("We've just signed a new client.", "Chúng tôi vừa ký được khách mới."), say("I've never worked abroad, but I'd love to.", "Tôi chưa từng làm ở nước ngoài, nhưng rất muốn.")],
    write: [own("Bạn làm công việc này bao lâu rồi?", "I've been a designer for five years."), own("Nói một việc hôm nay đã xong và một việc chưa xong.", "I've already answered my emails, but I haven't called the bank yet.")],
    todo: "Viết một câu I've... for... và một câu I've... since... để dùng khi tự giới thiệu.",
  }),
  gram("noi-ve-tuong-lai", "Quyết ngay, đã định, hay đã hẹn?", {
    warm: [
      ask("Điện thoại reo, bạn tự nguyện nghe máy.", ["I'll get it.", "I'm going to get it.", "I get it."], 0, "Quyết định ngay lúc nói: will."),
      ask("Lịch đã chốt: 3 giờ gặp khách.", ["I'm meeting a client at three.", "I will meeting a client at three.", "I meeting a client at three."], 0, "Đã hẹn với người khác: am/is/are + V-ing."),
    ],
    intro: ["Tiếng Anh có vài cách nói tương lai. Người nghe hiểu cả khi bạn dùng chưa chuẩn, nhưng chọn đúng thì họ biết bạn **mới nghĩ ra, đã có ý định, hay đã chốt lịch**."],
    rules: [row("I'll + nguyên mẫu", "**Quyết ngay, đề nghị giúp, lời hứa**: I'll send it today."), row("I'm going to + nguyên mẫu", "**Đã có ý định từ trước**: We're going to hire two people."), row("I'm meeting...", "Lịch đã hẹn, thường kèm giờ hoặc ngày."), row("The train leaves at six", "Lịch cố định của tàu xe, sự kiện: hiện tại đơn.")],
    traps: [row("Thêm to sau will", "I will call, không phải I will to call."), row("Bỏ quên be", "I'm going to call, không phải I going to call."), row("Dùng will sau when, if", "I'll call you **when I arrive**, không phải when I will arrive.")],
    drill: [
      ask("This box is heavy. Wait, I ___ you.", ["'ll help", "'m helping", "help"], 0, "Đề nghị giúp ngay lúc nói."),
      ask("We've decided. We ___ a second office.", ["open", "'re going to open", "opening"], 1, "Đã có quyết định từ trước."),
      gap("I'm ___ (meet) the director at ten tomorrow.", ["meeting"], "Lịch đã hẹn: am + V-ing."),
      gap("I'll call you when I ___ (get) to the office.", ["get"], "Sau when dùng hiện tại đơn, dù nói về tương lai."),
      ask("Chọn câu đúng.", ["I will to send it tonight.", "I'll send it tonight.", "I'll sending it tonight."], 1, "Sau will là nguyên mẫu không có to."),
      ask("The flight ___ at 6:40 tomorrow morning.", ["leaves", "is leave", "leave"], 0, "Lịch bay cố định: hiện tại đơn."),
      gap("They're going to ___ (launch) the product in May.", ["launch"], "Sau going to là nguyên mẫu."),
      ask("Khách nói máy hỏng. Bạn hứa ngay.", ["I look into it today.", "I'll look into it today.", "I'm look into it today."], 1, "Lời hứa đưa ra lúc nói: will."),
    ],
    lines: [say("Don't worry, I'll take care of it.", "Đừng lo, tôi sẽ lo việc đó."), say("We're going to change our supplier next year.", "Năm sau chúng tôi định đổi nhà cung cấp."), say("I'm meeting the team at two this afternoon.", "Hai giờ chiều nay tôi họp nhóm."), say("I'll let you know as soon as I hear back.", "Có hồi âm là tôi báo bạn ngay.")],
    write: [own("Một lịch hẹn đã chốt tuần này.", "I'm having lunch with a client on Thursday."), own("Hứa với khách bạn sẽ làm gì tiếp theo.", "I'll check with our team and email you by five.")],
    todo: "Mở lịch làm việc và đọc 3 cuộc hẹn sắp tới bằng I'm meeting hoặc I'm having.",
  }),
  gram("dat-cau-hoi", "Hỏi đủ và hỏi khéo", {
    warm: [
      ask("Hỏi giá sản phẩm.", ["How much it costs?", "How much does it cost?", "How much is it cost?"], 1, "Cần does đứng trước chủ ngữ."),
      ask("Hỏi khách ở quầy lễ tân, lịch sự.", ["Who are you?", "Could I have your name, please?", "What your name?"], 1, "Câu đầu đúng ngữ pháp nhưng nghe như tra hỏi."),
    ],
    intro: ["Tiếng Việt hỏi bằng cách thêm không, gì, chưa ở cuối. Tiếng Anh phải đổi trật tự: **đưa do, does, did, be hoặc have lên trước chủ ngữ**.", "Với khách và cấp trên, hỏi vòng bằng Could you tell me... sẽ nhẹ hơn. Khi hỏi vòng, **phần sau quay lại trật tự câu kể**."],
    rules: [row("Do / Does / Did + chủ ngữ + V", "Do you ship to Hue? Did they call?"), row("Wh- + trợ động từ + chủ ngữ + V", "When does the shop open? Where did you park?"), row("Be đảo lên trước", "Is he in today? Where are the files?"), row("Could you tell me + câu kể", "Could you tell me when the shop opens?"), row("Do you know if...", "**Dùng khi hỏi có hay không**: Do you know if he's in?")],
    traps: [row("Quên trợ động từ", "Where do you work, không phải where you work."), row("Đảo hai lần khi hỏi vòng", "**Could you tell me where it is**, không phải where is it."), row("Hỏi chủ ngữ mà thêm did", "Who called, không phải who did call.")],
    drill: [
      gap("What time ___ the meeting start?", ["does", "did"], "The meeting số ít: does cho lịch, did nếu hỏi việc đã qua."),
      ask("Where ___ you study before this job?", ["do", "did", "are"], 1, "Hỏi chuyện đã qua: did."),
      ask("Could you tell me where ___?", ["is the lift", "the lift is", "does the lift"], 1, "Hỏi vòng thì trở về trật tự câu kể."),
      ask("Do you know ___ he's free today?", ["if", "that", "what"], 0, "Hỏi có hay không thì dùng if."),
      ask("___ sent this email?", ["Who did", "Who", "Whom"], 1, "Who là chủ ngữ nên không cần did."),
      gap("How long ___ you worked here?", ["have"], "Hỏi khoảng thời gian tới giờ: have you worked."),
      ask("Chọn câu đúng.", ["What you do mean?", "What do you mean?", "What are you mean?"], 1, "Mean là động từ thường: do you mean."),
      ask("Nhờ khách nhắc lại, lịch sự nhất.", ["What?", "Say again.", "Could you say that again, please?"], 2, "Could you..., please là an toàn trong mọi tình huống."),
    ],
    lines: [say("Could you tell me when the report is due?", "Bạn cho tôi biết khi nào phải nộp báo cáo?"), say("What do you think of the new design?", "Bạn thấy thiết kế mới thế nào?"), say("Do you know if she's available this afternoon?", "Bạn có biết chiều nay cô ấy rảnh không?"), say("How did you hear about our company?", "Bạn biết tới công ty chúng tôi từ đâu?")],
    write: [own("Hỏi đồng nghiệp mới hai câu để làm quen.", "Where did you work before? How are you finding it here?"), own("Hỏi vòng khách về thời gian giao hàng họ cần.", "Could you tell me when you need the delivery?")],
    todo: "Viết sẵn 5 câu hỏi bạn có thể hỏi bất kỳ vị khách nước ngoài nào.",
  }),
  gram("nho-de-nghi-khuyen", "Cùng một ý, nhiều mức lịch sự", {
    warm: [
      ask("Nhờ sếp xem giúp tài liệu.", ["Check this.", "Could you have a look at this, please?", "You must check this."], 1, "Could you... please lịch sự mà vẫn tự nhiên."),
      ask("Khuyên đồng nghiệp đang ốm.", ["You should see a doctor.", "You should to see a doctor.", "You should seeing a doctor."], 0, "Sau should là nguyên mẫu không có to."),
    ],
    intro: ["Can, could, would, should, must đứng trước **động từ nguyên mẫu, không thêm -s, không thêm to**. Nhờ người khác thì câu càng dài càng mềm.", "Must nghe như ra lệnh. Với đồng nghiệp, hãy **dùng need to hoặc have to**."],
    rules: [row("Can / Could you...?", "Nhờ việc. Could lịch sự hơn can."), row("Would you mind + V-ing?", "Rất lịch sự: Would you mind waiting? Đồng ý thì đáp: Not at all."), row("Shall I...? / Would you like me to...?", "Đề nghị giúp người khác."), row("You should... / You could...", "Khuyên. Could nhẹ hơn, như đưa một lựa chọn."), row("have to / don't have to", "Bắt buộc / không cần thiết. Mustn't mới là cấm.")],
    traps: [row("Thêm to", "I can help, không phải I can to help."), row("Hiểu sai don't have to", "You don't have to come nghĩa là **không cần tới, không phải cấm tới**."), row("Would you mind + to", "**Would you mind sending**, không phải would you mind to send.")],
    drill: [
      gap("Would you mind ___ (send) that again?", ["sending"], "Sau would you mind là V-ing."),
      ask("You ___ wear a tie. It's casual.", ["mustn't", "don't have to", "must"], 1, "Không cần thiết: don't have to."),
      ask("Khách đang xách nhiều đồ. Bạn đề nghị.", ["Shall I carry that for you?", "You carry that?", "Do I must carry that?"], 0, "Shall I... là lời đề nghị giúp."),
      gap("You should ___ (talk) to HR about it.", ["talk"], "Sau should là nguyên mẫu."),
      ask("He ___ speak Japanese.", ["cans", "can", "can to"], 1, "Can không thêm -s và không có to."),
      ask("A: Would you mind opening the window? B: ___ (đồng ý)", ["Yes, I would.", "Not at all.", "Yes, I mind."], 1, "Câu hỏi là có phiền không, nên đồng ý thì đáp Not at all."),
      gap("She has ___ leave early today. Her son is sick.", ["to"], "Has to + nguyên mẫu: phải."),
      ask("Câu nào mềm nhất để góp ý?", ["You must change this slide.", "Change this slide.", "You could change this slide, maybe."], 2, "Could đưa ra một lựa chọn thay vì ra lệnh."),
    ],
    lines: [say("Could you send me the updated file, please?", "Bạn gửi giúp tôi tập tin mới nhất nhé?"), say("Would you mind waiting for five minutes?", "Bạn chờ năm phút có phiền không?"), say("Would you like me to book the room?", "Bạn có muốn tôi đặt phòng không?"), say("You don't have to decide today.", "Bạn không cần quyết định hôm nay.")],
    write: [own("Nhờ đồng nghiệp làm giúp một việc, có lý do.", "Could you cover my shift on Friday? I have to take my mother to hospital."), own("Khuyên một người mới vào công ty.", "You should ask a lot of questions in your first week.")],
    todo: "Lần tới nhờ ai việc gì qua tin nhắn tiếng Anh, bắt đầu bằng Could you hoặc Would you mind.",
  }),
  gram("so-luong-va-so-sanh", "Đếm được hay không, hơn hay nhất", {
    warm: [
      ask("Chúng ta không còn nhiều thời gian.", ["We don't have many time.", "We don't have much time.", "We don't have a lot time."], 1, "Time không đếm được: much time, hoặc a lot of time."),
      ask("Gói này rẻ hơn gói kia.", ["This plan is more cheap.", "This plan is cheaper.", "This plan is more cheaper."], 1, "Tính từ ngắn thêm -er, không dùng kèm more."),
    ],
    intro: ["Khi bàn giá và số liệu, bạn cần hai việc: **chọn đúng much hay many**, và so sánh hai phương án cho gọn."],
    rules: [row("many, a few, fewer", "Danh từ đếm được: many orders, a few days."), row("much, a little, less", "**Không đếm được**: much money, a little time, less work."), row("a lot of", "Dùng cho cả hai, an toàn khi chưa chắc."), row("cheaper than / more expensive than", "Từ ngắn thêm -er, từ dài thêm more."), row("the cheapest / the most expensive", "So sánh nhất, luôn có the."), row("as fast as / not as fast as", "Bằng, hoặc không bằng.")],
    traps: [row("Thêm -s vào từ không đếm được", "information, advice, equipment, feedback **không có -s**."), row("Bất quy tắc", "good, better, the best. bad, worse, the worst."), row("than, không phải then", "Better than last year.")],
    drill: [
      ask("How ___ people are coming?", ["much", "many", "lot"], 1, "People đếm được."),
      ask("Can you give me some ___?", ["advices", "advice", "an advice"], 1, "Advice không đếm được."),
      gap("This quarter was ___ (good) than the last one.", ["better"], "Good bất quy tắc: better."),
      gap("It's the ___ (cheap) option we have.", ["cheapest"], "So sánh nhất, từ ngắn: -est."),
      ask("The new system is ___ than the old one.", ["more reliable", "reliabler", "most reliable"], 0, "Từ dài: more + tính từ + than."),
      ask("We made ___ mistakes this month. Great job!", ["less", "fewer", "little"], 1, "Mistakes đếm được: fewer."),
      gap("Our office isn't as big ___ yours.", ["as"], "Not as + tính từ + as: không bằng."),
      gap("Sales were ___ (bad) than we expected.", ["worse"], "Bad bất quy tắc: worse."),
    ],
    lines: [say("We don't have much time, but we have a lot of options.", "Chúng ta không có nhiều thời gian nhưng có nhiều lựa chọn."), say("This model is cheaper and more reliable than the old one.", "Mẫu này rẻ hơn và bền hơn mẫu cũ."), say("It's the best offer I can make today.", "Đây là mức tốt nhất tôi đưa ra được hôm nay."), say("Sales were a little lower than last month.", "Doanh số thấp hơn tháng trước một chút.")],
    write: [own("So sánh công việc hiện tại với công việc trước (hoặc với hồi đi học).", "My new job is more interesting than my old one, but the hours are longer."), own("Giới thiệu sản phẩm tốt nhất của công ty bạn.", "This is our most popular model because it uses less power.")],
    todo: "So sánh hai quán ăn gần chỗ làm bằng 4 câu: giá, độ ngon, khoảng cách, chỗ nào nhất.",
  }),
  gram("cau-dieu-kien", "Nếu có thể, và nếu mà", {
    warm: [
      ask("Khách mua 100 cái, bạn sẽ giảm 5%.", ["If you will order 100, we give 5% off.", "If you order 100, we'll give you 5% off.", "If you ordered 100, we give 5% off."], 1, "Điều kiện có thể xảy ra: if + hiện tại, will + V."),
      ask("Góp ý nhẹ nhàng cho đồng nghiệp.", ["If I were you, I'd call them first.", "If I am you, I call them first.", "If I be you, I will call them."], 0, "Không có thật ở hiện tại: if + quá khứ, would + V."),
    ],
    intro: ["**Loại 1 nói chuyện có thể xảy ra**, dùng nhiều nhất khi thương lượng. **Loại 2 nói chuyện tưởng tượng hoặc khó xảy ra**, dùng để khuyên và để đề nghị cho mềm.", "Vế if và vế chính đổi chỗ được. **If đứng trước thì có dấu phẩy khi viết**, có quãng nghỉ khi nói."],
    rules: [row("If you pay today, we'll ship tomorrow", "Loại 1: hiện tại đơn, will + nguyên mẫu."), row("If we had more time, we'd test it again", "Loại 2: quá khứ đơn, would + nguyên mẫu."), row("If I were you, I'd...", "Khuyên thật nhẹ nhàng."), row("unless = if not", "We'll miss the deadline unless we start now.")],
    traps: [row("Will đứng sau if", "If you need, không phải if you will need."), row("Dùng quá khứ để nói chuyện đã qua", "If I had time là **bây giờ tôi không có thời gian**, không phải hôm qua."), row("Vừa unless vừa not", "**Unless you pay**, không phải unless you don't pay.")],
    drill: [
      gap("If you ___ (sign) this week, we'll include free training.", ["sign"], "Sau if dùng hiện tại đơn."),
      gap("If they cancel, we ___ (lose) the deposit.", ["will lose", "we'll lose", "'ll lose"], "Loại 1, vế chính: will + nguyên mẫu."),
      ask("If I ___ more money, I'd start my own business.", ["have", "had", "will have"], 1, "Tưởng tượng ở hiện tại: quá khứ đơn."),
      ask("If I were you, I ___ accept that offer.", ["won't", "wouldn't", "didn't"], 1, "Loại 2, vế chính: would."),
      ask("We can't start ___ you send the documents.", ["if", "unless", "when"], 1, "Unless nghĩa là nếu không."),
      gap("What would you do if you ___ (lose) your job?", ["lost"], "Giả định: quá khứ đơn của lose là lost."),
      ask("Chọn câu đúng để thương lượng.", ["If you will reduce the price, we order more.", "If you reduce the price, we'll order more.", "If you reduced the price, we order more."], 1, "If + hiện tại, will + V."),
      gap("If it ___ (rain) tomorrow, we'll meet online.", ["rains"], "It là ngôi thứ ba số ít nên thêm -s."),
    ],
    lines: [say("If you order today, we'll deliver on Friday.", "Nếu bạn đặt hôm nay, thứ Sáu chúng tôi giao."), say("If I were you, I'd ask for more time.", "Nếu là bạn, tôi sẽ xin thêm thời gian."), say("We'll miss the deadline unless we get some help.", "Chúng ta sẽ trễ hạn nếu không có người giúp."), say("If we had a bigger team, we could finish this month.", "Nếu có đội đông hơn, tháng này chúng ta làm xong được.")],
    write: [own("Đưa một điều kiện cho khách: họ làm gì, bạn làm gì.", "If you pay in advance, we'll give you a three percent discount."), own("Nếu được làm sếp một ngày, bạn đổi điều gì?", "If I were the boss for a day, I'd cancel all the Monday meetings.")],
    todo: "Nghĩ tới lần mặc cả gần nhất và nói lại nó bằng 2 câu if.",
  }),
  exam(WORK_BASE[1].exam, {
    minutes: 15, intro: "10 câu điền và 10 câu chọn, trộn cả 8 buổi. Đúng từ 14 câu là đạt. Hết giờ vẫn nộp được, thi lại bao nhiêu lần cũng được.",
    qs: num("t", [
      gap("Lan ___ (work) in our Hanoi office. She's been there for years.", ["works"], "Sự thật lâu dài, chủ ngữ là một người."),
      gap("Please be quiet. They ___ (interview) someone next door.", ["are interviewing", "they're interviewing", "'re interviewing"], "Đang diễn ra lúc nói."),
      gap("We ___ (meet) the new supplier two days ago.", ["met"], "Có two days ago: quá khứ đơn của meet."),
      gap("I haven't ___ (speak) to her yet.", ["spoken"], "Sau haven't là V3: spoken."),
      gap("I'll email you when I ___ (finish) the draft.", ["finish"], "Sau when dùng hiện tại đơn, dù nói tương lai."),
      gap("Where ___ he work before he joined us?", ["did"], "Hỏi chuyện đã qua."),
      gap("Would you mind ___ (repeat) the last part?", ["repeating"], "Would you mind + V-ing."),
      gap("This version is ___ (easy) to use than the old one.", ["easier"], "Từ kết thúc bằng -y: easier."),
      gap("If we ___ (leave) now, we'll catch the train.", ["leave"], "Điều kiện có thể xảy ra: if + hiện tại đơn."),
      gap("If I ___ you, I'd take the job.", ["were", "was"], "If I were you: khuyên nhẹ nhàng."),
      ask("Which sentence is correct?", ["I am agree with you.", "I agree with you.", "I'm agreeing you."], 1, "Agree là động từ thường, không đi với am."),
      ask("She ___ here since March.", ["works", "has worked", "worked"], 1, "Since March, tới giờ vẫn làm."),
      ask("I ___ him yesterday, but he didn't answer.", ["called", "have called", "call"], 0, "Có yesterday: quá khứ đơn."),
      ask("The phone's ringing. OK, I ___ it.", ["get", "'m getting", "'ll get"], 2, "Quyết ngay lúc nói: will."),
      ask("Could you tell me ___?", ["where is the exit", "where the exit is", "where does the exit"], 1, "Hỏi vòng: trật tự câu kể."),
      ask("You ___ bring your laptop. We have one here.", ["mustn't", "don't have to", "have to"], 1, "Không cần thiết: don't have to."),
      ask("We don't have ___ information about them.", ["many", "much", "a few"], 1, "Information không đếm được."),
      ask("It's ___ hotel in the city.", ["the most expensive", "the expensivest", "more expensive"], 0, "So sánh nhất, từ dài: the most."),
      ask("We won't make a profit ___ we cut costs.", ["if", "unless", "because"], 1, "Unless: nếu không cắt chi phí."),
      ask("Who ___ the window?", ["did break", "broke", "did broke"], 1, "Who là chủ ngữ nên không dùng did."),
    ]),
  }),
];
