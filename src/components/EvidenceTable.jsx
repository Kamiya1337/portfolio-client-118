import { useState } from 'react';
import { createPortal } from 'react-dom';
import { portfolioData } from '../data/portfolioData';
import { AlertCircle, CheckCircle2, FileText, XCircle, X, Maximize2 } from 'lucide-react';

export default function EvidenceTable() {
  const { projects } = portfolioData;
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });
  const completedItems = projects.reduce((total, project) => {
    const reportDone = project.report !== 'Sẽ cập nhật sau' && project.report !== '' && project.report !== 'Không yêu cầu';
    return total + (reportDone ? 1 : 0);
  }, 0);
  const totalItems = projects.length;

  const openPreview = (e, url, type) => {
    e.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };

  const closePreview = () => setPreviewData({ isOpen: false, url: '', type: '' });

  const EvidenceLink = ({ value, label }) => {
    if (value === 'Sẽ cập nhật sau' || !value) {
      return <span className="rounded-full bg-academic-yellow/70 px-3 py-1.5 text-xs font-bold text-academic-warning">Đang chờ</span>;
    }
    if (value === 'Không yêu cầu') {
      return <span className="rounded-full bg-academic-ivory px-3 py-1.5 text-xs font-bold text-academic-muted">---</span>;
    }
    return (
      <a
        href={value}
        onClick={(e) => openPreview(e, value, 'pdf')}
        className="group inline-flex items-center gap-1.5 rounded-full border border-academic-deep-rose/15 bg-white/48 px-3.5 py-1.5 text-xs font-bold text-academic-deep-rose transition hover:bg-white/80 hover:shadow-xs"
      >
        <FileText size={14} />
        {label}
        <Maximize2 size={13} className="opacity-60 transition-opacity group-hover:opacity-100" />
      </a>
    );
  };

  const StatusBadge = ({ report }) => {
    const isReportDone = report !== 'Sẽ cập nhật sau' && report !== '' && report !== 'Không yêu cầu';

    if (isReportDone) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold uppercase text-emerald-700">
          <CheckCircle2 size={14}/> Đã nộp
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase text-amber-700">
        <XCircle size={14}/> Thiếu BC
      </span>
    );
  };

  const previewModal = previewData.isOpen
    ? createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm print:hidden md:p-10">
          <div className="glass-card flex h-full max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] shadow-glass">
            <div className="flex items-center justify-between border-b border-academic-deep-rose/10 bg-white/45 p-4">
              <h3 className="text-xl font-semibold text-academic-ink">
                Trình xem PDF (Báo cáo học phần)
              </h3>
              <div className="flex items-center gap-4">
                <a href={previewData.url} target="_blank" rel="noreferrer" className="text-sm font-bold text-academic-deep-rose hover:underline">
                  Mở thẻ mới
                </a>
                <button onClick={closePreview} className="icon-button" aria-label="Đóng bản xem trước">
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto bg-white/35 p-4">
              <iframe
                src={previewData.url}
                title="PDF Preview"
                className="h-full w-full rounded-2xl border-none bg-white shadow-sm"
              />
            </div>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <div className="relative mx-auto max-w-6xl pb-2">
      {previewModal}
      <div className="bloom-orb -left-24 top-20 h-72 w-72 bg-academic-blush" aria-hidden="true" />
      <div className="bloom-orb -right-20 bottom-16 h-80 w-80 bg-academic-rose" aria-hidden="true" />
      <div className="mb-10 text-center">
        <div className="mb-4 flex justify-center gap-2 text-academic-deep-rose">
          <span aria-hidden="true">✦</span>
          <span className="section-kicker">Evidence control</span>
          <span aria-hidden="true">✦</span>
        </div>
        <h2 className="editorial-title mt-4 text-5xl text-academic-ink md:text-7xl">Bảng kiểm soát minh chứng</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base italic leading-8 text-academic-muted">
          Tổng hợp tình trạng các file báo cáo PDF cần nộp. Hành trình chuyển đổi số và ứng dụng AI tại ULIS - VNU.
        </p>
      </div>

      {/* Archive Health Meter Card */}
      <div className="mb-10 flex justify-center">
        <div className="glass-card relative flex w-full max-w-3xl flex-col gap-6 overflow-hidden rounded-[36px] border border-white/80 bg-white/60 p-7 shadow-glass backdrop-blur-2xl sm:flex-row sm:items-center md:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-academic-deep-rose/5 via-transparent to-emerald-500/5 pointer-events-none" aria-hidden="true" />
          
          {/* SVG Radial Gauge */}
          <div className="relative flex shrink-0 items-center justify-center mx-auto sm:mx-0">
            <svg className="h-32 w-32 -rotate-90 transform drop-shadow-sm" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                className="text-academic-deep-rose/15"
                strokeWidth="7"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                className="text-academic-deep-rose transition-all duration-1000 ease-out"
                strokeWidth="7"
                strokeDasharray={251.32}
                strokeDashoffset={251.32 * (1 - completedItems / totalItems)}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="flex items-baseline font-sans text-3xl font-black tracking-tight text-academic-deep-rose">
                {Math.round((completedItems / totalItems) * 100)}
                <span className="text-base font-bold text-academic-deep-rose/80">%</span>
              </span>
              <span className="mt-0.5 inline-flex items-center rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[0.58rem] font-extrabold uppercase tracking-widest text-emerald-800 border border-emerald-200">
                Complete
              </span>
            </div>
          </div>

          {/* Content side */}
          <div className="relative flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <h3 className="text-2xl font-extrabold text-academic-ink sm:text-3xl">Archive health</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 shadow-2xs">
                <CheckCircle2 size={14} className="text-emerald-600" />
                System Verified
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-academic-muted font-normal">
              <strong className="text-academic-ink font-semibold">{completedItems}/{totalItems} mục báo cáo</strong> đã hoàn thành và được kiểm soát đầy đủ trên hệ thống.
            </p>

            {/* Linear progress bar */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-academic-deep-rose/10 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-academic-deep-rose via-academic-blue to-emerald-500 transition-all duration-700 shadow-xs"
                style={{ width: `${(completedItems / totalItems) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Evidence Table Container */}
      <div className="glass-card table-shell overflow-hidden rounded-[36px] border border-white/70 bg-white/50 shadow-glass backdrop-blur-2xl">
        <div className="flex items-start gap-3 border-b border-academic-deep-rose/10 bg-white/40 p-6">
          <AlertCircle className="mt-0.5 flex-shrink-0 text-academic-deep-rose" size={20} />
          <p className="text-sm leading-6 text-academic-muted">
            <strong className="text-academic-ink">Ghi chú:</strong> Click vào Báo cáo (PDF) để xem nhanh ngay trên trình duyệt dưới dạng Pop-up.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-academic-deep-rose/10 bg-academic-rose/40 text-xs uppercase tracking-[0.12em] text-academic-deep-rose">
                <th className="w-[50%] p-5 font-bold">Bài tập / Nhiệm vụ</th>
                <th className="p-5 font-bold">File Báo cáo PDF</th>
                <th className="p-5 text-center font-bold">Trạng thái chung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-academic-deep-rose/10">
              {projects.map((project) => (
                <tr key={project.id} className="transition-colors hover:bg-white/50">
                  <td className="p-5">
                    <p className="font-serif text-xl leading-snug text-academic-ink font-medium">{project.title}</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.08em] text-academic-muted">{project.chapter}</p>
                  </td>
                  <td className="p-5"><EvidenceLink value={project.report} label="Xem báo cáo PDF" /></td>
                  <td className="p-5 text-center">
                    <StatusBadge report={project.report} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
