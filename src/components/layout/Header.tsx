import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import logoImg from '../../assets/therapy now logo.png';
import { PRIMARY_NAV_ITEMS } from '../../data/siteContent';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const location = useLocation();
  const locationKey = `${location.pathname}${location.search}`;
  const [openedAtLocation, setOpenedAtLocation] = useState<string | null>(null);
  const mobileMenuOpen = openedAtLocation === locationKey;

  const openMenu = () => setOpenedAtLocation(locationKey);
  const closeMenu = () => setOpenedAtLocation(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedAtLocation(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E7E6E1] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 sm:h-22 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-[#172B3A] hover:text-[#263D4C] transition-colors shrink-0"
          >
            <img
              src={logoImg}
              alt=""
              aria-hidden="true"
              className="h-13 w-13 sm:h-15 sm:w-15 object-contain shrink-0"
            />
            <span className="font-editorial text-[1.25rem] sm:text-2xl tracking-[0.01em]">
              Psychology101
            </span>
          </Link>

          {/* Desktop Navigation + Right Actions */}
          <div className="hidden lg:flex items-center gap-7">
            <nav aria-label="Primary navigation" className="flex items-center gap-6">
              {PRIMARY_NAV_ITEMS.map((item) =>
                item.to ? (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `text-sm font-medium transition-colors duration-200 py-1 border-b-2 ${
                        isActive
                          ? 'text-[#172B3A] border-[#172B3A]'
                          : 'text-[#4C555C] border-transparent hover:text-[#172B3A]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <span
                    key={item.label}
                    className="text-sm font-medium text-[#4C555C] py-1 border-b-2 border-transparent"
                  >
                    {item.label}
                  </span>
                ),
              )}
            </nav>

            <span className="h-5 w-px bg-[#D8D4CA]" aria-hidden="true" />

            <div className="flex items-center gap-4 shrink-0">
              <Link
                to="/register-login"
                className="text-sm font-medium text-[#172B3A] hover:text-[#263D4C] transition-colors"
              >
                Login
              </Link>
              <Button
                to="/register-login?mode=register"
                variant="primary"
                size="sm"
                className="!rounded-full !px-5 !py-2.5"
              >
                <span>Get Started</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          {/* Mobile & Tablet Hamburger Trigger */}
          <div className="flex lg:hidden items-center shrink-0">
            <button
              type="button"
              onClick={mobileMenuOpen ? closeMenu : openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-side-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="group inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D8D4CA] bg-white text-[#172B3A] shadow-xs hover:border-[#172B3A]/40 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="flex flex-col items-end justify-center gap-[4.5px]" aria-hidden="true">
                <span
                  className={`block h-[1.75px] rounded-full bg-[#172B3A] transition-all duration-300 ${
                    mobileMenuOpen ? 'w-4 translate-y-[6.25px] rotate-45' : 'w-4.5'
                  }`}
                />
                <span
                  className={`block h-[1.75px] rounded-full bg-[#6E8070] transition-all duration-200 ${
                    mobileMenuOpen ? 'w-0 opacity-0' : 'w-3 group-hover:w-4.5'
                  }`}
                />
                <span
                  className={`block h-[1.75px] rounded-full bg-[#172B3A] transition-all duration-300 ${
                    mobileMenuOpen ? 'w-4 -translate-y-[6.25px] -rotate-45' : 'w-4.5'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Slide-Over Side Drawer for Mobile & Tablet */}
      <div
        id="mobile-side-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-50 lg:hidden transition-visibility duration-300 ${
          mobileMenuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={closeMenu}
          aria-hidden="true"
          className={`fixed inset-0 bg-[#172B3A]/40 backdrop-blur-[2px] transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Right Side Panel */}
        <aside
          className={`fixed inset-y-0 right-0 flex w-[84%] max-w-[340px] flex-col bg-[#FAF9F6] border-l border-[#E7E6E1] shadow-[-16px_0_40px_-12px_rgba(23,43,58,0.22)] transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Top Bar */}
          <div className="flex h-20 items-center justify-between border-b border-[#E7E6E1] px-6">
            <Link
              to="/"
              onClick={closeMenu}
              className="inline-flex items-center gap-3 text-[#172B3A]"
            >
              <img
                src={logoImg}
                alt=""
                aria-hidden="true"
                className="h-12 w-12 object-contain shrink-0"
              />
              <span className="font-editorial text-xl tracking-[0.01em]">
                Psychology101
              </span>
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E6E1] bg-white text-[#172B3A] hover:border-[#172B3A]/40 transition-colors cursor-pointer"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Clean Editorial Navigation Links */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <nav aria-label="Mobile navigation" className="divide-y divide-[#E7E6E1]">
              {PRIMARY_NAV_ITEMS.map((item) =>
                item.to ? (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 font-editorial text-[1.35rem] transition-colors ${
                        isActive
                          ? 'text-[#172B3A]'
                          : 'text-[#4C555C] hover:text-[#172B3A]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          {isActive && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#B99A62]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 ${
                            isActive ? 'text-[#172B3A]' : 'text-[#68747C]/50'
                          }`}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                ) : (
                  <div
                    key={item.label}
                    className="py-4 font-editorial text-[1.35rem] text-[#68747C]"
                  >
                    {item.label}
                  </div>
                ),
              )}
            </nav>

            <div className="mt-6 pt-5 border-t border-[#E7E6E1] flex items-center gap-5 text-xs font-medium text-[#68747C]">
              <span>Dashboard</span>
              <span aria-hidden="true">&middot;</span>
              <span>AI Practice Room</span>
            </div>
          </div>

          {/* Clean Action Footer */}
          <div className="border-t border-[#E7E6E1] bg-white px-6 py-5 space-y-3">
            <Button
              to="/register-login?mode=register"
              variant="primary"
              size="md"
              className="w-full !rounded-full"
            >
              <span>Get Started</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <Link
              to="/register-login"
              onClick={closeMenu}
              className="block w-full py-2 text-center text-sm font-medium text-[#172B3A] hover:text-[#263D4C] transition-colors"
            >
              Login to Existing Account
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
};
