import React, { useState } from 'react';
import {
  AlertCircle,
  Bell,
  Bold,
  CheckCircle2,
  Database,
  Edit3,
  Eye,
  Italic,
  Link2,
  List,
  Mail,
  Plus,
  Save,
  Send,
  Underline,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import type { EmailTemplate } from '../types';
import {
  AdminBrandMark,
  AdminKpiCard,
  AdminPageHeader,
  StatusBadge,
  ToggleSwitch,
} from '../components/AdminUI';

const PLACEHOLDERS = [
  '{{ user_name }}',
  '{{ email }}',
  '{{ package_name }}',
  '{{ minutes }}',
  '{{ platform_url }}',
];

function interpolatePreview(text: string): string {
  return text
    .replace(/\{\{\s*user_name\s*\}\}/g, 'Emily Carter')
    .replace(/\{\{\s*email\s*\}\}/g, 'emily.carter@example.com')
    .replace(/\{\{\s*package_name\s*\}\}/g, '120 Session Minutes')
    .replace(/\{\{\s*minutes\s*\}\}/g, '120')
    .replace(/\{\{\s*platform_url\s*\}\}/g, 'https://psychology101.com');
}

export const AdminEmailsPage: React.FC = () => {
  const {
    emailTemplates,
    notificationToggles,
    settings,
    saveEmailTemplate,
    updateNotificationToggle,
    pushToast,
  } = useAdmin();

  const [selectedId, setSelectedId] = useState<string | undefined>(emailTemplates[0]?.id);
  const [tplName, setTplName] = useState(emailTemplates[0]?.name ?? '');
  const [tplSubject, setTplSubject] = useState(emailTemplates[0]?.subject ?? '');
  const [tplBody, setTplBody] = useState(emailTemplates[0]?.body ?? '');
  const [tplStatus, setTplStatus] = useState<'Active' | 'Draft'>(emailTemplates[0]?.status ?? 'Active');
  const [lastSent, setLastSent] = useState('Dec 21, 2026, 10:45 AM');

  const loadTemplate = (tpl: EmailTemplate) => {
    setSelectedId(tpl.id);
    setTplName(tpl.name);
    setTplSubject(tpl.subject);
    setTplBody(tpl.body);
    setTplStatus(tpl.status);
  };

  const startNewTemplate = () => {
    setSelectedId(undefined);
    setTplName('New Automated Email');
    setTplSubject('Update from Psychology101');
    setTplBody('Hello {{ user_name }},\n\nWrite your automated email content here.');
    setTplStatus('Active');
  };

  const insertPlaceholder = (token: string) => {
    setTplBody((prev) => `${prev}${prev.endsWith(' ') || prev.endsWith('\n') || !prev ? '' : ' '}${token}`);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplName.trim() || !tplSubject.trim()) {
      pushToast('Validation Error', 'Template name and subject are required.', 'error');
      return;
    }
    saveEmailTemplate({
      id: selectedId,
      name: tplName.trim(),
      subject: tplSubject.trim(),
      body: tplBody,
      status: tplStatus,
    });
  };

  const handleSendTest = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastSent(`Dec 28, 2026, ${now}`);
    pushToast('Test Email Simulated', `Preview email "${tplSubject}" queued to ${settings.adminEmail}.`, 'info');
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Email & Notifications"
        subtitle="Manage automated platform emails and user notifications."
      />

      {/* Row 1: 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <AdminKpiCard label="Total Emails Sent" value="48,320" delta="+12.5%" icon={Mail} iconTone="navy" sparkValues={[28, 38, 32, 46, 42, 56, 51, 63, 70]} />
        <AdminKpiCard label="Successfully Delivered" value="46,732" delta="+14.1%" icon={CheckCircle2} sparkValues={[26, 34, 30, 44, 41, 52, 49, 60, 68]} />
        <AdminKpiCard label="Failed Emails" value="1,588" delta="-2.3%" deltaPositive={false} icon={AlertCircle} iconTone="red" sparkValues={[54, 49, 52, 43, 46, 37, 40, 32, 27]} />
        <AdminKpiCard label="Pending Notifications" value="320" delta="+6.7%" icon={Bell} iconTone="amber" sparkValues={[24, 32, 26, 38, 33, 44, 39, 48, 52]} />
      </section>

      {/* Row 2: Email Templates Table (Left) | Template Editor (Right) */}
      <section className="grid gap-5 xl:grid-cols-[1.08fr_1fr]">
        {/* Templates List */}
        <article className="flex flex-col overflow-hidden rounded-xl border border-[#E7E4DC] bg-white shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] px-5 py-3.5">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <Mail size={16} />
              <span>Email Templates</span>
            </h2>
            <button
              type="button"
              onClick={startNewTemplate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B3A] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Plus size={13} /> Add Template
            </button>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full min-w-[540px] text-left text-[12px]">
              <thead className="border-b border-[#EFECE4] bg-[#FAF8F3] text-[10.5px] font-semibold text-[#5C676E]">
                <tr>
                  <th className="px-4 py-2.5">Template Name</th>
                  <th className="px-3 py-2.5">Email Subject</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5">Last Updated</th>
                  <th className="px-4 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE8]">
                {emailTemplates.map((tpl) => {
                  const active = selectedId === tpl.id;
                  return (
                    <tr
                      key={tpl.id}
                      onClick={() => loadTemplate(tpl)}
                      className={`cursor-pointer transition-colors ${active ? 'bg-[#EEF4EE]/75' : 'hover:bg-[#FAF8F3]'}`}
                    >
                      <td className="px-4 py-3 font-semibold text-[#172B3A] whitespace-nowrap">{tpl.name}</td>
                      <td className="px-3 py-3 text-[#5C676E] truncate max-w-[180px]">{tpl.subject}</td>
                      <td className="px-3 py-3">
                        <StatusBadge status={tpl.status} tone={tpl.status === 'Active' ? 'success' : 'neutral'} />
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-[#5C676E]">{tpl.lastUpdated}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            loadTemplate(tpl);
                          }}
                          className="inline-flex items-center gap-1 rounded border border-[#DCD7CB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#172B3A] hover:border-[#172B3A] cursor-pointer"
                        >
                          <Edit3 size={11} /> Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#EFECE4] bg-[#FAF8F3] px-4 py-2.5 text-[11.5px] text-[#5C676E]">
            Showing 1 to {emailTemplates.length} of {emailTemplates.length} templates
          </div>
        </article>

        {/* Template Editor */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="mb-4 flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
            <Edit3 size={16} />
            <span>Template Editor</span>
          </h2>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="block text-[12px] font-semibold text-[#172B3A]">
                Template Name
                <input
                  type="text"
                  value={tplName}
                  onChange={(e) => setTplName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#DCD7CB] px-3 py-2 text-[12.5px] font-normal outline-none focus:border-[#172B3A]"
                />
              </label>
              <label className="block text-[12px] font-semibold text-[#172B3A]">
                Email Subject
                <input
                  type="text"
                  value={tplSubject}
                  onChange={(e) => setTplSubject(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#DCD7CB] px-3 py-2 text-[12.5px] font-normal outline-none focus:border-[#172B3A]"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-[1fr_145px]">
              <div>
                <span className="block text-[12px] font-semibold text-[#172B3A]">Email Body</span>
                <div className="mt-1 overflow-hidden rounded-lg border border-[#DCD7CB]">
                  <div className="flex items-center gap-1 border-b border-[#EFECE4] bg-[#FAF8F3] px-2.5 py-1.5 text-[#5C676E]">
                    {[Bold, Italic, Underline, List, Link2].map((Icon, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => pushToast('Formatting', 'Rich text markers apply on live backend renderer.', 'info')}
                        className="rounded p-1 hover:bg-[#EAE6DC] hover:text-[#172B3A] cursor-pointer"
                        aria-label="Format text"
                      >
                        <Icon size={13} />
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={6}
                    value={tplBody}
                    onChange={(e) => setTplBody(e.target.value)}
                    className="w-full resize-none bg-white p-3 text-[12.5px] leading-relaxed text-[#172B3A] outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[11.5px] font-semibold text-[#172B3A]">Available Placeholders</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5 md:flex-col">
                  {PLACEHOLDERS.map((token) => (
                    <button
                      key={token}
                      type="button"
                      onClick={() => insertPlaceholder(token)}
                      className="rounded-md border border-[#E5DEC9] bg-[#FAF5E7] px-2.5 py-1 text-left font-mono text-[10.5px] text-[#5F4C24] hover:border-[#C9A86A] cursor-pointer"
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B3A] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
              >
                <Save size={14} /> Save Template
              </button>
            </div>
          </form>
        </article>
      </section>

      {/* Row 3: Notification Settings | Email Service | Live Email Preview */}
      <section className="grid gap-4 lg:grid-cols-3">
        {/* Notification Settings */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="mb-3.5 flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
            <Bell size={16} />
            <span>Notification Settings</span>
          </h2>
          <div className="divide-y divide-[#F2EFE8]">
            {(
              [
                ['welcomeEmail', 'Enable Welcome Email', 'Send welcome email to new users.'],
                ['purchaseConfirmation', 'Enable Purchase Confirmation', 'Send confirmation after Stripe purchase.'],
                ['paymentFailure', 'Enable Payment Failure Email', 'Notify users about failed payments.'],
                ['lowMinutesAlert', 'Enable Low Minutes Notification', 'Alert users when balance drops below 15 min.'],
                ['accountStatus', 'Enable Account Notifications', 'Notify about account status changes.'],
              ] as const
            ).map(([key, title, desc]) => (
              <div key={key} className="flex items-center justify-between gap-3 py-2.5">
                <div>
                  <p className="text-[12.5px] font-semibold text-[#172B3A]">{title}</p>
                  <p className="text-[11px] text-[#68747C]">{desc}</p>
                </div>
                <ToggleSwitch
                  size="sm"
                  checked={notificationToggles[key]}
                  onChange={(v) => updateNotificationToggle(key, v)}
                  label={title}
                />
              </div>
            ))}
          </div>
        </article>

        {/* Email Service */}
        <article className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div>
            <h2 className="mb-3.5 flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
              <Database size={16} />
              <span>Email Service</span>
            </h2>
            <dl className="divide-y divide-[#F2EFE8] text-[12.5px]">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#5C676E]">SMTP Connection Status</dt>
                <dd>
                  <StatusBadge status={settings.smtpConnected ? 'Connected' : 'Disconnected'} tone="success" />
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#5C676E]">Sender Email</dt>
                <dd className="font-medium text-[#172B3A]">{settings.senderEmail}</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#5C676E]">Last Email Sent</dt>
                <dd className="font-medium text-[#172B3A]">{lastSent}</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#5C676E]">Recent Delivery Errors</dt>
                <dd className="font-medium text-[#2F6E56]">None</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={handleSendTest}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
          >
            <Send size={14} /> Send Test Email
          </button>
        </article>

        {/* Live Email Preview */}
        <article className="flex flex-col rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <h2 className="mb-3 flex items-center gap-2 font-editorial text-[18px] text-[#172B3A]">
            <Eye size={16} />
            <span>Email Preview</span>
          </h2>

          <div className="flex flex-1 flex-col justify-between rounded-xl border border-[#E5E1D7] bg-gradient-to-b from-[#FAF8F2] to-white p-4">
            <div>
              <div className="flex items-center justify-center gap-2.5 border-b border-[#EAE5DA] pb-3">
                <AdminBrandMark className="h-8 w-8" />
                <div>
                  <p className="font-editorial text-[16px] leading-none text-[#172B3A]">Psychology101</p>
                  <p className="text-[9.5px] text-[#68747C]">Learn. Reflect. Grow.</p>
                </div>
              </div>

              <p className="mt-3 font-editorial text-[17px] text-[#172B3A]">
                {interpolatePreview(tplSubject)}
              </p>
              <p className="mt-2 whitespace-pre-line text-[12px] leading-relaxed text-[#4C555C]">
                {interpolatePreview(tplBody)}
              </p>
            </div>

            <div className="mt-4 text-center">
              <span className="inline-block rounded-lg bg-[#172B3A] px-5 py-2 text-[11.5px] font-semibold text-white">
                Start Your Session
              </span>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};
