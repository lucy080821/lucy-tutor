import { LESSON_MINUTES, SELF_MINUTES } from "@/lib/speaking/lessons";
import { COURSES, type CourseId } from "@/lib/speaking/courses";

/** Tóm tắt khóa: số buổi, thời lượng và mỗi bước khác nhau ra sao giữa tự học và học với giáo viên. */
export default function CourseOverview({ course }: { course: CourseId }) {
  const { base, lessons, levels, steps } = COURSES[course];
  const n = lessons.length;
  return (
    <section aria-labelledby="cach-hoc" className="mb-12">
      <h2 id="cach-hoc" className="ui-section-title text-2xl mb-6">{base.length ? `${n} buổi tổng hợp, hai cách học` : `${levels.length} module, ${n} buổi, hai cách học`}</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="ui-card p-5">
          <h3 className="text-lg font-extrabold text-primary">Tự học</h3>
          <p className="font-bold text-foreground">{n} buổi × {SELF_MINUTES} phút</p>
          <p className="text-muted mt-1">AI đóng vai người đối thoại, chấm phát âm và sửa câu. Học 3 buổi mỗi tuần thì xong trong {Math.ceil(n / 3)} tuần.</p>
        </div>
        <div className="ui-card p-5">
          <h3 className="text-lg font-extrabold text-primary">Học với giáo viên</h3>
          <p className="font-bold text-foreground">{n} buổi × {LESSON_MINUTES} phút</p>
          <p className="text-muted mt-1">Qua Zoom hoặc tại lớp. Giáo viên có giáo án, đóng vai trực tiếp và góp ý tại chỗ. Học 2 buổi mỗi tuần thì xong trong {Math.ceil(n / 2)} tuần.</p>
        </div>
      </div>
      <details className="ui-card px-5 py-1 mt-4">
        <summary className="py-4 cursor-pointer font-bold text-primary">Mỗi buổi{base.length > 0 && " tổng hợp"} gồm {steps.length} bước. Xem từng bước làm gì</summary>
        <div className="overflow-x-auto pb-5">
          <table className="ui-table text-sm min-w-[640px]">
            <thead><tr><th>Bước</th><th>Tự học</th><th>Học với giáo viên</th></tr></thead>
            <tbody>
              {steps.map((s, i) => (
                <tr key={s.id} className="align-top">
                  <td><b className="text-primary">{i + 1}. {s.name}</b></td>
                  <td><b>{s.self.minutes} phút.</b> {s.self.tip}</td>
                  <td><b>{s.minutes} phút.</b> {s.tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
