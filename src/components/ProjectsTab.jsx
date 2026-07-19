import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const unavailable = (value) => !value || value === 'Sẽ cập nhật sau';
const notRequired = (value) => value === 'Không yêu cầu';

function PreviewModal({ previewData, onClose }) {
  useEffect(() => {
    if (!previewData.isOpen) return undefined;
    const handleEscape = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [previewData.isOpen, onClose]);

  if (!previewData.isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="glass-card flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] shadow-glass" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 border-b border-academic-deep-rose/10 bg-white/45 px-5 py-4">
          <div>
            <p className="section-kicker">Preview</p>
            <h3 className="mt-1 text-xl text-academic-ink font-semibold">Trình xem PDF (Báo cáo học phần)</h3>
          </div>
          <div className="flex items-center gap-2">
            <a href={previewData.url} target="_blank" rel="noreferrer" className="icon-button" aria-label="Mở trong tab mới" title="Mở PDF trong thẻ mới"><ExternalLink size={18} /></a>
            <button type="button" onClick={onClose} className="icon-button" aria-label="Đóng bản xem trước"><X size={20} /></button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden bg-white/35">
          <iframe
            src={previewData.url}
            title="Bản xem trước báo cáo PDF"
            className="block h-full w-full border-0 bg-transparent"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ResourceAction({ value, type, onPreview }) {
  const config = {
    pdf: { label: 'Báo cáo PDF', icon: FileText },
  }[type];
  const Icon = config.icon;

  if (unavailable(value)) return <span className="resource-disabled"><Icon size={17} /> Sẽ cập nhật sau</span>;
  if (notRequired(value)) return <span className="resource-disabled"><Icon size={17} /> Không yêu cầu</span>;

  return (
    <a
      href={value}
      onClick={(event) => onPreview(event, value, type)}
      className="resource-action"
    >
      <Icon size={17} />
      {config.label}
      <Maximize2 size={14} />
    </a>
  );
}

export default function ProjectsTab() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });

  const openPreview = (event, url, type) => {
    event.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };
  const closePreview = () => setPreviewData({ isOpen: false, url: '', type: '' });

  return (
    <section id="assignments" data-reveal className="reveal stitch-section section-anchor relative space-y-16" aria-labelledby="cases-title">
      <PreviewModal previewData={previewData} onClose={closePreview} />

      <div className="max-w-4xl">
        <span className="section-kicker">Academic redesign</span>
        <h2 id="cases-title" className="stitch-title mt-4 text-5xl text-academic-ink md:text-7xl">6 case học phần</h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-academic-muted md:text-lg">
          Sáu bài tập ghi lại cách kiến thức được chuyển thành sản phẩm, minh chứng và trải nghiệm học tập thực tế.
        </p>
      </div>

      {selectedProject && (
        <article className="stitch-card feature-panel overflow-hidden rounded-[36px] border border-white/80 bg-white/60 shadow-2xl backdrop-blur-2xl transition-all duration-500">
          <div className="p-8 text-academic-ink md:p-12">
            <button type="button" onClick={() => setSelectedProject(null)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-academic-deep-rose/20 bg-white/80 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-academic-deep-rose shadow-sm backdrop-blur-xl transition hover:bg-academic-deep-rose hover:text-white">
              <ArrowLeft size={16} /> Trở lại 6 case
            </button>
            <div className="flex items-center gap-3">
              <span className="inline-flex rounded-full bg-academic-deep-rose/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-academic-deep-rose">
                Case {String(selectedProject.id).padStart(2, '0')}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-academic-muted">
                {selectedProject.chapter}
              </span>
            </div>
            <h3 className="stitch-title mt-4 max-w-4xl text-4xl text-academic-ink md:text-6xl">{selectedProject.title}</h3>
            <p className="mt-5 max-w-3xl text-base leading-8 text-academic-muted">{selectedProject.shortDesc}</p>
          </div>

          <div className="grid gap-6 p-8 pt-0 md:p-12 md:pt-0 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="rounded-[28px] border border-white/60 bg-white/50 p-7 shadow-sm backdrop-blur-xl">
                <span className="section-kicker">Mục tiêu nhiệm vụ</span>
                {selectedProject.targets ? (
                  <ul className="mt-4 space-y-2.5 text-sm leading-7 text-academic-muted font-normal list-disc pl-5">
                    {selectedProject.targets.map((targetItem, idx) => (
                      <li key={idx}>{targetItem}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 leading-7 text-academic-muted font-normal">{selectedProject.target}</p>
                )}
              </div>
              <div className="rounded-[28px] border border-white/60 bg-white/50 p-7 shadow-sm backdrop-blur-xl">
                <span className="section-kicker">Kỹ năng</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedProject.skills?.map((skill) => (
                    <span className="inline-flex items-center rounded-xl border border-academic-deep-rose/15 bg-academic-deep-rose/10 px-3.5 py-1.5 text-xs font-bold text-academic-deep-rose" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {selectedProject.summarySections ? (
                selectedProject.summarySections.map((sec, secIdx) => (
                  <div key={secIdx} className="rounded-[28px] border border-white/60 bg-white/50 p-7 shadow-sm backdrop-blur-xl">
                    <span className="section-kicker">{sec.title}</span>
                    <ul className="mt-4 space-y-2.5 text-sm leading-7 text-academic-muted font-normal list-disc pl-5">
                      {sec.content.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <div className="rounded-[28px] border border-white/60 bg-white/50 p-7 shadow-sm backdrop-blur-xl">
                  <span className="section-kicker">Quá trình thực hiện</span>
                  <p className="mt-4 text-sm leading-8 text-academic-muted font-normal">{selectedProject.process}</p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-academic-deep-rose/10 bg-white/40 p-8 md:px-12">
            <p className="section-kicker mb-4">Tài liệu & báo cáo học phần</p>
            <div className="flex flex-wrap gap-3">
              <ResourceAction value={selectedProject.report} type="pdf" onPreview={openPreview} />
            </div>
          </div>
        </article>
      )}

      {/* 6 Case Cards Grid */}
      <div className={`${selectedProject ? 'hidden' : 'grid'} gap-7 md:grid-cols-2 lg:grid-cols-3`} aria-hidden={Boolean(selectedProject)}>
        {projects.map((project) => (
          <article
            data-reveal
            key={project.id}
            className="reveal group flex min-h-[410px] flex-col justify-between rounded-[32px] border border-white/70 bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/80 hover:shadow-glass relative overflow-hidden"
          >
            {/* Top Bar */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-academic-deep-rose/20 bg-academic-deep-rose/10 px-3.5 py-1 text-[11px] font-extrabold text-academic-deep-rose uppercase tracking-wider">
                  Case {String(project.id).padStart(2, '0')}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 shadow-2xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {project.status}
                </span>
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.1em] text-academic-muted">{project.chapter}</p>

              {/* Title & Short Description */}
              <h3 className="stitch-title mt-4 text-3xl text-academic-ink group-hover:text-academic-deep-rose transition-colors md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-academic-muted line-clamp-3 font-normal">
                {project.shortDesc}
              </p>
            </div>

            {/* Middle Skill Chips & Bottom Footer */}
            <div className="mt-6">
              <div className="mb-6 flex flex-wrap gap-1.5">
                {project.skills?.slice(0, 3).map((skill) => (
                  <span className="inline-flex items-center rounded-xl border border-academic-deep-rose/12 bg-white/70 px-3 py-1 text-[11px] font-bold text-academic-deep-rose backdrop-blur-sm group-hover:border-academic-deep-rose/30 transition-colors" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between gap-4 border-t border-academic-deep-rose/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-academic-deep-rose transition-all duration-300 hover:translate-x-1"
                >
                  Xem chi tiết <ArrowLeft className="rotate-180 transition-transform group-hover:translate-x-1" size={15} />
                </button>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={(event) => openPreview(event, project.report, 'pdf')}
                    disabled={unavailable(project.report) || notRequired(project.report)}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-academic-deep-rose/20 bg-academic-deep-rose/10 px-3.5 py-1 text-xs font-bold text-academic-deep-rose shadow-2xs transition hover:bg-academic-deep-rose hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label={`Xem báo cáo ${project.title}`}
                    title="Xem báo cáo PDF"
                  >
                    <FileText size={15} />
                    <span>Xem PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
