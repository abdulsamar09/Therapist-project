import React from 'react';
import { User } from 'lucide-react';
import { ABOUT_US_CONTENT, FOOTER_CONTENT } from '../data/siteContent';
import { ContentSection } from '../components/ui/ContentSection';

export const AboutUsPage: React.FC = () => {
  return (
    <>
      <ContentSection tone="cream" width="default" borderedBottom className="py-16 sm:py-20">
        <div className="max-w-2xl">
          <div className="mb-6 h-px w-14 bg-[#B99A62]" aria-hidden="true" />
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#172B3A] tracking-[0.02em]">
            {ABOUT_US_CONTENT.mainHeading}
          </h1>
        </div>
      </ContentSection>

      <ContentSection tone="white" width="default" borderedBottom>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start md:gap-12">
          {/* Portrait Placeholder Frame — No invented photo */}
          <div className="md:col-span-5">
            <div
              className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#E7E6E1] bg-[#FAF9F6] p-8 text-center"
              aria-label="Reserved space for portrait of Jonathan Kogen, PhD"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#E7E6E1] bg-white text-[#68747C]">
                <User className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-editorial text-xl text-[#172B3A]">
                {ABOUT_US_CONTENT.portraitName}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#68747C]">
                {ABOUT_US_CONTENT.portraitSubtitle}
              </p>
              <p className="mt-5 max-w-[220px] text-xs leading-relaxed text-[#68747C]">
                {ABOUT_US_CONTENT.portraitPlaceholderNote}
              </p>
            </div>
          </div>

          {/* Exact Supplied Biography */}
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B99A62] mb-3">
              Founder
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#172B3A] mb-8">
              {ABOUT_US_CONTENT.sectionHeading}
            </h2>

            <blockquote className="rounded-lg border border-[#E7E6E1] bg-[#FAF9F6] p-7 sm:p-9">
              <p className="text-lg sm:text-xl leading-[1.8] text-[#252B30]">
                {ABOUT_US_CONTENT.biography}
              </p>
            </blockquote>

            <div className="mt-8 rounded-lg border-l-4 border-[#172B3A] bg-[#FAF9F6]/60 px-6 py-5">
              <p className="text-sm leading-relaxed text-[#68747C]">
                {FOOTER_CONTENT.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </ContentSection>
    </>
  );
};
