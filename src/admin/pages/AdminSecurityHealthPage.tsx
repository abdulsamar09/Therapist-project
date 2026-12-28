import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  Database,
  Globe,
  Info,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Mic,
  Monitor,
  Power,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { AdminPageHeader, ConfirmModal, StatusBadge } from '../components/AdminUI';

const SERVICE_ICONS: Record<string, React.ElementType> = {
  'svc-web': Globe,
  'svc-db': Database,
  'svc-chat': MessageSquare,
  'svc-voice': Mic,
  'svc-stripe': CreditCard,
  'svc-email': Mail,
};

export const AdminSecurityHealthPage: React.FC = () => {
  const {
    settings,
    services,
    alerts,
    securityActivity,
    runHealthCheck,
    acknowledgeAlert,
    logoutOtherSessions,
    recordPasswordChange,
    pushToast,
  } = useAdmin();
  const navigate = useNavigate();

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [logoutOthersOpen, setLogoutOthersOpen] = useState(false);
  const [secureLogoutOpen, setSecureLogoutOpen] = useState(false);

  const allOperational = services.every((s) => s.status === 'Operational');

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Security & System Health"
        subtitle="Monitor platform security, service availability and administrator account protection."
        icon={ShieldCheck}
        actions={
          <button
            type="button"
            onClick={runHealthCheck}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCD7CB] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
          >
            <RefreshCw size={14} /> Run Health Check
          </button>
        }
      />

      {/* Section 1: Admin Account Security */}
      <section className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
        <div className="flex items-center gap-2 bg-[#172B3A] px-5 py-3.5 text-white">
          <ShieldCheck size={17} />
          <h2 className="font-editorial text-[18px]">Admin Account Security</h2>
        </div>

        <div className="grid gap-5 p-5 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F1E9] text-[#172B3A]">
            <ShieldCheck size={30} />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5 xl:divide-x xl:divide-[#EFECE4]">
            <div>
              <p className="text-[11.5px] font-medium text-[#5C676E]">Super Admin Status</p>
              <div className="mt-2">
                <StatusBadge status="Active" tone="success" />
              </div>
            </div>
            <div className="xl:pl-4">
              <p className="text-[11.5px] font-medium text-[#5C676E]">Last Login</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#172B3A]">
                <Calendar size={13} className="text-[#5C676E]" />
                <span>{settings.lastLogin}</span>
              </p>
            </div>
            <div className="xl:pl-4">
              <p className="text-[11.5px] font-medium text-[#5C676E]">Last Password Change</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#172B3A]">
                <Calendar size={13} className="text-[#5C676E]" />
                <span>{settings.lastPasswordChange}</span>
              </p>
            </div>
            <div className="xl:pl-4">
              <p className="text-[11.5px] font-medium text-[#5C676E]">Active Login Session</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#172B3A]">
                <Monitor size={13} className="text-[#5C676E]" />
                <span>{settings.activeSessions} Session</span>
              </p>
            </div>
            <div className="xl:pl-4">
              <p className="text-[11.5px] font-medium text-[#5C676E]">Security Status</p>
              <div className="mt-2">
                <StatusBadge status="Secure" tone="success" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:w-[205px] lg:flex-col">
            <button
              type="button"
              onClick={() => {
                setNewPass('');
                setConfirmPass('');
                setPasswordModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Lock size={13} /> Change Password
            </button>
            <button
              type="button"
              onClick={() => setLogoutOthersOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#233C4E] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#2D4D64] cursor-pointer"
            >
              <LogOut size={13} /> Logout Other Sessions
            </button>
            <button
              type="button"
              onClick={() => setSecureLogoutOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Power size={13} /> Secure Logout
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Platform Service Health (6 Service Cards) */}
      <section className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#172B3A] px-5 py-3.5 text-white">
          <h2 className="flex items-center gap-2 font-editorial text-[18px]">
            <Activity size={17} />
            <span>Platform Service Health</span>
          </h2>
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold">
            <span className={`h-2.5 w-2.5 rounded-full ${allOperational ? 'bg-[#48B07B]' : 'bg-[#E1B14B]'}`} />
            <span>{allOperational ? 'All Systems Operational' : 'Attention Required'}</span>
          </span>
        </div>

        <div className="grid gap-3.5 p-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
          {services.map((svc) => {
            const Icon = SERVICE_ICONS[svc.id] ?? Globe;
            const tone = svc.status === 'Operational' ? 'success' : svc.status === 'Degraded' ? 'warning' : 'danger';
            return (
              <article
                key={svc.id}
                className="flex flex-col items-center justify-between rounded-xl border border-[#E7E4DC] bg-[#FCFBF8] p-4 text-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF1F4] text-[#172B3A]">
                  <Icon size={21} strokeWidth={1.9} />
                </div>
                <h3 className="mt-3 text-[13.5px] font-bold text-[#172B3A]">{svc.name}</h3>
                <div className="mt-2">
                  <StatusBadge status={svc.status} tone={tone} />
                </div>
                <p className="mt-3 text-[10.5px] leading-snug text-[#68747C]">
                  Last Health Check:
                  <br />
                  {svc.lastCheck}
                </p>
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#2F6E56]">
                  <Activity size={12} /> {svc.uptime} Uptime
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: System Alerts & Security Activity */}
      <section className="grid gap-5 xl:grid-cols-2">
        {/* System Alerts */}
        <article className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between bg-[#172B3A] px-5 py-3.5 text-white">
            <h2 className="flex items-center gap-2 font-editorial text-[17.5px]">
              <AlertTriangle size={16} className="text-[#E8C56E]" />
              <span>System Alerts</span>
            </h2>
            <NavLink to="/admin/audit-logs" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-white/85 hover:text-white">
              View All <ArrowRight size={12} />
            </NavLink>
          </div>

          <div className="divide-y divide-[#F2EFE8]">
            {alerts.map((al) => {
              const tone = al.severity === 'Error' ? 'danger' : al.severity === 'Warning' ? 'warning' : 'info';
              return (
                <div
                  key={al.id}
                  className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-[12.5px] ${
                    al.acknowledged ? 'opacity-55' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                        al.severity === 'Error'
                          ? 'bg-[#C1493B]'
                          : al.severity === 'Warning'
                            ? 'bg-[#CFA03A]'
                            : 'bg-[#3A729C]'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-[#172B3A]">{al.message}</p>
                      <p className="text-[11px] text-[#7D878D]">{al.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={al.severity} tone={tone} dot={false} />
                    {!al.acknowledged && (
                      <button
                        type="button"
                        onClick={() => acknowledgeAlert(al.id)}
                        className="rounded border border-[#DCD7CB] px-2 py-0.5 text-[10.5px] font-semibold text-[#4C555C] hover:border-[#172B3A] hover:text-[#172B3A] cursor-pointer"
                      >
                        Ack
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* Security Activity */}
        <article className="overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between bg-[#172B3A] px-5 py-3.5 text-white">
            <h2 className="flex items-center gap-2 font-editorial text-[17.5px]">
              <ShieldCheck size={16} />
              <span>Security Activity</span>
            </h2>
            <NavLink to="/admin/audit-logs" className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-white/85 hover:text-white">
              View All <ArrowRight size={12} />
            </NavLink>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-[12px]">
              <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[10.5px] font-semibold text-[#5C676E]">
                <tr>
                  <th className="px-4 py-2.5">Time</th>
                  <th className="px-3 py-2.5">Activity</th>
                  <th className="px-4 py-2.5">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {securityActivity.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF8F3]">
                    <td className="px-4 py-3 whitespace-nowrap text-[#5C676E]">{item.time}</td>
                    <td className="px-3 py-3 font-semibold text-[#172B3A] whitespace-nowrap">{item.activity}</td>
                    <td className="px-4 py-3 text-[#2C3A42]">
                      <span className="inline-flex items-center gap-1.5">
                        {item.tone === 'success' && <CheckCircle2 size={13} className="text-[#2F7558]" />}
                        {item.tone === 'info' && <Info size={13} className="text-[#356D94]" />}
                        {item.tone === 'error' && <XCircle size={13} className="text-[#B54B3E]" />}
                        {item.tone === 'neutral' && <LogOut size={13} className="text-[#5C676E]" />}
                        <span>{item.details}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      {/* Modals */}
      <ConfirmModal
        open={passwordModalOpen}
        title="Change Super Admin Password"
        description="Update the Super Admin credentials. This change is logged in Audit Logs and Security Activity."
        confirmLabel="Update Password"
        confirmTone="navy"
        onConfirm={() => {
          if (!newPass || newPass !== confirmPass) {
            pushToast('Password Mismatch', 'New password and confirmation must match.', 'error');
            return;
          }
          recordPasswordChange();
          setPasswordModalOpen(false);
        }}
        onCancel={() => setPasswordModalOpen(false)}
      >
        <div className="space-y-2.5">
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            placeholder="New password"
            className="w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px]"
          />
          <input
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            placeholder="Confirm new password"
            className="w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px]"
          />
        </div>
      </ConfirmModal>

      <ConfirmModal
        open={logoutOthersOpen}
        title="Logout Other Sessions?"
        description="Terminate all secondary browser sessions for the Super Admin account?"
        confirmLabel="Confirm"
        confirmTone="navy"
        onConfirm={() => {
          logoutOtherSessions();
          setLogoutOthersOpen(false);
        }}
        onCancel={() => setLogoutOthersOpen(false)}
      />

      <ConfirmModal
        open={secureLogoutOpen}
        title="Secure Logout?"
        description="End your current Super Admin session and return to the Psychology101 home page?"
        confirmLabel="Secure Logout"
        confirmTone="danger"
        onConfirm={() => {
          setSecureLogoutOpen(false);
          navigate('/');
        }}
        onCancel={() => setSecureLogoutOpen(false)}
      />
    </div>
  );
};
