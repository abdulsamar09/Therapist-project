import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart2,
  Calendar,
  CheckCircle2,
  Clock3,
  DollarSign,
  Download,
  ExternalLink,
  Eye,
  ListChecks,
  PieChart,
  RotateCcw,
  Search,
  UserRound,
  X,
} from 'lucide-react';
import { downloadCsv, useAdmin } from '../context/useAdmin';
import { AreaLineChart, DonutChart, GroupedBarChart } from '../components/AdminCharts';
import { AdminKpiCard, AdminPageHeader, ConfirmModal, StatusBadge } from '../components/AdminUI';

export const AdminPaymentsPage: React.FC = () => {
  const { transactions, initiateRefund, pushToast, settings } = useAdmin();
  const [txQuery, setTxQuery] = useState('');
  const [customerQuery, setCustomerQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [packageFilter, setPackageFilter] = useState('All Packages');
  const [selectedTxId, setSelectedTxId] = useState(transactions[0]?.id ?? '');
  const [drawerVisible, setDrawerVisible] = useState(true);

  const [refundOpen, setRefundOpen] = useState(false);
  const [refundReason, setRefundReason] = useState('');

  const filteredTx = useMemo(() => {
    const tq = txQuery.trim().toLowerCase();
    const cq = customerQuery.trim().toLowerCase();
    return transactions.filter((t) => {
      const matchTx = !tq || t.stripePaymentId.toLowerCase().includes(tq);
      const matchCust = !cq || t.customerName.toLowerCase().includes(cq) || t.customerEmail.toLowerCase().includes(cq);
      const matchStatus = statusFilter === 'All Statuses' || t.status === statusFilter;
      const matchPkg = packageFilter === 'All Packages' || t.packageName === packageFilter;
      return matchTx && matchCust && matchStatus && matchPkg;
    });
  }, [transactions, txQuery, customerQuery, statusFilter, packageFilter]);

  const selectedTx = transactions.find((t) => t.id === selectedTxId) ?? transactions[0];
  const refundedCount = transactions.filter((t) => t.status === 'Refunded').length;

  const handleExport = () => {
    downloadCsv(
      'psychology101-transactions.csv',
      ['Date', 'Customer', 'Email', 'Package', 'Amount (USD)', 'Stripe Payment ID', 'Status'],
      filteredTx.map((t) => [
        t.date,
        t.customerName,
        t.customerEmail,
        t.packageName,
        t.amount.toFixed(2),
        t.stripePaymentId,
        t.status,
      ]),
    );
    pushToast('Report Exported', `Exported ${filteredTx.length} Stripe transactions to CSV.`);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Payments & Transactions"
        subtitle="Monitor Stripe payments, purchases and transaction activity."
      />

      {/* Row 1: 5 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-5">
        <AdminKpiCard compact label="Total Revenue" value="$24,680" delta="+12.5%" icon={DollarSign} iconTone="amber" sparkValues={[24, 34, 28, 42, 48, 43, 59, 55, 72]} />
        <AdminKpiCard compact label="Successful Payments" value="842" delta="+14.2%" icon={CheckCircle2} sparkValues={[28, 36, 32, 44, 41, 53, 49, 60, 68]} />
        <AdminKpiCard compact label="Pending Payments" value="37" delta="+2.1%" icon={Clock3} iconTone="navy" sparkValues={[30, 38, 28, 34, 32, 40, 35, 37, 42]} />
        <AdminKpiCard compact label="Failed Payments" value="18" delta="-5.3%" deltaPositive={false} icon={AlertCircle} iconTone="red" sparkValues={[56, 48, 52, 40, 44, 34, 38, 28, 22]} />
        <AdminKpiCard compact label="Refunded Payments" value={11 + refundedCount} delta="+0.8%" icon={RotateCcw} sparkValues={[24, 28, 22, 26, 25, 30, 27, 29, 31]} />
      </section>

      {/* Main Split: Charts + Table (Left) | Transaction Details (Right) */}
      <section className={`grid gap-5 ${drawerVisible ? 'xl:grid-cols-[1fr_315px]' : ''}`}>
        <div className="space-y-4 min-w-0">
          {/* 3 Charts Row */}
          <div className="grid gap-4 lg:grid-cols-3">
            <article className="rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 font-editorial text-[16.5px] text-[#172B3A]">
                  <BarChart2 size={15} />
                  <span>Monthly Revenue</span>
                </h2>
                <span className="rounded border border-[#E5E1D7] px-2 py-0.5 text-[10.5px] text-[#5C676E]">This Year</span>
              </div>
              <AreaLineChart
                labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                values={[6800, 10400, 12600, 14200, 15800, 19200]}
                yTicks={['$20k', '$15k', '$10k', '$5k', '$0']}
                maxVal={20000}
                color="#172B3A"
                height={165}
              />
            </article>

            <article className="rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
              <h2 className="mb-2 flex items-center gap-1.5 font-editorial text-[16.5px] text-[#172B3A]">
                <Calendar size={15} />
                <span>Daily Payment Activity</span>
              </h2>
              <GroupedBarChart
                labels={['Dec 15', 'Dec 17', 'Dec 19', 'Dec 21']}
                seriesA={[95, 132, 88, 106]}
                seriesB={[122, 86, 124, 128]}
                yTicks={['150', '100', '50', '0']}
                maxVal={150}
                colorA="#3E8264"
                colorB="#172B3A"
              />
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
              <h2 className="flex items-center gap-1.5 font-editorial text-[16.5px] text-[#172B3A]">
                <PieChart size={15} />
                <span>Successful vs Failed</span>
              </h2>
              <div className="flex items-center justify-center gap-4 py-2">
                <DonutChart percent={97.8} centerTop="97.8%" centerSub="Success Rate" primaryColor="#3B8263" secondaryColor="#172B3A" size={116} />
                <div className="space-y-2 text-[11.5px]">
                  <div className="flex items-center gap-1.5 text-[#2C3A42]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3B8263]" />
                    <span>Successful (842)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#2C3A42]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#172B3A]" />
                    <span>Failed (18)</span>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Filter Toolbar + Table */}
          <div className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="flex flex-wrap items-center gap-2 border-b border-[#EFECE4] p-3.5">
              <div className="relative flex-1 min-w-[160px]">
                <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#68747C]" />
                <input
                  type="search"
                  value={txQuery}
                  onChange={(e) => setTxQuery(e.target.value)}
                  placeholder="Search by Transaction ID..."
                  className="w-full rounded-lg border border-[#E2DDD1] bg-[#FAF9F6] py-1.5 pl-8 pr-2.5 text-[12px] outline-none focus:border-[#172B3A] focus:bg-white"
                />
              </div>
              <div className="relative flex-1 min-w-[160px]">
                <UserRound size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#68747C]" />
                <input
                  type="search"
                  value={customerQuery}
                  onChange={(e) => setCustomerQuery(e.target.value)}
                  placeholder="Search by Customer..."
                  className="w-full rounded-lg border border-[#E2DDD1] bg-[#FAF9F6] py-1.5 pl-8 pr-2.5 text-[12px] outline-none focus:border-[#172B3A] focus:bg-white"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-[#E2DDD1] bg-white px-2.5 py-1.5 text-[12px] outline-none cursor-pointer"
              >
                <option>All Statuses</option>
                <option>Success</option>
                <option>Pending</option>
                <option>Failed</option>
                <option>Refunded</option>
              </select>
              <select
                value={packageFilter}
                onChange={(e) => setPackageFilter(e.target.value)}
                className="rounded-lg border border-[#E2DDD1] bg-white px-2.5 py-1.5 text-[12px] outline-none cursor-pointer"
              >
                <option>All Packages</option>
                <option>60 Session Minutes</option>
                <option>120 Session Minutes</option>
              </select>
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B3A] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
              >
                <Download size={13} /> Export Report
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-[12px]">
                <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[10.5px] font-semibold text-[#5C676E]">
                  <tr>
                    <th className="px-4 py-2.5">Date</th>
                    <th className="px-3 py-2.5">Customer Name</th>
                    <th className="px-3 py-2.5">Email</th>
                    <th className="px-3 py-2.5">Package</th>
                    <th className="px-3 py-2.5">Amount</th>
                    <th className="px-3 py-2.5">Stripe Transaction ID</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-4 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8]">
                  {filteredTx.map((tx) => {
                    const isSelected = selectedTx?.id === tx.id;
                    return (
                      <tr
                        key={tx.id}
                        onClick={() => {
                          setSelectedTxId(tx.id);
                          setDrawerVisible(true);
                        }}
                        className={`cursor-pointer transition-colors ${isSelected ? 'bg-[#EEF4EE]/75' : 'hover:bg-[#FAF8F3]'}`}
                      >
                        <td className="px-4 py-3 whitespace-nowrap text-[#4C555C]">{tx.date}</td>
                        <td className="px-3 py-3 font-semibold text-[#172B3A] whitespace-nowrap">{tx.customerName}</td>
                        <td className="px-3 py-3 text-[#5C676E]">{tx.customerEmail}</td>
                        <td className="px-3 py-3 whitespace-nowrap text-[#4C555C]">{tx.minutes} Minutes</td>
                        <td className="px-3 py-3 font-semibold text-[#172B3A]">${tx.amount.toFixed(2)}</td>
                        <td className="px-3 py-3 font-mono text-[11px] text-[#5C676E]">{tx.stripePaymentId.slice(0, 14)}…</td>
                        <td className="px-3 py-3">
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
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTxId(tx.id);
                              setDrawerVisible(true);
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

            <div className="border-t border-[#EFECE4] bg-[#FAF8F3] px-4 py-2.5 text-[11.5px] text-[#5C676E]">
              Showing {filteredTx.length} of {transactions.length} sample Stripe transactions
            </div>
          </div>

          {/* Stripe Integration Status Strip */}
          <article className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCE6DD] bg-gradient-to-r from-[#FDFCF9] to-[#EDF5EE] px-5 py-4">
            <div className="flex items-center gap-4">
              <span className="font-sans text-[22px] font-extrabold tracking-tight text-[#545BE8]">
                stripe
              </span>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-[#2F7558]" />
                <div>
                  <p className="text-[12.5px] font-semibold text-[#172B3A]">
                    Stripe Integration: <span className="text-[#2F7558]">{settings.stripeConnected ? 'Connected' : 'Disconnected'}</span> ({settings.stripeEnvironment} Mode)
                  </p>
                  <p className="text-[11px] text-[#5C676E]">Last successful payment: Dec 21, 2026, 10:45 AM</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 border-l border-[#DDE5DD] pl-4">
              <CheckCircle2 size={18} className="text-[#2F7558]" />
              <div>
                <p className="text-[12.5px] font-semibold text-[#172B3A]">
                  Webhook: <span className="text-[#2F7558]">{settings.stripeWebhookConfigured ? 'Active' : 'Inactive'}</span>
                </p>
                <p className="text-[11px] text-[#5C676E]">Last event: Dec 21, 2026, 10:45 AM</p>
              </div>
            </div>
          </article>
        </div>

        {/* Right Panel: Transaction Details */}
        {drawerVisible && selectedTx && (
          <aside className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_4px_18px_rgba(23,43,58,0.05)] h-fit">
            <div className="flex items-center justify-between bg-[#172B3A] px-5 py-3.5 text-white">
              <h2 className="font-editorial text-[18px]">Transaction Details</h2>
              <button
                type="button"
                onClick={() => setDrawerVisible(false)}
                aria-label="Close transaction details"
                className="rounded p-1 text-white/75 hover:bg-white/10 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4 p-5 text-[12.5px]">
              {/* Customer Info */}
              <div className="flex items-center gap-3 border-b border-[#EFECE4] pb-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCE4E9] text-[#172B3A]">
                  <UserRound size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#7D878D]">Customer Information</p>
                  <p className="truncate font-semibold text-[#172B3A]">{selectedTx.customerName}</p>
                  <p className="truncate text-[11.5px] text-[#5C676E]">{selectedTx.customerEmail}</p>
                </div>
              </div>

              {/* Purchase Details */}
              <div className="space-y-2 border-b border-[#EFECE4] pb-4">
                <p className="font-semibold text-[#172B3A]">Purchase Details</p>
                <div className="flex justify-between"><span className="text-[#5C676E]">Package:</span><span className="font-medium text-[#172B3A]">{selectedTx.packageName}</span></div>
                <div className="flex justify-between"><span className="text-[#5C676E]">Amount Paid:</span><span className="font-semibold text-[#172B3A]">${selectedTx.amount.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[#5C676E]">Currency:</span><span className="text-[#172B3A]">{selectedTx.currency}</span></div>
                <div className="flex justify-between gap-2"><span className="text-[#5C676E]">Stripe ID:</span><span className="font-mono text-[11px] text-[#172B3A] truncate">{selectedTx.stripePaymentId}</span></div>
                <div className="flex justify-between"><span className="text-[#5C676E]">Payment Date:</span><span className="text-[#172B3A]">{selectedTx.timestamp}</span></div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5C676E]">Payment Status:</span>
                  <StatusBadge
                    status={selectedTx.status}
                    tone={selectedTx.status === 'Success' ? 'success' : selectedTx.status === 'Pending' ? 'warning' : selectedTx.status === 'Refunded' ? 'info' : 'danger'}
                  />
                </div>
                <div className="flex justify-between"><span className="text-[#5C676E]">Refund Status:</span><span className="text-[#172B3A]">{selectedTx.refundStatus}</span></div>
              </div>

              {/* Stripe Verification */}
              <div className="space-y-1.5 border-b border-[#EFECE4] pb-4">
                <p className="font-semibold text-[#172B3A]">Stripe Integration Status</p>
                <p className="flex items-center gap-2 text-[12px] text-[#2C3A42]">
                  <CheckCircle2 size={14} className={selectedTx.verifiedByStripe ? 'text-[#2F7558]' : 'text-[#A83E32]'} />
                  <span>{selectedTx.verifiedByStripe ? 'Payment Verified by Stripe' : 'Verification Pending'}</span>
                </p>
                <p className="flex items-center gap-2 text-[12px] text-[#2C3A42]">
                  <CheckCircle2 size={14} className={selectedTx.webhookProcessed ? 'text-[#2F7558]' : 'text-[#B68224]'} />
                  <span>{selectedTx.webhookProcessed ? 'Webhook Processed' : 'Awaiting Webhook'}</span>
                </p>
              </div>

              {/* Admin Actions */}
              <div className="space-y-2">
                <p className="font-semibold text-[#172B3A]">Admin Actions</p>
                <button
                  type="button"
                  onClick={() => pushToast('Transaction Verified', `${selectedTx.stripePaymentId} matched historical price $${selectedTx.amount.toFixed(2)}.`, 'info')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
                >
                  <Eye size={13} /> View Transaction
                </button>
                <button
                  type="button"
                  onClick={() => pushToast('Stripe Dashboard Preview', 'Connect live Stripe server integration to open Stripe Dashboard deep-links.', 'info')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCD7CB] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#172B3A] hover:bg-[#FAF8F3] cursor-pointer"
                >
                  <ExternalLink size={13} /> View Stripe Details
                </button>
                <button
                  type="button"
                  disabled={selectedTx.status === 'Refunded' || selectedTx.status === 'Failed'}
                  onClick={() => {
                    setRefundReason('');
                    setRefundOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E6D4A7] bg-[#FBF2DC] px-3.5 py-2 text-[12px] font-semibold text-[#614C1D] hover:bg-[#F7E8C3] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <RotateCcw size={13} /> {selectedTx.status === 'Refunded' ? 'Already Refunded' : 'Initiate Refund'}
                </button>
                <button
                  type="button"
                  onClick={() => pushToast('Refund Status', `Current status: ${selectedTx.refundStatus}.`, 'info')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCD7CB] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#172B3A] hover:bg-[#FAF8F3] cursor-pointer"
                >
                  <ListChecks size={13} /> View Refund Status
                </button>
              </div>
            </div>
          </aside>
        )}
      </section>

      <ConfirmModal
        open={refundOpen}
        title="Initiate Stripe Refund?"
        description={`Refund $${selectedTx?.amount.toFixed(2) ?? '0.00'} for ${selectedTx?.customerName ?? ''} (${selectedTx?.packageName ?? ''})? This action will be permanently recorded in Audit Logs.`}
        confirmLabel="Confirm Refund"
        confirmTone="danger"
        onConfirm={() => {
          if (selectedTx) initiateRefund(selectedTx.id, refundReason);
          setRefundOpen(false);
        }}
        onCancel={() => setRefundOpen(false)}
      >
        <label className="block text-[12px] font-semibold text-[#172B3A]">
          Refund Reason
          <input
            type="text"
            value={refundReason}
            onChange={(e) => setRefundReason(e.target.value)}
            placeholder="e.g. Duplicate purchase or customer request"
            className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] px-3 py-2 text-[13px] font-normal outline-none focus:border-[#172B3A]"
          />
        </label>
      </ConfirmModal>
    </div>
  );
};
