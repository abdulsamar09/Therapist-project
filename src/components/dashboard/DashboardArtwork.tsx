import React from 'react';

/** Intricate outlined brain emblem used in the sidebar brand and hero artwork. */
export const DashboardBrainEmblem: React.FC<{ className?: string; strokeWidth?: number }> = ({
  className = 'h-9 w-9',
  strokeWidth = 1.6,
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left hemisphere */}
    <path
      d="M31 12C24.5 12 20 15.8 19.3 20.6C15.4 21.8 13 25.3 13 29.4C13 32 14.1 34.4 16 36.1C15.3 38.2 15.4 40.6 16.4 42.7C17.9 46.2 21.5 48.5 25.6 48.5H30.2V12.8C30.5 12.2 30.8 12 31 12Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right hemisphere */}
    <path
      d="M33 12C39.5 12 44 15.8 44.7 20.6C48.6 21.8 51 25.3 51 29.4C51 32 49.9 34.4 48 36.1C48.7 38.2 48.6 40.6 47.6 42.7C46.1 46.2 42.5 48.5 38.4 48.5H33.8V12.8C33.5 12.2 33.2 12 33 12Z"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Left sulci */}
    <path
      d="M24.2 19.5C21.6 20.4 20.4 23.1 21.6 25.4M24.8 29.8C21.2 30.6 19.6 33.8 21.2 36.7M26.2 39.2C24.5 40.6 24.6 43 26.4 44.3"
      stroke="currentColor"
      strokeWidth={strokeWidth * 0.85}
      strokeLinecap="round"
    />
    <path
      d="M19.5 27.5C21.2 27 22.8 27.6 23.8 28.8M20.4 37.8C22 37.2 23.8 37.5 25 38.5"
      stroke="currentColor"
      strokeWidth={strokeWidth * 0.8}
      strokeLinecap="round"
    />
    {/* Right sulci */}
    <path
      d="M39.8 19.5C42.4 20.4 43.6 23.1 42.4 25.4M39.2 29.8C42.8 30.6 44.4 33.8 42.8 36.7M37.8 39.2C39.5 40.6 39.4 43 37.6 44.3"
      stroke="currentColor"
      strokeWidth={strokeWidth * 0.85}
      strokeLinecap="round"
    />
    <path
      d="M44.5 27.5C42.8 27 41.2 27.6 40.2 28.8M43.6 37.8C42 37.2 40.2 37.5 39 38.5"
      stroke="currentColor"
      strokeWidth={strokeWidth * 0.8}
      strokeLinecap="round"
    />
    {/* Stem */}
    <path
      d="M31 48.5C31 51.8 30.4 53.8 29.2 55.2M33 48.5C33 51.8 33.6 53.8 34.8 55.2"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

/** Subtle layered botanical silhouette for the bottom-left of the dark navy sidebar. */
export const SidebarBotanicalSilhouette: React.FC<{ className?: string }> = ({
  className = 'w-44 h-44',
}) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 178C38 134 74 96 124 62"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.22"
    />
    <path
      d="M52 132C32 104 34 68 60 44C76 72 72 108 52 132Z"
      fill="currentColor"
      opacity="0.09"
    />
    <path
      d="M74 114C66 84 82 52 114 38C118 70 102 100 74 114Z"
      fill="currentColor"
      opacity="0.07"
    />
    <path
      d="M84 128C110 112 142 114 166 134C138 152 106 148 84 128Z"
      fill="currentColor"
      opacity="0.08"
    />
    <path
      d="M30 162C12 140 12 112 28 92C44 114 44 142 30 162Z"
      fill="currentColor"
      opacity="0.06"
    />
  </svg>
);

/** Sweeping organic ribbons, gold arc, and sage brain emblem for the Welcome Back hero card. */
export const WelcomeBannerArtwork: React.FC<{ className?: string }> = ({
  className = 'h-full w-full',
}) => (
  <svg
    viewBox="0 0 460 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMaxYMid slice"
    className={className}
    aria-hidden="true"
  >
    {/* Soft layered sage & parchment waves */}
    <path
      d="M110 220C170 140 245 72 340 26C386 4 426 -4 460 -4V220H110Z"
      fill="#EAE6DB"
      fillOpacity="0.65"
    />
    <path
      d="M185 220C235 162 292 126 378 106C414 98 442 84 460 66V220H185Z"
      fill="#C5D0BF"
      fillOpacity="0.34"
    />
    <path
      d="M275 220C325 185 385 168 460 160V220H275Z"
      fill="#A7B5A0"
      fillOpacity="0.38"
    />
    {/* Delicate gold sweeping curve */}
    <path
      d="M250 220C320 198 394 148 424 72C434 46 436 20 426 0"
      stroke="#C9A86A"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.85"
    />
    {/* Subtle concentric editorial ring */}
    <circle
      cx="345"
      cy="112"
      r="68"
      stroke="#96A890"
      strokeWidth="1"
      strokeDasharray="3 5"
      opacity="0.45"
    />
  </svg>
);

