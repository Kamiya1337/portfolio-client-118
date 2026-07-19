import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Bot, CheckCircle2, FileText, Globe2, Heart, Languages, Quote, Sparkles } from 'lucide-react';
import avatarImage from '../../docs/avatar.png';

export default function HomeTab() {
  const { student, overview, projects } = portfolioData;
  const completedReports = projects.filter((project) => project.report && project.report !== 'Sẽ cập nhật sau' && project.report !== 'Không yêu cầu').length;
  const profileCards = [
    ['Profile', 'Trọng tâm học tập', 'Tiếng Việt và Văn hoá Nhật Bản, văn hóa Nhật Bản và năng lực giao tiếp trong môi trường học thuật hiện đại.', Languages],
    ['Objective', 'Mục tiêu học phần', 'Thành thạo công cụ số, biết đánh giá thông tin và sử dụng AI như một trợ lý học tập có trách nhiệm.', Bot],
    ['Purpose', 'Lý do xây dựng portfolio', 'Hệ thống hóa sản phẩm, minh chứng tiến bộ và nhìn lại hành trình phát triển kỹ năng.', Sparkles],
    ['Skills', 'Kỹ năng mũi nhọn', student.skills.join(' · '), Globe2],
  ];

  return (
    <div className="relative z-10 space-y-0">
      <section id="overview" data-reveal className="reveal section-anchor relative pb-20 pt-4 md:pb-24 md:pt-8">
        <Sparkles className="sparkle-dot right-8 top-8 hidden md:block" size={34} strokeWidth={1.2} />
        <Sparkles className="sparkle-dot bottom-20 left-4 hidden md:block" size={24} strokeWidth={1.2} style={{ animationDelay: '1.8s' }} />

        <div className="hero-shell grid min-w-0 items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 pt-4 md:pt-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-academic-deep-rose/20 bg-white/70 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-academic-deep-rose shadow-sm backdrop-blur-md">
                <Sparkles size={14} className="animate-spin-slow text-academic-deep-rose" />
                Portfolio / Digital & AI Learning
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-xs font-bold text-academic-muted shadow-sm backdrop-blur-xl">
                <CheckCircle2 size={15} className="text-academic-deep-rose" />
                2025 - 2026
              </span>
            </div>

            <h1 className="editorial-title mt-8 max-w-5xl text-[2.4rem] font-medium tracking-tight text-academic-ink sm:text-4xl md:text-5xl lg:text-[4.25rem] xl:text-[4.8rem]">
              <span className="block">Personal portfolio</span>
              <span className="mt-1 block font-serif italic font-normal text-academic-deep-rose whitespace-nowrap text-[0.94em]">{student.name}</span>
            </h1>
            <p className="mt-6 max-w-3xl text-wrap font-serif text-2xl italic leading-snug text-academic-warning md:text-[2rem]">
              Japanese Language & Culture Learning Portfolio
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-academic-muted font-normal">
              {student.bio}
            </p>

            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
              <a href="#assignments" className="primary-button inline-flex w-full items-center justify-center gap-3 rounded-2xl px-9 py-4 text-xs font-extrabold uppercase tracking-[0.12em] shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto">
                Xem bài tập
                <ArrowRight size={18} />
              </a>
              <a href="#evidence" className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-academic-deep-rose/30 bg-white/50 px-9 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-academic-deep-rose shadow-sm backdrop-blur-xl transition-all hover:bg-white/80 hover:shadow-md active:scale-[0.98] sm:w-auto">
                Mở minh chứng
                <FileText size={18} />
              </a>
            </div>

            {/* Metrics cards */}
            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-academic-deep-rose/15 pt-8">
              {[
                [String(projects.length).padStart(2, '0'), 'Projects', 'Case học phần'],
                [String(completedReports).padStart(2, '0'), 'Reports', 'Báo cáo đã nộp'],
                [String(overview.length).padStart(2, '0'), 'Skills', 'Năng lực cốt lõi'],
              ].map(([value, label, subtext]) => (
                <div key={label} className="group rounded-2xl border border-white/60 bg-white/45 p-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/75 hover:shadow-md">
                  <p className="font-serif text-4xl font-semibold text-academic-deep-rose group-hover:scale-105 transition-transform">{value}</p>
                  <p className="section-kicker mt-1 text-[0.6rem]">{label}</p>
                  <p className="mt-0.5 text-[0.68rem] text-academic-muted font-medium">{subtext}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Portrait Card */}
          <aside className="glass-card hero-portrait-card group relative overflow-hidden rounded-[36px] border border-white/70 bg-white/45 p-6 shadow-glass backdrop-blur-2xl transition-all duration-500 hover:shadow-2xl lg:col-span-5">
            {/* Background accents */}
            <span className="absolute -right-3 -top-3 text-4xl text-academic-deep-rose/30" aria-hidden="true">✦</span>
            <span className="absolute -bottom-3 -left-2 text-3xl text-academic-warning/30" aria-hidden="true">✦</span>

            {/* Header */}
            <div className="relative mb-5 flex items-center justify-between px-1">
              <div>
                <span className="section-kicker text-academic-deep-rose">STUDENT PROFILE</span>
                <p className="text-xs font-extrabold text-academic-ink">Học viên ULIS - VNU</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-academic-deep-rose/20 bg-gradient-to-br from-academic-deep-rose/10 to-academic-blush/30 text-academic-deep-rose shadow-sm" title="Student Quote">
                <Quote size={20} strokeWidth={1.8} className="rotate-180 text-academic-deep-rose" />
              </div>
            </div>

            {/* Avatar Container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-academic-ivory shadow-md ring-1 ring-academic-deep-rose/15">
              <img
                src={avatarImage}
                alt={`Ảnh chân dung ${student.name}`}
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
              />
              
              {/* Bottom-left Pill Tag */}
              <div className="absolute bottom-4 left-4 z-10">
                <span className="inline-flex items-center gap-1.5 rounded-2xl border border-white/80 bg-white/90 px-4 py-2 text-xs font-extrabold text-academic-deep-rose shadow-lg backdrop-blur-md transition-transform hover:scale-105">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  {student.name}
                </span>
              </div>

              {/* Top-right Affiliation Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="inline-flex items-center rounded-2xl border border-white/30 bg-academic-ink/70 px-3.5 py-1.5 text-[0.7rem] font-bold tracking-wider text-white backdrop-blur-md shadow-sm">
                  ULIS - VNU
                </span>
              </div>
            </div>

            {/* Subtitle & Motto */}
            <div className="mt-5 space-y-2 px-1">
              <p className="text-[0.7rem] font-extrabold uppercase tracking-widest text-academic-deep-rose">
                {student.id} · ULIS - VNU
              </p>
              <p className="text-sm font-medium leading-relaxed text-academic-ink">
                Học ngôn ngữ bằng tư duy số, sự tò mò văn hóa và cách sử dụng AI có trách nhiệm.
              </p>
            </div>

            <div className="editorial-rule my-4" />

            {/* Detailed Metadata Rows */}
            <div className="space-y-3 px-1">
              <div className="flex items-center justify-between gap-6">
                <span className="section-kicker">Student ID</span>
                <span className="font-serif text-lg font-bold text-academic-deep-rose">25042276</span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="section-kicker shrink-0 mt-0.5">Affiliation</span>
                <span className="text-right text-xs font-semibold text-academic-muted leading-relaxed">ULIS - Vietnam National University</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Profile Section */}
      <section id="profile" className="stitch-section section-anchor relative">
        <Sparkles className="sparkle-dot right-[10%] top-16 hidden md:block" size={25} strokeWidth={1.2} />
        
        <div data-reveal className="reveal stitch-grid mb-16 items-center">
          <div className="col-span-12 md:col-span-7">
            <span className="section-kicker">Digital learning profile</span>
            <h2 className="stitch-title mt-4 text-5xl text-academic-ink md:text-7xl">Hồ sơ học tập</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-academic-muted md:text-lg">
              Portfolio phản ánh cách kiến thức ngôn ngữ, năng lực số và tư duy học thuật được kết nối thành một quá trình học tập có hệ thống.
            </p>
            
            {/* About Card */}
            <div className="about-card mt-8 rounded-[32px] border border-white/60 bg-white/50 p-7 shadow-soft backdrop-blur-xl md:p-8 relative overflow-hidden hover:shadow-glass transition-all">
              <div className="absolute right-5 top-5 text-academic-deep-rose/10 pointer-events-none" aria-hidden="true">
                <Heart size={56} strokeWidth={1.2} />
              </div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-academic-deep-rose/10 text-academic-deep-rose shadow-sm">
                  <Heart size={16} />
                </span>
                <span className="section-kicker text-academic-deep-rose">Giới thiệu & Sở thích</span>
              </div>
              <p className="text-base leading-8 text-academic-muted font-normal">
                {student.about}
              </p>
            </div>
          </div>

          {/* Vitals Sidebar */}
          <aside className="profile-vitals col-span-12 md:col-span-5">
            <div className="glass-card rounded-[36px] border border-white/70 bg-white/50 p-8 shadow-glass backdrop-blur-xl">
              <span className="section-kicker">Thông tin sinh viên</span>
              <dl className="mt-8 space-y-5">
                {[
                  ['Họ tên', student.name],
                  ['MSSV', '25042276'],
                  ['Khóa', student.id],
                  ['Cơ sở', 'ULIS - VNU'],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[96px_1fr] gap-4 border-b border-academic-deep-rose/10 pb-4 last:border-b-0 last:pb-0">
                    <dt className="section-kicker text-[0.6rem]">{label}</dt>
                    <dd className="text-sm font-extrabold leading-6 text-academic-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 border-l-2 border-academic-deep-rose/40 pl-5 font-serif text-xl italic leading-8 text-academic-warning">
                Japanese Language & Culture Learning Portfolio
              </p>
            </div>
          </aside>
        </div>

        {/* Bento Cards Grid */}
        <div className="stitch-grid gap-6">
          {profileCards.slice(0, 3).map(([label, title, description, Icon]) => {
            const isHighlight = label === 'Objective';
            return (
              <article
                data-reveal
                key={label}
                className={`reveal stitch-card bento-card rounded-[32px] p-8 transition-all duration-300 md:col-span-4 ${
                  isHighlight
                    ? 'stitch-card-dark shadow-xl'
                    : 'border border-white/60 bg-white/45 shadow-soft hover:shadow-glass hover:bg-white/75 hover:-translate-y-1.5'
                }`}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className={`section-kicker ${isHighlight ? 'text-white/80' : ''}`}>{label}</span>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${isHighlight ? 'bg-white/15 text-white' : 'bg-academic-deep-rose/10 text-academic-deep-rose'}`}>
                    <Icon size={24} strokeWidth={1.6} />
                  </div>
                </div>
                <h3 className={`stitch-title text-3xl ${isHighlight ? 'text-white' : 'text-academic-deep-rose'}`}>{title}</h3>
                <p className={`mt-4 text-base leading-7 ${isHighlight ? 'text-white/90 font-light' : 'text-academic-muted'}`}>{description}</p>
              </article>
            );
          })}

          <blockquote data-reveal className="reveal stitch-card bento-card relative overflow-hidden rounded-[32px] border border-white/60 bg-white/50 p-8 shadow-soft hover:shadow-glass md:col-span-8 md:p-10 transition-all duration-300">
            <Quote className="absolute right-7 top-7 text-academic-deep-rose/10 pointer-events-none" size={110} strokeWidth={1} />
            <span className="section-kicker">A note</span>
            <p className="mt-6 max-w-3xl font-serif text-3xl italic leading-tight text-academic-ink">
              “Công nghệ không thay thế quá trình tự học, nhưng nếu được sử dụng tỉnh táo, nó giúp người học chủ động hơn.”
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {student.skills.slice(0, 4).map((skill) => (
                <span className="inline-flex items-center rounded-xl border border-academic-deep-rose/15 bg-academic-deep-rose/10 px-3.5 py-1.5 text-xs font-bold text-academic-deep-rose transition hover:bg-academic-deep-rose hover:text-white" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </blockquote>

          <article data-reveal className="reveal stitch-card bento-card glass-pattern overflow-hidden rounded-[32px] border border-white/60 bg-white/45 p-8 shadow-soft md:col-span-4 transition-all duration-300 hover:-translate-y-1">
            <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-academic-deep-rose/10 text-academic-deep-rose">
                <Languages size={26} strokeWidth={1.5} />
              </div>
              <p className="font-serif text-3xl italic leading-tight text-academic-deep-rose">
                “Giáo dục là vũ khí mạnh nhất để thay đổi thế giới.”
              </p>
            </div>
          </article>

          {profileCards.slice(3).map(([label, title, description, Icon]) => (
            <article data-reveal className="reveal stitch-card bento-card rounded-[32px] border border-white/60 bg-white/45 p-8 shadow-soft hover:shadow-glass hover:bg-white/75 md:col-span-6 transition-all duration-300 hover:-translate-y-1" key={label}>
              <div className="mb-6 flex items-start justify-between gap-4">
                <span className="section-kicker">{label}</span>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-academic-deep-rose/10 text-academic-deep-rose">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
              </div>
              <h3 className="stitch-title text-3xl text-academic-deep-rose">{title}</h3>
              <p className="mt-4 text-base leading-7 text-academic-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Learning Map Section */}
      <section id="learning-map" data-reveal className="reveal stitch-section section-anchor relative">
        <Sparkles className="sparkle-dot left-6 top-40 hidden md:block" size={30} strokeWidth={1.2} />
        <Sparkles className="sparkle-dot bottom-20 right-8 hidden md:block" size={24} strokeWidth={1.2} style={{ animationDelay: '2s' }} />
        
        <div className="stitch-grid mb-16 items-center">
          <div className="col-span-12 md:col-span-6">
            <span className="section-kicker">Learning index</span>
            <h2 className="stitch-title mt-4 text-5xl text-academic-ink md:text-7xl">Bản đồ học tập</h2>
          </div>
          <p className="col-span-12 max-w-md border-l-2 border-academic-deep-rose/30 pl-8 font-serif text-2xl italic leading-relaxed text-academic-deep-rose md:col-span-5 md:col-start-8 md:text-right">
            Sáu năng lực nền tảng định hướng hành trình học tập và sáu bài thực hành trong portfolio.
          </p>
        </div>

        {/* 6 Step Cards */}
        <div className="relative grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {overview.map((item, index) => {
            const Icon = item.icon;
            const offsets = ['', 'lg:translate-y-10', '', 'lg:-translate-y-6', 'lg:translate-y-6', ''];
            return (
              <article
                data-reveal
                key={item.id}
                className={`reveal group relative min-h-[290px] overflow-hidden rounded-[32px] border border-white/70 bg-white/45 p-8 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/80 hover:shadow-glass ${offsets[index]}`}
              >
                {/* Top Accent Line */}
                <div className="absolute left-6 right-6 top-0 h-1.5 rounded-b-full bg-gradient-to-r from-academic-deep-rose/40 via-academic-blue/60 to-transparent transition-all duration-500 group-hover:from-academic-deep-rose group-hover:to-academic-blue" />
                
                <div className="flex items-start justify-between">
                  <span className="select-none font-serif text-6xl font-extrabold text-academic-deep-rose/15 group-hover:text-academic-deep-rose/30 transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-academic-deep-rose/10 text-academic-deep-rose transition-all duration-300 group-hover:bg-academic-deep-rose group-hover:text-white group-hover:scale-110 group-hover:rotate-6 shadow-sm">
                    <Icon size={24} />
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="stitch-title text-3xl text-academic-ink group-hover:text-academic-deep-rose transition-colors">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-academic-muted font-normal">{item.desc}</p>
                  <div className="mt-8 h-0.5 w-16 bg-academic-deep-rose/20 transition-all duration-500 group-hover:w-full group-hover:bg-academic-deep-rose" />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
