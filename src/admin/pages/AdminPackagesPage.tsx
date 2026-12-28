import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Clock3,
  Database,
  Edit3,
  Package,
  Plus,
  Settings,
  ShoppingCart,
  Star,
  Tag,
  X,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import type { AdminPackage } from '../types';
import { AdminKpiCard, AdminPageHeader, ConfirmModal, StatusBadge, ToggleSwitch } from '../components/AdminUI';

export const AdminPackagesPage: React.FC = () => {
  const { packages, savePackage, togglePackageStatus } = useAdmin();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [name, setName] = useState('');
  const [minutes, setMinutes] = useState('60');
  const [price, setPrice] = useState('20.00');
  const [bestValue, setBestValue] = useState(false);
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');
  const [displayOrder, setDisplayOrder] = useState('1');
  const [formError, setFormError] = useState('');

  const [toggleTarget, setToggleTarget] = useState<AdminPackage | null>(null);

  const activeCount = packages.filter((p) => p.status === 'Active').length;
  const totalSales = packages.reduce((acc, p) => acc + p.totalSales, 0);
  const popularPkg = [...packages].sort((a, b) => b.totalSales - a.totalSales)[0];

  const openAddModal = () => {
    setEditingId(undefined);
    setName('');
    setMinutes('60');
    setPrice('20.00');
    setBestValue(false);
    setStatus('Active');
    setDisplayOrder(String(packages.length + 1));
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (pkg: AdminPackage) => {
    setEditingId(pkg.id);
    setName(pkg.name);
    setMinutes(String(pkg.minutes));
    setPrice(pkg.price.toFixed(2));
    setBestValue(pkg.bestValue);
    setStatus(pkg.status);
    setDisplayOrder(String(pkg.displayOrder));
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const minVal = Number(minutes);
    const priceVal = Number(price);
    if (!name.trim()) {
      setFormError('Package name is required.');
      return;
    }
    if (!Number.isFinite(minVal) || minVal <= 0) {
      setFormError('Number of minutes must be greater than 0.');
      return;
    }
    if (!Number.isFinite(priceVal) || priceVal <= 0) {
      setFormError('Price must be greater than $0.00.');
      return;
    }

    savePackage({
      id: editingId,
      name: name.trim(),
      minutes: Math.floor(minVal),
      price: Number(priceVal.toFixed(2)),
      currency: 'USD',
      bestValue,
      status,
      displayOrder: Math.max(1, Number(displayOrder) || 1),
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Packages & Pricing"
        subtitle="Manage session minute packages and pricing options. Historical purchases always preserve their original prices."
      />

      {/* Row 1: 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <AdminKpiCard label="Active Packages" value={activeCount} delta="+0%" icon={Package} iconTone="navy" sparkValues={[40, 42, 40, 41, 40, 42, 41, 40, 41]} />
        <AdminKpiCard label="Total Package Sales" value={totalSales.toLocaleString()} delta="+12.5%" icon={ShoppingCart} sparkValues={[24, 34, 28, 42, 48, 43, 59, 55, 72]} />
        <AdminKpiCard label="Most Popular Package" value={popularPkg ? `${popularPkg.minutes} Minutes` : '—'} delta="+18.2%" icon={Star} iconTone="amber" sparkValues={[20, 28, 25, 38, 44, 41, 56, 60, 74]} />
        <AdminKpiCard label="Total Minutes Sold" value="320,000" delta="+14.2%" icon={Database} sparkValues={[26, 22, 36, 40, 33, 50, 56, 52, 68]} />
      </section>

      {/* Row 2: Visual Package Cards */}
      <section className="grid gap-5 pt-2 md:grid-cols-2">
        {packages.map((pkg) => {
          const perMin = (pkg.price / pkg.minutes).toFixed(2);
          return (
            <article
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                pkg.bestValue
                  ? 'border-[#CFA44A] border-[1.75px] bg-gradient-to-br from-[#FFFDF8] via-[#FCF7E8] to-[#F7EBD0]/75 shadow-[0_8px_24px_rgba(185,154,98,0.14)]'
                  : 'border-[#E5E1D7] bg-white shadow-[0_3px_14px_rgba(23,43,58,0.03)]'
              }`}
            >
              {pkg.bestValue && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#CFA44A] px-4 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  <Star size={11} fill="currentColor" /> BEST VALUE
                </span>
              )}

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-[24px] leading-snug text-[#172B3A]">{pkg.name}</h2>
                  <p className="mt-2 font-editorial text-[42px] leading-none text-[#172B3A]">
                    ${pkg.price.toFixed(2)}
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#5A656B]">${perMin} per minute</p>
                  <div className="mt-3">
                    <StatusBadge
                      status={pkg.status}
                      tone={pkg.status === 'Active' ? 'success' : 'neutral'}
                    />
                  </div>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E5E1D7] bg-[#FAF8F2] text-[#172B3A]">
                  {pkg.bestValue ? <Calendar size={30} strokeWidth={1.7} /> : <Clock3 size={30} strokeWidth={1.7} />}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openEditModal(pkg)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#233D51] cursor-pointer"
              >
                <Settings size={14} />
                <span>Manage Package</span>
              </button>
            </article>
          );
        })}
      </section>

      {/* Row 3: Package Management Table */}
      <section className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE4] px-5 py-4">
          <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
            <Settings size={17} />
            <span>Package Management</span>
          </h2>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B3A] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
          >
            <Plus size={14} />
            <span>Add Package</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-[12.5px]">
            <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[11px] font-semibold text-[#5C676E]">
              <tr>
                <th className="px-5 py-3">Package Name</th>
                <th className="px-3 py-3 text-right">Session Minutes</th>
                <th className="px-3 py-3 text-right">Price</th>
                <th className="px-3 py-3">Currency</th>
                <th className="px-3 py-3 text-right">Price Per Minute</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3 text-center">Display Order</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EFE8]">
              {packages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-[#FAF8F3]">
                  <td className="px-5 py-3.5 font-semibold text-[#172B3A]">{pkg.name}</td>
                  <td className="px-3 py-3.5 text-right text-[#4C555C]">{pkg.minutes}</td>
                  <td className="px-3 py-3.5 text-right font-semibold text-[#172B3A]">${pkg.price.toFixed(2)}</td>
                  <td className="px-3 py-3.5 text-[#5C676E]">{pkg.currency}</td>
                  <td className="px-3 py-3.5 text-right text-[#5C676E]">${(pkg.price / pkg.minutes).toFixed(2)}</td>
                  <td className="px-3 py-3.5">
                    <StatusBadge status={pkg.status} tone={pkg.status === 'Active' ? 'success' : 'neutral'} />
                  </td>
                  <td className="px-3 py-3.5 text-center text-[#5C676E]">{pkg.displayOrder}</td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(pkg)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD7CB] bg-white px-3 py-1 text-[11.5px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
                      >
                        <Edit3 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setToggleTarget(pkg)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#172B3A] px-3 py-1 text-[11.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
                      >
                        {pkg.status === 'Active' ? 'Disable' : 'Enable'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#EFECE4] bg-[#FAF8F3] px-5 py-3 text-[12px] text-[#5C676E]">
          Showing 1 to {packages.length} of {packages.length} packages
        </div>
      </section>

      {/* Add / Edit Package Modal (Matches Mockup) */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pkg-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102330]/45 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E5E1D7] bg-white p-6 shadow-[0_24px_60px_rgba(23,43,58,0.22)]">
            <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3.5">
              <h3 id="pkg-modal-title" className="flex items-center gap-2 font-editorial text-[21px] text-[#172B3A]">
                <Tag size={17} />
                <span>{editingId ? 'Add / Edit Package' : 'Add New Package'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#68747C] hover:bg-[#F3F0E7] cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <label className="block text-[12px] font-semibold text-[#172B3A]">
                Package Name
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 120 Session Minutes"
                  className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px] font-normal outline-none focus:border-[#172B3A]"
                />
              </label>

              <label className="block text-[12px] font-semibold text-[#172B3A]">
                Number of Minutes
                <input
                  type="number"
                  min={1}
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px] font-normal outline-none focus:border-[#172B3A]"
                />
              </label>

              <div className="grid grid-cols-2 gap-3.5">
                <label className="block text-[12px] font-semibold text-[#172B3A]">
                  Price
                  <input
                    type="number"
                    step="0.01"
                    min={0.5}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px] font-normal outline-none focus:border-[#172B3A]"
                  />
                </label>

                <label className="block text-[12px] font-semibold text-[#172B3A]">
                  Currency
                  <select
                    value="USD"
                    disabled
                    className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3.5 py-2 text-[13px] font-normal text-[#5C676E]"
                  >
                    <option value="USD">USD</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3.5 items-center">
                <div>
                  <span className="block text-[12px] font-semibold text-[#172B3A]">Best Value</span>
                  <div className="mt-2">
                    <ToggleSwitch checked={bestValue} onChange={setBestValue} label="Mark as Best Value" />
                  </div>
                </div>

                <label className="block text-[12px] font-semibold text-[#172B3A]">
                  Status
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Active' | 'Inactive')}
                    className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-3 py-2 text-[13px] font-normal outline-none focus:border-[#172B3A]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </label>
              </div>

              {formError && <p className="text-[12px] font-medium text-[#B0453A]">{formError}</p>}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[#DCD7CB] px-4 py-2 text-[12.5px] font-semibold text-[#172B3A] hover:bg-[#FAF8F3] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B3A] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
                >
                  <Check size={14} /> Save Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Enable/Disable Confirmation */}
      <ConfirmModal
        open={Boolean(toggleTarget)}
        title={toggleTarget?.status === 'Active' ? 'Disable Package?' : 'Activate Package?'}
        description={`Are you sure you want to ${toggleTarget?.status === 'Active' ? 'disable' : 'enable'} "${toggleTarget?.name ?? ''}"? Existing purchased minutes and historical transactions remain unaffected.`}
        confirmLabel={toggleTarget?.status === 'Active' ? 'Disable' : 'Enable'}
        confirmTone={toggleTarget?.status === 'Active' ? 'navy' : 'sage'}
        onConfirm={() => {
          if (toggleTarget) togglePackageStatus(toggleTarget.id);
          setToggleTarget(null);
        }}
        onCancel={() => setToggleTarget(null)}
      />
    </div>
  );
};
