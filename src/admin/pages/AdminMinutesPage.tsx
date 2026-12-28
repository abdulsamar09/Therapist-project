import React, { useMemo, useState } from 'react';
import {
  BarChart2,
  Calendar,
  Check,
  CheckCircle2,
  Clock3,
  Gift,
  Headphones,
  Hourglass,
  Info,
  Layers,
  Scale,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { AreaLineChart, DonutChart, GroupedBarChart } from '../components/AdminCharts';
import { AdminKpiCard, AdminPageHeader, ConfirmModal } from '../components/AdminUI';

export const AdminMinutesPage: React.FC = () => {
  const { users, adjustUserMinutes } = useAdmin();
  const [dateFilter, setDateFilter] = useState('Last 30 Days');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Suspended'>('All');
  const [selectedUserId, setSelectedUserId] = useState(users[0]?.id ?? '');

  // Adjust Minutes form
  const [adjustUserId, setAdjustUserId] = useState(users[0]?.id ?? '');
  const [adjustType, setAdjustType] = useState<'add' | 'deduct'>('add');
  const [adjustAmount, setAdjustAmount] = useState('100');
  const [adjustReason, setAdjustReason] = useState('');
  const [adjustError, setAdjustError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || u.status === statusFilter;
      return matchQ && matchStatus;
    });
  }, [users, search, statusFilter]);

  const selectedUser = users.find((u) => u.id === selectedUserId) ?? users[0];
  const adjustTargetUser = users.find((u) => u.id === adjustUserId) ?? users[0];

  const selectedAllocated = selectedUser ? selectedUser.purchasedMinutes + selectedUser.freeDemoMinutes : 0;
  const selectedUsagePct = selectedAllocated > 0 ? Math.min(100, Math.round((selectedUser.usedMinutes / selectedAllocated) * 100)) : 0;

  const handleRequestAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(adjustAmount);
    if (!Number.isFinite(num) || num <= 0) {
      setAdjustError('Enter a positive number of minutes.');
      return;
    }
    if (!adjustReason.trim()) {
      setAdjustError('Reason for adjustment is required for audit logging.');
      return;
    }
    setAdjustError('');
    setConfirmOpen(true);
  };

  const handleConfirmAdjustment = () => {
    if (!adjustTargetUser) return;
    const ok = adjustUserMinutes(adjustTargetUser.id, adjustType, Math.floor(Number(adjustAmount)), adjustReason);
    setConfirmOpen(false);
    if (ok) {
      setAdjustReason('');
      setSelectedUserId(adjustTargetUser.id);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Minutes & Usage"
        subtitle="Monitor minute allocations, consumption and user balances."
        actions={
          <>
            <label className="inline-flex items-center gap-2 rounded-lg border border-[#E2DDD1] bg-white px-3 py-2 text-[12px] font-medium text-[#172B3A]">
              <Calendar size={14} className="text-[#5D686F]" />
              <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="bg-transparent outline-none cursor-pointer">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
              </select>
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filter by minute type"
              className="rounded-lg border border-[#E2DDD1] bg-white px-3 py-2 text-[12px] font-medium text-[#172B3A] outline-none cursor-pointer"
            >
              <option>All Types</option>
              <option>Purchased Only</option>
              <option>Free Demo (30 min)</option>
            </select>
          </>
        }
      />

      {/* Row 1: 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <AdminKpiCard label="Total Minutes Sold" value="320,000" delta="+12.5%" icon={Layers} iconTone="navy" sparkValues={[24, 34, 29, 44, 40, 54, 49, 62, 70]} />
        <AdminKpiCard label="Total Minutes Used" value="286,440" delta="+14.2%" icon={CheckCircle2} sparkValues={[26, 22, 36, 40, 33, 50, 56, 52, 68]} />
        <AdminKpiCard label="Total Remaining Minutes" value="33,560" delta="+8.7%" icon={Hourglass} iconTone="amber" sparkValues={[34, 40, 32, 38, 44, 39, 46, 43, 52]} />
        <AdminKpiCard label="Free Demo Minutes Used" value="12,480" delta="+6.1%" icon={Gift} sparkValues={[22, 29, 25, 35, 31, 41, 38, 46, 51]} />
      </section>

      {/* Row 2: 4 Analytics Charts */}
      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="mb-2 flex items-center gap-2 font-editorial text-[16.5px] text-[#172B3A]">
            <BarChart2 size={15} />
            <span>Daily Minutes Consumption</span>
          </h2>
          <AreaLineChart
            labels={['Nov 23', 'Nov 30', 'Dec 07', 'Dec 14', 'Dec 21']}
            values={[3600, 6500, 7400, 10800, 14500]}
            yTicks={['15K', '10K', '5K', '0']}
            maxVal={15000}
            color="#3B8263"
            height={175}
          />
        </article>

        <article className="rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-editorial text-[16.5px] text-[#172B3A]">
              <TrendingUp size={15} />
              <span>Monthly Usage Trends</span>
            </h2>
            <div className="flex items-center gap-2 text-[10px] text-[#5C676E]">
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#172B3A]" />Used</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#4A8C6E]" />Rem</span>
            </div>
          </div>
          <GroupedBarChart
            labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
            seriesA={[175, 205, 210, 215, 205, 208]}
            seriesB={[155, 145, 142, 144, 136, 132]}
            yTicks={['300K', '200K', '100K', '0']}
            maxVal={300}
          />
        </article>

        <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="flex items-center gap-2 font-editorial text-[16.5px] text-[#172B3A]">
            <Gift size={15} />
            <span>Free Demo vs Purchased</span>
          </h2>
          <div className="flex items-center justify-center gap-5 py-3">
            <DonutChart percent={76} centerTop="24%" centerSub="Free Demo" primaryColor="#172B3A" secondaryColor="#4B8B6E" size={118} />
            <div className="space-y-2.5 text-[12px]">
              <div className="flex items-center gap-2 text-[#4C555C]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4B8B6E]" />
                <span>Free Demo</span>
              </div>
              <div className="flex items-center gap-2 text-[#4C555C]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#172B3A]" />
                <span>Purchased</span>
              </div>
            </div>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="flex items-center gap-2 font-editorial text-[16.5px] text-[#172B3A]">
            <Headphones size={15} />
            <span>Usage by Chat and Voice</span>
          </h2>
          <div className="flex items-center justify-center gap-5 py-3">
            <DonutChart percent={68} centerTop="68%" centerSub="Chat" primaryColor="#172B3A" secondaryColor="#4B8B6E" size={118} />
            <div className="space-y-2.5 text-[12px]">
              <div className="flex items-center gap-2 text-[#4C555C]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#172B3A]" />
                <span>Chat (68%)</span>
              </div>
              <div className="flex items-center gap-2 text-[#4C555C]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4B8B6E]" />
                <span>Voice (32%)</span>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Row 3: User Balance Table + Usage Details (Left) | Adjust Minutes Panel (Right) */}
      <section className="grid gap-5 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4 min-w-0">
          {/* User Balance Table */}
          <div className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE4] px-5 py-3.5">
              <h2 className="flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
                <Users size={16} />
                <span>User Balance</span>
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#68747C]" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className="rounded-lg border border-[#E2DDD1] bg-[#FAF9F6] py-1.5 pl-8 pr-3 text-[12px] outline-none focus:border-[#172B3A] focus:bg-white"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Active' | 'Suspended')}
                  className="rounded-lg border border-[#E2DDD1] bg-white px-2.5 py-1.5 text-[12px] outline-none cursor-pointer"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-[12px]">
                <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[10.5px] font-semibold text-[#5C676E]">
                  <tr>
                    <th className="px-4 py-2.5">User Name</th>
                    <th className="px-3 py-2.5">Email</th>
                    <th className="px-3 py-2.5 text-right">Free Demo</th>
                    <th className="px-3 py-2.5 text-right">Purchased</th>
                    <th className="px-3 py-2.5 text-right">Used</th>
                    <th className="px-3 py-2.5 text-right">Remaining</th>
                    <th className="px-3 py-2.5">Last Activity</th>
                    <th className="px-4 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8]">
                  {filteredUsers.map((u) => {
                    const isSelected = selectedUser?.id === u.id;
                    return (
                      <tr
                        key={u.id}
                        onClick={() => {
                          setSelectedUserId(u.id);
                          setAdjustUserId(u.id);
                        }}
                        className={`cursor-pointer transition-colors ${isSelected ? 'bg-[#EEF4EE]/75' : 'hover:bg-[#FAF8F3]'}`}
                      >
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              style={{ backgroundColor: u.avatarColor }}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                            >
                              {u.initials}
                            </span>
                            <span className="font-semibold text-[#172B3A]">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-[#5C676E]">{u.email}</td>
                        <td className="px-3 py-2.5 text-right text-[#5C676E]">{u.freeDemoMinutes}</td>
                        <td className="px-3 py-2.5 text-right text-[#5C676E]">{u.purchasedMinutes}</td>
                        <td className="px-3 py-2.5 text-right text-[#5C676E]">{u.usedMinutes}</td>
                        <td className="px-3 py-2.5 text-right font-bold text-[#172B3A]">{u.availableMinutes}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap text-[#5C676E]">{u.lastActivity}</td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUserId(u.id);
                              setAdjustUserId(u.id);
                            }}
                            className="rounded bg-[#172B3A] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Usage Details Card */}
          {selectedUser && (
            <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-editorial text-[17.5px] text-[#172B3A]">
                  <Info size={16} />
                  <span>Usage Details — {selectedUser.name}</span>
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#68747C]">
                  <Clock3 size={13} /> Last updated {selectedUser.lastActivity}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 sm:divide-x sm:divide-[#EFECE4]">
                <div>
                  <p className="text-[11px] text-[#68747C]">Total Allocated</p>
                  <p className="mt-1 text-[16px] font-bold text-[#172B3A]">{selectedAllocated} min</p>
                </div>
                <div className="sm:pl-4">
                  <p className="text-[11px] text-[#68747C]">Minutes Consumed</p>
                  <p className="mt-1 text-[16px] font-bold text-[#172B3A]">{selectedUser.usedMinutes} min</p>
                </div>
                <div className="sm:pl-4">
                  <p className="text-[11px] text-[#68747C]">Remaining Balance</p>
                  <p className="mt-1 text-[16px] font-bold text-[#2F6E56]">{selectedUser.availableMinutes} min</p>
                </div>
                <div className="sm:pl-4">
                  <p className="text-[11px] text-[#68747C]">Usage Percentage</p>
                  <p className="mt-1 text-[14px] font-bold text-[#172B3A]">{selectedUsagePct}%</p>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8DE]">
                    <div style={{ width: `${selectedUsagePct}%` }} className="h-full rounded-full bg-[#2F6E56]" />
                  </div>
                </div>
                <div className="sm:pl-4">
                  <p className="text-[11px] text-[#68747C]">Usage Date</p>
                  <p className="mt-1 text-[14px] font-semibold text-[#172B3A]">{selectedUser.lastActivity}</p>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* Right Side Panel: Adjust Minutes */}
        <aside className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_12px_rgba(23,43,58,0.04)] h-fit">
          <div className="flex items-center gap-2 bg-[#1D4E3E] px-5 py-3.5 text-white">
            <Scale size={16} />
            <h2 className="font-editorial text-[18px]">Adjust Minutes</h2>
          </div>

          <form onSubmit={handleRequestAdjustment} className="space-y-4 p-5">
            <label className="block text-[12px] font-semibold text-[#172B3A]">
              Select User
              <select
                value={adjustUserId}
                onChange={(e) => setAdjustUserId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2 text-[12.5px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </label>

            <div>
              <p className="text-[12px] font-semibold text-[#172B3A]">Adjustment Type</p>
              <div className="mt-2 flex items-center gap-5 text-[12.5px]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="adjType"
                    checked={adjustType === 'add'}
                    onChange={() => setAdjustType('add')}
                    className="accent-[#1D4E3E]"
                  />
                  <span>Add Minutes</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="adjType"
                    checked={adjustType === 'deduct'}
                    onChange={() => setAdjustType('deduct')}
                    className="accent-[#1D4E3E]"
                  />
                  <span>Deduct Minutes</span>
                </label>
              </div>
            </div>

            <label className="block text-[12px] font-semibold text-[#172B3A]">
              Number of Minutes
              <input
                type="number"
                min={1}
                value={adjustAmount}
                onChange={(e) => {
                  setAdjustAmount(e.target.value);
                  setAdjustError('');
                }}
                placeholder="Enter minutes (e.g. 100)"
                className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2 text-[13px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
              />
            </label>

            <label className="block text-[12px] font-semibold text-[#172B3A]">
              Reason for Adjustment <span className="text-[#B0453A]">*</span>
              <textarea
                rows={3}
                value={adjustReason}
                onChange={(e) => {
                  setAdjustReason(e.target.value);
                  setAdjustError('');
                }}
                placeholder="Enter reason (recorded in Audit Logs)..."
                className="mt-1.5 w-full resize-none rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2 text-[12.5px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
              />
            </label>

            {adjustError && <p className="text-[11.5px] font-medium text-[#B0453A]">{adjustError}</p>}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4E3E] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#163D30] cursor-pointer"
            >
              <Check size={15} />
              <span>Confirm Adjustment</span>
            </button>
          </form>
        </aside>
      </section>

      {/* Confirm Adjustment Modal (Matches Mockup) */}
      <ConfirmModal
        open={confirmOpen}
        title="Confirm Adjustment"
        description={`Are you sure you want to ${adjustType === 'add' ? 'add' : 'deduct'} ${adjustAmount} minutes ${
          adjustType === 'add' ? 'to' : 'from'
        } ${adjustTargetUser?.name ?? ''}'s account? Reason: "${adjustReason}"`}
        confirmLabel="Confirm"
        confirmTone="sage"
        onConfirm={handleConfirmAdjustment}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
