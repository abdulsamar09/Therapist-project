import React from 'react';
import { ABOUT_US_CONTENT } from '../data/siteContent';

export const AboutUsPage: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      {/* Top Sweeping Organic Navy & Sage Ribbon */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 w-full select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-16 sm:h-24 lg:h-28"
        >
          {/* Deep navy crescent accent on top-left */}
          <path
            d="M0 32C120 14 255 12 410 28C270 30 135 50 0 84V32Z"
            fill="#172B3A"
          />
          {/* Sweeping muted sage ribbon */}
          <path
            d="M0 64C185 6 410 0 675 24C900 45 1085 40 1230 14C1075 50 875 62 630 42C375 20 175 34 0 106V64Z"
            fill="#9BA994"
            fillOpacity="0.88"
          />
        </svg>
      </div>

      {/* Subtle Top-Right Soft Layered Arcs */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[340px] sm:w-[460px] lg:w-[560px] h-[340px] sm:h-[440px] select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 560 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="aboutArcOuter" x1="560" y1="0" x2="120" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B8C3B0" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="aboutArcInner" x1="560" y1="0" x2="260" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A7B5A0" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M560 0H210C130 95 95 220 125 360C195 260 345 170 560 140V0Z"
            fill="url(#aboutArcOuter)"
          />
          <path
            d="M560 0H365C260 80 220 205 265 340C325 220 420 130 560 88V0Z"
            fill="url(#aboutArcInner)"
          />
        </svg>
      </div>

      {/* Main Centered Container */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Centered Editorial ABOUT US Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-none tracking-[0.04em] text-[#172B3A]">
            A<span className="text-[0.78em]">BOUT</span> U
            <span className="text-[0.78em]">S</span>
          </h1>
          <div
            className="mx-auto mt-5 h-[3px] w-32 sm:w-44 rounded-full bg-[#A7B5A0]"
            aria-hidden="true"
          />
        </div>

        {/* Two-Column Biography Grid */}
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Left Column: Portrait Placeholder with Sage Corner Blocks */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-none">
              {/* Top-left decorative sage corner block */}
              <div
                className="pointer-events-none absolute -top-4 -left-4 sm:-top-5 sm:-left-5 h-24 w-24 sm:h-28 sm:w-28 bg-[#B3BFA9]"
                aria-hidden="true"
              />

              {/* Bottom-right decorative sage corner block */}
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 h-20 w-20 sm:h-24 sm:w-24 bg-[#B3BFA9]"
                aria-hidden="true"
              />

              {/* Framed Portrait Card */}
              <div
                className="relative z-10 aspect-[6/7] w-full rounded-2xl border border-[#D4D1C8] bg-white p-1.5 shadow-[0_8px_24px_-12px_rgba(23,43,58,0.12)]"
                role="img"
                aria-label="Portrait placeholder for Jonathan Kogen, PhD"
              >
                <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#D7DCE1]">
                  {/* Solid Minimalist Silhouette Avatar */}
                  <svg
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-[58%] w-[58%]"
                    aria-hidden="true"
                  >
                    <circle cx="100" cy="68" r="34" fill="#A5AEB6" />
                    <path
                      d="M36 164C40 128 66 108 100 108C134 108 160 128 164 164H36Z"
                      fill="#A5AEB6"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: WHO WE ARE & Exact Biography */}
          <div className="md:col-span-7">
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] leading-tight tracking-[0.02em] text-[#172B3A]">
              {ABOUT_US_CONTENT.sectionHeading}
            </h2>

            <div
              className="mt-3 mb-7 h-[3.5px] w-24 rounded-full bg-[#8D9B86]"
              aria-hidden="true"
            />

            <p className="text-base sm:text-lg lg:text-[1.15rem] leading-[1.78] text-[#252B30]">
              {ABOUT_US_CONTENT.biography}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
