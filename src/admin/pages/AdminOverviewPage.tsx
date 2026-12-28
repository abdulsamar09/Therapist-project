import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  BarChart2,
  Calendar,
  CheckCircle2,
  Clock3,
  CreditCard,
  DollarSign,
  Headphones,
  Mail,
  MessageSquare,
  Mic,
  PieChart,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { AreaLineChart, BarChart, DonutChart } from '../components/AdminCharts';
import { AdminKpiCard, BotanicalHeaderAccent, StatusBadge } from '../components/AdminUI';

const DATE_RANGES = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Year'] as const;

export const AdminOverviewPage: React.FC = () => {
  const { users, transactions, services } = useAdmin();
  const [dateRange, setDateRange] = useState<(typeof DATE_RANGES)[number]>('Last 30 Days');

  const multiplier =
    dateRange === 'Last 7 Days' ? 0.28 : dateRange === 'Last 90 Days' ? 2.6 : dateRange === 'This Year' ? 5.2 : 1;
  const revDisplay = Math.round(48320 * multiplier);
  const minsDisplay = Math.round(286440 * multiplier);
  const sessionsDisplay = Math.round(28760 * multiplier);
  const newRegsDisplay = Math.round(1240 * multiplier);

  const chatSessions = Math.round(sessionsDisplay * 0.68);
  const voiceSessions = sessionsDisplay - chatSessions;

  const chatService = services.find((s) => s.id === 'svc-chat');
  const voiceService = services.find((s) => s.id === 'svc-voice');
  const stripeService = services.find((s) => s.id === 'svc-stripe');
  const emailService = services.find((s) => s.id === 'svc-email');

  const healthRows = [
    { label: 'AI Chat Service', icon: MessageSquare, status: chatService?.status ?? 'Operational' },
    { label: 'AI Voice Service', icon: Mic, status: voiceService?.status ?? 'Operational' },
    { label: 'Stripe Payment Integration', icon: CreditCard, status: stripeService?.status ?? 'Operational' },
    { label: 'Email Service', icon: Mail, status: emailService?.status ?? 'Operational' },
  ];

  const allOperational = healthRows.every((r) => r.status === 'Operational');

  return (
    <div className="space-y-6">
      {/* Executive Editorial Hero Header (No overlapping elements) */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E5E1D7] bg-gradient-to-r from-[#FAF8F2] via-[#FDFCF9] to-[#F3F0E6] px-6 py-5 shadow-[0_3px_16px_rgba(23,43,58,0.03)] sm:px-7 sm:py-6">
        <div className="pointer-events-none absolute -top-2 right-0 hidden opacity-70 md:block">
          <BotanicalHeaderAccent className="h-28 w-64" />
        </div>

        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#7A8C78]">
              Super Admin Command
            </p>
            <h1 className="mt-1 font-editorial text-[30px] leading-tight tracking-[-0.015em] text-[#172B3A] sm:text-[36px]">
              Platform Overview
            </h1>
            <p className="mt-1 text-[13.5px] text-[#58636A]">
              Monitor your platform performance, users, revenue and AI activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Desktop Quick Date Pills */}
            <div className="hidden items-center rounded-xl border border-[#E2DDD1] bg-white/90 p-1 shadow-2xs sm:inline-flex">
              {DATE_RANGES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setDateRange(r)}
                  className={`rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    dateRange === r
                      ? 'bg-[#172B3A] text-white shadow-2xs'
                      : 'text-[#5C676E] hover:text-[#172B3A]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Mobile Select */}
            <label className="inline-flex items-center gap-2 rounded-lg border border-[#E2DDD1] bg-white px-3 py-2 text-[12.5px] font-medium text-[#172B3A] sm:hidden">
              <Calendar size={14} className="text-[#5D686F]" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as (typeof DATE_RANGES)[number])}
                aria-label="Select date range"
                className="bg-transparent outline-none"
              >
                {DATE_RANGES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Row 1: 6 KPI Cards — 50/50 (2 cols) on mobile, 3 cols on laptop, 6 cols on wide desktop */}
      <section
        aria-label="Key platform metrics"
        className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-6"
      >
        <AdminKpiCard
          compact
          label="Total Registered Users"
          value="12,480"
          delta="+8.4%"
          icon={Users}
          sparkValues={[32, 38, 35, 44, 40, 52, 49, 58, 66]}
        />
        <AdminKpiCard
          compact
          label="Active Users"
          value="9,732"
          delta="+6.1%"
          icon={UserCheck}
          sparkValues={[40, 36, 45, 42, 51, 47, 54, 52, 62]}
        />
        <AdminKpiCard
          compact
          label="Total Revenue"
          value={`$${revDisplay.toLocaleString()}`}
          delta="+12.7%"
          icon={DollarSign}
          iconTone="amber"
          sparkValues={[24, 34, 28, 42, 48, 43, 59, 55, 72]}
        />
        <AdminKpiCard
          compact
          label="Total Minutes Consumed"
          value={minsDisplay.toLocaleString()}
          delta="+14.3%"
          icon={Clock3}
          iconTone="navy"
          sparkValues={[26, 22, 36, 40, 33, 50, 56, 52, 68]}
        />
        <AdminKpiCard
          compact
          label="Total AI Sessions"
          value={sessionsDisplay.toLocaleString()}
          delta="+14.2%"
          icon={Headphones}
          sparkValues={[30, 42, 36, 39, 52, 46, 58, 64, 70]}
        />
        <AdminKpiCard
          compact
          label="New Registrations"
          value={newRegsDisplay.toLocaleString()}
          delta="+10.5%"
          icon={UserPlus}
          sparkValues={[22, 31, 26, 38, 34, 46, 41, 55, 63]}
        />
      </section>

      {/* Row 2: Monthly Revenue & User Registration Growth */}
      <section className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-[#E5E1D7] bg-white p-5 shadow-[0_3px_14px_rgba(23,43,58,0.03)] sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EFE8] pb-3.5">
            <div>
              <h2 className="flex items-center gap-2 font-editorial text-[20px] leading-tight text-[#172B3A]">
                <BarChart2 size={17} className="text-[#172B3A]" />
                <span>Monthly Revenue</span>
              </h2>
              <p className="mt-0.5 text-[11.5px] text-[#68747C]">
                Stripe package revenue trajectory · hover points to inspect
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3EC] px-3 py-1 text-[11px] font-semibold text-[#172B3A]">
              <span className="h-2 w-2 rounded-full bg-[#172B3A]" /> Revenue
            </span>
          </div>
          <AreaLineChart
            labels={['Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026']}
            values={[18500, 25800, 32400, 36200, 41200, 48320]}
            yTicks={['$50k', '$40k', '$30k', '$20k', '$10k', '$0']}
            maxVal={50000}
            color="#172B3A"
            calloutLabel={`$${revDisplay.toLocaleString()}`}
            valueFormatter={(v) => `$${v.toLocaleString()}`}
          />
        </article>

        <article className="rounded-2xl border border-[#E5E1D7] bg-white p-5 shadow-[0_3px_14px_rgba(23,43,58,0.03)] sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EFE8] pb-3.5">
            <div>
              <h2 className="flex items-center gap-2 font-editorial text-[20px] leading-tight text-[#172B3A]">
                <Users size={17} className="text-[#2F6E56]" />
                <span>User Registration Growth</span>
              </h2>
              <p className="mt-0.5 text-[11.5px] text-[#68747C]">
                Monthly new member accounts · hover points to inspect
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF4EE] px-3 py-1 text-[11px] font-semibold text-[#28644B]">
              <span className="h-2 w-2 rounded-full bg-[#36785B]" /> New Users
            </span>
          </div>
          <AreaLineChart
            labels={['Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026']}
            values={[680, 810, 840, 1140, 1160, 1320]}
            yTicks={['2K', '1.5K', '1K', '500', '0']}
            maxVal={2000}
            color="#36785B"
            calloutLabel={newRegsDisplay.toLocaleString()}
          />
        </article>
      </section>

      {/* Row 3: Chat vs Voice Usage & Minutes Consumption */}
      <section className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="flex flex-col justify-between rounded-2xl border border-[#E5E1D7] bg-white p-5 shadow-[0_3px_14px_rgba(23,43,58,0.03)] sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EFE8] pb-3.5">
            <div>
              <h2 className="flex items-center gap-2 font-editorial text-[20px] leading-tight text-[#172B3A]">
                <PieChart size={17} className="text-[#172B3A]" />
                <span>Chat vs Voice Usage</span>
              </h2>
              <p className="mt-0.5 text-[11.5px] text-[#68747C]">
                Session distribution across Chat &amp; Voice modes
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11.5px] font-medium text-[#5C676E]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#172B3A]" /> Chat
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#478669]" /> Voice
              </span>
            </div>
          </div>

          <div className="grid flex-1 items-center gap-6 py-2 sm:grid-cols-[auto_1fr]">
            <div className="flex justify-center">
              <DonutChart percent={68} centerTop="68%" centerSub="Chat" size={150} />
            </div>

            <div className="space-y-3.5">
              <div className="rounded-xl border border-[#EAE6DC] bg-[#FAF8F2] p-3.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#172B3A]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#172B3A]" />
                    AI Chat Sessions
                  </span>
                  <span className="font-editorial text-[20px] leading-none text-[#172B3A]">68.0%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
                  <div className="h-full w-[68%] rounded-full bg-[#172B3A]" />
                </div>
                <p className="mt-1.5 text-[11px] text-[#68747C]">
                  {chatSessions.toLocaleString()} sessions · 0 transcripts stored
                </p>
              </div>

              <div className="rounded-xl border border-[#EAE6DC] bg-[#FAF8F2] p-3.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#172B3A]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#478669]" />
                    AI Voice Sessions
                  </span>
                  <span className="font-editorial text-[20px] leading-none text-[#28644B]">32.0%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E2D8]">
                  <div className="h-full w-[32%] rounded-full bg-[#478669]" />
                </div>
                <p className="mt-1.5 text-[11px] text-[#68747C]">
                  {voiceSessions.toLocaleString()} sessions · 0 recordings stored
                </p>
              </div>
            </div>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl border border-[#E5E1D7] bg-white p-5 shadow-[0_3px_14px_rgba(23,43,58,0.03)] sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EFE8] pb-3.5">
            <div>
              <h2 className="flex items-center gap-2 font-editorial text-[20px] leading-tight text-[#172B3A]">
                <Clock3 size={17} className="text-[#172B3A]" />
                <span>Minutes Consumption</span>
              </h2>
              <p className="mt-0.5 text-[11.5px] text-[#68747C]">
                Total practice minutes consumed per month · hover bars for details
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3EC] px-3 py-1 text-[11px] font-semibold text-[#172B3A]">
              <span className="h-2 w-2 rounded-full bg-[#172B3A]" /> Minutes
            </span>
          </div>
          <BarChart
            labels={['Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026']}
            values={[135000, 152000, 205000, 228000, 246000, 286440]}
            yTicks={['300K', '200K', '100K', '0']}
            maxVal={300000}
            calloutLabel={minsDisplay.toLocaleString()}
          />
        </article>
      </section>

      {/* Row 4: Recent Registrations, Recent Transactions, Platform Health (Clean responsive layout, zero desktop scrollbar) */}
      <section className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-[1.18fr_1.12fr_0.85fr]">
        {/* Recent User Registrations */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E1D7] bg-white shadow-[0_3px_14px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] bg-[#FAF8F3] px-5 py-3.5">
            <h2 className="flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
              <Users size={16} />
              <span>Recent User Registrations</span>
            </h2>
            <NavLink
              to="/admin/users"
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]"
            >
              View All <ArrowRight size={12} />
            </NavLink>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead className="border-b border-[#EFECE4] bg-white text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#768188]">
                <tr>
                  <th className="px-4 py-2.5">User</th>
                  <th className="hidden px-3 py-2.5 sm:table-cell">Date</th>
                  <th className="px-4 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {users.slice(0, 5).map((u) => (
                  <tr key={u.id} className="transition-colors hover:bg-[#FAF8F4]">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          style={{ backgroundColor: u.avatarColor }}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10.5px] font-semibold text-white"
                        >
                          {u.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#172B3A]">{u.name}</p>
                          <p className="truncate text-[11px] text-[#68747C]">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-3 py-2.5 whitespace-nowrap text-[#5D686F] sm:table-cell">
                      {u.registrationDate}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <StatusBadge status={u.status} tone={u.status === 'Active' ? 'success' : 'warning'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Recent Transactions */}
        <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E1D7] bg-white shadow-[0_3px_14px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] bg-[#FAF8F3] px-5 py-3.5">
            <h2 className="flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
              <CreditCard size={16} />
              <span>Recent Transactions</span>
            </h2>
            <NavLink
              to="/admin/payments"
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]"
            >
              View All <ArrowRight size={12} />
            </NavLink>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead className="border-b border-[#EFECE4] bg-white text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#768188]">
                <tr>
                  <th className="px-4 py-2.5">Customer</th>
                  <th className="px-3 py-2.5">Amount</th>
                  <th className="px-4 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {transactions.slice(0, 5).map((tx) => (
                  <tr key={tx.id} className="transition-colors hover:bg-[#FAF8F4]">
                    <td className="px-4 py-2.5">
                      <p className="font-semibold text-[#172B3A]">{tx.customerName}</p>
                      <p className="text-[11px] text-[#68747C]">{tx.packageName}</p>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap font-semibold text-[#172B3A]">
                      ${tx.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <StatusBadge
                        status={tx.status}
                        tone={
                          tx.status === 'Success'
                            ? 'success'
                            : tx.status === 'Pending'
                              ? 'warning'
                              : tx.status === 'Refunded'
                                ? 'info'
                                : 'danger'
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Platform Health */}
        <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E1D7] bg-white shadow-[0_3px_14px_rgba(23,43,58,0.03)] lg:col-span-2 2xl:col-span-1">
          <div>
            <div className="flex items-center justify-between border-b border-[#EFECE4] bg-[#FAF8F3] px-5 py-3.5">
              <h2 className="flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
                <ShieldCheck size={16} className="text-[#2F6E56]" />
                <span>Platform Health</span>
              </h2>
              <NavLink
                to="/admin/security"
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2F6E56] hover:underline"
              >
                Details <ArrowRight size={12} />
              </NavLink>
            </div>
            <div className="divide-y divide-[#F2EFE8] px-5 py-1.5">
              {healthRows.map(({ label, icon: Icon, status }) => (
                <div key={label} className="flex items-center justify-between gap-2 py-3 text-[12.5px]">
                  <span className="flex items-center gap-2.5 font-medium text-[#172B3A]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5F3EC] text-[#172B3A]">
                      <Icon size={14} />
                    </span>
                    <span>{label}</span>
                  </span>
                  <StatusBadge
                    status={status}
                    tone={status === 'Operational' ? 'success' : status === 'Degraded' ? 'warning' : 'danger'}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="px-5 pb-5 pt-2">
            <div
              className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-[12px] font-semibold ${
                allOperational
                  ? 'border-[#CEE5D5] bg-[#E8F4EC] text-[#28684D]'
                  : 'border-[#EED9AD] bg-[#FBF1DC] text-[#9A6F22]'
              }`}
            >
              <CheckCircle2 size={15} />
              <span>
                {allOperational ? 'All systems are running smoothly' : 'Some services need attention'}
              </span>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};
