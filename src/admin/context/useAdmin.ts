import { createContext, useContext } from 'react';
import type {
  AdminPackage,
  AdminToast,
  AdminTransaction,
  AdminUser,
  AuditCategory,
  AuditLogEntry,
  EmailTemplate,
  NotificationToggles,
  PlatformSettingsState,
  SecurityActivityItem,
  SystemAlert,
  SystemServiceStatus,
} from '../types';

export interface AdminContextValue {
  users: AdminUser[];
  packages: AdminPackage[];
  transactions: AdminTransaction[];
  auditLogs: AuditLogEntry[];
  emailTemplates: EmailTemplate[];
  notificationToggles: NotificationToggles;
  settings: PlatformSettingsState;
  services: SystemServiceStatus[];
  alerts: SystemAlert[];
  securityActivity: SecurityActivityItem[];
  toasts: AdminToast[];
  pushToast: (title: string, description?: string, tone?: AdminToast['tone']) => void;
  dismissToast: (id: string) => void;
  adjustUserMinutes: (userId: string, type: 'add' | 'deduct', amount: number, reason: string) => boolean;
  toggleUserStatus: (userId: string) => void;
  addUserNote: (userId: string, note: string) => void;
  savePackage: (pkg: Omit<AdminPackage, 'id' | 'totalSales'> & { id?: string }) => void;
  togglePackageStatus: (pkgId: string) => void;
  initiateRefund: (txId: string, reason: string) => void;
  saveEmailTemplate: (tpl: Omit<EmailTemplate, 'id' | 'lastUpdated'> & { id?: string }) => void;
  updateNotificationToggle: (key: keyof NotificationToggles, value: boolean) => void;
  updateSettings: (
    partial: Partial<PlatformSettingsState>,
    auditLabel: string,
    previousSummary: string,
    nextSummary: string,
    category?: AuditCategory,
  ) => void;
  toggleAiService: (service: 'chat' | 'voice' | 'all', enabled: boolean) => void;
  runHealthCheck: () => void;
  acknowledgeAlert: (alertId: string) => void;
  logoutOtherSessions: () => void;
  recordPasswordChange: () => void;
}

export const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
