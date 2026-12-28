import React, { useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  BarChart2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Gift,
  History as HistoryIcon,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShoppingCart,
  UserRound,
  X,
} from 'lucide-react';
import logoImg from '../assets/therapy now logo.png';
import { PracticeRoomView } from '../components/dashboard/PracticeRoomView';
import { MinutesUsageView } from '../components/dashboard/MinutesUsageView';
import { BuyMinutesView } from '../components/dashboard/BuyMinutesView';
import { PurchaseHistoryView } from '../components/dashboard/PurchaseHistoryView';
import { AccountSettingsView } from '../components/dashboard/AccountSettingsView';
import { HelpSupportView } from '../components/dashboard/HelpSupportView';
import {
  DashboardBrainEmblem,
  DemoBannerLeaves,
  PracticeRoomIllustration,
  SidebarBotanicalSilhouette,
  WelcomeBannerArtwork,
} from '../components/dashboard/DashboardArtwork';

const navItems = [
  { label: 'Overview', to: '/dashboard', icon: Home, end: true },
  { label: 'AI Practice Room', to: '/dashboard/practice', icon: MessageSquare },
  { label: 'Minutes & Usage', to: '/dashboard/usage', icon: BarChart2 },
  { label: 'Buy Minutes', to: '/dashboard/buy-minutes', icon: ShoppingCart },
  { label: 'Purchase History', to: '/dashboard/history', icon: HistoryIcon },
  { label: 'My Account', to: '/dashboard/account', icon: UserRound },
  { label: 'Help & Support', to: '/dashboard/support', icon: CircleHelp },
];

const packages = [
  {
    minutes: 60,
    title: '60 Session Minutes',
    price: '$20.00',
    rate: 'Rate: $0.33 per minute',
    featured: false,
  },
  {
    minutes: 120,
    title: '120 Session Minutes',
    price: '$30.00',
    rate: 'Rate: $0.25 per minute',
    featured: true,
    badge: 'BEST VALUE',
  },
];

