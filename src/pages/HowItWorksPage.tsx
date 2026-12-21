import React from 'react';
import { HOW_IT_WORKS_CONTENT } from '../data/siteContent';

const BrainCardIcon: React.FC = () => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-16 w-20 text-[#172B3A]"
    aria-hidden="true"
  >
    <path
      d="M32 10C25.5 10 21 13.8 20.2 18.6C15.5 19.6 12.5 23.6 12.5 28.4C12.5 31.8 14 34.8 16.5 36.8C16 39.2 16.4 41.8 18 43.8C20 46.2 23.2 47.4 26.6 46.8C28.2 48.2 30.2 48.8 32 48.8M32 10C38.5 10 43 13.8 43.8 18.6C48.5 19.6 51.5 23.6 51.5 28.4C51.5 31.8 50 34.8 47.5 36.8C48 39.2 47.6 41.8 46 43.8C44 46.2 40.8 47.4 37.4 46.8C35.8 48.2 33.8 48.8 32 48.8M32 10V52"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M25 18C22.5 19.2 21.5 22 22.8 24.4M26 28.5C22.8 29 20.8 31.8 22 34.8M27.5 38.5C25.6 39.6 25.4 42 26.8 43.5M39 18C41.5 19.2 42.5 22 41.2 24.4M38 28.5C41.2 29 43.2 31.8 42 34.8M36.5 38.5C38.4 39.6 38.6 42 37.2 43.5"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
  </svg>
);

const ConversationCardIcon: React.FC = () => (
  <svg
    viewBox="0 0 64 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-14 w-18"
    aria-hidden="true"
  >
    {/* Back sage speech bubble */}
    <path
      d="M39 14C48.4 14 56 19.8 56 27C56 30.8 53.9 34.2 50.6 36.5L52.8 43.2L44.8 39.4C43 39.8 41 40 39 40C29.6 40 22 34.2 22 27C22 19.8 29.6 14 39 14Z"
      fill="#95A48E"
    />
    {/* Front dark navy speech bubble */}
    <path
      d="M25 8C34.9 8 43 14.3 43 22C43 29.7 34.9 36 25 36C22.6 36 20.3 35.6 18.2 35L9.5 39.2L12.1 31.8C8.9 29.3 7 25.8 7 22C7 14.3 15.1 8 25 8Z"
      fill="#172B3A"
    />
    {/* Three white dots */}
    <circle cx="18.5" cy="22" r="2.4" fill="#FAF9F6" />
    <circle cx="25" cy="22" r="2.4" fill="#FAF9F6" />
    <circle cx="31.5" cy="22" r="2.4" fill="#FAF9F6" />
  </svg>
);

