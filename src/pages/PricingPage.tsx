import React from 'react';
import {
  FREE_PRACTICE_DEMO,
  PRICING_PACKAGES,
  PRICING_SUBHEADING,
} from '../data/siteContent';
import { Button } from '../components/ui/Button';

const SproutDividerIcon: React.FC = () => (
  <svg
    viewBox="0 0 36 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-8 text-[#4B8778]"
    aria-hidden="true"
  >
    {/* Center leaf */}
    <path
      d="M18 19C18 19 14.5 12.5 18 4C21.5 12.5 18 19 18 19Z"
      fill="currentColor"
    />
    {/* Left leaf */}
    <path
      d="M16.5 19C16.5 19 9.5 17.5 6.5 10.5C13 11 16.5 19 16.5 19Z"
      fill="currentColor"
      fillOpacity="0.82"
    />
    {/* Right leaf */}
    <path
      d="M19.5 19C19.5 19 26.5 17.5 29.5 10.5C23 11 19.5 19 19.5 19Z"
      fill="currentColor"
      fillOpacity="0.82"
    />
  </svg>
);

const GiftBannerIcon: React.FC = () => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-12"
    aria-hidden="true"
  >
    {/* Decorative rays */}
    <path
      d="M28 5V9M19 8L21.5 11.5M37 8L34.5 11.5"
      stroke="#4B8778"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Bow loops */}
    <path
      d="M28 21C24.5 16 17.5 14.5 15.5 18C13.8 20.8 18.5 23 28 21Z"
      stroke="#172B3A"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M28 21C31.5 16 38.5 14.5 40.5 18C42.2 20.8 37.5 23 28 21Z"
      stroke="#172B3A"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Gift lid */}
    <rect x="11" y="21" width="34" height="7.5" rx="2.5" fill="#172B3A" />
    {/* Gift body */}
    <rect x="14" y="30.5" width="28" height="17.5" rx="2.5" fill="#172B3A" />
    {/* Center vertical ribbon cutout */}
    <rect x="25.5" y="21" width="5" height="27" fill="#F5F2E9" />
  </svg>
);

