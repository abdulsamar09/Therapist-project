import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart2,
  Bot,
  Calendar,
  CheckCircle2,
  Clock3,
  MessageSquare,
  Mic,
  Save,
  Settings,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { DualLineChart, Sparkline } from '../components/AdminCharts';
import {
  AdminKpiCard,
  AdminPageHeader,
  ConfirmModal,
  StatusBadge,
  ToggleSwitch,
} from '../components/AdminUI';

export const AdminAIPracticePage: React.FC = () => {
  const { settings, toggleAiService, updateSettings } = useAdmin();
  const [dateRange, setDateRange] = useState('Last 30 Days');

  const [aiModel, setAiModel] = useState(settings.aiModel);
  const [chatMode, setChatMode] = useState(settings.chatServiceMode);
  const [voiceMode, setVoiceMode] = useState(settings.voiceServiceMode);
  const [monthlyLimit, setMonthlyLimit] = useState(String(settings.monthlyUsageLimit));

  const [confirmTarget, setConfirmTarget] = useState<{
    service: 'chat' | 'voice' | 'all';
    nextEnabled: boolean;
  } | null>(null);

  const handleSaveConfig = () => {
    const parsedLimit = Math.max(100, Number(monthlyLimit) || 5000);
    updateSettings(
      {
        aiModel,
        chatServiceMode: chatMode,
        voiceServiceMode: voiceMode,
        monthlyUsageLimit: parsedLimit,
      },
      'AI Configuration Updated',
      `${settings.aiModel} · ${settings.monthlyUsageLimit} min/mo`,
      `${aiModel} · ${parsedLimit} min/mo`,
      'AI Service',
    );
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="AI Practice Management"
        subtitle="Monitor Chat and Voice services and review operational activity. No private transcripts or recordings are stored."
        actions={
          <label className="inline-flex items-center gap-2 rounded-lg border border-[#E2DDD1] bg-white px-3 py-2 text-[12.5px] font-medium text-[#172B3A]">
            <Calendar size={14} className="text-[#5D686F]" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              aria-label="Date range"
              className="bg-transparent outline-none cursor-pointer"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </label>
        }
      />

      {/* Row 1: 6 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-3 2xl:grid-cols-6">
        <AdminKpiCard compact label="Total AI Sessions" value="28,760" delta="+14.2%" icon={Bot} sparkValues={[30, 42, 36, 39, 52, 46, 58, 64, 70]} />
        <AdminKpiCard compact label="Chat Sessions" value="19,240" delta="+12.6%" icon={MessageSquare} iconTone="navy" sparkValues={[28, 36, 32, 44, 41, 53, 49, 60, 66]} />
        <AdminKpiCard compact label="Voice Sessions" value="9,520" delta="+17.3%" icon={Mic} sparkValues={[18, 26, 22, 34, 38, 33, 49, 54, 68]} />
        <AdminKpiCard compact label="Average Session Duration" value="12.4 min" delta="+8.1%" icon={Clock3} iconTone="amber" sparkValues={[36, 33, 41, 38, 45, 42, 48, 46, 54]} />
        <AdminKpiCard compact label="Active Sessions" value="1,240" delta="+6.7%" icon={Activity} sparkValues={[24, 38, 30, 44, 36, 50, 42, 54, 58]} />
        <AdminKpiCard compact label="Failed Sessions" value="124" delta="-2.1%" deltaPositive={false} icon={AlertTriangle} iconTone="red" sparkValues={[54, 48, 52, 42, 45, 36, 39, 31, 26]} />
      </section>

      {/* Row 2: AI Chat Service & AI Voice Service Operational Cards */}
      <section className="grid gap-4 lg:grid-cols-2">
        {/* AI Chat Service */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3.5">
            <h2 className="flex items-center gap-2 font-editorial text-[20px] text-[#172B3A]">
              <MessageSquare size={18} />
              <span>AI Chat Service</span>
            </h2>
            <StatusBadge
              status={settings.aiChatEnabled ? 'Operational' : 'Disabled'}
              tone={settings.aiChatEnabled ? 'success' : 'danger'}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[auto_1fr_1fr_1fr] sm:items-center sm:divide-x sm:divide-[#EFECE4]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F1E9] text-[#172B3A]">
              <MessageSquare size={26} />
            </div>
            <div className="sm:pl-4">
              <p className="text-[11.5px] text-[#5D686F]">Service Availability</p>
              <p className="mt-0.5 font-editorial text-[24px] leading-tight text-[#172B3A]">99.8%</p>
              <p className="text-[11px] font-semibold text-[#2F7558]">↑ +0.1%</p>
            </div>
            <div className="sm:pl-4">
              <p className="text-[11.5px] text-[#5D686F]">Current Status</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#172B3A]">
                <span className={`h-2 w-2 rounded-full ${settings.aiChatEnabled ? 'bg-[#368060]' : 'bg-[#B0453A]'}`} />
                {settings.aiChatEnabled ? 'Online' : 'Paused'}
              </p>
              <p className="mt-0.5 text-[11px] text-[#7D878D]">Since 24 min ago</p>
            </div>
            <div className="sm:pl-4">
              <p className="text-[11.5px] text-[#5D686F]">Total Sessions</p>
              <p className="mt-0.5 text-[17px] font-bold text-[#172B3A]">19,240</p>
              <p className="mt-0.5 text-[11px] text-[#5D686F]">Error Rate: <strong className="text-[#172B3A]">0.2%</strong></p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmTarget({ service: 'chat', nextEnabled: !settings.aiChatEnabled })}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-4 py-2.5 text-[12.5px] font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
          >
            <Settings size={14} />
            <span>{settings.aiChatEnabled ? 'Disable / Configure Chat Service' : 'Re-enable Chat Service'}</span>
            <ArrowRight size={13} />
          </button>
        </article>

        {/* AI Voice Service */}
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3.5">
            <h2 className="flex items-center gap-2 font-editorial text-[20px] text-[#172B3A]">
              <Mic size={18} />
              <span>AI Voice Service</span>
            </h2>
            <StatusBadge
              status={settings.aiVoiceEnabled ? 'Operational' : 'Disabled'}
              tone={settings.aiVoiceEnabled ? 'success' : 'danger'}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[auto_1fr_1fr_1fr] sm:items-center sm:divide-x sm:divide-[#EFECE4]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F1E9] text-[#172B3A]">
              <Mic size={26} />
            </div>
            <div className="sm:pl-4">
              <p className="text-[11.5px] text-[#5D686F]">Service Availability</p>
              <p className="mt-0.5 font-editorial text-[24px] leading-tight text-[#172B3A]">99.7%</p>
              <p className="text-[11px] font-semibold text-[#2F7558]">↑ +0.2%</p>
            </div>
            <div className="sm:pl-4">
              <p className="text-[11.5px] text-[#5D686F]">Current Status</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#172B3A]">
                <span className={`h-2 w-2 rounded-full ${settings.aiVoiceEnabled ? 'bg-[#368060]' : 'bg-[#B0453A]'}`} />
                {settings.aiVoiceEnabled ? 'Online' : 'Paused'}
              </p>
              <p className="mt-0.5 text-[11px] text-[#7D878D]">Since 12 min ago</p>
            </div>
            <div className="sm:pl-4">
              <p className="text-[11.5px] text-[#5D686F]">Total Sessions</p>
              <p className="mt-0.5 text-[17px] font-bold text-[#172B3A]">9,520</p>
              <p className="mt-0.5 text-[11px] text-[#5D686F]">Connection Health: <strong className="text-[#172B3A]">99.5%</strong></p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmTarget({ service: 'voice', nextEnabled: !settings.aiVoiceEnabled })}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-4 py-2.5 text-[12.5px] font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
          >
            <Settings size={14} />
            <span>{settings.aiVoiceEnabled ? 'Disable / Configure Voice Service' : 'Re-enable Voice Service'}</span>
            <ArrowRight size={13} />
          </button>
        </article>
      </section>

      {/* Row 3: Usage Analytics Chart + 3 Mini Trend Cards */}
      <section className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <article className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
              <BarChart2 size={17} />
              <span>Usage Analytics</span>
            </h2>
            <div className="flex items-center gap-4 text-[11.5px] font-medium text-[#5C676E]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#172B3A]" /> Chat
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3E7D60]" /> Voice
              </span>
            </div>
          </div>
          <DualLineChart
            labels={['Nov 23', 'Nov 30', 'Dec 07', 'Dec 14', 'Dec 21']}
            seriesA={[5200, 8800, 10800, 12100, 14100]}
            seriesB={[2900, 5600, 6900, 8100, 9600]}
            yTicks={['15K', '10K', '5K', '0']}
            maxVal={15000}
          />
        </article>

        <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-3">
          {[
            { label: 'Daily AI Sessions', value: '≈1,020', delta: '+11.3%', icon: Calendar, spark: [12, 18, 16, 24, 28, 34, 42] },
            { label: 'Average Session Duration', value: '12.4 min', delta: '+8.1%', icon: Clock3, spark: [18, 21, 20, 24, 27, 29, 34] },
            { label: 'Session Completion Rate', value: '98.6%', delta: '+0.4%', icon: CheckCircle2, spark: [26, 28, 27, 30, 32, 34, 38] },
          ].map(({ label, value, delta, icon: Icon, spark }) => (
            <article
              key={label}
              className="flex flex-col justify-between rounded-xl border border-[#E7E4DC] bg-white p-4 shadow-[0_2px_10px_rgba(23,43,58,0.03)]"
            >
              <div>
                <Icon size={17} className="text-[#2F6E56]" />
                <p className="mt-2.5 text-[12px] font-medium text-[#5D686F]">{label}</p>
                <p className="mt-1 font-editorial text-[24px] leading-tight text-[#172B3A]">{value}</p>
                <p className="mt-1 text-[11px] font-semibold text-[#2F7558]">↑ {delta}</p>
              </div>
              <Sparkline values={spark} className="mt-3 h-8 w-full" />
            </article>
          ))}
        </div>
      </section>

      {/* Row 4: AI Configuration Panel */}
      <section className="rounded-xl border border-[#E7E4DC] bg-white p-5 shadow-[0_2px_10px_rgba(23,43,58,0.03)]">
        <h2 className="mb-4 flex items-center gap-2 font-editorial text-[19px] text-[#172B3A]">
          <Settings size={17} />
          <span>AI Configuration</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <label className="text-[12px] font-semibold text-[#172B3A]">
            AI Model Configuration
            <select
              value={aiModel}
              onChange={(e) => setAiModel(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2.5 text-[13px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
            >
              <option>GPT-5 (Latest)</option>
              <option>GPT-4o (Stable)</option>
              <option>Claude 3.7 Sonnet</option>
            </select>
          </label>

          <label className="text-[12px] font-semibold text-[#172B3A]">
            Chat Service Configuration
            <select
              value={chatMode}
              onChange={(e) => setChatMode(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2.5 text-[13px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
            >
              <option>Balanced Mode</option>
              <option>Reflective Educational Mode</option>
              <option>Concise Guidance Mode</option>
            </select>
          </label>

          <label className="text-[12px] font-semibold text-[#172B3A]">
            Voice Service Configuration
            <select
              value={voiceMode}
              onChange={(e) => setVoiceMode(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2.5 text-[13px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
            >
              <option>Natural Voice (Premium)</option>
              <option>Calm Studio Voice</option>
              <option>Low-Latency Voice</option>
            </select>
          </label>

          <label className="text-[12px] font-semibold text-[#172B3A]">
            Usage Limits (min / month)
            <input
              type="number"
              min={100}
              value={monthlyLimit}
              onChange={(e) => setMonthlyLimit(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-[#FAF9F6] px-3 py-2.5 text-[13px] font-normal outline-none focus:border-[#172B3A] focus:bg-white"
            />
          </label>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[#172B3A]">Service Availability</span>
              <ToggleSwitch
                size="sm"
                checked={settings.aiServiceEnabled}
                onChange={(next) => setConfirmTarget({ service: 'all', nextEnabled: next })}
                label="Toggle AI Service Availability"
              />
            </div>
            <button
              type="button"
              onClick={handleSaveConfig}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#172B3A] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#233D51] cursor-pointer"
            >
              <Save size={14} />
              <span>Save Configuration</span>
            </button>
          </div>
        </div>
      </section>

      {/* Change Service Availability Confirmation Modal (Matches Mockup) */}
      <ConfirmModal
        open={Boolean(confirmTarget)}
        title="Change Service Availability?"
        description={
          confirmTarget
            ? `Are you sure you want to ${confirmTarget.nextEnabled ? 'enable' : 'disable'} the ${
                confirmTarget.service === 'chat'
                  ? 'AI Chat Service'
                  : confirmTarget.service === 'voice'
                    ? 'AI Voice Service'
                    : 'AI Practice Services'
              }? ${
                confirmTarget.nextEnabled
                  ? 'Users will immediately be able to start new sessions.'
                  : 'Users will not be able to start new sessions until this service is re-enabled.'
              }`
            : ''
        }
        confirmLabel="Confirm"
        confirmTone={confirmTarget?.nextEnabled ? 'sage' : 'navy'}
        onConfirm={() => {
          if (confirmTarget) {
            toggleAiService(confirmTarget.service, confirmTarget.nextEnabled);
          }
          setConfirmTarget(null);
        }}
        onCancel={() => setConfirmTarget(null)}
      />
    </div>
  );
};
