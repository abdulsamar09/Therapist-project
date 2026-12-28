import React, { useCallback, useState } from 'react';
import { AdminContext } from './useAdmin';
import {
  INITIAL_ADMIN_PACKAGES,
  INITIAL_ADMIN_TRANSACTIONS,
  INITIAL_ADMIN_USERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_EMAIL_TEMPLATES,
  INITIAL_NOTIFICATION_TOGGLES,
  INITIAL_PLATFORM_SETTINGS,
  INITIAL_SECURITY_ACTIVITY,
  INITIAL_SYSTEM_ALERTS,
  INITIAL_SYSTEM_SERVICES,
} from '../data/initialAdminData';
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

function formatNow(): string {
  const d = new Date();
  const datePart = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  const timePart = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  return `${datePart}, ${timePart}`;
}

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_ADMIN_USERS);
  const [packages, setPackages] = useState<AdminPackage[]>(INITIAL_ADMIN_PACKAGES);
  const [transactions, setTransactions] = useState<AdminTransaction[]>(INITIAL_ADMIN_TRANSACTIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [emailTemplates, setEmailTemplates] = useState<EmailTemplate[]>(INITIAL_EMAIL_TEMPLATES);
  const [notificationToggles, setNotificationToggles] = useState<NotificationToggles>(INITIAL_NOTIFICATION_TOGGLES);
  const [settings, setSettings] = useState<PlatformSettingsState>(INITIAL_PLATFORM_SETTINGS);
  const [services, setServices] = useState<SystemServiceStatus[]>(INITIAL_SYSTEM_SERVICES);
  const [alerts, setAlerts] = useState<SystemAlert[]>(INITIAL_SYSTEM_ALERTS);
  const [securityActivity, setSecurityActivity] = useState<SecurityActivityItem[]>(INITIAL_SECURITY_ACTIVITY);
  const [toasts, setToasts] = useState<AdminToast[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((title: string, description?: string, tone: AdminToast['tone'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const appendAudit = useCallback(
    (entry: Omit<AuditLogEntry, 'id' | 'timestamp' | 'administrator'>) => {
      const next: AuditLogEntry = {
        ...entry,
        id: `aud-${Date.now()}`,
        timestamp: formatNow(),
        administrator: 'Super Admin',
      };
      setAuditLogs((prev) => [next, ...prev]);
    },
    [],
  );

  const adjustUserMinutes = useCallback(
    (userId: string, type: 'add' | 'deduct', amount: number, reason: string) => {
      const target = users.find((u) => u.id === userId);
      if (!target || amount <= 0 || !reason.trim()) return false;
      if (type === 'deduct' && amount > target.availableMinutes) {
        pushToast('Insufficient Balance', `Cannot deduct more than ${target.availableMinutes} available minutes.`, 'error');
        return false;
      }

      const prevMin = target.availableMinutes;
      const nextMin = type === 'add' ? prevMin + amount : prevMin - amount;

      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? {
                ...u,
                availableMinutes: nextMin,
                purchasedMinutes: type === 'add' ? u.purchasedMinutes + amount : u.purchasedMinutes,
                lastActivity: 'Dec 28, 2026',
              }
            : u,
        ),
      );

      appendAudit({
        action: type === 'add' ? 'Minutes Added' : 'Minutes Deducted',
        description: `${type === 'add' ? 'Added' : 'Deducted'} ${amount} minutes ${type === 'add' ? 'to' : 'from'} user account`,
        affectedRecord: target.email,
        category: 'Minutes',
        result: 'Success',
        previousValue: `${prevMin} minutes`,
        newValue: `${nextMin} minutes`,
        reason: reason.trim(),
      });

      pushToast(
        type === 'add' ? 'Minutes Added' : 'Minutes Deducted',
        `${target.name}'s balance updated to ${nextMin} min and logged to Audit Logs.`,
        'success',
      );
      return true;
    },
    [users, appendAudit, pushToast],
  );

  const toggleUserStatus = useCallback(
    (userId: string) => {
      const target = users.find((u) => u.id === userId);
      if (!target) return;
      const nextStatus = target.status === 'Active' ? 'Suspended' : 'Active';

      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u)));
      appendAudit({
        action: nextStatus === 'Active' ? 'User Activated' : 'User Suspended',
        description: `User account ${nextStatus.toLowerCase()}`,
        affectedRecord: target.email,
        category: 'Users',
        result: 'Success',
        previousValue: target.status,
        newValue: nextStatus,
      });
      pushToast(`User ${nextStatus}`, `${target.name} is now ${nextStatus}. Logged in Audit Logs.`);
    },
    [users, appendAudit, pushToast],
  );

  const addUserNote = useCallback(
    (userId: string, note: string) => {
      const target = users.find((u) => u.id === userId);
      if (!target || !note.trim()) return;
      const date = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, internalNotes: [{ id: `note-${Date.now()}`, text: note.trim(), date }, ...u.internalNotes] }
            : u,
        ),
      );
      appendAudit({
        action: 'Internal Note Added',
        description: `Added administrative note for ${target.name}`,
        affectedRecord: target.email,
        category: 'Users',
        result: 'Success',
        previousValue: `${target.internalNotes.length} notes`,
        newValue: `${target.internalNotes.length + 1} notes`,
        reason: note.trim(),
      });
      pushToast('Internal Note Saved', `Note recorded on ${target.name}'s profile.`);
    },
    [users, appendAudit, pushToast],
  );

  const savePackage = useCallback(
    (pkg: Omit<AdminPackage, 'id' | 'totalSales'> & { id?: string }) => {
      if (pkg.id) {
        const existing = packages.find((p) => p.id === pkg.id);
        setPackages((prev) =>
          prev.map((p) => {
            if (p.id === pkg.id) return { ...p, ...pkg };
            return pkg.bestValue ? { ...p, bestValue: false } : p;
          }),
        );
        appendAudit({
          action: 'Package Updated',
          description: `Updated ${pkg.name}`,
          affectedRecord: pkg.name,
          category: 'Packages',
          result: 'Success',
          previousValue: existing ? `${existing.minutes} min — $${existing.price.toFixed(2)}` : 'Previous package',
          newValue: `${pkg.minutes} min — $${pkg.price.toFixed(2)} (${pkg.status})`,
        });
        pushToast('Package Updated', `${pkg.name} saved. Historical transactions remain unchanged.`);
      } else {
        const created: AdminPackage = {
          ...pkg,
          id: `pkg-${Date.now()}`,
          totalSales: 0,
        };
        setPackages((prev) => [...prev.map((p) => (pkg.bestValue ? { ...p, bestValue: false } : p)), created]);
        appendAudit({
          action: 'Package Created',
          description: `Created package ${pkg.name}`,
          affectedRecord: pkg.name,
          category: 'Packages',
          result: 'Success',
          previousValue: 'None',
          newValue: `${pkg.minutes} min — $${pkg.price.toFixed(2)}`,
        });
        pushToast('Package Added', `${pkg.name} added to Packages & Pricing.`);
      }
    },
    [packages, appendAudit, pushToast],
  );

  const togglePackageStatus = useCallback(
    (pkgId: string) => {
      const target = packages.find((p) => p.id === pkgId);
      if (!target) return;
      const nextStatus = target.status === 'Active' ? 'Inactive' : 'Active';
      setPackages((prev) => prev.map((p) => (p.id === pkgId ? { ...p, status: nextStatus } : p)));
      appendAudit({
        action: nextStatus === 'Active' ? 'Package Activated' : 'Package Disabled',
        description: `${target.name} marked ${nextStatus}`,
        affectedRecord: target.name,
        category: 'Packages',
        result: 'Success',
        previousValue: target.status,
        newValue: nextStatus,
      });
      pushToast(`Package ${nextStatus}`, `${target.name} is now ${nextStatus}.`);
    },
    [packages, appendAudit, pushToast],
  );

  const initiateRefund = useCallback(
    (txId: string, reason: string) => {
      const target = transactions.find((t) => t.id === txId);
      if (!target || target.status === 'Refunded') return;
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === txId ? { ...t, status: 'Refunded', refundStatus: 'Refunded' } : t,
        ),
      );
      appendAudit({
        action: 'Refund Initiated',
        description: `Stripe refund initiated for ${target.stripePaymentId.slice(0, 12)}…`,
        affectedRecord: target.customerEmail,
        category: 'Payments',
        result: 'Success',
        previousValue: `${target.status} ($${target.amount.toFixed(2)})`,
        newValue: `Refunded ($${target.amount.toFixed(2)})`,
        reason: reason.trim() || 'Admin initiated refund',
      });
      pushToast('Refund Initiated (Preview)', `Marked $${target.amount.toFixed(2)} for ${target.customerName} as Refunded.`);
    },
    [transactions, appendAudit, pushToast],
  );

  const saveEmailTemplate = useCallback(
    (tpl: Omit<EmailTemplate, 'id' | 'lastUpdated'> & { id?: string }) => {
      const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
      if (tpl.id) {
        setEmailTemplates((prev) =>
          prev.map((item) => (item.id === tpl.id ? { ...item, ...tpl, lastUpdated: today } : item)),
        );
        appendAudit({
          action: 'Email Template Updated',
          description: `Updated template "${tpl.name}"`,
          affectedRecord: tpl.name,
          category: 'Emails',
          result: 'Success',
          previousValue: 'Previous revision',
          newValue: `Subject: ${tpl.subject}`,
        });
        pushToast('Template Saved', `"${tpl.name}" has been updated.`);
      } else {
        const created: EmailTemplate = {
          ...tpl,
          id: `tpl-${Date.now()}`,
          lastUpdated: today,
        };
        setEmailTemplates((prev) => [...prev, created]);
        appendAudit({
          action: 'Email Template Created',
          description: `Created template "${tpl.name}"`,
          affectedRecord: tpl.name,
          category: 'Emails',
          result: 'Success',
          previousValue: 'None',
          newValue: `Subject: ${tpl.subject}`,
        });
        pushToast('Template Created', `"${tpl.name}" added to Email Templates.`);
      }
    },
    [appendAudit, pushToast],
  );

  const updateNotificationToggle = useCallback(
    (key: keyof NotificationToggles, value: boolean) => {
      setNotificationToggles((prev) => ({ ...prev, [key]: value }));
      appendAudit({
        action: 'Notification Setting Changed',
        description: `Updated ${key} delivery preference`,
        affectedRecord: 'Email Notifications',
        category: 'Emails',
        result: 'Success',
        previousValue: value ? 'Disabled' : 'Enabled',
        newValue: value ? 'Enabled' : 'Disabled',
      });
      pushToast('Notification Updated', `Automated notification ${value ? 'enabled' : 'disabled'}.`, 'info');
    },
    [appendAudit, pushToast],
  );

  const updateSettings = useCallback(
    (
      partial: Partial<PlatformSettingsState>,
      auditLabel: string,
      previousSummary: string,
      nextSummary: string,
      category: AuditCategory = 'Settings',
    ) => {
      setSettings((prev) => ({ ...prev, ...partial }));
      appendAudit({
        action: auditLabel,
        description: `${auditLabel} saved by Super Admin`,
        affectedRecord: 'System',
        category,
        result: 'Success',
        previousValue: previousSummary,
        newValue: nextSummary,
      });
      pushToast('Settings Saved', `${auditLabel} updated and recorded in Audit Logs.`);
    },
    [appendAudit, pushToast],
  );

  const toggleAiService = useCallback(
    (service: 'chat' | 'voice' | 'all', enabled: boolean) => {
      setSettings((prev) => ({
        ...prev,
        aiChatEnabled: service === 'chat' || service === 'all' ? enabled : prev.aiChatEnabled,
        aiVoiceEnabled: service === 'voice' || service === 'all' ? enabled : prev.aiVoiceEnabled,
        aiServiceEnabled:
          service === 'all'
            ? enabled
            : (service === 'chat' ? enabled : prev.aiChatEnabled) ||
              (service === 'voice' ? enabled : prev.aiVoiceEnabled),
      }));

      setServices((prev) =>
        prev.map((s) => {
          if ((service === 'chat' || service === 'all') && s.id === 'svc-chat') {
            return { ...s, status: enabled ? 'Operational' : 'Offline', lastCheck: formatNow() };
          }
          if ((service === 'voice' || service === 'all') && s.id === 'svc-voice') {
            return { ...s, status: enabled ? 'Operational' : 'Offline', lastCheck: formatNow() };
          }
          return s;
        }),
      );

      const label = service === 'chat' ? 'AI Chat Service' : service === 'voice' ? 'AI Voice Service' : 'All AI Services';
      appendAudit({
        action: enabled ? 'AI Service Enabled' : 'AI Service Disabled',
        description: `${label} ${enabled ? 'enabled' : 'disabled'} by Super Admin`,
        affectedRecord: label,
        category: 'AI Service',
        result: 'Success',
        previousValue: enabled ? 'Disabled' : 'Operational',
        newValue: enabled ? 'Operational' : 'Disabled',
      });
      pushToast(
        `${label} ${enabled ? 'Enabled' : 'Disabled'}`,
        enabled ? 'Users can now start new sessions.' : 'New sessions paused until re-enabled.',
        enabled ? 'success' : 'warning',
      );
    },
    [appendAudit, pushToast],
  );

  const runHealthCheck = useCallback(() => {
    const now = formatNow();
    setServices((prev) =>
      prev.map((s) => {
        if (s.id === 'svc-chat') return { ...s, status: settings.aiChatEnabled ? 'Operational' : 'Offline', lastCheck: now };
        if (s.id === 'svc-voice') return { ...s, status: settings.aiVoiceEnabled ? 'Operational' : 'Offline', lastCheck: now };
        return { ...s, status: 'Operational', lastCheck: now };
      }),
    );
    pushToast('Health Check Complete', 'All enabled platform services verified.', 'success');
  }, [settings.aiChatEnabled, settings.aiVoiceEnabled, pushToast]);

  const acknowledgeAlert = useCallback(
    (alertId: string) => {
      setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a)));
      pushToast('Alert Acknowledged', 'System alert marked as reviewed.', 'info');
    },
    [pushToast],
  );

  const logoutOtherSessions = useCallback(() => {
    setSettings((prev) => ({ ...prev, activeSessions: 1 }));
    setSecurityActivity((prev) => [
      {
        id: `sec-${Date.now()}`,
        time: formatNow(),
        activity: 'Other Sessions Terminated',
        details: 'Super Admin revoked secondary sessions',
        tone: 'info',
      },
      ...prev,
    ]);
    appendAudit({
      action: 'Sessions Revoked',
      description: 'Logged out all other active administrator sessions',
      affectedRecord: 'Super Admin',
      category: 'Security',
      result: 'Success',
      previousValue: 'Multiple sessions',
      newValue: '1 Active Session',
    });
    pushToast('Other Sessions Signed Out', 'Only your current Super Admin session remains active.');
  }, [appendAudit, pushToast]);

  const recordPasswordChange = useCallback(() => {
    const now = formatNow();
    setSettings((prev) => ({ ...prev, lastPasswordChange: now }));
    setSecurityActivity((prev) => [
      {
        id: `sec-${Date.now()}`,
        time: now,
        activity: 'Password Changed',
        details: 'Super Admin',
        tone: 'info',
      },
      ...prev,
    ]);
    appendAudit({
      action: 'Admin Password Changed',
      description: 'Super admin password updated',
      affectedRecord: 'Super Admin',
      category: 'Security',
      result: 'Success',
      previousValue: settings.lastPasswordChange,
      newValue: now,
    });
    pushToast('Password Updated (Preview)', 'Super Admin password update recorded in Audit Logs.');
  }, [appendAudit, pushToast, settings.lastPasswordChange]);

  return (
    <AdminContext.Provider
      value={{
        users,
        packages,
        transactions,
        auditLogs,
        emailTemplates,
        notificationToggles,
        settings,
        services,
        alerts,
        securityActivity,
        toasts,
        pushToast,
        dismissToast,
        adjustUserMinutes,
        toggleUserStatus,
        addUserNote,
        savePackage,
        togglePackageStatus,
        initiateRefund,
        saveEmailTemplate,
        updateNotificationToggle,
        updateSettings,
        toggleAiService,
        runHealthCheck,
        acknowledgeAlert,
        logoutOtherSessions,
        recordPasswordChange,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
