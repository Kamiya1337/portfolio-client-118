import { useEffect, useMemo, useState } from 'react';
import { BookOpenText, FileCheck2, GraduationCap, Menu, UserCircle } from 'lucide-react';
import HomeTab from './components/HomeTab';
import ProjectsTab from './components/ProjectsTab';
import EvidenceTable from './components/EvidenceTable';
import RubricTable from './components/RubricTable';
import Summary from './components/Summary';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const { student } = portfolioData;
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = useMemo(() => [
    ['Overview', '#overview'],
    ['Profile', '#profile'],
    ['Learning Map', '#learning-map'],
    ['Assignments', '#assignments'],
    ['Evidence', '#evidence'],
    ['Rubric', '#rubric'],
    ['Reflection', '#reflection'],
  ], []);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    revealItems.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px' },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map(([, href]) => href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    let frame = 0;
    const updateActiveSection = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
      const current = sections.reduce((active, section) => {
        if (section.offsetTop <= marker) return section;
        return active;
      }, sections[0]);

      setActiveSection(current.id);
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [navigation]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-academic-background text-academic-ink">
      <div className="bg-mesh" aria-hidden="true" />

      <a href="#overview" className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[1001] focus:rounded-full focus:bg-academic-deep-rose focus:px-5 focus:py-3 focus:text-white">
        Bỏ qua điều hướng
      </a>

      {/* Redesigned Floating Pill Navbar */}
      <header className="no-print fixed left-1/2 top-4 z-50 w-[95%] max-w-[1240px] -translate-x-1/2 transition-all duration-300">
        <div className="glass-nav-pill flex items-center justify-between gap-3 rounded-full border border-white/70 bg-white/75 p-2 px-4 shadow-[0_12px_40px_rgba(36,58,94,0.10)] backdrop-blur-2xl transition-all duration-300 md:px-5">
          {/* Logo Branding */}
          <a href="#top" className="group flex min-w-0 items-center gap-3" aria-label="Về đầu trang">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-2 ring-academic-deep-rose/20 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:ring-academic-deep-rose/40">
              <img src="/logo.png" alt="Logo ULIS" className="h-full w-full object-contain" />
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-academic-deep-rose">
                Japanese Language Portfolio
              </span>
              <span className="block truncate text-[11px] font-semibold text-academic-muted">
                Công nghệ số & AI · ULIS - VNU
              </span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden items-center gap-1 rounded-full border border-academic-deep-rose/10 bg-white/50 p-1.5 backdrop-blur-md lg:flex" aria-label="Điều hướng chính">
            {navigation.map(([label, href]) => {
              const isActive = activeSection === href.slice(1);
              return (
                <a
                  key={href}
                  className={`relative rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] transition-all duration-300 ${
                    isActive
                      ? 'bg-academic-deep-rose text-white shadow-md scale-[1.02]'
                      : 'text-academic-muted hover:bg-white/70 hover:text-academic-ink'
                  }`}
                  href={href}
                  onClick={() => {
                    setActiveSection(href.slice(1));
                    setMobileMenuOpen(false);
                  }}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {/* Right Section: Student Profile Pill & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#profile"
              className="hidden items-center gap-2 rounded-full border border-academic-deep-rose/15 bg-white/60 py-1 pl-1.5 pr-3 text-xs font-bold text-academic-ink shadow-sm backdrop-blur-md transition-all hover:bg-white hover:shadow-md sm:flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-academic-deep-rose/10 text-academic-deep-rose">
                <UserCircle size={18} strokeWidth={2} />
              </span>
              <span className="hidden xl:inline">{student.name}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-academic-deep-rose/20 bg-white/80 text-academic-deep-rose shadow-sm transition hover:bg-white lg:hidden"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            >
              <Menu size={20} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="mt-2.5 overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 lg:hidden">
            <nav className="flex flex-col gap-1.5" aria-label="Điều hướng di động">
              {navigation.map(([label, href]) => {
                const isActive = activeSection === href.slice(1);
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => {
                      setActiveSection(href.slice(1));
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-academic-deep-rose text-white shadow-md'
                        : 'text-academic-muted hover:bg-academic-deep-rose/5 hover:text-academic-ink'
                    }`}
                  >
                    <span>{label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-white" />}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-[1280px] space-y-16 px-5 pb-24 pt-28 md:px-16 md:pt-32 lg:space-y-24">
        <HomeTab />
        <ProjectsTab />
        <section id="evidence" className="section-anchor">
          <EvidenceTable />
        </section>
        <section id="rubric" className="section-anchor space-y-12">
          <RubricTable />
          <Summary />
        </section>
      </main>

      <footer className="no-print px-5 pb-10 pt-8 md:px-16">
        <div className="glass-card mx-auto grid max-w-[1280px] gap-8 rounded-3xl border border-white/60 bg-white/40 p-8 backdrop-blur-2xl shadow-glass md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2 shadow-sm ring-1 ring-academic-deep-rose/15">
                <img src="/logo.png" alt="Logo ULIS" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-academic-ink">{student.name}</p>
                <p className="text-xs font-medium text-academic-muted">Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội</p>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-7 text-academic-muted">
              Japanese Language & Culture Learning Portfolio · 2025-2026
            </p>
          </div>
          <div className="grid gap-3 text-sm text-academic-muted sm:grid-cols-2 md:text-right">
            <div className="flex items-center gap-2 md:justify-end">
              <GraduationCap size={16} className="text-academic-deep-rose" />
              <span>Ngôn ngữ và Văn hóa Nhật Bản</span>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <BookOpenText size={16} className="text-academic-blue" />
              <span>Công nghệ số & AI</span>
            </div>
            <div className="flex items-center gap-2 md:col-span-2 md:justify-end">
              <FileCheck2 size={16} className="text-academic-warning" />
              <span>Báo cáo, minh chứng và rubric được giữ nguyên dữ liệu thật</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
