import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Info,
  Mail,
  Send,
  X,
} from 'lucide-react';
import {
  CardCornerLeaves,
  DashboardBrainEmblem,
  DemoBannerLeaves,
  WelcomeBannerArtwork,
} from './DashboardArtwork';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'free-demo',
    question: 'How does the free demo work?',
    answer:
      'Every account receives a 30-minute free practice demo automatically after signing in. You can explore both Chat and Voice modes in the AI Practice Room before deciding whether to purchase a session package.',
  },
  {
    id: 'minutes-expire',
    question: 'Do my minutes expire?',
    answer:
      'No. You can use your purchased session minutes at your own pace. Your remaining balance stays visible in your dashboard whenever you are ready to return for another session.',
  },
  {
    id: 'auto-charge',
    question: 'Will I be charged automatically?',
    answer:
      'No. All session minute packages are one-time purchases only, with no recurring billing or automatic subscriptions. When your remaining balance drops below 15 minutes, you can choose when and whether to purchase another package.',
  },
  {
    id: 'voice-recorded',
    question: 'Are my voice sessions recorded?',
    answer:
      'No. Psychology101 is built with privacy in mind — no session audio recordings and no AI conversation transcripts are stored. Only session usage and minute balances are tracked for billing.',
  },
];

export const HelpSupportView: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('free-demo');
  const [contactOpen, setContactOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setMessageSent(true);
    setSubject('');
    setMessage('');
  };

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

        <div className="relative z-10 max-w-[560px]">
          <h2 className="font-editorial text-[34px] leading-[1.08] tracking-[-0.015em] text-[#172B3A] sm:text-[42px]">
            Help &amp; Support
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#4C555C] sm:text-[15px]">
            We&apos;re here to help you with your account and platform experience.
          </p>
        </div>
      </section>

      {/* 2. Two-Column Support Action Cards */}
      <section aria-label="Support options" className="grid gap-5 md:grid-cols-2">
        {/* Contact Support Card */}
        <article className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] p-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CFC2] hover:shadow-[0_12px_26px_rgba(23,43,58,0.06)] sm:p-7">
          <div className="pointer-events-none absolute right-0 top-0 -scale-x-100 opacity-65">
            <CardCornerLeaves className="h-14 w-18" />
          </div>

          <div className="relative z-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <Mail size={21} strokeWidth={1.85} />
            </div>

            <h3 className="mt-5 font-editorial text-[24px] leading-snug text-[#172B3A]">
              Contact Support
            </h3>
            <p className="mt-2 max-w-[360px] text-[14px] leading-relaxed text-[#556066]">
              Have a question about your account, purchases or minutes?
            </p>
          </div>

          <div className="relative z-10 mt-6">
            <button
              type="button"
              onClick={() => {
                setContactOpen((prev) => !prev);
                setMessageSent(false);
              }}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-6 py-3 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#233D51] cursor-pointer"
            >
              <span>{contactOpen ? 'Close support form' : 'Contact our team'}</span>
              {contactOpen ? (
                <X size={15} strokeWidth={2.2} />
              ) : (
                <ArrowRight
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                />
              )}
            </button>
          </div>
        </article>

        {/* Platform Information Card */}
        <article className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] p-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CFC2] hover:shadow-[0_12px_26px_rgba(23,43,58,0.06)] sm:p-7">
          <div className="pointer-events-none absolute right-0 top-0 -scale-x-100 opacity-65">
            <CardCornerLeaves className="h-14 w-18" />
          </div>

          <div className="relative z-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#EFE9DA]">
              <Info size={22} strokeWidth={1.85} />
            </div>

            <h3 className="mt-5 font-editorial text-[24px] leading-snug text-[#172B3A]">
              Platform Information
            </h3>
            <p className="mt-2 max-w-[360px] text-[14px] leading-relaxed text-[#556066]">
              Learn how AI educational sessions, minutes and privacy work.
            </p>
          </div>

          <div className="relative z-10 mt-6">
            <NavLink
              to="/how-it-works"
              className="group/btn inline-flex items-center gap-2 rounded-full border border-[#CFCAC0] bg-[#FAF8F2] px-6 py-3 text-[13.5px] font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white"
            >
              <span>Read Help Center</span>
              <ArrowRight
                size={15}
                strokeWidth={2.2}
                className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
              />
            </NavLink>
          </div>
        </article>
      </section>

      {/* Optional Expandable Contact Support Form */}
      {contactOpen && (
        <section className="rounded-xl border border-[#D8D3C6] bg-[#FDFCF9] p-6 shadow-[0_6px_22px_rgba(23,43,58,0.04)] sm:p-7">
          <div className="flex items-start justify-between gap-4 border-b border-[#EAE5DA] pb-4">
            <div>
              <h3 className="font-editorial text-[22px] text-[#172B3A]">Send a Support Message</h3>
              <p className="mt-0.5 text-[13px] text-[#5C676E]">
                Share your question below and our support team will respond by email.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close support form"
              className="rounded-lg p-1.5 text-[#68747C] hover:bg-[#F3F0E7] hover:text-[#172B3A] cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
            <label className="block text-[13px] font-semibold text-[#172B3A]">
              Subject
              <input
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setMessageSent(false);
                }}
                placeholder="e.g., Question about my session minutes"
                className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-4 py-2.5 text-[14px] font-normal text-[#172B3A] placeholder:text-[#8E979D] outline-none focus:border-[#172B3A]"
              />
            </label>

            <label className="block text-[13px] font-semibold text-[#172B3A]">
              Message
              <textarea
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setMessageSent(false);
                }}
                placeholder="Tell us how we can help..."
                className="mt-1.5 w-full resize-none rounded-lg border border-[#DCD7CB] bg-white px-4 py-2.5 text-[14px] font-normal text-[#172B3A] placeholder:text-[#8E979D] outline-none focus:border-[#172B3A]"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={!subject.trim() || !message.trim()}
                className="inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-6 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#233D51] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <Send size={14} />
                <span>Send Message</span>
              </button>

              {messageSent && (
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#546E52]">
                  <CheckCircle2 size={15} />
                  Support inquiry preview submitted.
                </span>
              )}
            </div>
          </form>
        </section>
      )}

      {/* 3. Frequently Asked Questions Accordion */}
      <section className="overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_4px_18px_rgba(23,43,58,0.025)]">
        <div className="flex items-center gap-2.5 border-b border-[#EAE5DA] bg-[#F5F2EA] px-6 py-4 sm:px-7">
          <CircleHelp size={19} strokeWidth={2.1} className="text-[#172B3A]" />
          <h3 className="font-editorial text-[22px] leading-tight text-[#172B3A]">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="divide-y divide-[#ECE8DE]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id} className="transition-colors hover:bg-[#FAF8F3]/70">
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3.5 px-6 py-4.5 text-left sm:px-7 cursor-pointer"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen
                        ? 'rotate-90 bg-[#172B3A] text-white'
                        : 'bg-[#EEF2EB] text-[#587156]'
                    }`}
                  >
                    <ChevronRight size={14} strokeWidth={2.5} />
                  </span>
                  <span className="font-editorial text-[18px] leading-snug text-[#172B3A]">
                    {item.question}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pl-[62px] text-[14px] leading-relaxed text-[#4C555C] sm:px-7 sm:pl-[66px]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Bottom Educational Disclaimer Strip */}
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
