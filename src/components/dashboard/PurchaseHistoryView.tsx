import React from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  DollarSign,
  FileText,
  Package,
  ShoppingCart,
} from 'lucide-react';
import {
  DashboardBrainEmblem,
  DemoBannerLeaves,
  WelcomeBannerArtwork,
} from './DashboardArtwork';

interface TransactionRecord {
  date: string;
  pack: string;
  amount: string;
  id: string;
  status: 'Completed';
}

const EXAMPLE_TRANSACTIONS: TransactionRecord[] = [
  {
    date: 'December 15, 2026',
    pack: '120 Session Minutes',
    amount: '$30.00',
    id: 'DEMO-2026-001',
    status: 'Completed',
  },
  {
    date: 'December 10, 2026',
    pack: '60 Session Minutes',
    amount: '$20.00',
    id: 'DEMO-2026-002',
    status: 'Completed',
  },
];

export const PurchaseHistoryView: React.FC = () => {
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
            Purchase History
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#4C555C] sm:text-[15px]">
            Review your previous package purchases and payment details.
          </p>
        </div>
      </section>

      {/* 2. Three Purchase Summary Cards */}
      <section aria-label="Purchase totals" className="grid gap-4 md:grid-cols-3">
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
              <p className="text-[13px] font-medium text-[#5D686F]">Total Purchases</p>
              <p className="mt-0.5 font-editorial text-[38px] leading-none text-[#172B3A]">2</p>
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
              <DollarSign size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#5D686F]">Total Spent</p>
              <p className="mt-0.5 font-editorial text-[38px] leading-none text-[#172B3A]">
                $50.00
              </p>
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
              <Clock3 size={24} strokeWidth={1.85} />
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#5D686F]">Total Minutes Purchased</p>
              <p className="mt-0.5 font-editorial text-[38px] leading-none text-[#172B3A]">180</p>
            </div>
          </div>
        </article>
      </section>

      {/* 3. Transactions Table Card */}
      <section className="overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_5px_20px_rgba(23,43,58,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="bg-[#172B3A] text-white">
                <th className="px-6 py-4 font-editorial text-[15px] font-normal tracking-[0.01em]">
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={15} strokeWidth={1.9} className="text-[#DCE5D7]" />
                    <span>Date</span>
                  </span>
                </th>
                <th className="border-l border-white/10 px-6 py-4 font-editorial text-[15px] font-normal tracking-[0.01em]">
                  <span className="inline-flex items-center gap-2">
                    <Package size={15} strokeWidth={1.9} className="text-[#DCE5D7]" />
                    <span>Package</span>
                  </span>
                </th>
                <th className="border-l border-white/10 px-6 py-4 font-editorial text-[15px] font-normal tracking-[0.01em]">
                  <span className="inline-flex items-center gap-2">
                    <DollarSign size={15} strokeWidth={2} className="text-[#DCE5D7]" />
                    <span>Amount</span>
                  </span>
                </th>
                <th className="border-l border-white/10 px-6 py-4 font-editorial text-[15px] font-normal tracking-[0.01em]">
                  <span className="inline-flex items-center gap-2">
                    <FileText size={15} strokeWidth={1.9} className="text-[#DCE5D7]" />
                    <span>Transaction ID</span>
                  </span>
                </th>
                <th className="border-l border-white/10 px-6 py-4 text-center font-editorial text-[15px] font-normal tracking-[0.01em]">
                  <span className="inline-flex items-center justify-center gap-2">
                    <CheckCircle2 size={15} strokeWidth={1.9} className="text-[#DCE5D7]" />
                    <span>Payment Status</span>
                  </span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EBE7DE]">
              {EXAMPLE_TRANSACTIONS.map((tx) => (
                <tr
                  key={tx.id}
                  className="text-[14px] text-[#172B3A] transition-colors hover:bg-[#F8F6F0]"
                >
                  <td className="px-6 py-5 whitespace-nowrap font-medium">{tx.date}</td>
                  <td className="border-l border-[#EFECE4] px-6 py-5 whitespace-nowrap">
                    {tx.pack}
                  </td>
                  <td className="border-l border-[#EFECE4] px-6 py-5 whitespace-nowrap font-semibold">
                    {tx.amount}
                  </td>
                  <td className="border-l border-[#EFECE4] px-6 py-5 whitespace-nowrap font-mono text-[13px] tracking-[0.02em] text-[#2C3A42]">
                    {tx.id}
                  </td>
                  <td className="border-l border-[#EFECE4] px-6 py-5 text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#D4DFCF] bg-[#E5EDE1] px-4 py-1.5 text-[12.5px] font-semibold text-[#172B3A]">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#688464] text-white">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>{tx.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer / Pagination */}
        <div className="flex items-center justify-end border-t border-[#EBE7DE] bg-[#FAF8F3] px-6 py-3.5">
          <div className="inline-flex items-center gap-1.5" aria-label="Pagination">
            <button
              type="button"
              disabled
              aria-label="Previous page"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DDD1] bg-white text-[#9AA2A7] disabled:cursor-not-allowed"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              aria-current="page"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172B3A] text-[12.5px] font-semibold text-white shadow-xs"
            >
              1
            </button>
            <button
              type="button"
              disabled
              aria-label="Next page"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2DDD1] bg-white text-[#9AA2A7] disabled:cursor-not-allowed"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Bottom Example Records Info Strip */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#F7F4EB] px-5 py-4 sm:px-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block">
          <DemoBannerLeaves className="h-full w-32" />
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D9AF56] font-editorial text-[16px] font-bold text-white shadow-xs"
            aria-hidden="true"
          >
            i
          </span>
          <span className="h-6 w-px bg-[#DAD4C6]" aria-hidden="true" />
          <p className="font-editorial italic text-[15.5px] leading-snug text-[#172B3A] sm:text-[16.5px]">
            This page displays example transaction records.
          </p>
        </div>
      </section>
    </div>
  );
};