const SignpostCardIcon: React.FC = () => (
  <svg
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-16 w-16 text-[#172B3A]"
    aria-hidden="true"
  >
    {/* Post */}
    <rect x="27.5" y="7" width="5" height="46" rx="2.5" fill="currentColor" />
    {/* Top-right arrow sign */}
    <path d="M29 14H45.5L51 19L45.5 24H29V14Z" fill="currentColor" />
    {/* Middle-left arrow sign */}
    <path d="M31 26H14.5L9 31L14.5 36H31V26Z" fill="currentColor" />
    {/* Bottom-right arrow sign */}
    <path d="M29 37H44.5L49.5 41.5L44.5 46H29V37Z" fill="currentColor" />
    {/* Subtle highlight lines */}
    <path d="M34 19H43M17 31H26M34 41.5H42" stroke="#FAF9F6" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const HeadBrainBannerIcon: React.FC = () => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-20 w-20 sm:h-24 sm:w-24 text-[#172B3A]"
    aria-hidden="true"
  >
    {/* Head profile facing left (matching mockup) */}
    <path
      d="M72 95V78C83 71 90 59 90 45C90 25 74 11 54 11C36 11 23 23 21 39L14 51C12.8 53 14 55.8 16.5 56.2L20.5 57V64C20.5 67 22.8 69.2 25.8 69.6L24.5 73.2C23.8 75.5 25.4 77.8 27.8 78.2L30 78.5C31 84.2 35.2 87.5 41.5 87.5H47V95"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Brain inside head */}
    <path
      d="M54 22C47.5 22 42.5 25.5 41.5 30.2C36.8 31 33.5 34.8 33.5 39.4C33.5 42.8 35.2 45.8 37.8 47.6C37.5 50.8 39.8 53.8 43.2 54.4C45.2 54.8 47.2 54.2 48.6 53C50.2 54.4 52.2 55 54.2 55C56.8 55 59.2 53.8 60.6 52C62.4 53.4 64.8 54 67.2 53.5C70.8 52.8 73.5 49.6 73.5 46C73.5 44.8 73.2 43.6 72.7 42.6C75.2 40.8 76.8 37.8 76.8 34.5C76.8 29.8 73.2 26 68.5 25.5C66.2 23.2 60.5 22 54 22Z"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {/* Brain stem & folds */}
    <path
      d="M54 55V64M46 31C43.5 32.5 42.8 35.5 44.2 38M53 28C55.5 30.5 55.2 34.5 52.5 37M64 31C66.8 32.5 67.5 35.8 65.8 38.5M45 45C48 44 51 45.5 52.5 48.2M61 44.5C63.5 43.5 66 44.8 67 47"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-[#FAF9F6]">
      {/* TOP HERO / SPLIT SECTION */}
      <section className="relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Heading + First 2 Paragraphs */}
            <div className="lg:col-span-6">
              <div
                className="mb-5 h-[3.5px] w-24 rounded-full bg-[#9BA994]"
                aria-hidden="true"
              />

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#172B3A] mb-7">
                {HOW_IT_WORKS_CONTENT.heading}
              </h1>

              <div className="space-y-5 text-[15px] sm:text-base lg:text-[1.05rem] leading-[1.75] text-[#252B30]">
                <p>{HOW_IT_WORKS_CONTENT.paragraphs[0]}</p>
                <p>{HOW_IT_WORKS_CONTENT.paragraphs[1]}</p>
              </div>
            </div>

            {/* Right Column: Decorative Dot Grid + Layered Sage Circle + 3 Tilted Cards Cluster */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              {/* Desktop & Tablet Organic Tilted 3-Card Cluster */}
              <div className="relative hidden sm:block w-[480px] h-[465px] lg:w-[510px] lg:h-[480px]">
                {/* Layered Sage Organic Circles Anchored Behind the 3 Cards */}
                <div
                  className="pointer-events-none absolute -top-6 -right-12 w-[450px] h-[470px] select-none"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 460 480"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                  >
                    <circle cx="240" cy="245" r="215" fill="#DCE3D6" fillOpacity="0.82" />
                    <circle cx="290" cy="235" r="165" fill="#B9C6B1" fillOpacity="0.68" />
                    <circle cx="330" cy="240" r="120" fill="#9EAC95" fillOpacity="0.52" />
                  </svg>
                </div>

                {/* Subtle 5x5 Dot Grid Accent */}
                <div
                  className="pointer-events-none absolute top-4 left-6 grid grid-cols-5 gap-3.5 opacity-65"
                  aria-hidden="true"
                >
                  {Array.from({ length: 25 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-1.5 w-1.5 rounded-full bg-[#9BA994]"
                    />
                  ))}
                </div>

                {/* Card 1: Top-Right — Exploring Situations, Feelings & Relationships */}
                <div className="absolute top-[18px] left-[220px] w-[205px] h-[196px] rotate-[36deg] rounded-[28px] border border-[#172B3A]/45 bg-[#F7F5EE] shadow-[0_14px_32px_-10px_rgba(23,43,58,0.22)] flex items-center justify-center p-3">
                  <div className="-rotate-[36deg] flex flex-col items-center text-center">
                    <BrainCardIcon />
                    <p className="mt-2 font-editorial text-[15px] leading-[1.28] text-[#172B3A]">
                      Exploring Situations,
                      <br />
                      Feelings &amp;
                      <br />
                      Relationships
                    </p>
                  </div>
                </div>

                {/* Card 2: Middle-Left — Interactive Conversations & Different Perspectives */}
                <div className="absolute top-[198px] left-[16px] w-[200px] h-[182px] rotate-[20deg] rounded-[26px] border border-[#D4D1C7] bg-[#F7F5EE] shadow-[0_14px_30px_-10px_rgba(23,43,58,0.18)] flex items-center justify-center p-3">
                  <div className="-rotate-[20deg] flex flex-col items-center text-center">
                    <ConversationCardIcon />
                    <p className="mt-2.5 font-editorial text-[14.5px] leading-[1.28] text-[#172B3A]">
                      Interactive Conversations
                      <br />
                      &amp; Different Perspectives
                    </p>
                  </div>
                </div>

                {/* Card 3: Bottom-Right — Discovering Behavioral Options */}
                <div className="absolute top-[278px] left-[284px] w-[186px] h-[176px] rotate-[28deg] rounded-[24px] border border-[#D4D1C7] bg-[#F7F5EE] shadow-[0_14px_30px_-10px_rgba(23,43,58,0.18)] flex items-center justify-center p-3">
                  <div className="-rotate-[28deg] flex flex-col items-center text-center">
                    <SignpostCardIcon />
                    <p className="mt-2 font-editorial text-[14.5px] leading-[1.28] text-[#172B3A]">
                      Discovering
                      <br />
                      Behavioral Options
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Clean 3-Card Stack */}
              <div className="grid w-full grid-cols-1 gap-4 sm:hidden">
                <div className="flex items-center gap-4 rounded-2xl border border-[#172B3A]/25 bg-[#F7F5EE] p-5 shadow-xs">
                  <div className="shrink-0">
                    <BrainCardIcon />
                  </div>
                  <p className="font-editorial text-base leading-snug text-[#172B3A]">
                    Exploring Situations, Feelings &amp; Relationships
                  </p>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-[#D4D1C7] bg-[#F7F5EE] p-5 shadow-xs">
                  <div className="shrink-0">
                    <ConversationCardIcon />
                  </div>
                  <p className="font-editorial text-base leading-snug text-[#172B3A]">
                    Interactive Conversations &amp; Different Perspectives
                  </p>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-[#D4D1C7] bg-[#F7F5EE] p-5 shadow-xs">
                  <div className="shrink-0">
                    <SignpostCardIcon />
                  </div>
                  <p className="font-editorial text-base leading-snug text-[#172B3A]">
                    Discovering Behavioral Options
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MIDDLE DIVIDER WITH CENTERED PSI (Ψ) EMBLEM */}
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-[#D2D0C5]" aria-hidden="true" />
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B9C5B3] font-editorial text-2xl leading-none text-[#172B3A] shadow-xs"
            aria-hidden="true"
          >
            &Psi;
          </span>
          <span className="h-px flex-1 bg-[#D2D0C5]" aria-hidden="true" />
        </div>
      </div>

      {/* LOWER SECTION: OBJECTIVE, AUTONOMY BANNER & DISCLAIMER */}
      <section className="relative pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* Paragraph 3: Centered Objective */}
          <p className="mx-auto max-w-3xl text-center text-[15px] sm:text-lg leading-[1.78] text-[#252B30]">
            {HOW_IT_WORKS_CONTENT.paragraphs[2]}
          </p>

          {/* Paragraph 4: Autonomy Banner Card with Left Sage Curved Panel */}
          <div className="mt-10 sm:mt-12 overflow-hidden rounded-2xl border border-[#D4D1C7] bg-[#F7F5EE]/90 shadow-[0_8px_24px_-14px_rgba(23,43,58,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-stretch">
              {/* Left Sage Accent Panel with Curved Right Edge */}
              <div className="relative flex items-center justify-center bg-[#B7C3B0] px-8 py-7 sm:w-[220px] md:w-[250px] shrink-0">
                <HeadBrainBannerIcon />
                {/* Curved double-arc separator on sm+ */}
                <svg
                  viewBox="0 0 36 140"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  className="pointer-events-none hidden sm:block absolute top-0 -right-[1px] h-full w-9"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0C22 36 22 104 0 140H36V0H0Z"
                    fill="#F7F5EE"
                  />
                  <path
                    d="M10 0C30 36 30 104 10 140"
                    stroke="#B7C3B0"
                    strokeWidth="5"
                    strokeOpacity="0.65"
                  />
                </svg>
              </div>

              {/* Right Text Content */}
              <div className="flex flex-1 items-center px-6 py-7 sm:px-10 sm:py-8">
                <p className="text-base sm:text-lg leading-[1.72] text-[#252B30]">
                  {HOW_IT_WORKS_CONTENT.paragraphs[3]}
                </p>
              </div>
            </div>
          </div>

          {/* Paragraph 5: Bottom Disclaimer with Flanking Sage Lines */}
          <div className="mt-10 sm:mt-12 flex items-center justify-center gap-4 sm:gap-6">
            <span
              className="hidden sm:block h-[2px] w-14 md:w-20 shrink-0 rounded-full bg-[#A7B5A0]"
              aria-hidden="true"
            />
            <p className="max-w-3xl text-center text-sm sm:text-base leading-[1.7] text-[#252B30]">
              {HOW_IT_WORKS_CONTENT.disclaimer}
            </p>
            <span
              className="hidden sm:block h-[2px] w-14 md:w-20 shrink-0 rounded-full bg-[#A7B5A0]"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
