import React from 'react';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import logoImg from '../../assets/therapy now logo.png';
import type { AdminToast } from '../types';
import { Sparkline } from './AdminCharts';

/** Official Psychology101 website brand logo used across the Super Admin dashboard. */
export const AdminBrandMark: React.FC<{ className?: string }> = ({ className = 'h-12 w-12' }) => (
  <img
    src={logoImg}
    alt="Psychology101"
    className={`object-contain shrink-0 ${className}`}
  />
);

/** Subtle botanical foliage watermark for the top-right corner of Super Admin pages. */
export const BotanicalHeaderAccent: React.FC<{ className?: string }> = ({
  className = 'h-32 w-64',
}) => (
  <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M40 120C105 90 175 56 260 12" stroke="#D5D0C3" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
    <path d="M118 82C96 60 98 32 124 14C144 38 140 66 118 82Z" fill="#DDD8CB" fillOpacity="0.4" />
    <path d="M168 60C156 36 168 12 194 4C202 28 192 50 168 60Z" fill="#D5D0C2" fillOpacity="0.38" />
    <path d="M148 76C174 68 202 74 222 92C196 102 168 96 148 76Z" fill="#DDD8CB" fillOpacity="0.36" />
    <path d="M204 48C228 38 254 42 272 58C248 68 222 64 204 48Z" fill="#D5D0C2" fillOpacity="0.32" />
  </svg>
);

/** Reusable KPI card matching the clean white surface + sparkline + delta style of the mockups. */
export const AdminKpiCard: React.FC<{
  label: string;
  value: string | number;
  delta?: string;
  deltaPositive?: boolean;
  icon: React.ElementType;
  iconTone?: 'sage' | 'navy' | 'red' | 'amber';
  sparkValues?: number[];
  compact?: boolean;
}> = ({
  label,
  value,
  delta,
  deltaPositive = true,
  icon: Icon,
  iconTone = 'sage',
  sparkValues,
  compact = false,
}) => {
  const iconStyles = {
    sage: 'bg-[#E5F0E8] text-[#2F6E56]',
    navy: 'bg-[#E6ECF0] text-[#172B3A]',
    red: 'bg-[#F8E6E4] text-[#B0453A]',
    amber: 'bg-[#F6EEDB] text-[#A27C32]',
  };
  const sparkColor = !deltaPositive
    ? '#C04A3D'
    : iconTone === 'amber'
      ? '#B98D3B'
      : iconTone === 'navy'
        ? '#1F4B63'
        : '#2F7A5B';

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E1D7] bg-white px-3 py-3 shadow-[0_2px_12px_rgba(23,43,58,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5CFC2] hover:shadow-[0_10px_24px_rgba(23,43,58,0.065)] sm:px-4 sm:py-4">
      <span
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#B99A62]/55 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium leading-snug text-[#5D686F] sm:text-[11.5px]">{label}</p>
          <p
            className={`mt-1.5 font-editorial tracking-[-0.015em] text-[#172B3A] ${
              compact ? 'text-[19px] sm:text-[24px]' : 'text-[21px] sm:text-[26px]'
            } leading-none`}
          >
            {value}
          </p>
        </div>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9 sm:rounded-xl ${iconStyles[iconTone]}`}
        >
          <Icon size={15} strokeWidth={1.9} className="sm:h-[17px] sm:w-[17px]" />
        </span>
      </div>

      {(delta || sparkValues) && (
        <div className="mt-2.5 flex items-end justify-between gap-1.5 border-t border-[#F4F1EA] pt-2 sm:mt-3 sm:gap-2 sm:pt-2.5">
          {delta ? (
            <span
              className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap sm:px-2 sm:text-[10.5px] ${
                deltaPositive
                  ? 'bg-[#E8F4EC] text-[#276A4E]'
                  : 'bg-[#FAE9E6] text-[#A84236]'
              }`}
            >
              {deltaPositive ? '↑' : '↓'} {delta}
            </span>
          ) : (
            <span />
          )}
          {sparkValues && <Sparkline values={sparkValues} color={sparkColor} className="h-6 w-16 shrink-0 sm:h-7 sm:w-22" />}
        </div>
      )}
    </article>
  );
};

/** Status pill matching the soft sage / amber / rose badges across all mockups. */
export const StatusBadge: React.FC<{
  status: string;
  tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  dot?: boolean;
}> = ({ status, tone = 'success', dot = true }) => {
  const styles = {
    success: 'bg-[#E5F2E9] text-[#28684D] border-[#CEE5D5]',
    warning: 'bg-[#FBF1DC] text-[#9A6F22] border-[#EED9AD]',
    danger: 'bg-[#FAE7E5] text-[#A83E32] border-[#EECBC6]',
    info: 'bg-[#E8EFF5] text-[#275170] border-[#CEE0EE]',
    neutral: 'bg-[#F1EFEA] text-[#5C676E] border-[#E2DFD7]',
  };
  const dotColor = {
    success: 'bg-[#368060]',
    warning: 'bg-[#C9912E]',
    danger: 'bg-[#C1493B]',
    info: 'bg-[#356D94]',
    neutral: 'bg-[#7A848B]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${styles[tone]}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColor[tone]}`} />}
      <span>{status}</span>
    </span>
  );
};

