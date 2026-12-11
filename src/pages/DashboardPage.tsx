import React from 'react';
import { AlertCircle, ArrowRight, Play } from 'lucide-react';
import { MOCK_DASHBOARD_DATA } from '../data/siteContent';
import { DashboardCard } from '../components/dashboard/DashboardCard';
import { Button } from '../components/ui/Button';
import { ContentSection } from '../components/ui/ContentSection';

export const DashboardPage: React.FC = () => {
  return (
    <ContentSection tone="cream" width="default" className="py-12 sm:py-16">
      {/* Header Row */}
      <div className="mb-10 flex flex-col gap-6 border-b border-[#E7E6E1] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-block rounded-sm border border-[#B99A62]/40 bg-[#B99A62]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6D3B] mb-4">
            Example Usage Display (Mock Data)
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#172B3A]">
            {MOCK_DASHBOARD_DATA.welcomeHeading}
          </h1>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-[#68747C]">
            {MOCK_DASHBOARD_DATA.welcomeSubtext}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
          <Button to="/practice-room" variant="primary" size="md">
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>Start Practice</span>
          </Button>
          <Button to="/pricing" variant="outline" size="md">
            <span>Buy More Minutes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Minutes Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <DashboardCard
          label="Minutes Remaining"
          value={MOCK_DASHBOARD_DATA.minutesRemaining}
          highlighted
          footnote="Sample remaining balance shown for UI preview."
        />
        <DashboardCard
          label="Total Purchased Minutes"
          value={MOCK_DASHBOARD_DATA.totalPurchasedMinutes}
          footnote="Example 60-minute session package."
        />
        <DashboardCard
          label="Minutes Used"
          value={MOCK_DASHBOARD_DATA.minutesUsed}
          footnote="Sample completed practice duration."
        />
      </div>

      {/* Usage Rule Notice */}
      <div className="mt-8 flex items-start gap-4 rounded-lg border border-[#E7E6E1] bg-white p-6 sm:p-7">
        <AlertCircle className="h-5 w-5 text-[#B99A62] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] mb-1.5">
            Usage Rule
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#252B30]">
            {MOCK_DASHBOARD_DATA.usageNotice}
          </p>
        </div>
      </div>
    </ContentSection>
  );
};
