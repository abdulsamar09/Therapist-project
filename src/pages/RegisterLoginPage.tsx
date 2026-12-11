import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import { FREE_PRACTICE_DEMO } from '../data/siteContent';
import { Button } from '../components/ui/Button';
import { ContentSection } from '../components/ui/ContentSection';

type AuthMode = 'login' | 'register';

export const RegisterLoginPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const mode: AuthMode =
    searchParams.get('mode') === 'register' ? 'register' : 'login';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [forgotNoticeVisible, setForgotNoticeVisible] = useState(false);
  const [formError, setFormError] = useState('');

  const switchMode = (nextMode: AuthMode) => {
    setFormError('');
    setForgotNoticeVisible(false);
    setSearchParams(nextMode === 'register' ? { mode: 'register' } : {});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!email.trim() || !password.trim()) {
      setFormError('Please enter an email address and password to preview the dashboard.');
      return;
    }

    if (mode === 'register' && password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }

    navigate('/dashboard');
  };

  return (
    <ContentSection tone="cream" width="default" className="py-14 sm:py-20">
      <div className="mx-auto max-w-lg">
        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B99A62] mb-2">
            Account Access
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#172B3A]">
            {mode === 'login' ? 'Sign In to Psychology101' : 'Create Your Account'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#68747C]">
            Visual frontend interface preview. No authentication or database connection is active.
          </p>
        </div>

        {/* Auth Card */}
        <div className="rounded-lg border border-[#E7E6E1] bg-white p-7 sm:p-10 shadow-sm">
          {/* Mode Switcher */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-2 rounded-md border border-[#E7E6E1] bg-[#FAF9F6] p-1 mb-7"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => switchMode('login')}
              className={`rounded py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#172B3A] shadow-xs border border-[#E7E6E1]'
                  : 'text-[#68747C] hover:text-[#172B3A]'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => switchMode('register')}
              className={`rounded py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-[#172B3A] shadow-xs border border-[#E7E6E1]'
                  : 'text-[#68747C] hover:text-[#172B3A]'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="auth-email"
                className="block text-sm font-medium text-[#172B3A] mb-1.5"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-[#E7E6E1] bg-[#FAF9F6] px-4 py-3 text-sm text-[#252B30] placeholder:text-[#68747C]/70 focus:border-[#172B3A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="auth-password"
                  className="block text-sm font-medium text-[#172B3A]"
                >
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setForgotNoticeVisible((prev) => !prev)}
                    className="text-xs font-medium text-[#68747C] hover:text-[#172B3A] underline underline-offset-4 cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <input
                id="auth-password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-md border border-[#E7E6E1] bg-[#FAF9F6] px-4 py-3 text-sm text-[#252B30] placeholder:text-[#68747C]/70 focus:border-[#172B3A] focus:bg-white focus:outline-none"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="block text-sm font-medium text-[#172B3A] mb-1.5"
                >
                  Confirm Password
                </label>
                <input
                  id="auth-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full rounded-md border border-[#E7E6E1] bg-[#FAF9F6] px-4 py-3 text-sm text-[#252B30] placeholder:text-[#68747C]/70 focus:border-[#172B3A] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {forgotNoticeVisible && (
              <div
                role="status"
                className="rounded-md border border-[#E7E6E1] bg-[#FAF9F6] px-4 py-3 text-xs leading-relaxed text-[#68747C]"
              >
                Password reset is not connected in this frontend-only build. Use any sample email
                and password to preview the User Dashboard.
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="rounded-md border border-[#B99A62] bg-[#B99A62]/10 px-4 py-3 text-xs text-[#172B3A]"
              >
                {formError}
              </div>
            )}

            <div className="pt-2 flex flex-col gap-3 sm:flex-row">
              {mode === 'login' ? (
                <>
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Login
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => switchMode('register')}
                    className="w-full"
                  >
                    Register
                  </Button>
                </>
              ) : (
                <>
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Register
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => switchMode('login')}
                    className="w-full"
                  >
                    Login
                  </Button>
                </>
              )}
            </div>
          </form>

          {/* 30-Minute Free Practice Demo Note */}
          <div className="mt-7 flex items-start gap-3 rounded-md border border-[#A7B5A0]/50 bg-[#A7B5A0]/10 p-4">
            <Info className="h-4 w-4 text-[#172B3A] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-[#252B30]">
              {FREE_PRACTICE_DEMO.content}
            </p>
          </div>
        </div>
      </div>
    </ContentSection>
  );
};