const InfoBannerIcon: React.FC = () => (
  <svg
    viewBox="0 0 52 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-11 w-11"
    aria-hidden="true"
  >
    <circle cx="26" cy="26" r="22" fill="#172B3A" />
    <circle cx="26" cy="16.5" r="2.8" fill="#FAF9F6" />
    <path
      d="M26 23.5V36.5"
      stroke="#FAF9F6"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <path
      d="M22.5 23.5H26M22 36.5H30"
      stroke="#FAF9F6"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const MindTreeArtwork: React.FC = () => (
  <svg
    viewBox="0 0 360 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mindHeadGrad" x1="80" y1="60" x2="310" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4B8778" stopOpacity="0.62" />
        <stop offset="55%" stopColor="#6B9398" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#172B3A" stopOpacity="0.28" />
      </linearGradient>
      <linearGradient id="mindSwooshGrad" x1="40" y1="320" x2="355" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#A7B5A0" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#4B8778" stopOpacity="0.55" />
      </linearGradient>
    </defs>

    {/* Outer soft organic wave */}
    <path
      d="M360 20C215 10 120 95 68 205C36 270 15 315 0 345H360V20Z"
      fill="#DCE4DC"
      fillOpacity="0.45"
    />

    {/* Sweeping teal-sage ribbon beneath head */}
    <path
      d="M110 315C210 315 295 270 360 205V245C295 302 215 335 125 330L110 315Z"
      fill="url(#mindSwooshGrad)"
    />

    {/* Head silhouette facing left */}
    <path
      d="M175 292L168 258C152 257 142 252 138 242C136 236 138 231 134 228C130 225 129 221 132 217C127 212 128 206 132 203L118 190C114 186 115 180 120 175L136 154C138 112 168 72 222 70C278 68 318 106 318 158C318 202 292 232 256 248L244 278L175 292Z"
      fill="url(#mindHeadGrad)"
    />

    {/* Delicate tree trunk & branches inside head */}
    <path
      d="M236 246C235 215 234 188 234 162M234 198C222 184 206 174 192 165M234 186C248 172 264 164 278 154M234 168C224 152 214 138 206 124M234 162C244 146 254 132 264 118M234 158V116"
      stroke="#FAF9F6"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeOpacity="0.88"
    />

    {/* Stylized leaves in canopy */}
    {[
      [196, 152, -35],
      [182, 162, -65],
      [208, 134, -20],
      [198, 118, -45],
      [218, 110, -15],
      [234, 102, 0],
      [252, 110, 20],
      [268, 122, 40],
      [278, 140, 55],
      [284, 160, 70],
      [264, 152, 35],
      [248, 134, 15],
      [222, 146, -25],
      [246, 166, 45],
      [210, 170, -40],
    ].map(([cx, cy, rot], idx) => (
      <ellipse
        key={idx}
        cx={cx}
        cy={cy}
        rx="5"
        ry="10"
        transform={`rotate(${rot} ${cx} ${cy})`}
        fill="#FAF9F6"
        fillOpacity="0.82"
      />
    ))}
  </svg>
);

export const PricingPage: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Left Soft Layered Sage Wave */}
      <div
        className="pointer-events-none absolute top-12 left-0 w-[260px] sm:w-[360px] lg:w-[440px] h-[340px] select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 440 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <path
            d="M0 10C130 50 230 140 360 190C240 235 120 285 0 330V10Z"
            fill="#DCE4DC"
            fillOpacity="0.5"
          />
          <path
            d="M0 95C110 40 215 75 305 160C195 215 95 255 0 295V95Z"
            fill="#B7C6B5"
            fillOpacity="0.32"
          />
        </svg>
      </div>

      {/* Right Mind-Tree Subtle Artwork */}
      <div
        className="pointer-events-none hidden lg:block absolute top-0 right-0 w-[330px] xl:w-[390px] h-[330px] xl:h-[390px] select-none"
        aria-hidden="true"
      >
        <MindTreeArtwork />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.85rem] leading-none text-[#172B3A]">
            Pricing
          </h1>

          <p className="mt-3.5 text-sm sm:text-base lg:text-[1.08rem] leading-relaxed text-[#252B30]">
            {PRICING_SUBHEADING}
          </p>

          {/* Botanical Sprout Divider */}
          <div
            className="mt-5 flex items-center justify-center gap-4"
            aria-hidden="true"
          >
            <span className="h-px w-14 sm:w-20 bg-[#6A948A]/65" />
            <SproutDividerIcon />
            <span className="h-px w-14 sm:w-20 bg-[#6A948A]/65" />
          </div>

          <h2 className="mt-4 font-editorial text-2xl sm:text-3xl lg:text-[2.1rem] text-[#172B3A]">
            Session Packages
          </h2>
        </div>

        {/* Two Side-by-Side Pricing Cards */}
        <div className="mx-auto mt-9 sm:mt-11 grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-7 items-stretch">
          {PRICING_PACKAGES.map((pkg) => {
            const isBestValue = Boolean(pkg.badge);

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-xl bg-white px-7 pt-9 pb-8 sm:px-9 sm:pt-10 sm:pb-9 text-center transition-all duration-300 hover:-translate-y-0.5 ${
                  isBestValue
                    ? 'border-[1.5px] border-[#4B8778] shadow-[0_14px_34px_-14px_rgba(23,43,58,0.18)]'
                    : 'border border-[#DDD9CE] shadow-[0_10px_28px_-14px_rgba(23,43,58,0.12)]'
                }`}
              >
                {isBestValue && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#4B8778] px-5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-white shadow-xs whitespace-nowrap">
                    {pkg.badge}
                  </span>
                )}

                <div>
                  <h3 className="font-editorial text-2xl sm:text-[1.65rem] text-[#172B3A]">
                    {pkg.minutesLabel}
                  </h3>

                  <div className="mt-2 font-editorial text-5xl sm:text-[3.4rem] font-bold leading-none text-[#172B3A]">
                    {pkg.price}
                  </div>

                  <div
                    className="my-4 h-px w-full bg-[#E5E2D9]"
                    aria-hidden="true"
                  />

                  <p className="text-sm sm:text-[15px] font-medium text-[#252B30]">
                    {pkg.rate}
                  </p>
                </div>

                <div className="mt-6">
                  <Button
                    to={pkg.ctaTo}
                    variant="primary"
                    size="lg"
                    className="w-full !rounded-full !py-3 !text-sm !font-semibold tracking-[0.06em]"
                  >
                    {pkg.ctaLabel}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower Info Cards: Free Practice Demo & Usage Rules */}
        <div className="mx-auto mt-10 sm:mt-12 max-w-4xl space-y-5">
          {/* Free Practice Demo Card */}
          <div className="rounded-xl border border-[#DFDCD2] bg-[#F5F2E9]/90 px-6 py-6 sm:px-8 sm:py-6 shadow-[0_6px_18px_-12px_rgba(23,43,58,0.08)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <div className="flex items-center justify-start sm:w-14 sm:justify-center shrink-0">
                <GiftBannerIcon />
              </div>

              <span
                className="hidden sm:block h-14 w-px bg-[#C7C4B9] shrink-0"
                aria-hidden="true"
              />

              <div>
                <h3 className="font-editorial text-2xl sm:text-[1.65rem] leading-tight text-[#172B3A]">
                  Free Practice Demo
                </h3>
                <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#252B30]">
                  {FREE_PRACTICE_DEMO.content}
                </p>
              </div>
            </div>
          </div>

          {/* Usage Rules Card */}
          <div className="rounded-xl border border-[#DFDCD2] bg-[#F5F2E9]/90 px-6 py-6 sm:px-8 sm:py-6 shadow-[0_6px_18px_-12px_rgba(23,43,58,0.08)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <div className="flex items-center justify-start sm:w-14 sm:justify-center shrink-0">
                <InfoBannerIcon />
              </div>

              <span
                className="hidden sm:block h-20 w-px bg-[#C7C4B9] shrink-0"
                aria-hidden="true"
              />

              <div>
                <h3 className="font-editorial text-2xl sm:text-[1.65rem] leading-tight text-[#172B3A]">
                  Usage Rules
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm sm:text-[15px] leading-relaxed text-[#252B30]">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4B8778] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#172B3A]">
                        Auto-Reload Rule:
                      </strong>{' '}
                      &ldquo;When remaining minutes drop below 15, user must purchase another
                      session package.&rdquo;
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4B8778] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#172B3A]">
                        Dashboard Display:
                      </strong>{' '}
                      A &lsquo;Minutes Remaining&rsquo; display box is available in your user
                      account/dashboard.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
