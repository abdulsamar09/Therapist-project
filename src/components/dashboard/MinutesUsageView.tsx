import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart2,
  ClipboardList,
  Clock3,
  Gift,
  History,
  ShoppingCart,
} from 'lucide-react';
import {
  DashboardBrainEmblem,
  DemoBannerLeaves,
  WelcomeBannerArtwork,
} from './DashboardArtwork';

const SUMMARY_ITEMS = [
  { label: 'Total Available Minutes', value: '30', unit: '' },
  { label: 'Total Used Minutes', value: '0', unit: '' },
  { label: 'Purchased Minutes', value: '0', unit: '' },
  { label: 'Free Demo Allocation', value: '30', unit: 'Minutes' },
];

interface MinuteLedgerRow {
  id: string;
  date: string;
  activity: string;
  minutesDelta: string;
  type: 'credit' | 'usage';
  balance: string;
}

const SAMPLE_MINUTE_HISTORY: MinuteLedgerRow[] = [
  {
    id: 'ledger-1',
    date: 'Dec 15, 2026',
    activity: 'Free demo allowance activated',
    minutesDelta: '+30',
    type: 'credit',
    balance: '30 min',
  },
  {
    id: 'ledger-2',
    date: 'Dec 12, 2026',
    activity: 'Package purchase (Example)',
    minutesDelta: '+120',
    type: 'credit',
    balance: '120 min',
  },
  {
    id: 'ledger-3',
    date: 'Dec 11, 2026',
    activity: 'AI Practice Room session (Example)',
    minutesDelta: '−18',
    type: 'usage',
    balance: '102 min',
  },
  {
    id: 'ledger-4',
    date: 'Dec 10, 2026',
    activity: 'AI Practice Room session (Example)',
    minutesDelta: '−18',
    type: 'usage',
    balance: '84 min',
  },
];

