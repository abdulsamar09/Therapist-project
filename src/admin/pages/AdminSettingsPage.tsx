import React, { useState } from 'react';
import {
  Cpu,
  CreditCard,
  Edit3,
  Eye,
  EyeOff,
  Gift,
  Info,
  Lock,
  LogOut,
  Mail,
  Save,
  Send,
  Settings,
  ShieldCheck,
  Upload,
  UserRound,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import {
  AdminBrandMark,
  AdminPageHeader,
  ConfirmModal,
  StatusBadge,
  ToggleSwitch,
} from '../components/AdminUI';

type SettingsTab = 'All' | 'General' | 'Free Demo' | 'AI Configuration' | 'Stripe Payments' | 'Email Settings' | 'Security' | 'Admin Account';

export const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings, toggleAiService, logoutOtherSessions, recordPasswordChange, pushToast } = useAdmin();
  const [activeTab, setActiveTab] = useState<SettingsTab>('All');

  // Local controlled form drafts
  const [platformName, setPlatformName] = useState(settings.platformName);
  const [websiteUrl, setWebsiteUrl] = useState(settings.websiteUrl);
  const [supportEmail, setSupportEmail] = useState(settings.supportEmail);
  const [currency, setCurrency] = useState(settings.defaultCurrency);

  const [demoMinutes, setDemoMinutes] = useState(String(settings.freeDemoMinutes));
  const [enableDemo, setEnableDemo] = useState(settings.enableFreeDemo);
  const [demoRules, setDemoRules] = useState(settings.demoEligibilityRules);

  const [aiModel, setAiModel] = useState(settings.aiModel);
  const [chatMode, setChatMode] = useState(settings.chatServiceMode);
  const [voiceMode, setVoiceMode] = useState(settings.voiceServiceMode);
  const [usageLimit, setUsageLimit] = useState(String(settings.monthlyUsageLimit));

  const [stripeEnv, setStripeEnv] = useState<'Test' | 'Live'>(settings.stripeEnvironment);

  const [smtpHost, setSmtpHost] = useState(settings.smtpHost);
  const [smtpPort, setSmtpPort] = useState(settings.smtpPort);
  const [senderEmail, setSenderEmail] = useState(settings.senderEmail);
  const [showSmtpPass, setShowSmtpPass] = useState(false);
  const [smtpTestStatus, setSmtpTestStatus] = useState<'idle' | 'ok'>('idle');

  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [autoLogout, setAutoLogout] = useState(settings.autoLogout30Min);
  const [loginProt, setLoginProt] = useState(settings.loginProtection);

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [adminEmailDraft, setAdminEmailDraft] = useState(settings.adminEmail);

  const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
    { id: 'All', label: 'General', icon: Settings },
    { id: 'Free Demo', label: 'Free Demo', icon: Gift },
    { id: 'AI Configuration', label: 'AI Configuration', icon: Cpu },
    { id: 'Stripe Payments', label: 'Stripe Payments', icon: CreditCard },
    { id: 'Email Settings', label: 'Email Settings', icon: Mail },
    { id: 'Security', label: 'Security', icon: ShieldCheck },
    { id: 'Admin Account', label: 'Admin Account', icon: UserRound },
  ];

  const showSection = (tab: SettingsTab) => activeTab === 'All' || activeTab === tab;

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Platform Settings"
        subtitle="Manage core platform configuration, security and integrations."
      />

      {/* Horizontal Tab Bar */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-[#E7E4DC] bg-white p-1.5 shadow-[0_2px_8px_rgba(23,43,58,0.025)]">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[12px] font-semibold transition-colors cursor-pointer ${
              activeTab === id
                ? 'bg-[#172B3A] text-white shadow-xs'
                : 'text-[#4C555C] hover:bg-[#FAF8F3] hover:text-[#172B3A]'
            }`}
          >
            <Icon size={14} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* 3x2 Configuration Grid (Matches Image 3) */}
      <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {/* 1. General Settings */}
        {showSection('General') && (
          <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="space-y-3.5">
              <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
                <Settings size={16} /> General Settings
              </h2>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Platform Name</span>
                <input value={platformName} onChange={(e) => setPlatformName(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px] outline-none focus:border-[#172B3A]" />
              </label>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Website URL</span>
                <input value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px] outline-none focus:border-[#172B3A]" />
              </label>
              <div className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Brand Logo</span>
                <div className="flex items-center gap-2.5">
                  <AdminBrandMark className="h-9 w-9 shrink-0" />
                  <button
                    type="button"
                    onClick={() => pushToast('Logo Upload (Preview)', 'Connect media storage API to upload a new brand logo.', 'info')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-1.5 text-[11.5px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
                  >
                    <Upload size={12} /> Change Logo
                  </button>
                </div>
              </div>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Support Email</span>
                <input value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px] outline-none focus:border-[#172B3A]" />
              </label>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Default Currency</span>
                <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="rounded-lg border border-[#DCD7CB] bg-white px-3 py-1.5 text-[12.5px] outline-none">
                  <option>USD – US Dollar</option>
                </select>
              </label>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings(
                  { platformName, websiteUrl, supportEmail, defaultCurrency: currency },
                  'General Settings Updated',
                  settings.supportEmail,
                  `${platformName} · ${supportEmail}`,
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Save size={14} /> Save Settings
            </button>
          </article>
        )}

        {/* 2. Free Demo Settings */}
        {showSection('Free Demo') && (
          <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
                <Gift size={16} /> Free Demo Settings
              </h2>
              <label className="grid grid-cols-[135px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Free Demo Minutes</span>
                <input type="number" min={0} max={120} value={demoMinutes} onChange={(e) => setDemoMinutes(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px] outline-none focus:border-[#172B3A]" />
              </label>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#5C676E]">Enable Free Demo</span>
                <ToggleSwitch checked={enableDemo} onChange={setEnableDemo} label="Enable Free Demo" />
              </div>
              <label className="block text-[12px]">
                <span className="font-medium text-[#5C676E]">Demo Eligibility Rules</span>
                <textarea rows={3} value={demoRules} onChange={(e) => setDemoRules(e.target.value)} className="mt-1.5 w-full resize-none rounded-lg border border-[#DCD7CB] p-2.5 text-[12.5px] outline-none focus:border-[#172B3A]" />
              </label>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings(
                  { freeDemoMinutes: Number(demoMinutes) || 30, enableFreeDemo: enableDemo, demoEligibilityRules: demoRules },
                  'Free Demo Settings Updated',
                  `${settings.freeDemoMinutes} min (${settings.enableFreeDemo ? 'On' : 'Off'})`,
                  `${demoMinutes} min (${enableDemo ? 'On' : 'Off'})`,
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Save size={14} /> Save Settings
            </button>
          </article>
        )}

        {/* 3. AI Configuration */}
        {showSection('AI Configuration') && (
          <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="space-y-3.5">
              <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
                <Cpu size={16} /> AI Configuration
              </h2>
              <label className="grid grid-cols-[125px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">AI Model</span>
                <select value={aiModel} onChange={(e) => setAiModel(e.target.value)} className="rounded-lg border border-[#DCD7CB] bg-white px-3 py-1.5 text-[12.5px]">
                  <option>GPT-5 (Latest)</option>
                  <option>GPT-4o (Stable)</option>
                </select>
              </label>
              <label className="grid grid-cols-[125px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Chat Service</span>
                <select value={chatMode} onChange={(e) => setChatMode(e.target.value)} className="rounded-lg border border-[#DCD7CB] bg-white px-3 py-1.5 text-[12.5px]">
                  <option>Balanced Mode</option>
                  <option>Reflective Educational Mode</option>
                </select>
              </label>
              <label className="grid grid-cols-[125px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Voice Service</span>
                <select value={voiceMode} onChange={(e) => setVoiceMode(e.target.value)} className="rounded-lg border border-[#DCD7CB] bg-white px-3 py-1.5 text-[12.5px]">
                  <option>Natural Voice (Premium)</option>
                  <option>Calm Studio Voice</option>
                </select>
              </label>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#5C676E]">Service Availability</span>
                <div className="flex items-center gap-2">
                  <ToggleSwitch checked={settings.aiServiceEnabled} onChange={(v) => toggleAiService('all', v)} label="AI Service Availability" />
                  <span className="text-[11.5px] font-semibold text-[#172B3A]">{settings.aiServiceEnabled ? 'Enabled' : 'Paused'}</span>
                </div>
              </div>
              <label className="grid grid-cols-[125px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Usage Limits</span>
                <input type="number" value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
              </label>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings(
                  { aiModel, chatServiceMode: chatMode, voiceServiceMode: voiceMode, monthlyUsageLimit: Number(usageLimit) || 5000 },
                  'AI Configuration Saved',
                  settings.aiModel,
                  `${aiModel} · ${usageLimit} min/mo`,
                  'AI Service',
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Save size={14} /> Save Settings
            </button>
          </article>
        )}

        {/* 4. Stripe Payment Settings (Secrets Strictly Masked) */}
        {showSection('Stripe Payments') && (
          <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="space-y-3.5">
              <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
                <CreditCard size={16} /> Stripe Payment Settings
              </h2>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#5C676E]">Stripe Connection Status</span>
                <StatusBadge status={settings.stripeConnected ? 'Connected' : 'Disconnected'} tone="success" />
              </div>
              <div className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Publishable Key</span>
                <input readOnly value="pk_live_••••••••••••••••" className="rounded-lg border border-[#E5E1D7] bg-[#FAF9F6] px-3 py-1.5 font-mono text-[11.5px] text-[#5C676E]" />
              </div>
              <div className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Secret Key</span>
                <input readOnly value="Server-side secret (never exposed)" className="rounded-lg border border-[#E5E1D7] bg-[#FAF9F6] px-3 py-1.5 text-[11px] italic text-[#68747C]" />
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#5C676E]">Webhook Configuration</span>
                <StatusBadge status="Configured" tone="success" />
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#5C676E]">Environment</span>
                <div className="inline-flex overflow-hidden rounded-lg border border-[#DCD7CB]">
                  {(['Test', 'Live'] as const).map((env) => (
                    <button
                      key={env}
                      type="button"
                      onClick={() => setStripeEnv(env)}
                      className={`px-3.5 py-1 text-[11.5px] font-semibold cursor-pointer ${
                        stripeEnv === env ? 'bg-[#172B3A] text-white' : 'bg-white text-[#4C555C]'
                      }`}
                    >
                      {env}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings(
                  { stripeEnvironment: stripeEnv },
                  'Stripe Settings Updated',
                  `${settings.stripeEnvironment} Mode`,
                  `${stripeEnv} Mode`,
                  'Payments',
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Save size={14} /> Save Settings
            </button>
          </article>
        )}

        {/* 5. Email Settings */}
        {showSection('Email Settings') && (
          <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="space-y-3.5">
              <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
                <Mail size={16} /> Email Settings
              </h2>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">SMTP Host</span>
                <input value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
              </label>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">SMTP Port</span>
                <input value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
              </label>
              <label className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">Sender Email</span>
                <input value={senderEmail} onChange={(e) => setSenderEmail(e.target.value)} className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
              </label>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-[#5C676E]">SMTP Status</span>
                <StatusBadge status="Connected" tone="success" />
              </div>
              <div className="grid grid-cols-[115px_1fr] items-center gap-2 text-[12px]">
                <span className="font-medium text-[#5C676E]">SMTP Secret</span>
                <div className="relative">
                  <input
                    readOnly
                    type={showSmtpPass ? 'text' : 'password'}
                    value="managed-on-server"
                    className="w-full rounded-lg border border-[#E5E1D7] bg-[#FAF9F6] py-1.5 pl-3 pr-9 text-[12px] text-[#5C676E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSmtpPass((v) => !v)}
                    aria-label="Toggle SMTP mask"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#68747C] cursor-pointer"
                  >
                    {showSmtpPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setSmtpTestStatus('ok');
                  pushToast('SMTP Connection Verified (Preview)', `Verified ${smtpHost}:${smtpPort}.`, 'success');
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2 text-[12px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
              >
                <Send size={13} /> {smtpTestStatus === 'ok' ? 'Connected!' : 'Test Connection'}
              </button>
              <button
                type="button"
                onClick={() =>
                  updateSettings(
                    { smtpHost, smtpPort, senderEmail },
                    'Email SMTP Settings Updated',
                    settings.senderEmail,
                    `${smtpHost}:${smtpPort} (${senderEmail})`,
                  )
                }
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#172B3A] px-3 py-2 text-[12px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
              >
                <Save size={13} /> Save
              </button>
            </div>
          </article>
        )}

        {/* 6. Security Settings */}
        {showSection('Security') && (
          <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
                <ShieldCheck size={16} /> Security Settings
              </h2>
              <div className="space-y-2 text-[12px]">
                <p className="font-semibold text-[#172B3A]">Change Admin Password</p>
                <input type="password" value={currPass} onChange={(e) => setCurrPass(e.target.value)} placeholder="Current password" className="w-full rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
                <div className="grid grid-cols-2 gap-2">
                  <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="New password" className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
                  <input type="password" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} placeholder="Confirm" className="rounded-lg border border-[#DCD7CB] px-3 py-1.5 text-[12.5px]" />
                </div>
              </div>
              <div className="space-y-1.5 pt-1 text-[12px]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={autoLogout} onChange={(e) => setAutoLogout(e.target.checked)} className="accent-[#2F6E56]" />
                  <span>Auto Logout: 30 min</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={loginProt} onChange={(e) => setLoginProt(e.target.checked)} className="accent-[#2F6E56]" />
                  <span>Login Protection: Enabled</span>
                </label>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!newPass || newPass !== confirmPass) {
                    pushToast('Password Validation', 'Enter matching new and confirm passwords.', 'error');
                    return;
                  }
                  recordPasswordChange();
                  setCurrPass('');
                  setNewPass('');
                  setConfirmPass('');
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#172B3A] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
              >
                <Lock size={13} /> Update Password
              </button>
              <button
                type="button"
                onClick={() => setLogoutModalOpen(true)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-4 py-2 text-[12px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
              >
                <LogOut size={13} /> Logout Other Sessions
              </button>
            </div>
          </article>
        )}
      </section>

      {/* Bottom: Single Super Admin Account Card */}
      {showSection('Admin Account') && (
        <section className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="mb-4 flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
            <UserRound size={17} /> Admin Account
          </h2>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#172B3A] font-editorial text-[16px] text-[#E8DFC8]">
                  SA
                </span>
                <div>
                  <p className="font-semibold text-[#172B3A]">{settings.adminName}</p>
                  <p className="text-[11.5px] text-[#5C676E]">Administrator</p>
                  <div className="mt-1">
                    <StatusBadge status="Active" tone="success" />
                  </div>
                </div>
              </div>

              <div className="border-l border-[#EFECE4] pl-5 text-[12.5px]">
                <p className="text-[#5C676E]">Admin Email</p>
                <p className="font-semibold text-[#172B3A]">{settings.adminEmail}</p>
              </div>

              <div className="border-l border-[#EFECE4] pl-5 text-[12.5px]">
                <p className="text-[#5C676E]">Last Login</p>
                <p className="font-semibold text-[#172B3A]">{settings.lastLogin}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setAdminEmailDraft(settings.adminEmail);
                setAccountModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Edit3 size={14} /> Update Account Details
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#D4E3D7] bg-[#EFF6F0] px-4 py-2.5 text-[12px] text-[#285A43]">
            <Info size={15} className="shrink-0" />
            <span>Note: There is only one Super Admin account. Please keep your credentials secure.</span>
          </div>
        </section>
      )}

      <ConfirmModal
        open={logoutModalOpen}
        title="Logout All Other Sessions?"
        description="This will immediately sign out any other active devices signed into the Super Admin account."
        confirmLabel="Logout Sessions"
        confirmTone="navy"
        onConfirm={() => {
          logoutOtherSessions();
          setLogoutModalOpen(false);
        }}
        onCancel={() => setLogoutModalOpen(false)}
      />

      <ConfirmModal
        open={accountModalOpen}
        title="Update Super Admin Email"
        description="Update the primary email associated with the single Super Admin account."
        confirmLabel="Save Email"
        confirmTone="navy"
        onConfirm={() => {
          if (!adminEmailDraft.trim()) return;
          updateSettings(
            { adminEmail: adminEmailDraft.trim() },
            'Admin Account Updated',
            settings.adminEmail,
            adminEmailDraft.trim(),
            'Security',
          );
          setAccountModalOpen(false);
        }}
        onCancel={() => setAccountModalOpen(false)}
      >
        <input
          type="email"
          value={adminEmailDraft}
          onChange={(e) => setAdminEmailDraft(e.target.value)}
          className="w-full rounded-lg border border-[#DCD7CB] px-3.5 py-2 text-[13px] outline-none focus:border-[#172B3A]"
        />
      </ConfirmModal>
    </div>
  );
};