function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const active = navItems.find((item) => item.to === location.pathname)?.label ?? 'Overview';

  return (
    <div className="p101-shell min-h-screen bg-[#FAF8F3] text-[#172B3A]">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-[#102330]/45 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Left Editorial Navy Sidebar */}
      <aside
        className={`p101-sidebar fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col overflow-hidden bg-[#172B3A] text-white transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        {/* Brand Block */}
        <div className="relative flex flex-col items-center px-6 pt-7 pb-6">
          <button
            className="absolute right-3 top-3 rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>

          <NavLink
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="group flex flex-col items-center text-center"
          >
            <img
              src={logoImg}
              alt="Psychology101"
              className="h-14 w-14 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="mt-2 font-editorial text-[22px] leading-none tracking-[-0.01em] text-[#FAF8F3]">
              Psychology101
            </span>
          </NavLink>
        </div>

        <div className="mx-5 h-px bg-white/10" aria-hidden="true" />

        {/* Navigation Links */}
        <nav className="relative z-10 flex-1 space-y-1.5 px-3 pt-5" aria-label="Dashboard navigation">
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3.5 rounded-lg px-4 py-2.5 text-[13.5px] font-medium transition-all duration-200 ${isActive
                  ? 'bg-[#94A58E] text-[#FAF9F6] shadow-[0_6px_18px_rgba(12,24,34,0.25)]'
                  : 'text-white/80 hover:bg-white/[0.07] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={17}
                    strokeWidth={1.9}
                    className={isActive ? 'text-white' : 'text-white/75 group-hover:text-white'}
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="pt-5">
            <NavLink
              to="/"
              className="flex items-center gap-3.5 rounded-lg px-4 py-2.5 text-[13.5px] font-medium text-white/75 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              <LogOut size={17} strokeWidth={1.85} />
              <span>Logout</span>
            </NavLink>
          </div>
        </nav>

        {/* Bottom-left botanical silhouette */}
        <div className="pointer-events-none relative h-32 w-full overflow-hidden text-[#A7B5A0]">
          <SidebarBotanicalSilhouette className="absolute -bottom-3 -left-3 h-40 w-40" />
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex min-h-screen flex-col lg:pl-[252px]">
        <header className="sticky top-0 z-30 flex h-[74px] items-center justify-between border-b border-[#E7E3D9] bg-[#FAF8F3]/95 px-5 backdrop-blur-md sm:px-8 xl:px-10">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg border border-[#E2DDD1] bg-white p-2 text-[#172B3A] lg:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={19} />
            </button>
            <h1 className="font-editorial text-[26px] leading-none tracking-[-0.01em] text-[#172B3A] sm:text-[28px]">
              {active}
            </h1>
          </div>

          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-[#EFECE4]"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-expanded={profileOpen}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D3C6] bg-[#EAE6DC] text-[#6B767B]">
                <UserRound size={16} strokeWidth={1.9} />
              </span>
              <span className="hidden text-[13.5px] font-medium text-[#252B30] sm:inline">
                John Doe
              </span>
              <ChevronDown size={14} className="text-[#59646B]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-[#E5E0D5] bg-white p-1.5 shadow-[0_14px_34px_rgba(23,43,58,0.12)]">
                <NavLink
                  to="/dashboard/account"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] text-[#252B30] hover:bg-[#F6F4EE]"
                >
                  <Settings size={15} className="text-[#68747C]" />
                  Account settings
                </NavLink>
                <NavLink
                  to="/"
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] text-[#252B30] hover:bg-[#F6F4EE]"
                >
                  <LogOut size={15} className="text-[#68747C]" />
                  Logout
                </NavLink>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1260px] flex-1 px-5 py-6 sm:px-8 sm:py-7 xl:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  accentColor = 'sage',
  subtitle,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  accentColor?: 'sage' | 'gold' | 'navy';
  subtitle?: string;
}) {
  const accentStyles = {
    sage: 'bg-[#94A58E] text-white ring-[#E6ECE3]',
    gold: 'bg-[#94A58E] text-white ring-[#EFE9DA]',
    navy: 'bg-[#94A58E] text-white ring-[#E6ECE3]',
  };

  return (
    <article className="group relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-5 py-4 shadow-[0_2px_12px_rgba(23,43,58,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CFC2] hover:shadow-[0_10px_24px_rgba(23,43,58,0.06)]">
      {/* Subtle top editorial hairline */}
      <span
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#A7B5A0]/50 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="flex items-center gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-4 ${accentStyles[accentColor]}`}
        >
          <Icon size={20} strokeWidth={1.85} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[12px] font-medium text-[#68747C]">{title}</p>
          <p className="mt-0.5 font-editorial text-[24px] leading-tight text-[#172B3A]">
            {value}
          </p>
          {subtitle && (
            <p className="mt-0.5 text-[10.5px] text-[#8B949A]">{subtitle}</p>
          )}
        </div>
      </div>
    </article>
  );
}

function PackageCard({ pack }: { pack: (typeof packages)[number] }) {
  return (
    <article
      className={`relative flex flex-col rounded-xl border bg-[#FDFCF9] shadow-[0_4px_18px_rgba(23,43,58,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(23,43,58,0.08)] ${pack.featured ? 'border-[#C8C3B6]' : 'border-[#E5E1D7]'
        }`}
    >
      {pack.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#8D9E86] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
          {pack.badge}
        </span>
      )}

      {/* Warm parchment header band */}
      <div className="rounded-t-xl border-b border-[#EAE5DA] bg-[#F5F2EA] px-6 py-4 text-center">
        <h3 className="font-editorial text-[20px] leading-snug text-[#172B3A]">
          {pack.title}
        </h3>
      </div>

      {/* Price & CTA body */}
      <div className="flex flex-1 flex-col items-center justify-between px-6 py-6 text-center">
        <div>
          <p className="font-editorial text-[42px] leading-none tracking-[-0.02em] text-[#172B3A]">
            {pack.price}
          </p>
          <p className="mt-2 text-[13px] font-medium text-[#5A656C]">{pack.rate}</p>
        </div>

        <NavLink
          to="/dashboard/buy-minutes"
          className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#172B3A] px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#233D51]"
        >
          Get Started
        </NavLink>
      </div>
    </article>
  );
}