export const MinutesUsageView: React.FC = () => {
  const totalMinutes = 30;
  const usedMinutes = 0;
  const remainingMinutes = totalMinutes - usedMinutes;
  const usedPercent = Math.round((usedMinutes / totalMinutes) * 100);
  const remainingPercent = 100 - usedPercent;

  return (
    <div className="space-y-5">
      {/* 1. Editorial Hero Banner */}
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

        <div className="relative z-10 max-w-[540px]">
          <h2 className="font-editorial text-[34px] leading-[1.08] tracking-[-0.015em] text-[#172B3A] sm:text-[42px]">
            Your Minutes &amp; Usage
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#4C555C] sm:text-[15px]">
            Keep track of your available practice minutes and understand how you use them.
          </p>
        </div>
      </section>

      {/* 2. Three Primary Balance Cards */}
      <section aria-label="Minutes summary" className="grid gap-4 md:grid-cols-3">
        <article className="group relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-5 shadow-[0_3px_14px_rgba(23,43,58,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CFC2] hover:shadow-[0_10px_24px_rgba(23,43,58,0.06)]">
          <span
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#A7B5A0]/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <Clock3 size={24} strokeWidth={1.85} />
            </div>
            <div>
              <p className="text-[12.5px] font-medium text-[#5D686F]">Available Minutes</p>
              <p className="mt-0.5 font-editorial text-[36px] leading-none text-[#172B3A]">30</p>
              <p className="mt-1 text-[11px] text-[#7E888E]">Currently available</p>
            </div>
          </div>
        </article>

        <article className="group relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-5 shadow-[0_3px_14px_rgba(23,43,58,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CFC2] hover:shadow-[0_10px_24px_rgba(23,43,58,0.06)]">
          <span
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#A7B5A0]/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <ShoppingCart size={23} strokeWidth={1.85} />
            </div>
            <div>
              <p className="text-[12.5px] font-medium text-[#5D686F]">Purchased Minutes</p>
              <p className="mt-0.5 font-editorial text-[36px] leading-none text-[#172B3A]">0</p>
              <p className="mt-1 text-[11px] text-[#7E888E]">Total paid minutes</p>
            </div>
          </div>
        </article>

        <article className="group relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-5 shadow-[0_3px_14px_rgba(23,43,58,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CFC2] hover:shadow-[0_10px_24px_rgba(23,43,58,0.06)]">
          <span
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A86A]/65 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#EFE9DA]">
              <Gift size={23} strokeWidth={1.85} />
            </div>
            <div>
              <p className="text-[12.5px] font-medium text-[#5D686F]">Free Demo</p>
              <p className="mt-1 font-editorial text-[30px] leading-none text-[#172B3A]">
                Available
              </p>
              <p className="mt-1 text-[11px] text-[#7E888E]">0 / 30 free demo minutes used</p>
            </div>
          </div>
        </article>
      </section>

      {/* 3. Usage Overview Progress Card */}
      <section className="rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BarChart2 size={20} strokeWidth={2.2} className="text-[#172B3A]" />
            <h3 className="font-editorial text-[22px] leading-tight text-[#172B3A]">
              Usage Overview
            </h3>
          </div>

          <div className="flex items-center gap-3 border-l border-[#E2DDD1] pl-4 text-[13.5px] font-medium text-[#2C3A42]">
            <span>{totalMinutes} Minutes Total</span>
          </div>
        </div>

        {/* Visual Usage Bar */}
        <div
          className="mt-5 h-5 w-full overflow-hidden rounded-full bg-[#98AA93] p-[1px] shadow-inner"
          role="progressbar"
          aria-valuenow={remainingMinutes}
          aria-valuemin={0}
          aria-valuemax={totalMinutes}
          aria-label={`${usedPercent}% used, ${remainingPercent}% remaining`}
        >
          <div className="flex h-full w-full overflow-hidden rounded-full">
            <div
              style={{ width: `${Math.max(usedPercent, 4)}%` }}
              className="h-full rounded-l-full bg-[#172B3A] transition-all duration-500"
              title={`Used Minutes: ${usedMinutes} (${usedPercent}%)`}
            />
            <div
              className="h-full flex-1 bg-gradient-to-r from-[#96A891] via-[#9EAD99] to-[#94A58E]"
              title={`Remaining Minutes: ${remainingMinutes} (${remainingPercent}%)`}
            />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          <div className="flex items-start gap-2.5">
            <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full bg-[#172B3A]" />
            <div>
              <p className="text-[12.5px] font-medium text-[#4C555C]">Used Minutes</p>
              <p className="text-[13.5px] font-semibold text-[#172B3A]">
                {usedPercent}% ({usedMinutes} Minutes)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full bg-[#94A58E]" />
            <div>
              <p className="text-[12.5px] font-medium text-[#4C555C]">Remaining Minutes</p>
              <p className="text-[13.5px] font-semibold text-[#172B3A]">
                {remainingPercent}% ({remainingMinutes} Minutes)
              </p>
            </div>
          </div>
        </div>

        {/* Split Allowance Breakdown (Purchased vs Free Demo) */}
        <div className="mt-6 grid gap-4 border-t border-[#ECE8DE] pt-5 sm:grid-cols-2">
          <div className="rounded-lg border border-[#EAE6DC] bg-[#FAF8F2] p-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[13px] font-semibold text-[#172B3A]">Purchased minute usage</p>
              <span className="font-editorial text-[22px] leading-none text-[#172B3A]">0%</span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
              <div className="h-full w-0 rounded-full bg-[#172B3A]" />
            </div>
            <p className="mt-2 text-[11.5px] text-[#68747C]">
              0 of 0 purchased minutes consumed
            </p>
          </div>

          <div className="rounded-lg border border-[#EAE6DC] bg-[#FAF8F2] p-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[13px] font-semibold text-[#172B3A]">Free demo allowance</p>
              <span className="font-editorial text-[20px] leading-none text-[#4F6B4E]">
                Available
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
              <div className="h-full w-full rounded-full bg-[#8FA38B]" />
            </div>
            <p className="mt-2 text-[11.5px] text-[#68747C]">
              30 / 30 free demo minutes remaining
            </p>
          </div>
        </div>
      </section>

      {/* 4. Usage Summary Card */}
      <section className="overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_4px_18px_rgba(23,43,58,0.025)]">
        <div className="flex items-center gap-2.5 border-b border-[#EAE5DA] bg-[#F5F2EA] px-6 py-4 sm:px-7">
          <ClipboardList size={19} strokeWidth={2.1} className="text-[#172B3A]" />
          <h3 className="font-editorial text-[22px] leading-tight text-[#172B3A]">
            Usage Summary
          </h3>
        </div>

        <div className="px-6 py-6 sm:px-7 sm:py-7">
          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-[#E6E2D8]">
            {SUMMARY_ITEMS.map((item, index) => (
              <div key={item.label} className={`${index > 0 ? 'sm:pl-6' : ''} pr-4`}>
                <p className="text-[12.5px] font-medium text-[#5A656B]">{item.label}</p>
                <p className="mt-1.5 flex items-baseline gap-1.5 font-editorial text-[34px] leading-none text-[#172B3A]">
                  <span>{item.value}</span>
                  {item.unit && (
                    <span className="font-editorial text-[21px] text-[#172B3A]">{item.unit}</span>
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <NavLink
              to="/dashboard/buy-minutes"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#172B3A] px-9 py-3 text-[13.5px] font-semibold text-white shadow-xs transition-all hover:bg-[#233D51]"
            >
              <ShoppingCart size={16} strokeWidth={2} />
              <span>Buy More Minutes</span>
            </NavLink>
          </div>
        </div>
      </section>

      {/* 5. Minute Transaction History Ledger */}
      <section className="overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_4px_18px_rgba(23,43,58,0.025)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE5DA] bg-[#F5F2EA] px-6 py-4 sm:px-7">
          <div className="flex items-center gap-2.5">
            <History size={19} strokeWidth={2.1} className="text-[#172B3A]" />
            <h3 className="font-editorial text-[22px] leading-tight text-[#172B3A]">
              Minute Transaction History
            </h3>
          </div>
          <span className="rounded-full border border-[#DFDACD] bg-white/80 px-3 py-1 text-[11px] font-medium text-[#5C676E]">
            Example activity
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#ECE8DE] bg-[#FAF8F2] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#68747C]">
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Activity</th>
                <th className="px-6 py-3.5">Minutes</th>
                <th className="px-6 py-3.5 text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4] text-[13.5px]">
              {SAMPLE_MINUTE_HISTORY.map((row) => {
                const isCredit = row.type === 'credit';
                return (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#FAF8F3]"
                  >
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-[#4C555C]">
                      {row.date}
                    </td>
                    <td className="px-6 py-4 font-medium text-[#172B3A]">{row.activity}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${
                          isCredit
                            ? 'bg-[#E6EFE3] text-[#476846]'
                            : 'bg-[#F6E9E6] text-[#9E4B3E]'
                        }`}
                      >
                        {isCredit ? (
                          <ArrowUpRight size={13} strokeWidth={2.2} />
                        ) : (
                          <ArrowDownRight size={13} strokeWidth={2.2} />
                        )}
                        <span>{row.minutesDelta}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-[#172B3A]">
                      {row.balance}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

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
