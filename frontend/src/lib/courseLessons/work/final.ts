// Thi cuối khóa người đi làm, phần kiến thức. Phần nói là đề "work-cuoi-khoa" ở lib/speaking/tests.json.
import { WORK_FINAL } from "../../speaking/workBase";
import { fill } from "../build";
import type { CourseLesson } from "../types";
import { ask, exam, hear, num } from "./build";

const HEAR = "Nghe rồi chọn ý đúng.";
export const WORK_FINAL_PAPER: CourseLesson = exam(WORK_FINAL, {
  minutes: 20, intro: "24 câu và 4 câu đọc to, trộn phát âm, ngữ pháp và từ vựng trong tình huống công việc. Mỗi phần tính một nửa số điểm, cần 70/100 để đạt. Thi lại bao nhiêu lần cũng được.",
  qs: num("t", [
    fill("", "I've ___ (work) with this supplier since 2022.", ["worked"], "Kéo dài từ 2022 tới giờ: have + V3."),
    fill("", "If you pay a deposit today, we ___ (start) on Monday.", ["will start", "we'll start", "'ll start"], "Điều kiện có thể xảy ra: will + nguyên mẫu."),
    fill("", "Would you mind ___ (send) the invoice again?", ["sending"], "Would you mind + V-ing."),
    fill("", "The client ___ (complain) about the delay last night.", ["complained"], "Có last night: quá khứ đơn."),
    fill("", "Could you give us a quick ___ on the project? (thông tin cập nhật)", ["update"], "a quick update: cập nhật nhanh."),
    fill("", "We ___ (not / receive) your payment yet.", ["haven't received", "have not received"], "Có yet: hiện tại hoàn thành phủ định."),
    fill("", "The new plan is ___ (good) than the old one.", ["better"], "Good bất quy tắc: better."),
    fill("", "Thank you in ___ for your help. (trước)", ["advance"], "in advance: trước."),
    ask("A client asks for a 30% discount. You can only give 10%.", ["No. That's impossible.", "I can't go that far, but if you order 200, I can offer ten percent.", "If you will order 200, I give ten percent."], 1, "Từ chối kèm điều kiện, đúng cấu trúc if + hiện tại."),
    ask("You didn't catch what your boss said on a call.", ["What?", "Sorry, could you say that again, please?", "You speak too fast."], 1, "Could you... please lịch sự trong mọi tình huống."),
    ask("A customer is angry about a faulty phone.", ["I'm sorry about that. Let me look into it right away.", "It's not my responsibility.", "You should read the policy."], 0, "Xin lỗi, rồi nói ngay việc bạn sẽ làm."),
    ask("You disagree with a colleague's idea.", ["You are wrong.", "I'm not agree.", "I see your point, but I'm worried about the budget."], 2, "Công nhận trước rồi mới nêu lo ngại."),
    ask("The interviewer asks: How long have you been in this industry?", ["Since five years.", "For five years.", "Five years ago."], 1, "Khoảng thời gian: for."),
    ask("A guest at dinner says: What do you recommend?", ["You should try the local fish. It's not too spicy.", "I recommend you to eating fish.", "Yes, I do."], 0, "You should + nguyên mẫu, kèm một lý do."),
    ask("You want to end a meeting.", ["Finish now.", "Let's wrap up. So, the next step is the draft.", "The meeting is dead."], 1, "wrap up: kết thúc, rồi chốt việc tiếp theo."),
    ask("You need to move an appointment.", ["I can't come. Bye.", "Do you mind if we postpone it until Thursday?", "Would you mind to postpone?"], 1, "Do you mind if + câu: hỏi ý trước khi đổi."),
    hear("We finished the draft yesterday, but the client hasn't replied yet.", ["Bản nháp chưa xong.", "Khách chưa trả lời.", "Khách đã trả lời hôm qua."], 1, "hasn't replied yet: vẫn chưa trả lời.", "us-m2", HEAR),
    hear("I can do Tuesday, but I can't do Thursday.", ["Người nói rảnh thứ Ba.", "Người nói rảnh thứ Năm.", "Người nói rảnh cả hai ngày."], 0, "can đọc lướt, can't đọc rõ và dài.", "au-f2", HEAR),
    hear("It's fifteen dollars, not fifty.", ["15 đô", "50 đô", "55 đô"], 0, "fifteen kéo dài âm cuối, và câu nói rõ không phải fifty.", "uk-m2", HEAR),
    hear("If the parts arrive on time, we'll ship on Friday.", ["Chắc chắn giao thứ Sáu.", "Đã giao thứ Sáu.", "Giao thứ Sáu nếu linh kiện tới kịp."], 2, "If đưa ra điều kiện.", "us-f1", HEAR),
    hear("Could you ask him to call me back before noon?", ["Người nói sẽ gọi lại buổi chiều.", "Người nói muốn được gọi lại trước buổi trưa.", "Người nói muốn gặp lúc trưa."], 1, "call me back before noon: gọi lại cho tôi trước buổi trưa.", "au-m2", HEAR),
    hear("You don't have to come in tomorrow.", ["Mai không được tới.", "Mai phải tới.", "Mai không cần tới."], 2, "don't have to: không cần, khác với mustn't là cấm.", "uk-f2", HEAR),
    hear("We used to have two offices, but we closed one last year.", ["Giờ có hai văn phòng.", "Giờ có một văn phòng.", "Sắp mở thêm văn phòng."], 1, "closed one last year: năm ngoái đóng một nơi.", "us-m3", HEAR),
    hear("I'd take the job if the salary were a little higher.", ["Người nói đã nhận việc.", "Người nói thích mức lương này.", "Lương chưa đủ để người nói nhận việc."], 2, "Câu if loại 2: lương hiện chưa cao tới mức đó.", "au-f1", HEAR),
  ]),
  read: [
    { en: "Thank you for joining us this month.", vi: "Cảm ơn bạn đã tham gia cùng chúng tôi tháng này." },
    { en: "We changed the third page and checked the prices.", vi: "Chúng tôi đã sửa trang thứ ba và kiểm tra giá." },
    { en: "I'd like to point out one risk with this contract.", vi: "Tôi muốn chỉ ra một rủi ro của hợp đồng này." },
    { en: "If you need anything else, just let me know.", vi: "Nếu cần gì thêm, cứ báo tôi." },
  ],
});
