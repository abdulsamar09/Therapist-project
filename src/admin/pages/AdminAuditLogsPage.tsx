import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock3,
  CreditCard,
  Download,
  Filter,
  Info,
  Package,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react';
import { downloadCsv, useAdmin } from '../context/useAdmin';
import type { AuditCategory } from '../types';
import { AdminPageHeader, StatusBadge } from '../components/AdminUI';

export const AdminAuditLogsPage: React.FC = () => {
  const { auditLogs, pushToast } = useAdmin();
  const [categoryFilter, setCategoryFilter] = useState<'All' | AuditCategory>('All');
  const [userFilter, setUserFilter] = useState('All Users');
  const [resultFilter, setResultFilter] = useState<'All' | 'Success' | 'Failed'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(auditLogs[1]?.id ?? auditLogs[0]?.id ?? '');

  const uniqueRecords = useMemo(
    () => Array.from(new Set(auditLogs.map((l) => l.affectedRecord))),
    [auditLogs],
  );

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return auditLogs.filter((l) => {
      const matchCat = categoryFilter === 'All' || l.category === categoryFilter;
      const matchUser = userFilter === 'All Users' || l.affectedRecord === userFilter;
      const matchRes = resultFilter === 'All' || l.result === resultFilter;
      const matchQ =
        !q ||
        l.action.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.affectedRecord.toLowerCase().includes(q);
      return matchCat && matchUser && matchRes && matchQ;
    });
  }, [auditLogs, categoryFilter, userFilter, resultFilter, searchQuery]);

  const selectedLog = filteredLogs.find((l) => l.id === selectedId) ?? filteredLogs[0] ?? auditLogs[0];

  const countByCat = (cat: AuditCategory) => auditLogs.filter((l) => l.category === cat).length;

  const handleExport = () => {
    downloadCsv(
      'psychology101-audit-logs.csv',
      ['Timestamp', 'Action', 'Description', 'Affected Record', 'Category', 'Previous Value', 'New Value', 'Result'],
      filteredLogs.map((l) => [
        l.timestamp,
        l.action,
        l.description,
        l.affectedRecord,
        l.category,
        l.previousValue,
        l.newValue,
        l.result,
      ]),
    );
    pushToast('Audit Logs Exported', `Exported ${filteredLogs.length} audit entries to CSV.`);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Audit Logs"
        subtitle="Review administrative actions and important platform events."
        icon={ShieldCheck}
        actions={
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCD7CB] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
          >
            <Download size={14} /> Export CSV
          </button>
        }
      />

      {/* Row 1: 5 Summary KPI Cards (Matches Image 1) */}
      <section className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-5">
        {[
          { label: 'Total Administrative Actions', value: 238 + auditLogs.length, icon: ClipboardList },
          { label: 'User Account Changes', value: 71 + countByCat('Users'), icon: Users },
          { label: 'Minute Adjustments', value: 34 + countByCat('Minutes'), icon: Clock3 },
          { label: 'Package Updates', value: 16 + countByCat('Packages'), icon: Package },
          { label: 'Payment Actions', value: 24 + countByCat('Payments'), icon: CreditCard },
        ].map(({ label, value, icon: Icon }) => (
          <article
            key={label}
            className="flex items-center gap-3.5 rounded-xl border border-[#E7E4DC] bg-white px-4 py-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#172B3A] text-white">
              <Icon size={19} strokeWidth={1.9} />
            </span>
            <div className="min-w-0">
              <p className="text-[22px] font-bold leading-none text-[#172B3A]">{value}</p>
              <p className="mt-1 text-[11.5px] leading-snug text-[#5C676E]">{label}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Row 2: Filter Bar */}
      <section className="rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.025)]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.9fr_auto] lg:items-end">
          <label className="text-[11.5px] font-semibold text-[#172B3A]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={12} /> Search / Date Filter
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search action, user, or record..."
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2 text-[12.5px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
            />
          </label>

          <label className="text-[11.5px] font-semibold text-[#172B3A]">
            <span className="inline-flex items-center gap-1.5">
              <Filter size={12} /> Action Category
            </span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'All' | AuditCategory)}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-3 py-2 text-[12.5px] font-normal outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Settings">Settings</option>
              <option value="Minutes">Minutes</option>
              <option value="Users">Users</option>
              <option value="Packages">Packages</option>
              <option value="Payments">Payments</option>
              <option value="Security">Security</option>
              <option value="AI Service">AI Service</option>
              <option value="Emails">Emails</option>
            </select>
          </label>

          <label className="text-[11.5px] font-semibold text-[#172B3A]">
            <span className="inline-flex items-center gap-1.5">
              <UserRound size={12} /> Affected User
            </span>
            <select
              value={userFilter}
              onChange={(e) => setUserFilter(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-3 py-2 text-[12.5px] font-normal outline-none cursor-pointer"
            >
              <option>All Users</option>
              {uniqueRecords.map((rec) => (
                <option key={rec} value={rec}>
                  {rec}
                </option>
              ))}
            </select>
          </label>

          <label className="text-[11.5px] font-semibold text-[#172B3A]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={12} /> Result
            </span>
            <select
              value={resultFilter}
              onChange={(e) => setResultFilter(e.target.value as 'All' | 'Success' | 'Failed')}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-3 py-2 text-[12.5px] font-normal outline-none cursor-pointer"
            >
              <option value="All">All Results</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setUserFilter('All Users');
              setResultFilter('All');
              setSearchQuery('');
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#172B3A] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
          >
            <Search size={14} /> Reset
          </button>
        </div>
      </section>

      {/* Row 3: Audit Logs Table (Left) + Audit Detail Panel (Right) */}
      <section className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <article className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between bg-[#172B3A] px-5 py-3.5 text-white">
            <h2 className="flex items-center gap-2 font-editorial text-[17.5px]">
              <ClipboardList size={16} />
              <span>Audit Logs (Latest {filteredLogs.length})</span>
            </h2>
            <button
              type="button"
              onClick={() => pushToast('Audit Logs Refreshed', 'Showing latest immutable administrative events.', 'info')}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-white hover:bg-white/20 cursor-pointer"
            >
              <RefreshCw size={12} /> Refresh
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-[12px]">
              <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[10.5px] font-semibold text-[#5C676E]">
                <tr>
                  <th className="px-4 py-3">Date &amp; Time</th>
                  <th className="px-3 py-3">Action</th>
                  <th className="px-3 py-3">Description</th>
                  <th className="px-3 py-3">Affected User / Record</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-[#68747C]">
                      No audit logs match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const isSelected = selectedLog?.id === log.id;
                    return (
                      <tr
                        key={log.id}
                        onClick={() => setSelectedId(log.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-l-4 border-l-[#2F6E56] bg-[#E8F4EC]/75'
                            : 'hover:bg-[#FAF8F3]'
                        }`}
                      >
                        <td className="px-4 py-3 whitespace-nowrap text-[#4C555C]">{log.timestamp}</td>
                        <td className="px-3 py-3 font-semibold text-[#172B3A] whitespace-nowrap">{log.action}</td>
                        <td className="px-3 py-3 text-[#4C555C]">{log.description}</td>
                        <td className="px-3 py-3 text-[#2C3A42]">{log.affectedRecord}</td>
                        <td className="px-3 py-3 text-[#5C676E]">{log.category}</td>
                        <td className="px-4 py-3 text-right">
                          <StatusBadge
                            status={log.result}
                            tone={log.result === 'Success' ? 'success' : 'danger'}
                          />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#EFECE4] bg-[#FAF8F3] px-5 py-3 text-[11.5px] text-[#5C676E]">
            Showing {filteredLogs.length} of {auditLogs.length} recorded entries
          </div>
        </article>

        {/* Right Panel: Audit Detail */}
        {selectedLog && (
          <aside className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_12px_rgba(23,43,58,0.04)] h-fit">
            <div className="flex items-center gap-2 bg-[#172B3A] px-5 py-3.5 text-white">
              <Info size={16} />
              <h2 className="font-editorial text-[17.5px]">Audit Detail</h2>
            </div>

            <div className="p-5">
              <dl className="divide-y divide-[#F2EFE8] text-[12.5px]">
                <div className="grid grid-cols-[120px_1fr] py-3">
                  <dt className="font-semibold text-[#5C676E]">Action Name:</dt>
                  <dd className="font-bold text-[#172B3A]">{selectedLog.action}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] py-3">
                  <dt className="font-semibold text-[#5C676E]">Timestamp:</dt>
                  <dd className="text-[#172B3A]">{selectedLog.timestamp}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] py-3">
                  <dt className="font-semibold text-[#5C676E]">Administrator:</dt>
                  <dd className="text-[#172B3A]">{selectedLog.administrator}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] py-3">
                  <dt className="font-semibold text-[#5C676E]">Affected Record:</dt>
                  <dd className="break-all text-[#172B3A]">{selectedLog.affectedRecord}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] py-3">
                  <dt className="font-semibold text-[#5C676E]">Previous Value:</dt>
                  <dd className="text-[#4C555C]">{selectedLog.previousValue}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] py-3">
                  <dt className="font-semibold text-[#5C676E]">New Value:</dt>
                  <dd className="font-semibold text-[#172B3A]">{selectedLog.newValue}</dd>
                </div>
                {selectedLog.reason && (
                  <div className="grid grid-cols-[120px_1fr] py-3">
                    <dt className="font-semibold text-[#5C676E]">Reason:</dt>
                    <dd className="text-[#172B3A]">{selectedLog.reason}</dd>
                  </div>
                )}
                <div className="grid grid-cols-[120px_1fr] items-center py-3">
                  <dt className="font-semibold text-[#5C676E]">Action Result:</dt>
                  <dd>
                    <StatusBadge
                      status={selectedLog.result}
                      tone={selectedLog.result === 'Success' ? 'success' : 'danger'}
                    />
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#DCE6EE] bg-[#F2F6FA] p-3.5 text-[11.5px] leading-relaxed text-[#344F67]">
                <Info size={15} className="mt-0.5 shrink-0 text-[#356D94]" />
                <span>
                  This action was performed by the Super Admin and is permanently logged for
                  security purposes.
                </span>
              </div>
            </div>
          </aside>
        )}
      </section>
    </div>
  );
};
