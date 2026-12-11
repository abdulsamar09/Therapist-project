import React from 'react';
import {
  FREE_PRACTICE_DEMO,
  PRICING_PACKAGES,
  PRICING_SUBHEADING,
  USAGE_RULES,
} from '../data/siteContent';
import { ContentSection } from '../components/ui/ContentSection';
import { PricingCard } from '../components/ui/PricingCard';

export const PricingPage: React.FC = () => {
  return (
    <>
      <ContentSection tone="cream" width="default" borderedBottom className="py-16 sm:py-20">
        <div className="max-w-2xl">
          <div className="mb-6 h-px w-14 bg-[#B99A62]" aria-hidden="true" />
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#172B3A] mb-4">
            Pricing
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#68747C]">
            {PRICING_SUBHEADING}
          </p>
        </div>
      </ContentSection>

      {/* Two Pricing Cards */}
      <ContentSection tone="white" width="default" borderedBottom>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRICING_PACKAGES.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </ContentSection>

      {/* Free Practice Demo & Usage Rules */}
      <ContentSection tone="cream" width="default" borderedBottom>
        <div className="space-y-8">
          {/* Free Practice Demo */}
          <div className="rounded-lg border border-[#A7B5A0]/60 bg-white p-7 sm:p-9">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#172B3A] mb-3">
              {FREE_PRACTICE_DEMO.pricingHeading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#252B30]">
              {FREE_PRACTICE_DEMO.content}
            </p>
          </div>

          {/* Usage Rules */}
          <div className="rounded-lg border border-[#E7E6E1] bg-white p-7 sm:p-9">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#172B3A] mb-6">
              {USAGE_RULES.heading}
            </h2>

            <div className="divide-y divide-[#E7E6E1]">
              {USAGE_RULES.rules.map((rule) => (
                <div key={rule.label} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-[#172B3A] mb-2">
                    {rule.label}
                  </h3>
                  <p className="text-base leading-relaxed text-[#252B30]">
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ContentSection>
    </>
  );
};
