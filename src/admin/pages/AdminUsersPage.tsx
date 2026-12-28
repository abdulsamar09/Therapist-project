import React, { useMemo, useState } from 'react';
import {
  BarChart2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  Info,
  Laptop,
  Minus,
  PauseCircle,
  PlayCircle,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  StickyNote,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { downloadCsv, useAdmin } from '../context/useAdmin';
import { AdminKpiCard, AdminPageHeader, ConfirmModal, StatusBadge } from '../components/AdminUI';

export const AdminUsersPage: React.FC = () => {
  const { users, adjustUserMinutes, toggleUserStatus, addUserNote, pushToast } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Suspended'>('All');
  const [dateFilter, setDateFilter] = useState('Last 30 Days');
  const [selectedUserId, setSelectedUserId] = useState(users[0]?.id ?? '');
  const [page, setPage] = useState(1);

  // Modal states
  const [minuteModal, setMinuteModal] = useState<{ open: boolean; mode: 'add' | 'deduct' }>({
    open: false,
    mode: 'add',
  });
  const [minuteAmount, setMinuteAmount] = useState('60');
  const [minuteReason, setMinuteReason] = useState('');
  const [minuteError, setMinuteError] = useState('');

  const [suspendModalOpen, setSuspendModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchQuery = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || u.status === statusFilter;
      return matchQuery && matchStatus;
    });
  }, [users, search, statusFilter]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const paginatedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);

  const selectedUser = users.find((u) => u.id === selectedUserId) ?? users[0];

  const activeCount = users.filter((u) => u.status === 'Active').length;
  const suspendedCount = users.filter((u) => u.status === 'Suspended').length;

  const handleExportUsers = () => {
    downloadCsv(
      'psychology101-users.csv',
      ['User Name', 'Email', 'Registration Date', 'Status', 'Available Minutes', 'Used Minutes', 'Purchased Minutes'],
      filteredUsers.map((u) => [
        u.name,
        u.email,
        u.registrationDate,
        u.status,
        u.availableMinutes,
        u.usedMinutes,
        u.purchasedMinutes,
      ]),
    );
    pushToast('CSV Exported', `Exported ${filteredUsers.length} user records.`);
  };

  const openMinuteModal = (mode: 'add' | 'deduct') => {
    setMinuteAmount(mode === 'add' ? '60' : '30');
    setMinuteReason('');
    setMinuteError('');
    setMinuteModal({ open: true, mode });
  };

  const handleConfirmMinutes = () => {
    const parsed = Number(minuteAmount);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setMinuteError('Please enter a valid positive number of minutes.');
      return;
    }
    if (!minuteReason.trim()) {
      setMinuteError('A reason is required for audit log compliance.');
      return;
    }
    if (!selectedUser) return;
    const ok = adjustUserMinutes(selectedUser.id, minuteModal.mode, Math.floor(parsed), minuteReason);
    if (ok) {
      setMinuteModal({ open: false, mode: 'add' });
    }
  };

  const handleConfirmNote = () => {
    if (!selectedUser || !noteDraft.trim()) return;
    addUserNote(selectedUser.id, noteDraft);
    setNoteDraft('');
    setNoteModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="User Management"
        subtitle="Manage registered users and monitor account activity."
        actions={
          <label className="inline-flex items-center gap-2 rounded-lg border border-[#E2DDD1] bg-white px-3 py-2 text-[12.5px] font-medium text-[#172B3A]">
            <Calendar size={14} className="text-[#5D686F]" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Date range filter"
              className="bg-transparent outline-none cursor-pointer"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
          </label>
        }
      />

      {/* Row 1: 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <AdminKpiCard
          label="Total Users"
          value="12,480"
          delta="+8.4%"
          icon={Users}
          sparkValues={[32, 38, 35, 44, 40, 52, 49, 58, 66]}
        />
        <AdminKpiCard
          label="Active Users"
          value={(9725 + activeCount).toLocaleString()}
          delta="+6.1%"
          icon={UserCheck}
          sparkValues={[40, 36, 45, 42, 51, 47, 54, 52, 62]}
        />
        <AdminKpiCard
          label="Suspended Users"
          value={(747 + suspendedCount).toLocaleString()}
          delta="+2.1%"
          icon={PauseCircle}
          iconTone="amber"
          sparkValues={[28, 34, 26, 31, 29, 36, 32, 34, 38]}
        />
        <AdminKpiCard
          label="New Users This Month"
          value="1,240"
          delta="+10.5%"
          icon={UserPlus}
          sparkValues={[22, 31, 26, 38, 34, 46, 41, 55, 63]}
        />
      </section>

      {/* Main Split: Left Table + Security Activity | Right User Details */}
      <section className="grid gap-5 xl:grid-cols-[1fr_325px]">
        <div className="space-y-4 min-w-0">
          {/* Users Table Card */}
          <div className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            {/* Filter Toolbar */}
            <div className="flex flex-wrap items-center gap-2.5 border-b border-[#EFECE4] p-4">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#68747C]" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by name or email..."
                  className="w-full rounded-lg border border-[#E2DDD1] bg-[#FAF9F6] py-2 pl-9 pr-3 text-[12.5px] text-[#172B3A] outline-none focus:border-[#172B3A] focus:bg-white"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as 'All' | 'Active' | 'Suspended');
                  setPage(1);
                }}
                aria-label="Filter by status"
                className="rounded-lg border border-[#E2DDD1] bg-white px-3 py-2 text-[12.5px] font-medium text-[#172B3A] outline-none cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>

              <button
                type="button"
                onClick={handleExportUsers}
                className="inline-flex items-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#233D51] cursor-pointer"
              >
                <Download size={14} />
                <span>Export Users</span>
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-[12.5px]">
                <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[11px] font-semibold text-[#5C676E]">
                  <tr>
                    <th className="px-4 py-3">User</th>
                    <th className="px-3 py-3">Email Address</th>
                    <th className="px-3 py-3">Registration Date</th>
                    <th className="px-3 py-3">Account Status</th>
                    <th className="px-3 py-3 text-right">Available Min</th>
                    <th className="px-3 py-3 text-right">Used Min</th>
                    <th className="px-3 py-3 text-right">Purchased Min</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8]">
                  {paginatedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-10 text-center text-[13px] text-[#68747C]">
                        No users match your search and filter criteria.
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((u) => {
                      const isSelected = selectedUser?.id === u.id;
                      return (
                        <tr
                          key={u.id}
                          onClick={() => setSelectedUserId(u.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#EEF4EE]/75' : 'hover:bg-[#FAF8F3]'
                          }`}
                        >
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <span
                                style={{ backgroundColor: u.avatarColor }}
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                              >
                                {u.initials}
                              </span>
                              <span className="font-semibold text-[#172B3A]">{u.name}</span>
                            </div>
                          </td>
                          <td className="px-3 py-3 text-[#5C676E]">{u.email}</td>
                          <td className="px-3 py-3 whitespace-nowrap text-[#5C676E]">{u.registrationDate}</td>
                          <td className="px-3 py-3">
                            <StatusBadge status={u.status} tone={u.status === 'Active' ? 'success' : 'warning'} />
                          </td>
                          <td className="px-3 py-3 text-right font-semibold text-[#172B3A]">
                            {u.availableMinutes}
                          </td>
                          <td className="px-3 py-3 text-right text-[#5C676E]">{u.usedMinutes}</td>
                          <td className="px-3 py-3 text-right text-[#5C676E]">{u.purchasedMinutes}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedUserId(u.id);
                              }}
                              className="rounded-md bg-[#172B3A] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE4] bg-[#FAF8F3] px-4 py-3 text-[12px] text-[#5C676E]">
              <span>
                Showing {paginatedUsers.length} of {filteredUsers.length} sample accounts (12,480 total platform estimate)
              </span>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded border border-[#E2DDD1] bg-white disabled:opacity-40 cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="flex h-7 min-w-7 items-center justify-center rounded bg-[#172B3A] px-2 text-[11.5px] font-semibold text-white">
                  {page}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded border border-[#E2DDD1] bg-white disabled:opacity-40 cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Account Security & Activity Card */}
          <article className="rounded-xl border border-[#DCE6DD] bg-gradient-to-r from-[#FDFCF9] via-[#F7FAF6] to-[#EEF4EE] p-5 shadow-[0_2px_10px_rgba(23,43,58,0.025)]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2F6E56] text-white">
                <ShieldCheck size={16} />
              </span>
              <div>
                <h2 className="font-editorial text-[18px] leading-tight text-[#172B3A]">
                  Account Security &amp; Activity
                </h2>
                <p className="text-[11.5px] text-[#5D686F]">
                  Monitor unusual activity and keep your platform secure.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:divide-x sm:divide-[#DDE4DC]">
              <div className="pr-3">
                <p className="flex items-center gap-1.5 text-[11.5px] text-[#5D686F]">
                  <Users size={13} /> Active Now
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[17px] font-bold text-[#172B3A]">
                  <span className="h-2 w-2 rounded-full bg-[#2F7558]" /> 2,847
                </p>
              </div>
              <div className="sm:pl-4 pr-3">
                <p className="flex items-center gap-1.5 text-[11.5px] text-[#5D686F]">
                  <Laptop size={13} /> Online Users
                </p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">842</p>
              </div>
              <div className="sm:pl-4 pr-3">
                <p className="flex items-center gap-1.5 text-[11.5px] text-[#5D686F]">
                  <ShieldAlert size={13} /> Suspicious Activity
                </p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">0</p>
              </div>
              <div className="sm:pl-4">
                <p className="flex items-center gap-1.5 text-[11.5px] text-[#5D686F]">
                  <Clock3 size={13} /> Last Login (Avg.)
                </p>
                <p className="mt-1 text-[17px] font-bold text-[#172B3A]">2.4 hours</p>
              </div>
            </div>
          </article>
        </div>

        {/* Right Side Panel: User Details */}
        {selectedUser && (
          <aside className="flex flex-col rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_12px_rgba(23,43,58,0.035)]">
            <h2 className="flex items-center gap-2 border-b border-[#EFECE4] pb-3 font-editorial text-[19px] text-[#172B3A]">
              <Users size={16} />
              <span>User Details</span>
            </h2>

            {/* User Header */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  style={{ backgroundColor: selectedUser.avatarColor }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white"
                >
                  {selectedUser.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-editorial text-[18px] leading-tight text-[#172B3A]">
                    {selectedUser.name}
                  </p>
                  <p className="truncate text-[11.5px] text-[#5C676E]">{selectedUser.email}</p>
                </div>
              </div>
              <StatusBadge
                status={selectedUser.status}
                tone={selectedUser.status === 'Active' ? 'success' : 'warning'}
              />
            </div>

            {/* Balance Metadata */}
            <dl className="mt-4 space-y-2 border-y border-[#EFECE4] py-3.5 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-[#5C676E]">Registration Date:</dt>
                <dd className="font-semibold text-[#172B3A]">{selectedUser.registrationDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C676E]">Available Minutes:</dt>
                <dd className="font-semibold text-[#172B3A]">{selectedUser.availableMinutes}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C676E]">Purchased Minutes:</dt>
                <dd className="font-semibold text-[#172B3A]">{selectedUser.purchasedMinutes}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C676E]">Used Minutes:</dt>
                <dd className="font-semibold text-[#172B3A]">{selectedUser.usedMinutes}</dd>
              </div>
            </dl>

            {/* Purchase Summary */}
            <div className="mt-4">
              <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#172B3A]">
                <ShoppingCart size={13} /> Purchase Summary
              </p>
              <div className="mt-2 space-y-1.5 text-[12px]">
                {selectedUser.purchases.map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-[#4C555C]">
                    <span className="truncate">{p.packageName}</span>
                    <span className="font-semibold text-[#172B3A]">${p.amount.toFixed(2)}</span>
                    <span className="text-[11px] text-[#7D878D]">{p.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Usage Summary */}
            <div className="mt-4 border-t border-[#EFECE4] pt-3.5">
              <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#172B3A]">
                <BarChart2 size={13} /> Recent Usage Summary
              </p>
              <div className="mt-2 space-y-1 text-[12px] text-[#4C555C]">
                <div className="flex justify-between">
                  <span>Last 7 Days</span>
                  <span className="font-semibold text-[#172B3A]">{selectedUser.last7DaysUsage} min</span>
                </div>
                <div className="flex justify-between">
                  <span>Last 30 Days</span>
                  <span className="font-semibold text-[#172B3A]">{selectedUser.last30DaysUsage} min</span>
                </div>
              </div>
            </div>

            {/* Internal Notes */}
            {selectedUser.internalNotes.length > 0 && (
              <div className="mt-4 border-t border-[#EFECE4] pt-3.5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#748472]">
                  Internal Notes ({selectedUser.internalNotes.length})
                </p>
                <p className="mt-1.5 rounded-lg bg-[#FAF8F2] p-2.5 text-[11.5px] leading-snug text-[#4C555C]">
                  {selectedUser.internalNotes[0].text}
                </p>
              </div>
            )}

            {/* Admin Actions */}
            <div className="mt-5 space-y-2 border-t border-[#EFECE4] pt-4">
              <p className="text-[12px] font-semibold text-[#172B3A]">Admin Actions</p>
              <button
                type="button"
                onClick={() => openMinuteModal('add')}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2B7257] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#225D46] cursor-pointer"
              >
                <Plus size={14} /> Add Minutes
              </button>
              <button
                type="button"
                onClick={() => openMinuteModal('deduct')}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCD7CB] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#172B3A] hover:bg-[#FAF8F3] cursor-pointer"
              >
                <Minus size={14} /> Deduct Minutes
              </button>
              <button
                type="button"
                onClick={() => setSuspendModalOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#C6D5CA] bg-[#F5F9F6] px-4 py-2 text-[12.5px] font-semibold text-[#172B3A] hover:bg-[#EAF2EC] cursor-pointer"
              >
                {selectedUser.status === 'Active' ? (
                  <>
                    <PauseCircle size={14} /> Suspend Account
                  </>
                ) : (
                  <>
                    <PlayCircle size={14} /> Activate Account
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setNoteModalOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E6D4A7] bg-[#FBF2DC] px-4 py-2 text-[12.5px] font-semibold text-[#5E4A1C] hover:bg-[#F7E8C3] cursor-pointer"
              >
                <StickyNote size={14} /> Add Internal Note
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#DCE6EE] bg-[#F2F6FA] px-3 py-2 text-[11px] text-[#355068]">
              <Info size={14} className="shrink-0" />
              <span>These actions will be logged in the audit log.</span>
            </div>
          </aside>
        )}
      </section>

      {/* Add / Deduct Minutes Modal (Requires Reason per Business Rules) */}
      <ConfirmModal
        open={minuteModal.open}
        title={minuteModal.mode === 'add' ? 'Add Minutes to Account' : 'Deduct Minutes from Account'}
        description={`Adjust session minute balance for ${selectedUser?.name ?? ''}. A reason is required and permanently logged.`}
        confirmLabel={minuteModal.mode === 'add' ? 'Add Minutes' : 'Deduct Minutes'}
        confirmTone={minuteModal.mode === 'add' ? 'sage' : 'navy'}
        onConfirm={handleConfirmMinutes}
        onCancel={() => setMinuteModal({ open: false, mode: 'add' })}
      >
        <div className="space-y-3">
          <label className="block text-[12px] font-semibold text-[#172B3A]">
            Number of Minutes
            <input
              type="number"
              min={1}
              value={minuteAmount}
              onChange={(e) => {
                setMinuteAmount(e.target.value);
                setMinuteError('');
              }}
              className="mt-1 w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px] outline-none focus:border-[#172B3A]"
            />
          </label>
          <label className="block text-[12px] font-semibold text-[#172B3A]">
            Reason for Adjustment <span className="text-[#B0453A]">*</span>
            <textarea
              rows={2}
              value={minuteReason}
              onChange={(e) => {
                setMinuteReason(e.target.value);
                setMinuteError('');
              }}
              placeholder="Enter administrative reason..."
              className="mt-1 w-full resize-none rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px] outline-none focus:border-[#172B3A]"
            />
          </label>
          {minuteError && <p className="text-[11.5px] font-medium text-[#B0453A]">{minuteError}</p>}
        </div>
      </ConfirmModal>

      {/* Suspend / Activate Confirmation */}
      <ConfirmModal
        open={suspendModalOpen}
        title={selectedUser?.status === 'Active' ? 'Suspend User Account?' : 'Activate User Account?'}
        description={
          selectedUser?.status === 'Active'
            ? `Are you sure you want to suspend ${selectedUser.name}'s account? They will not be able to start new AI sessions until reactivated.`
            : `Restore active access for ${selectedUser?.name ?? ''}?`
        }
        confirmLabel={selectedUser?.status === 'Active' ? 'Suspend Account' : 'Activate Account'}
        confirmTone={selectedUser?.status === 'Active' ? 'danger' : 'sage'}
        onConfirm={() => {
          if (selectedUser) toggleUserStatus(selectedUser.id);
          setSuspendModalOpen(false);
        }}
        onCancel={() => setSuspendModalOpen(false)}
      />

      {/* Add Internal Note Modal */}
      <ConfirmModal
        open={noteModalOpen}
        title="Add Internal Note"
        description={`Attach a private administrative note to ${selectedUser?.name ?? ''}'s account.`}
        confirmLabel="Save Note"
        confirmTone="navy"
        onConfirm={handleConfirmNote}
        onCancel={() => setNoteModalOpen(false)}
      >
        <textarea
          rows={3}
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          placeholder="Write internal administrative note..."
          className="w-full resize-none rounded-lg border border-[#DCD7CB] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#172B3A]"
        />
      </ConfirmModal>
    </div>
  );
};
