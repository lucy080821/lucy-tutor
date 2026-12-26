// Phát âm, module 3: trọng âm từ, mỗi buổi 1 quy tắc. Buổi đầu (nghe ra âm tiết mạnh) nằm ở pronunciation-2.ts.
import { lesson, mc, todo } from "./build";
import type { Block, CourseLesson } from "./types";

type W = [en: string, ipa: string, vi: string, beat: string];
type Beat = [word: string, answer: number, why: string];
type Line = [en: string, vi: string];
/** Câu chọn âm tiết mạnh, nghe bằng giọng Anh–Anh */
const beat = (id: string, [word, answer, why]: Beat) => mc(id, `Âm tiết nào mạnh nhất trong ${word}?`, ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3", ...(answer > 2 ? ["Âm tiết 4"] : [])], answer, why, { say: { text: word, voice: "a" } });
const lines = (rows: Line[]) => rows.map(([en, vi]) => ({ en, vi }));

/** Mỗi buổi cùng một khung: đoán trước, quy tắc, đọc theo, bài có chấm, 3 câu mỗi ngày */
type Topic = { slug: string; title: string; goal: string; warm: string; guess: Beat[]; why: string[]; rules: [string, string][]; words: W[]; try: Beat[]; test: Beat[]; more?: Block[]; read: Line[]; daily: Line[]; home: string[] };
const topic = (t: Topic): CourseLesson => lesson("phat-am", t.slug, t.title, t.goal, [
  [{ t: "text", body: [t.warm] }, { t: "quiz", title: "Âm tiết nào mạnh nhất?", intro: "Đọc thầm rồi đoán trước, chọn xong mới bấm nghe.", qs: t.guess.map((b, i) => beat(`k${i}`, b)) }],
  [{ t: "text", title: "Quy tắc của buổi này", body: t.why }, { t: "rules", title: "Nhớ mấy điều sau", items: t.rules.map(([name, desc]) => ({ name, desc })) }, ...(t.more ?? [])],
  [{ t: "words", title: "Nghe rồi đọc theo, vỗ tay vào âm tiết mạnh", items: t.words.map(([en, ipa, vi, ex]) => ({ en, ipa, vi, ex })) }, { t: "quiz", title: "Dùng quy tắc để đoán", qs: t.try.map((b, i) => beat(`t${i}`, b)) }],
  [{ t: "test", minutes: 10, intro: `${t.test.length} câu chọn âm tiết mạnh và ${t.read.length} câu đọc to. Máy kiểm tra được bạn đọc đủ từ, còn độ mạnh nhẹ thì bạn tự so với giọng mẫu.`, qs: t.test.map((b, i) => beat(`${i + 1}`, b)), read: lines(t.read) }],
  [{ t: "review" }],
  [{ t: "lines", title: "Đọc theo 3 câu này mỗi ngày", intro: "Chỗ gạch chân đọc dài và to hơn hẳn. Phần còn lại đọc nhẹ và nhanh.", items: lines(t.daily) }, ...todo("Trước buổi sau", ...t.home)],
]);

export const PRONUNCIATION_STRESS: CourseLesson[] = [
  topic({
    slug: "trong-am-danh-tu-tinh-tu", title: "Danh từ, tính từ hai âm tiết", goal: "Sau buổi này bạn nhấn đúng phần lớn danh từ và tính từ hai âm tiết, và nhớ được các ngoại lệ hay gặp.",
    warm: "Hai từ đầu theo quy tắc, từ thứ ba là ngoại lệ.",
    guess: [["window", 0, "WIN-dow: /ˈwɪndəʊ/."], ["lovely", 0, "LOVE-ly: /ˈlʌvli/."], ["idea", 1, "i-DEA: /aɪˈdɪə/. Ngoại lệ hay bị nhấn sai."]],
    why: ["Phần lớn danh từ và tính từ hai âm tiết nhấn âm tiết đầu. Gặp một danh từ lạ, cứ nhấn đầu là khả năng đúng cao.", "Khi âm tiết đầu mạnh, âm tiết sau thu nhỏ lại, thường còn /ə/ hoặc /ɪ/: doctor đọc là /ˈdɒktə/, không phải “đốc-to” đều nhau."],
    rules: [["Danh từ", "Nhấn đầu: DOC-tor, MAR-ket, PRO-blem, STU-dent."], ["Tính từ", "Nhấn đầu: BU-sy, HEA-vy, CLE-ver, QUI-et."], ["Danh từ ngoại lệ", "ho-TEL, ma-CHINE, i-DEA, po-LICE, ad-VICE, mis-TAKE. Nhiều từ mượn từ tiếng Pháp giữ nhấn cuối."], ["Tính từ bắt đầu bằng a-", "a-LONE, a-WAKE, a-FRAID, a-SLEEP: chữ a đầu luôn là /ə/ nhẹ."]],
    words: [["doctor", "/ˈdɒktə/", "bác sĩ", "DOC-tor"], ["market", "/ˈmɑːkɪt/", "chợ", "MAR-ket"], ["quiet", "/ˈkwaɪət/", "yên tĩnh", "QUI-et"], ["machine", "/məˈʃiːn/", "máy", "ma-CHINE"], ["advice", "/ədˈvaɪs/", "lời khuyên", "ad-VICE"], ["alone", "/əˈləʊn/", "một mình", "a-LONE"]],
    try: [["problem", 0, "Danh từ: PRO-blem."], ["police", 1, "Ngoại lệ: po-LICE."], ["heavy", 0, "Tính từ: HEA-vy."], ["afraid", 1, "Tính từ bắt đầu bằng a-: a-FRAID."]],
    test: [["student", 0, "Danh từ: STU-dent."], ["mistake", 1, "Ngoại lệ: mis-TAKE."], ["clever", 0, "Tính từ: CLE-ver."], ["awake", 1, "Tính từ bắt đầu bằng a-: a-WAKE."], ["message", 0, "Danh từ: MES-sage, /ˈmesɪdʒ/."], ["machine", 1, "Ngoại lệ: ma-CHINE."], ["busy", 0, "Tính từ: BU-sy, /ˈbɪzi/."], ["advice", 1, "Ngoại lệ: ad-VICE."]],
    read: [["The {doc}tor gave me good ad{vice}.", "Bác sĩ cho tôi lời khuyên hay."], ["This ma{chine} is very {hea}vy.", "Cái máy này rất nặng."], ["The {mar}ket is {bu}sy in the {morn}ing.", "Buổi sáng chợ rất đông."], ["I had a good i{dea} about the {pro}blem.", "Tôi có một ý hay về vấn đề đó."]],
    daily: [["The ho{tel} is {qui}et and {love}ly.", "Khách sạn yên tĩnh và dễ thương."], ["I was a{lone} and a{fraid}.", "Tôi ở một mình và thấy sợ."], ["It was my mis{take}, not the {stu}dent's.", "Đó là lỗi của tôi, không phải của học sinh."]],
    home: ["Viết 10 đồ vật trong phòng bằng tiếng Anh, đoán trọng âm rồi tra từ điển xem đúng mấy từ.", "Chép 6 danh từ ngoại lệ vào một tờ giấy nhỏ, đọc to mỗi sáng."],
  }),
  topic({
    slug: "trong-am-dong-tu", title: "Động từ hai âm tiết", goal: "Sau buổi này bạn biết động từ nào nhấn sau, động từ nào nhấn trước, dựa vào âm tiết cuối.",
    warm: "Ba từ này đều là động từ. Không phải từ nào cũng nhấn cuối.",
    guess: [["relax", 1, "re-LAX: /rɪˈlæks/."], ["answer", 0, "AN-swer: /ˈɑːnsə/."], ["decide", 1, "de-CIDE: /dɪˈsaɪd/."]],
    why: ["Danh từ thường nhấn đầu, động từ hai âm tiết thì thường nhấn cuối. Nhưng phải nhìn âm tiết cuối: âm tiết cuối đủ nặng mới giữ được trọng âm.", "Âm tiết nặng là âm tiết có nguyên âm dài, nguyên âm đôi, hoặc kết thúc bằng hai phụ âm: de-CIDE, re-LAX, ac-CEPT."],
    rules: [["Nhấn cuối", "Phần lớn động từ: be-GIN, for-GET, a-GREE, pre-FER, ex-PLAIN."], ["Bắt đầu bằng re-, de-, pre-, ex-, a-", "Hầu hết nhấn cuối vì phần đầu chỉ là tiền tố nhẹ."], ["Nhấn đầu", "Đuôi nhẹ -er, -en, -y, -ow, -ish, -it: AN-swer, LIS-ten, CAR-ry, FOL-low, FI-nish, VI-sit."], ["Thêm -ing, -ed", "Trọng âm không đổi: be-GIN, be-GIN-ning; VI-sit, VI-si-ted."]],
    words: [["agree", "/əˈɡriː/", "đồng ý", "a-GREE"], ["explain", "/ɪkˈspleɪn/", "giải thích", "ex-PLAIN"], ["prefer", "/prɪˈfɜː/", "thích hơn", "pre-FER"], ["listen", "/ˈlɪsn/", "lắng nghe", "LIS-ten"], ["follow", "/ˈfɒləʊ/", "đi theo", "FOL-low"], ["finish", "/ˈfɪnɪʃ/", "hoàn thành", "FI-nish"]],
    try: [["forget", 1, "for-GET, phần for- chỉ là tiền tố nhẹ."], ["carry", 0, "Đuôi -y nhẹ: CAR-ry."], ["accept", 1, "Kết thúc bằng hai phụ âm: ac-CEPT."], ["visit", 0, "Đuôi -it nhẹ: VI-sit."]],
    test: [["explain", 1, "ex- nhẹ: ex-PLAIN."], ["open", 0, "Đuôi -en nhẹ: O-pen."], ["agree", 1, "Nguyên âm cuối dài: a-GREE."], ["borrow", 0, "Đuôi -ow nhẹ: BOR-row."], ["return", 1, "re- nhẹ: re-TURN."], ["offer", 0, "Đuôi -er nhẹ: OF-fer. Riêng prefer nhấn cuối: pre-FER."], ["enjoy", 1, "Nguyên âm đôi ở cuối: en-JOY."], ["finish", 0, "Đuôi -ish nhẹ: FI-nish."]],
    read: [["I for{got} to {an}swer your {mes}sage.", "Tôi quên trả lời tin nhắn của bạn."], ["Please ex{plain} it, and I will {lis}ten.", "Bạn giải thích đi, tôi sẽ nghe."], ["We a{greed} to {vis}it them on {Sun}day.", "Chúng tôi đồng ý Chủ nhật sẽ ghé thăm họ."], ["Let's {fin}ish this and re{lax}.", "Làm xong việc này rồi nghỉ ngơi thôi."]],
    daily: [["I pre{fer} to be{gin} {ear}ly.", "Tôi thích bắt đầu sớm hơn."], ["{Fol}low me and {car}ry this.", "Đi theo tôi và mang cái này."], ["You can de{cide} to{mor}row.", "Mai bạn quyết định cũng được."]],
    home: ["Ghi 10 động từ hai âm tiết bạn dùng trong ngày, chia thành hai cột: nhấn đầu và nhấn cuối.", "Với mỗi từ nhấn đầu, chỉ ra đuôi nhẹ của nó."],
  }),
  topic({
    slug: "trong-am-danh-tu-dong-tu", title: "Cùng một chữ, nhấn khác nghĩa khác", goal: "Sau buổi này bạn đọc khác nhau giữa a record và to record, a present và to present.",
    warm: "Hôm nay mỗi chữ có hai cách đọc. Hãy đọc cả câu để biết đó là danh từ hay động từ. Ba từ dưới đây khởi động trước.",
    guess: [["photo", 0, "Danh từ hai âm tiết: PHO-to."], ["protect", 1, "Động từ hai âm tiết: pro-TECT."], ["product", 0, "Danh từ hai âm tiết: PRO-duct."]],
    why: ["Một nhóm từ viết giống hệt nhau khi là danh từ và khi là động từ. Danh từ nhấn đầu, động từ nhấn cuối, đúng như hai quy tắc của hai buổi trước.", "Khi trọng âm chuyển chỗ, nguyên âm cũng đổi: REC-ord là /ˈrekɔːd/, còn re-CORD là /rɪˈkɔːd/."],
    rules: [["Danh từ nhấn đầu", "a REC-ord (kỷ lục, bản ghi), a PRES-ent (món quà), an EX-port (hàng xuất khẩu)."], ["Động từ nhấn cuối", "to re-CORD (ghi lại), to pre-SENT (trình bày), to ex-PORT (xuất khẩu)."], ["Nghĩa có thể khác hẳn", "an OB-ject là đồ vật, to ob-JECT là phản đối. a CON-tent là nội dung, con-TENT là hài lòng."], ["Có từ không đổi", "AN-swer, VI-sit, PRO-mise, sup-PORT giữ nguyên trọng âm dù là danh từ hay động từ."]],
    more: [{ t: "quiz", title: "Danh từ hay động từ?", intro: "Đọc câu, chọn cách nhấn rồi nghe lại cả câu.", qs: [
      mc("m1", "We need to record the meeting.", ["REC-ord", "re-CORD"], 1, "Sau to là động từ: re-CORD, ghi lại.", { say: { text: "We need to record the meeting.", voice: "a" } }),
      mc("m2", "She broke the world record.", ["REC-ord", "re-CORD"], 0, "Đứng sau the world là danh từ: REC-ord, kỷ lục.", { say: { text: "She broke the world record.", voice: "a" } }),
      mc("m3", "Vietnam exports a lot of rice.", ["EX-ports", "ex-PORTS"], 1, "Động từ chính của câu: ex-PORTS.", { say: { text: "Vietnam exports a lot of rice.", voice: "a" } }),
      mc("m4", "There is a strange object on the road.", ["OB-ject", "ob-JECT"], 0, "Đứng sau tính từ strange là danh từ: OB-ject.", { say: { text: "There is a strange object on the road.", voice: "a" } }),
    ] }],
    words: [["product", "/ˈprɒdʌkt/", "sản phẩm", "PRO-duct"], ["produce", "/prəˈdjuːs/", "sản xuất", "pro-DUCE"], ["protect", "/prəˈtekt/", "bảo vệ", "pro-TECT"], ["promise", "/ˈprɒmɪs/", "hứa, lời hứa", "PRO-mise"], ["support", "/səˈpɔːt/", "ủng hộ, sự ủng hộ", "sup-PORT"], ["travel", "/ˈtrævl/", "đi lại, du lịch", "TRA-vel"]],
    try: [["promise", 0, "Danh từ hay động từ đều nhấn đầu: PRO-mise."], ["support", 1, "Danh từ hay động từ đều nhấn cuối: sup-PORT."], ["travel", 0, "Luôn nhấn đầu: TRA-vel."]],
    test: [["product", 0, "Danh từ: PRO-duct."], ["protect", 1, "Động từ: pro-TECT."], ["promise", 0, "Không đổi: PRO-mise."], ["support", 1, "Không đổi: sup-PORT."]],
    read: [["They re{cord} a new song {ev}ery year.", "Năm nào họ cũng thu một bài hát mới."], ["This {pres}ent is for my {moth}er.", "Món quà này dành cho mẹ tôi."], ["I will pre{sent} the {pro}duct to{day}.", "Hôm nay tôi sẽ trình bày sản phẩm."], ["The price will in{crease} next month.", "Tháng sau giá sẽ tăng."]],
    daily: [["We ex{port} {cof}fee to Ja{pan}.", "Chúng tôi xuất cà phê sang Nhật."], ["He set a new {rec}ord.", "Anh ấy lập kỷ lục mới."], ["I pro{tect} my skin in {sum}mer.", "Mùa hè tôi che chắn cho da."]],
    home: ["Đặt 2 câu với present: một câu là món quà, một câu là trình bày. Đọc to và ghi âm.", "Tìm thêm 3 từ thuộc nhóm này, ví dụ import, contrast, permit."],
  }),
  topic({
    slug: "trong-am-duoi-keo", title: "Đuôi kéo trọng âm: -tion, -ic, -ity", goal: "Sau buổi này bạn đọc đúng trọng âm của những từ dài chỉ bằng cách nhìn đuôi.",
    warm: "Đừng đếm từ đầu. Nhìn đuôi trước, rồi nhấn vào âm tiết ngay trước đuôi.",
    guess: [["station", 0, "Nhấn ngay trước -tion: STA-tion."], ["electric", 1, "Nhấn ngay trước -ic: e-LEC-tric."], ["reality", 1, "Nhấn ngay trước -ity: re-AL-i-ty."]],
    why: ["Một số đuôi kéo trọng âm về âm tiết đứng ngay trước nó, dù từ gốc nhấn ở đâu. PHO-to thành pho-to-GRAPH-ic, E-du-cate thành e-du-CA-tion.", "Đây là quy tắc đáng học nhất về trọng âm vì gần như không có ngoại lệ, mà những từ này lại xuất hiện dày đặc trong bài đọc và bài nói."],
    rules: [["-tion, -sion, -cian", "in-for-MA-tion, de-CI-sion, mu-SI-cian."], ["-ic, -ical", "e-co-NOM-ic, PRAC-ti-cal. Ngoại lệ: POL-i-tics, A-ra-bic."], ["-ity, -ety", "a-BIL-i-ty, so-CI-e-ty, u-ni-VER-si-ty."], ["-ious, -ial, -ian", "SE-ri-ous, of-FI-cial, I-TAL-ian."], ["-graphy, -logy", "ge-OG-ra-phy, tech-NOL-o-gy: nhấn ngay trước đuôi."]],
    words: [["information", "/ˌɪnfəˈmeɪʃn/", "thông tin", "in-for-MA-tion"], ["technology", "/tekˈnɒlədʒi/", "công nghệ", "tech-NOL-o-gy"], ["society", "/səˈsaɪəti/", "xã hội", "so-CI-e-ty"], ["musician", "/mjuˈzɪʃn/", "nhạc sĩ", "mu-SI-cian"], ["economic", "/ˌiːkəˈnɒmɪk/", "thuộc kinh tế", "e-co-NOM-ic"], ["official", "/əˈfɪʃl/", "chính thức", "of-FI-cial"]],
    try: [["decision", 1, "Nhấn trước -sion: de-CI-sion."], ["ability", 1, "Nhấn trước -ity: a-BIL-i-ty."], ["economic", 2, "Nhấn trước -ic: e-co-NOM-ic."], ["geography", 1, "Nhấn trước -graphy: ge-OG-ra-phy."]],
    test: [["education", 2, "Nhấn trước -tion: e-du-CA-tion."], ["fantastic", 1, "Nhấn trước -ic: fan-TAS-tic."], ["technology", 1, "Nhấn trước -logy: tech-NOL-o-gy."], ["university", 2, "Nhấn trước -ity: u-ni-VER-si-ty."], ["musician", 1, "Nhấn trước -cian: mu-SI-cian."], ["conversation", 2, "Nhấn trước -tion: con-ver-SA-tion."], ["serious", 0, "Nhấn trước -ious: SE-ri-ous."], ["electricity", 2, "Nhấn trước -ity: e-lec-TRI-ci-ty. Electric thì nhấn LEC."]],
    read: [["Tech{nol}ogy is changing so{ci}ety.", "Công nghệ đang thay đổi xã hội."], ["I need more infor{ma}tion about the uni{ver}sity.", "Tôi cần thêm thông tin về trường đại học."], ["It was a {se}rious conver{sa}tion.", "Đó là một cuộc nói chuyện nghiêm túc."], ["The mu{si}cian made a fan{tas}tic de{ci}sion.", "Người nhạc sĩ đã có một quyết định tuyệt vời."]],
    daily: [["Edu{ca}tion gives you a{bil}ity.", "Giáo dục cho bạn năng lực."], ["The {sta}tion has no elec{tri}city.", "Nhà ga không có điện."], ["This is the of{fi}cial infor{ma}tion.", "Đây là thông tin chính thức."]],
    home: ["Lấy một bài đọc bất kỳ, khoanh mọi từ có đuôi -tion, -ic, -ity và đọc to từng từ.", "Đọc 5 cặp: educate, education; music, musician; electric, electricity; photo, photographic; able, ability."],
  }),
  topic({
    slug: "trong-am-duoi-khong-doi", title: "Đuôi không đổi trọng âm: -ment, -ness, -ly", goal: "Sau buổi này bạn thêm đuôi vào từ mà vẫn giữ trọng âm đúng chỗ của từ gốc.",
    warm: "Tìm từ gốc trước. Trọng âm nằm ở đâu trong từ gốc thì vẫn nằm ở đó.",
    guess: [["happiness", 0, "Từ gốc HAP-py: HAP-pi-ness."], ["agreement", 1, "Từ gốc a-GREE: a-GREE-ment."], ["carefully", 0, "Từ gốc CARE: CARE-ful-ly."]],
    why: ["Buổi trước là những đuôi kéo trọng âm. Buổi này là nhóm ngược lại: thêm vào cuối, trọng âm đứng yên.", "Tiền tố cũng vậy. un-, re-, dis- không cướp trọng âm: HAP-py, un-HAP-py."],
    rules: [["-ment, -ness, -ful, -less", "de-VEL-op-ment, KIND-ness, BEAU-ti-ful, HOME-less."], ["-ly, -er, -or, -ing", "QUICK-ly, TEA-cher, VI-si-tor, be-GIN-ning."], ["-able", "Thường giữ nguyên: COM-fort-a-ble, a-VAIL-a-ble."], ["un-, re-, dis-, im-", "un-HAP-py, dis-a-GREE, im-POS-si-ble."], ["Đuôi tự nhận trọng âm", "Nhóm nhỏ cần nhớ riêng: -ee, -eer, -ese như em-ploy-EE, en-gi-NEER, Viet-na-MESE."]],
    words: [["development", "/dɪˈveləpmənt/", "sự phát triển", "de-VEL-op-ment"], ["comfortable", "/ˈkʌmftəbl/", "thoải mái", "COM-fort-a-ble"], ["impossible", "/ɪmˈpɒsəbl/", "không thể", "im-POS-si-ble"], ["visitor", "/ˈvɪzɪtə/", "khách thăm", "VI-si-tor"], ["employee", "/ɪmˌplɔɪˈiː/", "nhân viên", "em-ploy-EE"], ["Vietnamese", "/ˌvjetnəˈmiːz/", "người, tiếng Việt", "Viet-na-MESE"]],
    try: [["disagree", 2, "Từ gốc a-GREE: dis-a-GREE."], ["beautiful", 0, "Từ gốc BEAU-ty: BEAU-ti-ful."], ["beginning", 1, "Từ gốc be-GIN: be-GIN-ning."], ["engineer", 2, "Đuôi -eer tự nhận trọng âm: en-gi-NEER."]],
    test: [["development", 1, "Từ gốc de-VEL-op."], ["unhappy", 1, "un- không nhận trọng âm: un-HAP-py."], ["comfortable", 0, "Từ gốc COM-fort."], ["employee", 2, "Đuôi -ee tự nhận trọng âm."], ["visitor", 0, "Từ gốc VI-sit."], ["impossible", 1, "Từ gốc POS-si-ble."], ["agreement", 1, "Từ gốc a-GREE."], ["Vietnamese", 2, "Đuôi -ese tự nhận trọng âm."]],
    read: [["The {vis}itors were {com}fortable.", "Các vị khách thấy thoải mái."], ["It's im{pos}sible to disa{gree}.", "Không thể không đồng ý."], ["The Vietna{mese} engi{neer} spoke {care}fully.", "Kỹ sư người Việt nói năng cẩn thận."], ["We signed an a{gree}ment at the be{gin}ning of May.", "Chúng tôi ký thỏa thuận hồi đầu tháng Năm."]],
    daily: [["Thank you for your {kind}ness.", "Cảm ơn lòng tốt của bạn."], ["Our employ{ees} work {quick}ly.", "Nhân viên của chúng tôi làm việc nhanh."], ["The de{vel}opment of the town is {beau}tiful.", "Thị trấn phát triển rất đẹp."]],
    home: ["Lấy 5 từ gốc, thêm đuôi hoặc tiền tố để thành 10 từ mới, đọc to và kiểm tra trọng âm còn đứng yên.", "Tự giới thiệu quốc tịch và nghề của bạn, nhấn đúng Vietnamese."],
  }),
  topic({
    slug: "trong-am-tu-ghep", title: "Từ ghép: airport, green tea", goal: "Sau buổi này bạn phân biệt từ ghép nhấn phần đầu với cụm tính từ và danh từ nhấn phần sau.",
    warm: "Từ ghép là hai từ nhỏ gộp thành một tên gọi. Nghe xem phần nào mạnh hơn.",
    guess: [["airport", 0, "Danh từ ghép: AIR-port."], ["bedroom", 0, "Danh từ ghép: BED-room."], ["afternoon", 2, "af-ter-NOON: không theo nhóm từ ghép thường gặp."]],
    why: ["Danh từ ghép nhấn phần đầu, vì phần đầu cho biết đó là loại nào: BUS stop là trạm xe buýt, khác với COFfee shop hay BOOKshop.", "Còn khi đó chỉ là tính từ đứng trước danh từ thì phần sau mạnh hơn. a GREENhouse là nhà kính trồng cây, a green HOUSE là ngôi nhà màu xanh."],
    rules: [["Danh từ + danh từ", "Nhấn từ đầu: TOOTHbrush, POST office, CREdit card."], ["Tính từ + danh từ, tả bình thường", "Nhấn từ sau: a big ROOM, a cold DRINK, green TEA."], ["Động từ ghép với giới từ", "Nhấn phần sau: turn OFF, wake UP, give BACK."], ["Tính từ ghép", "Phần lớn nhấn phần sau: old-FASHioned, well-KNOWN. Khi đứng trước danh từ có thể đổi."]],
    more: [{ t: "quiz", title: "Từ ghép hay cụm tả?", intro: "Chọn phần được nhấn, dựa vào nghĩa của câu.", qs: [
      mc("m1", "She grows tomatoes in a greenhouse.", ["GREEN", "HOUSE"], 0, "Nhà kính trồng cây là một từ ghép, nhấn phần đầu.", { say: { text: "She grows tomatoes in a greenhouse.", voice: "a" } }),
      mc("m2", "They live in a green house near the river.", ["GREEN", "HOUSE"], 1, "Ngôi nhà có màu xanh, tả bình thường nên phần sau mạnh hơn.", { say: { text: "They live in a green house near the river.", voice: "a" } }),
      mc("m3", "Please turn off the lights.", ["TURN", "OFF"], 1, "Động từ đi với giới từ: turn OFF.", { say: { text: "Please turn off the lights.", voice: "a" } }),
      mc("m4", "I paid by credit card.", ["CREDIT", "CARD"], 0, "Danh từ ghép: CREdit card.", { say: { text: "I paid by credit card.", voice: "a" } }),
    ] }],
    words: [["toothbrush", "/ˈtuːθbrʌʃ/", "bàn chải đánh răng", "TOOTH-brush"], ["bus stop", "/ˈbʌs stɒp/", "trạm xe buýt", "BUS stop"], ["credit card", "/ˈkredɪt kɑːd/", "thẻ tín dụng", "CRE-dit card"], ["raincoat", "/ˈreɪnkəʊt/", "áo mưa", "RAIN-coat"], ["green tea", "/ˌɡriːn ˈtiː/", "trà xanh", "green TEA"], ["wake up", "/ˌweɪk ˈʌp/", "thức dậy", "wake UP"]],
    try: [["raincoat", 0, "Danh từ ghép: RAIN-coat."], ["newspaper", 0, "Danh từ ghép: NEWS-pa-per."], ["weekend", 1, "Ở giọng Anh, week-END thường nhấn sau. Giọng Mỹ nhấn đầu."]],
    test: [["homework", 0, "Danh từ ghép: HOME-work."], ["sunglasses", 0, "Danh từ ghép: SUN-glas-ses."], ["notebook", 0, "Danh từ ghép: NOTE-book."], ["afternoon", 2, "af-ter-NOON."], ["football", 0, "Danh từ ghép: FOOT-ball."]],
    read: [["Meet me at the {bus} stop near the {air}port.", "Gặp tôi ở trạm xe buýt gần sân bay."], ["I left my {rain}coat in the {bed}room.", "Tôi để quên áo mưa trong phòng ngủ."], ["We drink green {tea} in the after{noon}.", "Buổi chiều chúng tôi uống trà xanh."], ["Wake {up} and do your {home}work.", "Dậy làm bài tập đi."]],
    daily: [["My {note}book is in the {class}room.", "Vở của tôi ở trong lớp."], ["Turn {off} the light, please.", "Tắt đèn giúp tôi nhé."], ["He forgot his {tooth}brush and his {sun}glasses.", "Anh ấy quên bàn chải và kính râm."]],
    home: ["Đi quanh nhà, gọi tên 10 đồ vật là từ ghép và nhấn phần đầu.", "Đọc 3 cặp: a greenhouse, a green house; a blackboard, a black board; a darkroom, a dark room."],
  }),
  topic({
    slug: "trong-am-so", title: "Số đếm: thirteen hay thirty", goal: "Sau buổi này bạn nói số để người nghe không nhầm mười ba với ba mươi, và nghe ra đúng số.",
    warm: "Mười ba và ba mươi khác nhau ở trọng âm nhiều hơn ở âm cuối. Nghe kỹ.",
    guess: [["thirteen", 1, "Số -teen nhấn cuối: thir-TEEN."], ["thirty", 0, "Số -ty nhấn đầu: THIR-ty."], ["seventeen", 2, "Số -teen nhấn cuối: seven-TEEN."]],
    why: ["Các số từ 13 tới 19 nhấn đuôi -teen, đọc kéo dài và giữ âm /n/. Các số tròn chục nhấn âm tiết đầu, đuôi -ty đọc ngắn, trong giọng Mỹ nghe gần như -di.", "Đọc giá tiền, số phòng hay tuổi mà nhấn sai là người nghe hiểu sai con số, không chỉ thấy lạ tai."],
    rules: [["-teen", "Nhấn cuối, kéo dài: four-TEEN, fif-TEEN, eight-TEEN."], ["-ty", "Nhấn đầu, đuôi ngắn: FOR-ty, FIF-ty, EIGH-ty."], ["Đứng trước danh từ", "-teen có thể chuyển trọng âm lên đầu: FOURteen people. Lúc đó hãy giữ rõ âm /n/."], ["Khi đếm", "Người bản xứ cũng hay nhấn đầu: THIRteen, FOURteen, FIFteen."], ["Sợ nhầm", "Nói thêm từng chữ số: fifteen, one five. Người bản xứ cũng làm vậy qua điện thoại."]],
    more: [{ t: "quiz", title: "Bạn nghe thấy số nào?", qs: [
      mc("m1", "Số phòng là bao nhiêu?", ["15", "50"], 1, "FIF-ty, nhấn đầu, đuôi ngắn: 50.", { say: { text: "It's room fifty.", voice: "b" } }),
      mc("m2", "Giá bao nhiêu đô?", ["18", "80"], 0, "eigh-TEEN, nhấn cuối, kéo dài: 18.", { say: { text: "The ticket is eighteen dollars.", voice: "a" } }),
      mc("m3", "Bà ấy bao nhiêu tuổi?", ["17", "70"], 1, "SEV-en-ty, nhấn đầu: 70.", { say: { text: "She turned seventy.", voice: "b" } }),
      mc("m4", "Xe buýt số mấy?", ["14", "40"], 0, "four-TEEN, nhấn cuối: 14.", { say: { text: "Take bus number fourteen.", voice: "a" } }),
    ] }],
    words: [["thirteen", "/ˌθɜːˈtiːn/", "13", "thir-TEEN"], ["thirty", "/ˈθɜːti/", "30", "THIR-ty"], ["sixteen", "/ˌsɪksˈtiːn/", "16", "six-TEEN"], ["sixty", "/ˈsɪksti/", "60", "SIX-ty"], ["nineteen", "/ˌnaɪnˈtiːn/", "19", "nine-TEEN"], ["ninety", "/ˈnaɪnti/", "90", "NINE-ty"]],
    try: [["fourteen", 1, "Số -teen: four-TEEN."], ["forty", 0, "Số -ty: FOR-ty."], ["seventy", 0, "Số -ty: SEV-en-ty."]],
    test: [["fifteen", 1, "Số -teen nhấn cuối."], ["eighty", 0, "Số -ty nhấn đầu."], ["nineteen", 1, "Số -teen nhấn cuối."], ["sixty", 0, "Số -ty nhấn đầu."], ["seventeen", 2, "seven-TEEN."], ["ninety", 0, "Số -ty nhấn đầu."]],
    read: [["My {broth}er is six{teen}.", "Em trai tôi 16 tuổi."], ["It costs {six}ty dollars.", "Giá là 60 đô."], ["The {meet}ing is at eight fif{teen}.", "Cuộc họp lúc 8 giờ 15."], ["There are {thir}ty students in room thir{teen}.", "Có 30 học sinh trong phòng 13."]],
    daily: [["I'm nine{teen}, and my {grand}mother is {nine}ty.", "Tôi 19 tuổi, bà tôi 90 tuổi."], ["Fif{teen}, not {fif}ty.", "Mười lăm, không phải năm mươi."], ["The bus comes at four {for}ty.", "Xe buýt đến lúc 4 giờ 40."]],
    home: ["Đọc to tuổi của cả nhà, số nhà và 5 giá tiền bạn thấy hôm nay.", "Ghi âm 8 cặp từ thirteen, thirty tới nineteen, ninety, nghe lại xem có phân biệt được không.", "Đọc lại 3 câu mỗi ngày của cả 8 buổi trọng âm trước khi sang module sau."],
  }),
];
