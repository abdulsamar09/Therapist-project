import React, { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  ChevronDown,
  ClipboardList,
  Clock3,
  CreditCard,
  Headphones,
  Home,
  LogOut,
  Mail,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { SidebarBotanicalSilhouette } from '../../components/dashboard/DashboardArtwork';
import { useAdmin } from '../context/useAdmin';
import { AdminBrandMark, ToastContainer } from './AdminUI';

const ADMIN_NAV_ITEMS = [
  { label: 'Overview', to: '/admin', icon: Home, end: true },
  { label: 'User Management', to: '/admin/users', icon: Users },
  { label: 'AI Practice Management', to: '/admin/ai-practice', icon: Headphones },
  { label: 'Minutes & Usage', to: '/admin/minutes', icon: Clock3 },
  { label: 'Packages & Pricing', to: '/admin/packages', icon: Tag },
  { label: 'Payments & Transactions', to: '/admin/payments', icon: CreditCard },
  { label: 'Reports & Analytics', to: '/admin/reports', icon: BarChart3 },
  { label: 'Email & Notifications', to: '/admin/emails', icon: Mail },
  { label: 'Platform Settings', to: '/admin/settings', icon: Settings },
  { label: 'Audit Logs', to: '/admin/audit-logs', icon: ClipboardList },
  { label: 'Security & Health', to: '/admin/security', icon: ShieldCheck },
];

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { users, transactions, alerts, toasts, dismissToast, settings } = useAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const navigate = useNavigate();

  const searchRef = useRef<HTMLDivElement | null>(null);
  const alertsRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (alertsOpen && alertsRef.current && !alertsRef.current.contains(target)) {
        setAlertsOpen(false);
      }
      if (profileOpen && profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
      if (globalQuery && searchRef.current && !searchRef.current.contains(target)) {
        setGlobalQuery('');
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAlertsOpen(false);
        setProfileOpen(false);
        setGlobalQuery('');
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [alertsOpen, profileOpen, globalQuery]);

  const unreadAlertsCount = alerts.filter((a) => !a.acknowledged).length;

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { id: string; title: string; subtitle: string; to: string; group: string }[] = [];

    ADMIN_NAV_ITEMS.filter((n) => n.label.toLowerCase().includes(q)).forEach((n) => {
      items.push({ id: `nav-${n.to}`, title: n.label, subtitle: 'Admin Page', to: n.to, group: 'Pages' });
    });
    users
      .filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((u) => {
        items.push({ id: u.id, title: u.name, subtitle: u.email, to: '/admin/users', group: 'Users' });
      });
    transactions
      .filter(
        (t) =>
          t.stripePaymentId.toLowerCase().includes(q) ||
          t.customerName.toLowerCase().includes(q) ||
          t.packageName.toLowerCase().includes(q),
      )
      .slice(0, 3)
      .forEach((t) => {
        items.push({
          id: t.id,
          title: `${t.customerName} — $${t.amount.toFixed(2)}`,
          subtitle: t.stripePaymentId,
          to: '/admin/payments',
          group: 'Transactions',
        });
      });
    return items.slice(0, 7);
  }, [globalQuery, users, transactions]);

  return (
    <div className="p101-shell min-h-screen bg-[#FAF9F6] text-[#172B3A]">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close admin navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#0F202C]/50 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* Fixed Deep Navy Super Admin Sidebar */}
      <aside
        className={`p101-sidebar fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col overflow-hidden bg-[#172B3A] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand Block */}
        <div className="relative flex flex-col items-center px-5 pt-5 pb-4 text-center">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="absolute right-3 top-3 rounded-lg p-1.5 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={18} />
          </button>

          <NavLink
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="flex flex-col items-center"
          >
            <AdminBrandMark className="h-12 w-12" />
            <span className="mt-2 font-editorial text-[21px] leading-none tracking-[-0.01em] text-[#FAF9F6]">
              Psychology101
            </span>
            <span className="mt-1 text-[10px] tracking-[0.12em] text-white/60">
              Learn. Reflect. Grow.
            </span>
          </NavLink>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Super Admin navigation"
          className="relative z-10 flex-1 space-y-0.5 overflow-y-auto px-3 py-2"
        >
          {ADMIN_NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[12.5px] font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#34785B] to-[#4A8B6D] text-white shadow-[0_6px_16px_rgba(12,26,34,0.28)]'
                    : 'text-white/80 hover:bg-white/[0.08] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={16}
                    strokeWidth={1.9}
                    className={isActive ? 'text-white' : 'text-white/70 group-hover:text-white'}
                  />
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="my-2.5 h-px bg-white/10" aria-hidden="true" />

          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[12.5px] font-medium text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <LogOut size={16} strokeWidth={1.85} />
            <span>Logout</span>
          </NavLink>
        </nav>

        {/* Bottom Brand Tagline + Botanical Accent */}
        <div className="relative overflow-hidden border-t border-white/10 px-5 py-4 text-center">
          <div className="pointer-events-none absolute -bottom-5 -left-4 text-[#4C7E66]/70">
            <SidebarBotanicalSilhouette className="h-24 w-24" />
          </div>
          <p className="relative z-10 font-editorial text-[15px] text-white/95">Psychology101</p>
          <p className="relative z-10 mt-0.5 text-[10px] leading-snug text-white/55">
            A Different Approach to Psychological Functioning
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-[248px]">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 flex h-[64px] items-center justify-between gap-3 border-b border-[#EAE6DC] bg-[#FAF9F6]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-[#E2DDD1] bg-white p-2 text-[#172B3A] lg:hidden cursor-pointer"
            >
              <Menu size={18} />
            </button>

            {/* Global Search */}
            <div ref={searchRef} className="relative w-full max-w-[380px]">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68747C]"
              />
              <input
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search users, transactions, or reports..."
                aria-label="Search users, transactions, or reports"
                className="w-full rounded-lg border border-[#E5E1D7] bg-[#F3F1EB] py-2 pl-9 pr-3.5 text-[12.5px] text-[#172B3A] placeholder:text-[#788288] outline-none transition-colors focus:border-[#172B3A]/40 focus:bg-white"
              />
              {searchResults.length > 0 && (
                <div className="fixed inset-x-3 top-[70px] z-50 max-h-[70vh] overflow-y-auto rounded-xl border border-[#E5E1D7] bg-white py-1.5 shadow-[0_18px_40px_rgba(23,43,58,0.18)] sm:absolute sm:inset-x-0 sm:top-11 sm:max-h-96">
                  {searchResults.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => {
                        setGlobalQuery('');
                        navigate(res.to);
                      }}
                      className="flex w-full items-center justify-between px-3.5 py-2 text-left hover:bg-[#F7F5EE] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-semibold text-[#172B3A]">{res.title}</p>
                        <p className="truncate text-[11px] text-[#68747C]">{res.subtitle}</p>
                      </div>
                      <span className="ml-2 shrink-0 rounded bg-[#F1EFE9] px-2 py-0.5 text-[10px] font-semibold text-[#5C676E]">
                        {res.group}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls: Preview Badge, Bell, Super Admin Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full border border-[#DFD8C5] bg-[#F6F1E2] px-2.5 py-1 text-[10.5px] font-semibold text-[#8A6A2A] xl:inline-flex">
              Frontend Preview Data
            </span>

            {/* Notification Bell */}
            <div ref={alertsRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setAlertsOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-expanded={alertsOpen}
                aria-label="System notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#172B3A] hover:bg-[#EFECE4] cursor-pointer"
              >
                <Bell size={18} strokeWidth={1.9} />
                {unreadAlertsCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C2473A] px-1 text-[9.5px] font-bold text-white">
                    {unreadAlertsCount}
                  </span>
                )}
              </button>

              {alertsOpen && (
                <div className="fixed inset-x-3 top-[70px] z-50 overflow-hidden rounded-xl border border-[#E5E1D7] bg-white shadow-[0_18px_40px_rgba(23,43,58,0.18)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-11 sm:w-80">
                  <div className="flex items-center justify-between border-b border-[#EFECE4] bg-[#FAF8F2] px-4 py-2.5">
                    <span className="text-[12.5px] font-semibold text-[#172B3A]">System Alerts</span>
                    <NavLink
                      to="/admin/security"
                      onClick={() => setAlertsOpen(false)}
                      className="text-[11px] font-semibold text-[#2F6E56] hover:underline"
                    >
                      View All
                    </NavLink>
                  </div>
                  <div className="max-h-72 divide-y divide-[#F2EFE8] overflow-y-auto">
                    {alerts.slice(0, 4).map((a) => (
                      <div key={a.id} className="px-4 py-2.5 text-[12px]">
                        <p className="font-medium text-[#172B3A]">{a.message}</p>
                        <p className="mt-0.5 text-[10.5px] text-[#7D878D]">{a.timestamp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Super Admin Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setAlertsOpen(false);
                }}
                aria-expanded={profileOpen}
                className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 hover:bg-[#EFECE4] cursor-pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#172B3A] text-[11px] font-semibold text-[#E8DFC8] ring-2 ring-[#DFD7C4]">
                  SA
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-[12.5px] font-semibold leading-tight text-[#172B3A]">
                    {settings.adminName}
                  </span>
                  <span className="block text-[10.5px] leading-tight text-[#68747C]">
                    Administrator
                  </span>
                </span>
                <ChevronDown size={14} className="text-[#5C676E]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-52 rounded-xl border border-[#E5E1D7] bg-white p-1.5 shadow-[0_14px_34px_rgba(23,43,58,0.14)]">
                  <div className="border-b border-[#EFECE4] px-3 py-2">
                    <p className="text-[12px] font-semibold text-[#172B3A]">{settings.adminName}</p>
                    <p className="truncate text-[10.5px] text-[#68747C]">{settings.adminEmail}</p>
                  </div>
                  <NavLink
                    to="/admin/security"
                    onClick={() => setProfileOpen(false)}
                    className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-[#252B30] hover:bg-[#F6F4EE]"
                  >
                    <ShieldCheck size={14} className="text-[#5C676E]" />
                    Security &amp; Health
                  </NavLink>
                  <NavLink
                    to="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-[#252B30] hover:bg-[#F6F4EE]"
                  >
                    <Settings size={14} className="text-[#5C676E]" />
                    Platform Settings
                  </NavLink>
                  <NavLink
                    to="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-[#252B30] hover:bg-[#F6F4EE]"
                  >
                    <Users size={14} className="text-[#5C676E]" />
                    User Dashboard Preview
                  </NavLink>
                  <div className="my-1 h-px bg-[#EFECE4]" />
                  <NavLink
                    to="/"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-[#9E4236] hover:bg-[#FAF2F0]"
                  >
                    <LogOut size={14} />
                    Logout
                  </NavLink>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="w-full max-w-[1680px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};
