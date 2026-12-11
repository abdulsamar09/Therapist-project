import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PricingPackage } from '../../data/siteContent';
import { Button } from './Button';

interface PricingCardProps {
  pkg: PricingPackage;
}

export const PricingCard: React.FC<PricingCardProps> = ({ pkg }) => {
  const isHighlighted = Boolean(pkg.badge);

  return (
    <div
      className={`flex flex-col justify-between overflow-hidden rounded-xl bg-white text-center shadow-[0_8px_24px_-12px_rgba(23,43,58,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(23,43,58,0.18)] ${
        isHighlighted
          ? 'border border-[#5E715B]'
          : 'border border-[#D8D5CC]'
      }`}
    >
      {isHighlighted && (
        <div className="bg-[#5E715B] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
          {pkg.badge}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between px-7 py-8 sm:px-9 sm:py-9">
        <div>
          <h3 className="font-editorial text-2xl sm:text-[1.65rem] text-[#172B3A]">
            {pkg.minutesLabel}
          </h3>

          <div className="mt-2.5 font-editorial text-4xl sm:text-[2.85rem] font-bold leading-none text-[#172B3A]">
            {pkg.price}
          </div>

          <p className="mt-2.5 text-sm font-medium text-[#68747C]">
            {pkg.rate}
          </p>
        </div>

        <div className="mt-8">
          <Button
            to={pkg.ctaTo}
            variant="primary"
            size="lg"
            className={`w-full !rounded-full !py-3.5 !text-xs !font-semibold tracking-[0.12em] ${
              isHighlighted
                ? '!border-[#B99A62]/65 hover:!border-[#B99A62]'
                : ''
            }`}
          >
            <span>{pkg.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </div>
  );
};
