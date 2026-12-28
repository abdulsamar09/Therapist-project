import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart2,
  Bot,
  Calendar,
  CheckCircle2,
  Clock3,
  Download,
  Lightbulb,
  Star,
  Users,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { downloadCsv, useAdmin } from '../context/useAdmin';
import { AreaLineChart, DonutChart } from '../components/AdminCharts';
import { AdminPageHeader } from '../components/AdminUI';

type Preset = 'Today' | 'Last 7 Days' | 'Last 30 Days' | 'This Month' | 'Custom Date Range';

const PRESET_FACTORS: Record<Preset, number> = {
  Today: 0.05,
  'Last 7 Days': 0.27,
  'Last 30 Days': 1,
  'This Month': 0.88,
  'Custom Date Range': 1.15,
};

export const AdminReportsPage: React.FC = () => {
  const { pushToast } = useAdmin();
  const [preset, setPreset] = useState<Preset>('Last 30 Days');
  const [customStart, setCustomStart] = useState('2026-11-28');
  const [customEnd, setCustomEnd] = useState('2026-12-28');

  const f = PRESET_FACTORS[preset];
  const totalRevenue = Math.round(24680 * f);
  const monthlyRevenue = Math.round(18240 * f);
  const dailyRevenue = Math.round(1210 * Math.max(f, 0.4));
  const newRegs = Math.round(1240 * f);
  const chatSessions = Math.round(28760 * f);
  const voiceSessions = Math.round(9520 * f);
  const minsPurchased = Math.round(320000 * f);
  const minsUsed = Math.round(286440 * f);

  const pkg120Purchases = Math.max(1, Math.round(542 * f));
  const pkg60Purchases = Math.max(1, Math.round(348 * f));

  const handleExportCsv = () => {
    downloadCsv(
      `psychology101-report-${preset.toLowerCase().replace(/\s+/g, '-')}.csv`,
      ['Metric Category', 'Metric', 'Value', 'Period'],
      [
        ['Revenue', 'Total Revenue', `$${totalRevenue.toLocaleString()}`, preset],
        ['Revenue', 'Average Purchase Value', '$29.30', preset],
        ['Users', 'Total Registered', '12,480', preset],
        ['Users', 'New Registrations', newRegs, preset],
        ['AI Usage', 'Chat Sessions', chatSessions, preset],
        ['AI Usage', 'Voice Sessions', voiceSessions, preset],
        ['Minutes', 'Total Minutes Purchased', minsPurchased, preset],
        ['Minutes', 'Total Minutes Used', minsUsed, preset],
        ['Packages', '120 Session Minutes Revenue', `$${(pkg120Purchases * 30).toFixed(2)}`, preset],
        ['Packages', '60 Session Minutes Revenue', `$${(pkg60Purchases * 20).toFixed(2)}`, preset],
      ],
    );
    pushToast('Analytics CSV Exported', `Report for "${preset}" downloaded.`);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Reports & Analytics"
        subtitle="Understand platform performance through detailed usage and revenue reports."
      />

      {/* Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(['Today', 'Last 7 Days', 'Last 30 Days', 'This Month', 'Custom Date Range'] as Preset[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPreset(item)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[12px] font-semibold transition-colors cursor-pointer ${
                preset === item
                  ? 'border-[#172B3A] bg-[#172B3A] text-white shadow-xs'
                  : 'border-[#E2DDD1] bg-white text-[#172B3A] hover:border-[#172B3A]/45'
              }`}
            >
              {item === 'Custom Date Range' && <Calendar size={13} />}
              <span>{item}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
        >
          <Download size={14} />
          <span>Export CSV</span>
        </button>
      </section>

      {preset === 'Custom Date Range' && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E2DDD1] bg-white px-4 py-3 text-[12.5px]">
          <span className="font-semibold text-[#172B3A]">Custom Range:</span>
          <input
            type="date"
            value={customStart}
            onChange={(e) => setCustomStart(e.target.value)}
            className="rounded-md border border-[#DCD7CB] px-2.5 py-1 text-[12px]"
          />
          <span className="text-[#68747C]">to</span>
          <input
            type="date"
            value={customEnd}
            onChange={(e) => setCustomEnd(e.target.value)}
            className="rounded-md border border-[#DCD7CB] px-2.5 py-1 text-[12px]"
          />
        </div>
      )}

      {/* Row 1: Revenue & Users */}
      <section className="grid gap-4 xl:grid-cols-2">
        {/* Revenue Card */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="mb-4 flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <BarChart2 size={17} />
              <span>Revenue</span>
            </h2>
            <NavLink to="/admin/payments" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]">
              View Details <ArrowRight size={12} />
            </NavLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-[#EFECE4]">
              <div>
                <p className="text-[11px] text-[#5C676E]">Total Revenue</p>
                <p className="mt-1 text-[18px] font-bold text-[#172B3A]">${totalRevenue.toLocaleString()}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +12.5%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Monthly Revenue</p>
                <p className="mt-1 text-[18px] font-bold text-[#172B3A]">${monthlyRevenue.toLocaleString()}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +14.2%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Daily Revenue</p>
                <p className="mt-1 text-[18px] font-bold text-[#172B3A]">${dailyRevenue.toLocaleString()}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +8.7%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Avg Purchase</p>
                <p className="mt-1 text-[18px] font-bold text-[#172B3A]">$29.30</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#EFECE4] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <DonutChart percent={62} centerTop="62%" primaryColor="#172B3A" secondaryColor="#86B297" size={96} />
              <div className="space-y-1.5 text-[11px] text-[#4C555C]">
                <p className="font-semibold text-[#172B3A]">Revenue by Package</p>
                <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#172B3A]" />120 Min (62%)</p>
                <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#86B297]" />60 Min (38%)</p>
              </div>
            </div>
          </div>
        </article>

        {/* Users Card */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="mb-4 flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <Users size={17} />
              <span>Users</span>
            </h2>
            <NavLink to="/admin/users" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]">
              View Details <ArrowRight size={12} />
            </NavLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1.15fr_1fr] sm:items-center">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-[#EFECE4]">
              <div>
                <p className="text-[11px] text-[#5C676E]">Total Registered</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">12,480</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +8.4%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">New Regs</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">{newRegs.toLocaleString()}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +10.5%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Active Users</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">9,732</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +6.1%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Suspended</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">748</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#B54B3E]">↓ -2.1%</p>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[11.5px] font-semibold text-[#172B3A]">User Growth</p>
              <AreaLineChart
                labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                values={[6200, 7800, 9600, 10600, 12200, 14100]}
                yTicks={['15k', '10k', '5k', '0']}
                maxVal={15000}
                color="#3B8263"
                height={135}
              />
            </div>
          </div>
        </article>
      </section>

      {/* Row 2: AI Usage & Minutes */}
      <section className="grid gap-4 xl:grid-cols-2">
        {/* AI Usage Card */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="mb-4 flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <Bot size={17} />
              <span>AI Usage</span>
            </h2>
            <NavLink to="/admin/ai-practice" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]">
              View Details <ArrowRight size={12} />
            </NavLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-[#EFECE4]">
              <div>
                <p className="text-[11px] text-[#5C676E]">Chat Sessions</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">{chatSessions.toLocaleString()}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +14.2%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Voice Sessions</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">{voiceSessions.toLocaleString()}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +17.3%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Avg Duration</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">12.4 min</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#2F7558]">↑ +8.1%</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Completion Rate</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">98.2%</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#EFECE4] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <DonutChart percent={68} centerTop="68%" primaryColor="#172B3A" secondaryColor="#4B8B6E" size={96} />
              <div className="space-y-1.5 text-[11px] text-[#4C555C]">
                <p className="font-semibold text-[#172B3A]">Chat vs Voice</p>
                <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#172B3A]" />Chat 68%</p>
                <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#4B8B6E]" />Voice 32%</p>
              </div>
            </div>
          </div>
        </article>

        {/* Minutes Card */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="mb-4 flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <Clock3 size={17} />
              <span>Minutes</span>
            </h2>
            <NavLink to="/admin/minutes" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]">
              View Details <ArrowRight size={12} />
            </NavLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1.15fr_1fr] sm:items-center">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-[#EFECE4]">
              <div>
                <p className="text-[11px] text-[#5C676E]">Purchased</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">{minsPurchased.toLocaleString()}</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Used</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">{minsUsed.toLocaleString()}</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Remaining</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">33,560</p>
              </div>
              <div className="sm:pl-3">
                <p className="text-[11px] text-[#5C676E]">Free Demo</p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">12,480</p>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[11.5px] font-semibold text-[#172B3A]">Minutes Consumption Trend</p>
              <AreaLineChart
                labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                values={[170000, 200000, 226000, 255000, 278000, 296000]}
                yTicks={['300k', '200k', '100k', '0']}
                maxVal={300000}
                color="#2E6F57"
                height={135}
              />
            </div>
          </div>
        </article>
      </section>

      {/* Row 3: Package Performance + Key Insights */}
      <section className="grid gap-4 xl:grid-cols-[1.65fr_0.95fr]">
        <article className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] px-5 py-3.5">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <Star size={17} />
              <span>Package Performance</span>
            </h2>
            <NavLink to="/admin/packages" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#172B3A] hover:text-[#2F6E56]">
              View Full Report <ArrowRight size={12} />
            </NavLink>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[12.5px]">
              <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[11px] font-semibold text-[#5C676E]">
                <tr>
                  <th className="px-5 py-3">Package Name</th>
                  <th className="px-3 py-3 text-right">Purchases</th>
                  <th className="px-3 py-3 text-right">Total Minutes Sold</th>
                  <th className="px-3 py-3 text-right">Total Revenue</th>
                  <th className="px-5 py-3">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                <tr>
                  <td className="px-5 py-4 font-semibold text-[#172B3A]">120 Session Minutes</td>
                  <td className="px-3 py-4 text-right text-[#4C555C]">{pkg120Purchases}</td>
                  <td className="px-3 py-4 text-right text-[#4C555C]">{(pkg120Purchases * 120).toLocaleString()}</td>
                  <td className="px-3 py-4 text-right font-semibold text-[#172B3A]">
                    ${(pkg120Purchases * 30).toLocaleString()}.00
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#ECE8DE]">
                        <div className="h-full w-[68%] rounded-full bg-[#3A8162]" />
                      </div>
                      <span className="text-[11.5px] font-semibold text-[#172B3A]">68%</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-[#172B3A]">60 Session Minutes</td>
                  <td className="px-3 py-4 text-right text-[#4C555C]">{pkg60Purchases}</td>
                  <td className="px-3 py-4 text-right text-[#4C555C]">{(pkg60Purchases * 60).toLocaleString()}</td>
                  <td className="px-3 py-4 text-right font-semibold text-[#172B3A]">
                    ${(pkg60Purchases * 20).toLocaleString()}.00
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#ECE8DE]">
                        <div className="h-full w-[32%] rounded-full bg-[#3A8162]" />
                      </div>
                      <span className="text-[11.5px] font-semibold text-[#172B3A]">32%</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-xl border border-[#D4E3D7] bg-gradient-to-br from-[#F3F8F4] to-[#E9F3EB] p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
            <Lightbulb size={17} className="text-[#2F6E56]" />
            <span>Key Insights</span>
          </h2>
          <ul className="mt-4 space-y-3 text-[13px] text-[#22353E]">
            {[
              `Revenue increased by 12.5% during ${preset}.`,
              'Chat usage represents 68% of total AI activity (Voice 32%).',
              '120 Session Minutes ($30) package is the top seller at 68% share.',
              'User registration growth remains steady and positive.',
            ].map((insight) => (
              <li key={insight} className="flex items-start gap-2.5">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#2F7558]" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
};