/** Accessible toggle switch matching the deep sage/navy toggles in Settings & AI Practice. */
export const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  size?: 'sm' | 'md';
}> = ({ checked, onChange, label, size = 'md' }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex shrink-0 items-center rounded-full transition-colors cursor-pointer ${
      size === 'sm' ? 'h-5 w-9' : 'h-6 w-11'
    } ${checked ? 'bg-[#2F6E56]' : 'bg-[#CDD2CE]'}`}
  >
    <span
      className={`inline-block rounded-full bg-white shadow-xs transition-transform ${
        size === 'sm'
          ? `h-3.5 w-3.5 ${checked ? 'translate-x-[19px]' : 'translate-x-[3px]'}`
          : `h-4.5 w-4.5 ${checked ? 'translate-x-[23px]' : 'translate-x-[3px]'}`
      }`}
    />
  </button>
);

/** Reusable editorial confirmation modal matching the mockups (Change Service Availability / Confirm Adjustment). */
export const ConfirmModal: React.FC<{
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  confirmTone?: 'navy' | 'sage' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  confirmTone = 'navy',
  onConfirm,
  onCancel,
  children,
}) => {
  if (!open) return null;

  const btnStyle = {
    navy: 'bg-[#172B3A] hover:bg-[#233D51] text-white',
    sage: 'bg-[#285E4B] hover:bg-[#1F4C3C] text-white',
    danger: 'bg-[#A64236] hover:bg-[#8C342A] text-white',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102330]/45 p-4 backdrop-blur-[2px]"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#E5E1D7] bg-white p-6 text-center shadow-[0_24px_60px_rgba(23,43,58,0.22)]">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#68747C] hover:bg-[#F3F0E7] hover:text-[#172B3A] cursor-pointer"
        >
          <X size={17} />
        </button>

        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#E6D19E] bg-[#FBF4E2] text-[#B8892E]">
          <AlertCircle size={22} strokeWidth={2} />
        </div>

        <h3 id="confirm-modal-title" className="mt-3.5 font-editorial text-[22px] text-[#172B3A]">
          {title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#5C676E]">{description}</p>

        {children && <div className="mt-4 text-left">{children}</div>}

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-w-[116px] rounded-lg border border-[#DCD7CB] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#172B3A] hover:bg-[#F7F5EE] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-w-[116px] rounded-lg px-5 py-2.5 text-[13px] font-semibold shadow-xs transition-colors cursor-pointer ${btnStyle[confirmTone]}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

/** Page header with serif title, subtitle, botanical right watermark, and optional right actions. */
export const AdminPageHeader: React.FC<{
  title: string;
  subtitle: string;
  icon?: React.ElementType;
  actions?: React.ReactNode;
}> = ({ title, subtitle, icon: Icon, actions }) => (
  <div className="relative mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div className="pointer-events-none absolute -top-6 right-0 hidden overflow-hidden opacity-90 md:block">
      <BotanicalHeaderAccent className="h-28 w-60" />
    </div>

    <div className="relative z-10 flex items-center gap-3.5">
      {Icon && (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5E1D7] bg-[#EEF2ED] text-[#172B3A]">
          <Icon size={21} strokeWidth={1.9} />
        </span>
      )}
      <div>
        <h1 className="font-editorial text-[30px] leading-tight tracking-[-0.015em] text-[#172B3A] sm:text-[34px]">
          {title}
        </h1>
        <p className="mt-1 text-[13.5px] text-[#5D686F]">{subtitle}</p>
      </div>
    </div>

    {actions && <div className="relative z-10 flex flex-wrap items-center gap-2.5">{actions}</div>}
  </div>
);

/** Toast notification stack fixed bottom-right. */
export const ToastContainer: React.FC<{
  toasts: AdminToast[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  const iconMap = {
    success: <CheckCircle2 size={17} className="text-[#2F6E56]" />,
    info: <Info size={17} className="text-[#2D6184]" />,
    warning: <AlertTriangle size={17} className="text-[#B68224]" />,
    error: <AlertCircle size={17} className="text-[#B0453A]" />,
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex items-start gap-3 rounded-xl border border-[#E2DDD1] bg-white px-4 py-3.5 shadow-[0_14px_34px_rgba(23,43,58,0.14)]"
        >
          <span className="mt-0.5 shrink-0">{iconMap[t.tone]}</span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-[#172B3A]">{t.title}</p>
            {t.description && (
              <p className="mt-0.5 text-[12px] leading-snug text-[#5C676E]">{t.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss notification"
            className="rounded p-1 text-[#7D878D] hover:bg-[#F5F2EA] hover:text-[#172B3A] cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
