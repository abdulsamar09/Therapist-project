import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { TERMS_OF_USE_SECTIONS } from '../data/siteContent';
import { ContentSection } from '../components/ui/ContentSection';

const INDEXED_SECTIONS = TERMS_OF_USE_SECTIONS.filter(
  (section) => !section.isMissingPlaceholder && Boolean(section.title),
);

export const TermsOfUsePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<number>(
    INDEXED_SECTIONS[0]?.number ?? 1,
  );

  useEffect(() => {
    const sectionElements = INDEXED_SECTIONS.map((item) =>
      document.getElementById(`section-${item.number}`),
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const handleScroll = () => {
      const offsetTop = 160;
      let currentNumber = INDEXED_SECTIONS[0].number;

      for (const el of sectionElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetTop) {
          const parsed = Number(el.id.replace('section-', ''));
          if (!Number.isNaN(parsed)) {
            currentNumber = parsed;
          }
        }
      }

      setActiveSection(currentNumber);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionNumber: number) => {
    setActiveSection(sectionNumber);
    const target = document.getElementById(`section-${sectionNumber}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Page Header Band */}
      <ContentSection tone="cream" width="wide" borderedBottom className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-2.5" aria-hidden="true">
            <span className="h-[2px] w-16 bg-gradient-to-r from-[#172B3A] to-[#B99A62]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B99A62]" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B99A62] mb-2">
            Legal &amp; Platform Guidelines
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#172B3A] tracking-[0.02em]">
            TERMS OF USE
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#68747C]">
            Sections below preserve the exact client-supplied numbering and wording. Unnumbered or
            omitted sections are reserved for client-provided text.
          </p>
        </div>
      </ContentSection>

      {/* Main Content with Sticky Side Title Navigation */}
      <section className="bg-[#F4F2EB]/60 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          {/* Mobile & Tablet Horizontal Scrollable Section Pills */}
          <div className="mb-6 lg:hidden">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68747C] mb-2.5">
              Jump to Section
            </p>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {INDEXED_SECTIONS.map((section) => {
                const isActive = activeSection === section.number;
                return (
                  <button
                    key={section.number}
                    type="button"
                    onClick={() => scrollToSection(section.number)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#172B3A] bg-[#172B3A] text-white'
                        : 'border-[#D8D5CC] bg-white text-[#4C555C] hover:border-[#B99A62] hover:text-[#172B3A]'
                    }`}
                  >
                    {section.number}. {section.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
            {/* Left Sticky Scroll-Spy Sidebar */}
            <aside
              aria-label="Terms of Use sections"
              className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28"
            >
              <div className="rounded-xl border border-[#E7E6E1] bg-white p-6 shadow-[0_8px_24px_-12px_rgba(23,43,58,0.08)]">
                <div className="mb-4 pb-3 border-b border-[#E7E6E1] flex items-center justify-between">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#172B3A]">
                    Document Sections
                  </h2>
                  <span className="text-[11px] font-medium text-[#B99A62]">
                    {INDEXED_SECTIONS.length} Sections
                  </span>
                </div>

                <nav className="max-h-[calc(100vh-19rem)] overflow-y-auto pr-1 space-y-1">
                  {INDEXED_SECTIONS.map((section) => {
                    const isActive = activeSection === section.number;
                    return (
                      <button
                        key={section.number}
                        type="button"
                        onClick={() => scrollToSection(section.number)}
                        className={`w-full text-left flex items-baseline gap-3 rounded-md px-3 py-2.5 text-sm transition-all duration-150 cursor-pointer border-l-2 ${
                          isActive
                            ? 'border-[#B99A62] bg-[#FAF9F6] text-[#172B3A] font-medium'
                            : 'border-transparent text-[#68747C] hover:bg-[#FAF9F6]/70 hover:text-[#172B3A]'
                        }`}
                      >
                        <span
                          className={`text-xs font-semibold tabular-nums shrink-0 ${
                            isActive ? 'text-[#B99A62]' : 'text-[#68747C]/80'
                          }`}
                        >
                          {String(section.number).padStart(2, '0')}.
                        </span>
                        <span className="leading-snug">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-4 pt-4 border-t border-[#E7E6E1]">
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#68747C] hover:text-[#172B3A] transition-colors cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to top</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Right Legal Document Card */}
            <div className="lg:col-span-8">
              <div className="rounded-xl border border-[#E7E6E1] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_10px_30px_-14px_rgba(23,43,58,0.08)]">
                <div className="divide-y divide-[#E7E6E1]">
                  {TERMS_OF_USE_SECTIONS.map((section) => (
                    <article
                      key={section.number}
                      id={`section-${section.number}`}
                      className="scroll-mt-28 py-7 sm:py-8 first:pt-0 last:pb-0"
                    >
                      {section.isMissingPlaceholder ? (
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-dashed border-[#E7E6E1] bg-[#FAF9F6]/80 px-4 py-3.5">
                          <h2 className="font-editorial text-lg text-[#172B3A]">
                            {section.number}. [Reserved Section]
                          </h2>
                          <span className="text-xs italic text-[#68747C]">
                            Reserved for client-provided wording.
                          </span>
                        </div>
                      ) : (
                        <div>
                          <div className="mb-3 flex items-center gap-3">
                            <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-[#B99A62]/40 bg-[#FAF9F6] px-2 text-xs font-semibold text-[#8A6D3B] tabular-nums">
                              {String(section.number).padStart(2, '0')}
                            </span>
                            <h2 className="font-editorial text-2xl sm:text-[1.65rem] text-[#172B3A]">
                              {section.title}
                            </h2>
                          </div>
                          <div className="space-y-4 text-[15px] sm:text-base leading-[1.8] text-[#252B30]">
                            {section.paragraphs?.map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
