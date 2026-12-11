import React from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import heroShapeImg from '../assets/Shape 1.png';
import howItWorksShapeImg from '../assets/Shape 2.png';
import howItWorksMobileImg from '../assets/shape 3.png';
import {
  HERO_CONTENT,
  HOW_IT_WORKS_CONTENT,
  PRICING_PACKAGES,
  PRICING_SUBHEADING,
} from '../data/siteContent';
import { Button } from '../components/ui/Button';
import { PricingCard } from '../components/ui/PricingCard';

const EditorialSectionHeading: React.FC<{ title: string; className?: string }> = ({
  title,
  className = '',
}) => (
  <div className={`flex items-center justify-center gap-3 sm:gap-6 ${className}`}>
    <div
      className="flex flex-1 items-center max-w-[64px] sm:max-w-none"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B99A62]/70 to-[#172B3A]/45" />
      <span className="ml-2 h-1.5 w-1.5 rotate-45 border border-[#B99A62] bg-[#FAF9F6]" />
    </div>
    <h2 className="font-editorial text-[1.65rem] leading-tight sm:text-4xl text-center text-[#172B3A] sm:shrink-0">
      {title}
    </h2>
    <div
      className="flex flex-1 items-center max-w-[64px] sm:max-w-none"
      aria-hidden="true"
    >
      <span className="mr-2 h-1.5 w-1.5 rotate-45 border border-[#B99A62] bg-[#FAF9F6]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B99A62]/70 to-[#172B3A]/45" />
    </div>
  </div>
);

export const HomePage: React.FC = () => {
  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-[#FAF9F6] pt-10 pb-14 sm:pt-14 sm:pb-16 md:py-18 lg:py-24">
        {/* Background right-edge organic curved artwork (subtle low opacity on mobile, full on tablet/desktop) */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 flex items-end justify-end w-[95%] sm:w-[75%] md:w-[56%] lg:w-[64%] xl:w-[68%] opacity-20 md:opacity-100 select-none translate-y-[1.5%]"
          aria-hidden="true"
        >
          <img
            src={heroShapeImg}
            alt=""
            className="h-full w-full object-contain object-right-bottom"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
          <div className="md:max-w-[58%] lg:max-w-[56%] xl:max-w-2xl">
            <h1 className="font-editorial text-[2rem] leading-[1.14] text-[#172B3A] sm:text-5xl lg:text-[3.35rem]">
              {HERO_CONTENT.heading}
            </h1>

            <div className="mt-4 mb-6 sm:mt-5 sm:mb-7 flex items-center gap-2.5" aria-hidden="true">
              <span className="h-[2px] w-16 bg-gradient-to-r from-[#172B3A] to-[#B99A62]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B99A62]" />
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#252B30]">
              {HERO_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <Button
                to="/how-it-works"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto !rounded-full !px-8 !py-3.5 !text-[15px]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button
                to="/register-login?mode=register"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !rounded-full !px-8 !py-3.5 !text-[15px]"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW MY PSYCH TOOL WORKS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFECE3] via-[#F5F3EC] to-[#ECE9DF] py-12 sm:py-16 md:py-20 lg:py-24 border-t border-[#E7E6E1]">
        {/* Flush bottom-left artwork on tablet & desktop */}
        <div
          className="pointer-events-none hidden md:block absolute bottom-0 left-0 md:w-[275px] lg:w-[360px] xl:w-[440px] 2xl:w-[500px] select-none"
          style={{ transform: 'translate(-8%, 8.8%)' }}
          aria-hidden="true"
        >
          <img
            src={howItWorksShapeImg}
            alt=""
            className="block w-full h-auto"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
          {/* Mobile Emblem above Heading */}
          <div className="mb-5 flex justify-center md:hidden">
            <img
              src={howItWorksMobileImg}
              alt="Interactive psychological awareness illustration"
              className="w-36 sm:w-44 h-auto object-contain select-none"
            />
          </div>

          {/* Centered Heading with Premium Flanking Lines */}
          <EditorialSectionHeading
            title={HOW_IT_WORKS_CONTENT.heading}
            className="mb-8 sm:mb-12"
          />

          {/* Right Column: Exact 5 Paragraphs */}
          <div className="md:ml-auto md:w-[63%] lg:w-[65%] xl:w-[68%] space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#252B30]">
            {HOW_IT_WORKS_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p>{HOW_IT_WORKS_CONTENT.disclaimer}</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: SIMPLE AND TRANSPARENT PRICING + FREE PRACTICE DEMO */}
      <section className="bg-[#FAF9F6] pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          {/* Centered Heading with Premium Flanking Lines */}
          <EditorialSectionHeading
            title="Simple and Transparent Pricing"
            className="mb-3"
          />

          <p className="mx-auto max-w-xl text-center text-sm sm:text-base text-[#4C555C] mb-8 sm:mb-12">
            {PRICING_SUBHEADING}
          </p>

          {/* Two Pricing Cards */}
          <div className="mx-auto grid max-w-md md:max-w-3xl grid-cols-1 items-end gap-6 sm:gap-7 md:grid-cols-2">
            {PRICING_PACKAGES.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* Free Practice Demo Banner */}
          <div className="mx-auto mt-7 sm:mt-8 max-w-md md:max-w-3xl rounded-lg border border-[#D8D5CC] bg-[#E8E6DC]/80 px-4 py-4 sm:px-7 sm:py-3.5">
            <div className="flex flex-col items-center justify-center gap-2.5 text-center sm:flex-row sm:gap-4 sm:text-left">
              <Gift className="h-5 w-5 text-[#5E715B] shrink-0" aria-hidden="true" />
              <span className="hidden sm:block h-5 w-px bg-[#C9C5B8]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#252B30]">
                Before you purchase time, a{' '}
                <strong className="font-semibold text-[#172B3A]">
                  30-minute free practice demo
                </strong>{' '}
                is available automatically after you sign in.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