function Overview() {
  return (
    <div className="space-y-5">
      {/* 1. Welcome Back Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FAF8F2] px-7 py-7 shadow-[0_4px_20px_rgba(23,43,58,0.03)] sm:px-9 sm:py-8">
        {/* Right-side organic waves & gold curve */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%] max-w-[460px] opacity-90 sm:opacity-100">
          <WelcomeBannerArtwork className="h-full w-full" />
        </div>

        {/* Right-side sage brain emblem */}
        <div
          className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[#8F9F89]/85 md:flex lg:right-12"
          aria-hidden="true"
        >
          <DashboardBrainEmblem className="h-32 w-32" strokeWidth={1.5} />
        </div>

        <div className="relative z-10 max-w-[540px]">
          <h2 className="font-editorial text-[36px] leading-[1.08] tracking-[-0.015em] text-[#172B3A] sm:text-[44px]">
            Welcome Back
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4C555C] sm:text-[15px]">
            Your space for psychological learning, awareness and personal growth.
          </p>
          <NavLink
            to="/dashboard/practice"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-6 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-all hover:bg-[#233D51]"
          >
            <span>Start AI Practice</span>
            <ChevronRight size={15} strokeWidth={2.2} />
          </NavLink>
        </div>
      </section>

      {/* 2. Four Activity Metric Cards */}
      <section aria-label="Session balance summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Minutes Remaining" value="30 Minutes" icon={Clock3} accentColor="sage" />
        <StatCard title="Free Demo Status" value="Available" icon={Gift} accentColor="gold" />
        <StatCard title="Minutes Used" value="0 Minutes" icon={BarChart2} accentColor="navy" />
        <StatCard
          title="Total Purchased Minutes"
          value="0 Minutes"
          icon={ShoppingCart}
          accentColor="sage"
        />
      </section>

      {/* 3. AI Practice Room Feature Card */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] sm:px-8 sm:py-7">
        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
          <div className="shrink-0">
            <PracticeRoomIllustration className="h-32 w-44 sm:h-36 sm:w-48" />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="font-editorial text-[30px] leading-tight text-[#172B3A] sm:text-[34px]">
              AI Practice Room.
            </h2>
            <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-[#4C555C] sm:text-[14.5px]">
              Explore your thoughts, feelings and behavioral options through an interactive
              educational experience.
            </p>
            <NavLink
              to="/dashboard/practice"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-6 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#233D51]"
            >
              <span>Start Practice</span>
              <ChevronRight size={15} strokeWidth={2.2} />
            </NavLink>
          </div>
        </div>
      </section>

      {/* 4. Two-Column Session Packages */}
      <section aria-label="Session minute packages" className="grid gap-5 pt-1 md:grid-cols-2">
        {packages.map((pack) => (
          <PackageCard key={pack.minutes} pack={pack} />
        ))}
      </section>

      {/* 5. Bottom Free Practice Demo Strip */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#F7F4EB] px-5 py-4 sm:px-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block">
          <DemoBannerLeaves className="h-full w-32" />
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFE7D2] text-[#C8A14B]">
            <Gift size={20} strokeWidth={2} />
          </div>
          <span className="h-6 w-px bg-[#DAD4C6]" aria-hidden="true" />
          <p className="font-editorial text-[16px] leading-snug text-[#172B3A] sm:text-[17.5px]">
            Enjoy a 30-minute free practice demo after signing in.
          </p>
        </div>
      </section>
    </div>
  );
}

function Usage() {
  return <MinutesUsageView />;
}

function BuyMinutes() {
  return <BuyMinutesView />;
}

function History() {
  return <PurchaseHistoryView />;
}

function Account() {
  return <AccountSettingsView />;
}

function Support() {
  return <HelpSupportView />;
}

function Practice() {
  return <PracticeRoomView />;
}

export const DashboardPage: React.FC = () => (
  <DashboardShell>
    <Routes>
      <Route index element={<Overview />} />
      <Route path="practice" element={<Practice />} />
      <Route path="usage" element={<Usage />} />
      <Route path="buy-minutes" element={<BuyMinutes />} />
      <Route path="history" element={<History />} />
      <Route path="account" element={<Account />} />
      <Route path="support" element={<Support />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </DashboardShell>
);
