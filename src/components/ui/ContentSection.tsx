import React from 'react';

type SectionTone = 'cream' | 'white' | 'navy' | 'sage';
type SectionWidth = 'narrow' | 'default' | 'wide';

interface ContentSectionProps {
  id?: string;
  tone?: SectionTone;
  width?: SectionWidth;
  borderedTop?: boolean;
  borderedBottom?: boolean;
  className?: string;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  cream: 'bg-[#FAF9F6] text-[#252B30]',
  white: 'bg-white text-[#252B30]',
  navy: 'bg-[#172B3A] text-white',
  sage: 'bg-[#A7B5A0]/15 text-[#252B30]',
};

const WIDTH_CLASSES: Record<SectionWidth, string> = {
  narrow: 'max-w-3xl',
  default: 'max-w-5xl',
  wide: 'max-w-6xl',
};

export const ContentSection: React.FC<ContentSectionProps> = ({
  id,
  tone = 'cream',
  width = 'wide',
  borderedTop = false,
  borderedBottom = false,
  className = '',
  children,
}) => {
  const borderClasses = [
    borderedTop ? 'border-t border-[#E7E6E1]' : '',
    borderedBottom ? 'border-b border-[#E7E6E1]' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${TONE_CLASSES[tone]} ${borderClasses} ${className}`}
    >
      <div className={`mx-auto px-5 sm:px-8 ${WIDTH_CLASSES[width]}`}>{children}</div>
    </section>
  );
};
