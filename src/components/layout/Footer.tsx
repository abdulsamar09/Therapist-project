import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/therapy now logo.png';
import { FOOTER_CONTENT, PRIMARY_NAV_ITEMS } from '../../data/siteContent';
import { FooterBotanicalAccent } from '../ui/BrandIllustrations';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#FAF9F6] text-white overflow-hidden">
      {/* Organic curved wave transition into the dark navy footer */}
      <div className="w-full leading-none pointer-events-none select-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-16 lg:h-24"
        >
          <path
            d="M0 78C260 22 520 12 780 42C1040 72 1260 66 1440 20V110H0V78Z"
            fill="#95A58E"
            fillOpacity="0.45"
          />
          <path
            d="M0 92C240 44 540 24 840 52C1110 77 1295 72 1440 36V110H0V92Z"
            fill="#172B3A"
          />
        </svg>
      </div>

      <div className="relative bg-[#172B3A]">
        {/* Decorative botanical accent bottom-right */}
        <div className="pointer-events-none absolute bottom-0 right-1 sm:right-8 opacity-30 sm:opacity-45">
          <FooterBotanicalAccent className="h-20 w-20 sm:h-32 sm:w-32" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-9 sm:px-8 sm:pt-8 sm:pb-12">
          {/* Top Row: Brand | Inline Nav */}
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-5 lg:gap-8">
              <Link
                to="/"
                className="inline-flex items-center gap-3.5 text-white hover:text-white/90 transition-colors shrink-0"
              >
                <img
                  src={logoImg}
                  alt=""
                  aria-hidden="true"
                  className="h-14 w-14 sm:h-16 sm:w-16 object-contain shrink-0"
                />
                <span className="font-editorial text-xl tracking-[0.01em]">
                  {FOOTER_CONTENT.brand}
                </span>
              </Link>

              <span className="hidden md:block h-6 w-px bg-white/25" aria-hidden="true" />

              <nav aria-label="Footer navigation">
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-x-6 lg:gap-x-7">
                  {PRIMARY_NAV_ITEMS.map((item) => (
                    <li key={item.label}>
                      {item.to ? (
                        <Link
                          to={item.to}
                          className="inline-block py-1 text-sm text-white/85 hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="inline-block py-1 text-sm text-white/85">
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Bottom Row: Short description, disclaimer & frontend preview links */}
          <div className="mt-7 sm:mt-8 border-t border-white/15 pt-5 sm:pt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-1.5 text-xs leading-relaxed text-white/75">
              <p>{FOOTER_CONTENT.description}</p>
              <p className="text-white/60">
                {FOOTER_CONTENT.disclaimer} &copy; {CURRENT_YEAR} {FOOTER_CONTENT.brand}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/70 shrink-0">
              <Link to="/register-login" className="py-1 hover:text-white transition-colors">
                Register / Login
              </Link>
              <span className="py-1">User Dashboard</span>
              <span className="py-1">AI Practice Room</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

