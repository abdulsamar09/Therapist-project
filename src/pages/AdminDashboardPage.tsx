import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminProvider } from '../admin/context/AdminContext';
import { AdminShell } from '../admin/components/AdminShell';
import { AdminOverviewPage } from '../admin/pages/AdminOverviewPage';
import { AdminUsersPage } from '../admin/pages/AdminUsersPage';
import { AdminAIPracticePage } from '../admin/pages/AdminAIPracticePage';
import { AdminMinutesPage } from '../admin/pages/AdminMinutesPage';
import { AdminPackagesPage } from '../admin/pages/AdminPackagesPage';
import { AdminPaymentsPage } from '../admin/pages/AdminPaymentsPage';
import { AdminReportsPage } from '../admin/pages/AdminReportsPage';
import { AdminEmailsPage } from '../admin/pages/AdminEmailsPage';
import { AdminSettingsPage } from '../admin/pages/AdminSettingsPage';
import { AdminAuditLogsPage } from '../admin/pages/AdminAuditLogsPage';
import { AdminSecurityHealthPage } from '../admin/pages/AdminSecurityHealthPage';

export const AdminDashboardPage: React.FC = () => (
  <AdminProvider>
    <AdminShell>
      <Routes>
        <Route index element={<AdminOverviewPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="ai-practice" element={<AdminAIPracticePage />} />
        <Route path="minutes" element={<AdminMinutesPage />} />
        <Route path="packages" element={<AdminPackagesPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="emails" element={<AdminEmailsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="audit-logs" element={<AdminAuditLogsPage />} />
        <Route path="security" element={<AdminSecurityHealthPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminShell>
  </AdminProvider>
);
