import React from 'react';

interface BrandIconProps {
  className?: string;
}

/** Minimalist brain emblem matching the MY PSYCH TOOL wordmark treatment. */
export const BrandBrainIcon: React.FC<BrandIconProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 7.5C15.8 7.5 13 10.2 12.6 13.3C10.3 14.1 8.8 16.3 8.8 18.8C8.8 20.4 9.5 21.9 10.6 22.9C10.2 24.1 10.2 25.5 10.8 26.8C11.7 28.9 13.9 30.3 16.4 30.3H19.2V8.2C19.5 7.7 19.7 7.5 20 7.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 7.5C24.2 7.5 27 10.2 27.4 13.3C29.7 14.1 31.2 16.3 31.2 18.8C31.2 20.4 30.5 21.9 29.4 22.9C29.8 24.1 29.8 25.5 29.2 26.8C28.3 28.9 26.1 30.3 23.6 30.3H20.8V8.2C20.5 7.7 20.3 7.5 20 7.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 13.5C14.1 14.2 13.5 15.8 14.3 17.2M15.8 20.5C14 21 13.2 22.8 14.2 24.4M17 25.8C16.2 26.6 16.3 27.9 17.2 28.6"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M24.5 13.5C25.9 14.2 26.5 15.8 25.7 17.2M24.2 20.5C26 21 26.8 22.8 25.8 24.4M23 25.8C23.8 26.6 23.7 27.9 22.8 28.6"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M20 30.3V33.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Outlined head profile with brain illustration for the How My Psych Tool Works section. */
export const HeadProfileIllustration: React.FC<{ className?: string }> = ({
  className = 'w-44 h-44 sm:w-52 sm:h-52',
}) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle decorative dots matching reference */}
    <circle cx="38" cy="30" r="4" fill="#95A58E" />
    <circle cx="56" cy="40" r="2.2" fill="#95A58E" />

    {/* Outer circular frame */}
    <circle cx="110" cy="112" r="88" fill="#FAF9F6" stroke="#DEDBD2" strokeWidth="1.5" />
    <circle cx="110" cy="112" r="78" stroke="#E8E5DC" strokeWidth="1" />

    {/* Human head profile outline facing right */}
    <path
      d="M84 168V152C70 144 62 128 62 108C62 80 83 58 112 58C136 58 153 74 156 96L164 110C165.5 112.5 164 116 161 116.5L156 117.5V126C156 130 153 133 149 133.5L151 138C152 141 150 144 147 144.5L144 145C143 152 138 156 130 156H122V168"
      stroke="#6E8070"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Brain outline inside head */}
    <path
      d="M93 114C87 114 83 109.5 83 103.5C83 100 85 96.8 88 95C87.8 90.5 91.2 86.5 96 86.2C98 81.5 103 78.5 109 78.5C116.2 78.5 122 83 123.5 89.2C128.8 90 133 94.5 133 100C133 104 130.8 107.6 127.4 109.6C127.8 114 124.2 118 119.5 118C116.8 118 114.4 116.6 113 114.6C111 116.4 108.2 117.5 105 117.5C102 117.5 99.4 116.2 97.6 114.2C96.2 114.1 94.6 114 93 114Z"
      fill="#EEF1EC"
      stroke="#6E8070"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M95 96C98.5 94 102.5 95.5 104 99M110 88C113 91 112.5 95.5 109 98M119 96C122.5 97 124 100.5 122.5 103.5M97 106C101 105 104.5 107 106 110.5M114 105.5C116.5 104 120 104.8 121.5 107.5"
      stroke="#6E8070"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

/** Subtle decorative botanical leaf accent for the footer corner. */
export const FooterBotanicalAccent: React.FC<{ className?: string }> = ({
  className = 'h-28 w-28',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 112C44 88 68 58 88 18"
      stroke="#8CA085"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M66 56C56 42 56 26 68 14C78 26 78 44 66 56Z"
      fill="#8CA085"
      fillOpacity="0.22"
      stroke="#8CA085"
      strokeWidth="1.2"
    />
    <path
      d="M52 74C38 66 28 52 30 36C44 40 56 56 52 74Z"
      fill="#8CA085"
      fillOpacity="0.16"
      stroke="#8CA085"
      strokeWidth="1.2"
    />
    <path
      d="M64 68C80 62 96 66 106 80C90 88 74 84 64 68Z"
      fill="#8CA085"
      fillOpacity="0.2"
      stroke="#8CA085"
      strokeWidth="1.2"
    />
  </svg>
);
