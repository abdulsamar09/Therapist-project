import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  ShieldCheck,
} from 'lucide-react';
import {
  CardCornerLeaves,
  DashboardBrainEmblem,
  DemoBannerLeaves,
  WelcomeBannerArtwork,
} from './DashboardArtwork';

interface PracticePackage {
  id: string;
  eyebrow: string;
  title: string;
  dollars: string;
  cents: string;
  rate: string;
  ctaLabel: string;
  features: string[];
  featured?: boolean;
  badge?: string;
}

const PRACTICE_PACKAGES: PracticePackage[] = [
  {
    id: 'pack-60',
    eyebrow: 'STANDARD PACKAGE',
    title: '60 Session Minutes',
    dollars: '$20',
    cents: '.00',
    rate: '$0.33 per minute',
    ctaLabel: 'Purchase 60 Minutes',
    features: [
      '60 AI session minutes',
      'Voice-first AI experience',
      'Secure payment through Stripe',
      'Use minutes at your own pace',
      'No recurring charges',
    ],
  },
  {
    id: 'pack-120',
    eyebrow: 'MOST POPULAR',
    title: '120 Session Minutes',
    dollars: '$30',
    cents: '.00',
    rate: '$0.25 per minute',
    ctaLabel: 'Purchase 120 Minutes',
    featured: true,
    badge: 'BEST VALUE',
    features: [
      '120 AI session minutes',
      'Voice-first AI experience',
      'Secure payment through Stripe',
      'Use minutes at your own pace',
      'No recurring charges',
    ],
  },
];

