import React from 'react';

interface DashboardCardProps {
  label: string;
  value: string | number;
  unit?: string;
  highlighted?: boolean;
  footnote?: string;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  label,
  value,
  unit = 'minutes',
  highlighted = false,
  footnote,
}) => {
  return (
    <div
      className={`rounded-lg border p-6 sm:p-8 ${
        highlighted
          ? 'border-[#172B3A] bg-white shadow-sm'
          : 'border-[#E7E6E1] bg-white'
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#68747C] mb-3">
        {label}
      </p>
      <div className="flex items-baseline gap-2.5">
        <span className="font-editorial text-4xl sm:text-5xl text-[#172B3A]">
          {value}
        </span>
        <span className="text-sm font-medium text-[#68747C]">{unit}</span>
      </div>
      {footnote && (
        <p className="mt-4 pt-4 border-t border-[#E7E6E1] text-xs leading-relaxed text-[#68747C]">
          {footnote}
        </p>
      )}
    </div>
  );
};
