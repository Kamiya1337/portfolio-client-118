import { CheckCircle2, CircleDashed, RefreshCw } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function RubricTable() {
  const { projects, rubric } = portfolioData;
  const totalMilestones = projects.length;
  const completedMilestones = projects.reduce((acc, project) => {
    const reportDone = project.report !== 'Sẽ cập nhật sau' && project.report !== '' && project.report !== 'Không yêu cầu';
    return acc + (reportDone ? 1 : 0);
  }, 0);
  const progressPercent = Math.round(50 + (completedMilestones / totalMilestones) * 50);

  return (
    <div className="relative space-y-10">
      <div className="bloom-orb -right-24 top-8 h-80 w-80 bg-academic-blush" aria-hidden="true" />
      
      {/* Learning Outcomes Summary Card */}
      <div data-reveal className="reveal glass-card outcome-glow feature-panel relative overflow-hidden rounded-[36px] border border-white/70 bg-white/50 p-8 shadow-glass backdrop-blur-2xl md:p-10 lg:p-12">
        <span className="absolute right-8 top-8 text-4xl text-academic-blush/80 pointer-events-none" aria-hidden="true">✦</span>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-academic-deep-rose/20 bg-white/70 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-academic-deep-rose shadow-sm">
              Learning outcomes & digital skills
            </span>
            <h2 className="editorial-title mt-7 text-5xl text-academic-ink md:text-7xl">Tổng kết kỹ năng</h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-academic-muted font-normal">
              Hành trình sáu bài tập kết nối quản lý dữ liệu, nghiên cứu thông tin, tư duy AI, cộng tác, sáng tạo và liêm chính học thuật.
            </p>
          </div>
          <div className="aspect-square w-full max-w-72 rounded-[32px] border border-white/80 bg-white/60 px-10 py-8 text-center shadow-lg backdrop-blur-xl flex flex-col justify-center items-center">
            <p className="font-serif text-7xl font-semibold text-academic-deep-rose">{progressPercent}<span className="text-4xl">%</span></p>
            <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.18em] text-academic-muted">Portfolio readiness</p>
          </div>
        </div>
        <div className="mt-9 h-2.5 overflow-hidden rounded-full bg-academic-deep-rose/12 p-0.5">
          <div className="h-full rounded-full bg-gradient-to-r from-academic-deep-rose to-academic-blue transition-all duration-700" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="mt-5 flex items-center gap-2 text-sm text-academic-muted font-medium">
          <RefreshCw size={15} className="text-academic-deep-rose animate-spin-slow" />
          <span>{completedMilestones}/{totalMilestones} mục báo cáo đã được đồng bộ.</span>
        </div>
      </div>

      {/* Rubric Item Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const reportDone = project.report !== 'Sẽ cập nhật sau' && project.report !== '' && project.report !== 'Không yêu cầu';
          const isFullyDone = reportDone;
          const rubricItem = rubric[project.id - 1];

          return (
            <article data-reveal key={project.id} className="reveal glass-card rubric-card group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/80 hover:shadow-glass">
              <span className="select-none font-serif text-7xl font-extrabold text-academic-deep-rose/10 group-hover:text-academic-deep-rose/20 transition-colors">{String(project.id).padStart(2, '0')}</span>
              <span className={`absolute right-8 top-8 flex h-10 w-10 items-center justify-center rounded-full shadow-sm ${isFullyDone ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
                {isFullyDone ? <CheckCircle2 size={20} /> : <CircleDashed size={20} />}
              </span>
              <h3 className="mt-6 text-2xl font-semibold leading-tight text-academic-ink">{project.title}</h3>
              <p className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] ${isFullyDone ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                {isFullyDone ? 'Đạt chuẩn báo cáo' : 'Cần bổ sung báo cáo'}
              </p>
              {rubricItem && <p className="mt-5 text-base leading-7 text-academic-muted font-normal">{rubricItem.action}</p>}
              <div className="editorial-rule mt-7 h-0.5 w-12 bg-academic-deep-rose/20 transition-all duration-500 group-hover:w-full group-hover:bg-academic-deep-rose" />
            </article>
          );
        })}
      </div>

      {/* Rubric Matrix Table */}
      <div data-reveal className="reveal glass-card table-shell overflow-hidden rounded-[36px] border border-white/70 bg-white/50 shadow-glass backdrop-blur-2xl">
        <div className="grid gap-4 border-b border-academic-deep-rose/10 bg-white/40 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-8">
          <div>
            <span className="section-kicker">Rubric matrix</span>
            <h3 className="mt-3 text-4xl font-semibold leading-tight text-academic-ink">Bảng đối chiếu tiêu chí</h3>
          </div>
          <p className="max-w-md text-sm leading-7 text-academic-muted md:text-right font-normal">
            Giữ nguyên tiêu chí, mức xuất sắc, trạng thái và hành động hoàn thiện trong dữ liệu gốc.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-academic-deep-rose/10 bg-academic-rose/40 text-xs uppercase tracking-[0.12em] text-academic-deep-rose">
                <th className="w-[24%] p-5 font-bold">Tiêu chí</th>
                <th className="w-[34%] p-5 font-bold">Mức xuất sắc</th>
                <th className="p-5 font-bold">Trạng thái</th>
                <th className="w-[28%] p-5 font-bold">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-academic-deep-rose/10">
              {rubric.map((item, index) => (
                <tr key={item.criteria} className="transition-colors hover:bg-white/50">
                  <td className="p-5 align-top">
                    <span className="font-serif text-2xl font-bold text-academic-deep-rose">{String(index + 1).padStart(2, '0')}</span>
                    <p className="mt-2 font-bold leading-7 text-academic-ink">{item.criteria}</p>
                  </td>
                  <td className="p-5 align-top text-sm leading-7 text-academic-muted font-normal">{item.excellent}</td>
                  <td className="p-5 align-top">
                    <span className="inline-flex rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.06em] text-emerald-700 shadow-2xs">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-5 align-top text-sm leading-7 text-academic-muted font-normal">{item.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