/** Bespoke editorial illustration for the AI Practice Room card. */
export const PracticeRoomIllustration: React.FC<{ className?: string }> = ({
  className = 'w-44 h-36',
}) => (
  <svg
    viewBox="0 0 210 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Warm parchment backdrop wash */}
    <circle cx="96" cy="86" r="62" fill="#F4F1E8" />

    {/* Gold crescent arc */}
    <path
      d="M42 96C38 60 62 28 98 24C122 21 144 33 156 52"
      stroke="#C9A86A"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M72 144C108 150 144 130 156 96"
      stroke="#C9A86A"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.8"
    />

    {/* Sage botanical leaves bottom-left */}
    <path
      d="M48 134C32 122 26 104 32 88C46 96 54 114 48 134Z"
      fill="#B8C5B0"
      fillOpacity="0.65"
    />
    <path
      d="M62 138C50 130 46 116 52 104C62 110 68 124 62 138Z"
      fill="#94A78D"
      fillOpacity="0.55"
    />

    {/* Central navy brain */}
    <g transform="translate(56, 44)" className="text-[#172B3A]">
      <path
        d="M39 11C31 11 25.5 15.6 24.7 21.4C20 22.8 17 27.1 17 32.1C17 35.3 18.4 38.2 20.6 40.3C19.8 42.8 20 45.7 21.2 48.3C23 52.5 27.4 55.3 32.4 55.3H38V12C38.4 11.3 38.7 11 39 11Z"
        fill="#FFFFFF"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41 11C49 11 54.5 15.6 55.3 21.4C60 22.8 63 27.1 63 32.1C63 35.3 61.6 38.2 59.4 40.3C60.2 42.8 60 45.7 58.8 48.3C57 52.5 52.6 55.3 47.6 55.3H42V12C41.6 11.3 41.3 11 41 11Z"
        fill="#FFFFFF"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 20.2C27.4 21.3 26 24.6 27.4 27.4M31.2 32.6C26.9 33.5 25 37.4 27 40.9M33 44C31 45.6 31.1 48.5 33.2 50"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M49.5 20.2C52.6 21.3 54 24.6 52.6 27.4M48.8 32.6C53.1 33.5 55 37.4 53 40.9M47 44C49 45.6 48.9 48.5 46.8 50"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M38.8 55.3C38.8 59.5 38 62 36.4 64M41.2 55.3C41.2 59.5 42 62 43.6 64"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>

    {/* Sage speech bubble */}
    <g transform="translate(124, 18)">
      <rect x="0" y="0" width="60" height="40" rx="18" fill="#92A58C" />
      <path d="M10 34L4 44L18 38Z" fill="#92A58C" />
      <circle cx="19" cy="20" r="3.2" fill="#FAF9F6" />
      <circle cx="30" cy="20" r="3.2" fill="#FAF9F6" />
      <circle cx="41" cy="20" r="3.2" fill="#FAF9F6" />
    </g>
  </svg>
);

/** Subtle botanical leaves for the bottom-right corner of the free demo banner. */
export const DemoBannerLeaves: React.FC<{ className?: string }> = ({
  className = 'h-full w-32',
}) => (
  <svg
    viewBox="0 0 140 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M28 68C60 48 96 36 140 34V68H28Z"
      fill="#EAE6DA"
      fillOpacity="0.6"
    />
    <path
      d="M96 64C84 46 84 26 98 12C112 26 112 46 96 64Z"
      fill="#9FB197"
      fillOpacity="0.5"
    />
    <path
      d="M110 66C106 46 116 26 134 16C138 36 128 56 110 66Z"
      fill="#8A9E83"
      fillOpacity="0.55"
    />
    <path
      d="M78 66C66 54 64 38 74 26C86 36 88 54 78 66Z"
      fill="#B7C5B0"
      fillOpacity="0.45"
    />
  </svg>
);

/** Subtle botanical corner sprig for top-left of package cards. */
export const CardCornerLeaves: React.FC<{ className?: string }> = ({
  className = 'h-16 w-20',
}) => (
  <svg
    viewBox="0 0 96 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M0 0C18 8 28 24 26 44C12 40 2 28 0 12V0Z"
      fill="#AEBEA8"
      fillOpacity="0.45"
    />
    <path
      d="M14 0C32 4 46 16 50 32C34 32 20 22 14 6V0Z"
      fill="#98AC92"
      fillOpacity="0.4"
    />
    <path
      d="M32 0C48 0 62 6 70 16C56 20 42 14 32 2V0Z"
      fill="#C1CEBA"
      fillOpacity="0.42"
    />
  </svg>
);

/** Small centered leaf ornament for editorial card dividers. */
export const DividerLeafOrnament: React.FC<{ className?: string }> = ({
  className = 'h-4 w-5',
}) => (
  <svg
    viewBox="0 0 24 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 15C5 7 11 2 20 2C19 10 13 15 4 15Z"
      fill="#99AB93"
      fillOpacity="0.72"
    />
    <path
      d="M4 15C8.5 11.5 13 8 18.5 3.5"
      stroke="#FAF8F2"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);