export const BuyMinutesView: React.FC = () => {
  const [selectedPack, setSelectedPack] = useState<PracticePackage | null>(null);

  return (
    <div className="space-y-5">
      {/* 1. Editorial Hero Banner (Psychology101 Design System) */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FAF8F2] px-7 py-7 shadow-[0_4px_20px_rgba(23,43,58,0.03)] sm:px-9 sm:py-8">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%] max-w-[460px] opacity-90 sm:opacity-100">
          <WelcomeBannerArtwork className="h-full w-full" />
        </div>

        <div
          className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[#8F9F89]/85 md:flex lg:right-12"
          aria-hidden="true"
        >
          <DashboardBrainEmblem className="h-28 w-28" strokeWidth={1.5} />
        </div>

        <div className="relative z-10 max-w-[560px]">
          <h2 className="font-editorial text-[34px] leading-[1.08] tracking-[-0.015em] text-[#172B3A] sm:text-[42px]">
            Buy Session Minutes
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#4C555C] sm:text-[15px]">
            Choose a package that suits your personal exploration journey.
          </p>
        </div>
      </section>

      {/* 2. Current Available Balance Bar */}
      <div className="flex items-center gap-3 rounded-xl border border-[#D4DFCF] bg-[#ECF2E9] px-5 py-3.5 text-[13.5px] text-[#2C3A42]">
        <Clock3 size={17} strokeWidth={2} className="shrink-0 text-[#587156]" />
        <span>
          Current available balance:{' '}
          <strong className="font-semibold text-[#172B3A]">30 minutes</strong>
        </span>
      </div>

      {/* 3. Two-Column Editorial Checklist Package Cards */}
      <section aria-label="Session minute packages" className="grid gap-6 md:grid-cols-2">
        {PRACTICE_PACKAGES.map((pack) => {
          const isSelected = selectedPack?.id === pack.id;
          return (
            <article
              key={pack.id}
              className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-0.5 sm:p-8 ${
                pack.featured
                  ? 'border-[#CFA44A] border-[1.75px] bg-gradient-to-b from-[#FFFDF8] via-[#FCF8EC] to-[#F7EED7]/70 shadow-[0_10px_30px_rgba(185,154,98,0.13)]'
                  : 'border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_6px_22px_rgba(23,43,58,0.035)] hover:border-[#D4CFC2]'
              }`}
            >
              {/* Subtle botanical top-right corner flourish */}
              <div className="pointer-events-none absolute right-0 top-0 -scale-x-100 opacity-70">
                <CardCornerLeaves className="h-14 w-18" />
              </div>

              <div className="relative z-10">
                {/* Eyebrow & optional BEST VALUE pill */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#748472]">
                    {pack.eyebrow}
                  </span>
                  {pack.badge && (
                    <span className="rounded-full bg-[#CFA44A] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                      {pack.badge}
                    </span>
                  )}
                </div>

                {/* Package Title */}
                <h3 className="mt-3 font-editorial text-[26px] leading-snug text-[#172B3A] sm:text-[28px]">
                  {pack.title}
                </h3>

                {/* Price */}
                <div className="mt-4 flex items-baseline text-[#172B3A]">
                  <span className="font-editorial text-[48px] leading-none tracking-[-0.02em] sm:text-[52px]">
                    {pack.dollars}
                  </span>
                  <span className="font-editorial text-[24px] leading-none text-[#172B3A]/85">
                    {pack.cents}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] font-medium text-[#5A656B]">{pack.rate}</p>

                {/* Divided Checklist */}
                <ul
                  className={`mt-6 divide-y text-[13.5px] text-[#2C3A42] ${
                    pack.featured ? 'divide-[#E7DEC4]' : 'divide-[#ECE8DE]'
                  }`}
                >
                  {pack.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 py-3 first:pt-2">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          pack.featured
                            ? 'bg-[#EFE4C7] text-[#9A7830]'
                            : 'bg-[#E6EDE3] text-[#587156]'
                        }`}
                      >
                        <Check size={12} strokeWidth={2.75} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="relative z-10 mt-7">
                <button
                  type="button"
                  onClick={() => setSelectedPack(pack)}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#172B3A] px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-xs transition-all hover:bg-[#233D51] cursor-pointer"
                >
                  <span>{isSelected ? 'Selected — Preview Mode' : pack.ctaLabel}</span>
                  {!isSelected && (
                    <ArrowRight
                      size={15}
                      strokeWidth={2.2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Preview selection feedback */}
      {selectedPack && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CED9C9] bg-[#EDF2EA] px-5 py-3.5 text-[13px] text-[#172B3A]"
        >
          <span className="flex items-center gap-2.5">
            <CheckCircle2 size={17} className="shrink-0 text-[#536E52]" />
            <span>
              <strong>{selectedPack.title}</strong> ({selectedPack.dollars}
              {selectedPack.cents}) selected — Frontend preview only; Stripe checkout is not
              connected yet.
            </span>
          </span>
          <button
            type="button"
            onClick={() => setSelectedPack(null)}
            className="text-[12px] font-semibold text-[#4F6550] underline underline-offset-2 hover:text-[#172B3A] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 4. Secure Payments Powered by Stripe Card */}
      <section className="flex flex-col gap-4 rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-5 shadow-[0_3px_14px_rgba(23,43,58,0.025)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2DDD1] bg-[#FAF8F2] text-[#172B3A]">
            <ShieldCheck size={22} strokeWidth={1.85} />
          </span>
          <div>
            <p className="font-editorial text-[19px] leading-snug text-[#172B3A]">
              Secure payments powered by Stripe
            </p>
            <p className="mt-0.5 text-[13px] text-[#5C676E]">
              Your payment information is securely processed by Stripe.
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-[#D4DFCF] bg-[#E8EFE5] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4C644B]">
          SECURE CHECKOUT
        </span>
      </section>

      {/* 5. One-Time Purchases Note */}
      <p className="text-center text-[12.5px] text-[#68747C]">
        One-time purchases only. No automatic billing or subscriptions.
      </p>

      {/* 6. Bottom Educational Disclaimer Strip */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#F7F4EB] px-5 py-4 sm:px-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block">
          <DemoBannerLeaves className="h-full w-32" />
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D9AF56] text-[15px] font-bold text-white shadow-xs"
            aria-hidden="true"
          >
            !
          </span>
          <span className="h-6 w-px bg-[#DAD4C6]" aria-hidden="true" />
          <p className="font-editorial italic text-[15.5px] leading-snug text-[#172B3A] sm:text-[16.5px]">
            This platform is an AI-assisted psychoeducational resource. It is not a substitute for
            professional mental health care.
          </p>
        </div>
      </section>
    </div>
  );
};
