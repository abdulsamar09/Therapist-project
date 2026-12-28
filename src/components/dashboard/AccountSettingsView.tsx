import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import {
  DashboardBrainEmblem,
  DemoBannerLeaves,
  WelcomeBannerArtwork,
} from './DashboardArtwork';

const PRIVACY_POINTS = [
  'No AI conversation transcripts stored.',
  'No session audio recordings stored.',
  'Account and payment records maintained separately.',
  'Payments processed securely by Stripe.',
  'Session usage and minute balances tracked for billing.',
];

export const AccountSettingsView: React.FC = () => {
  const navigate = useNavigate();

  // Profile state
  const [fullName, setFullName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex@example.com');
  const [profileSaved, setProfileSaved] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  // Account deletion preview state
  const [deletionStage, setDeletionStage] = useState<'idle' | 'confirm' | 'requested'>('idle');

  const passwordsMismatch = Boolean(newPassword && confirmPassword && newPassword !== confirmPassword);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordsMismatch || !newPassword) return;
    setPasswordSaved(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="space-y-5">
      {/* 1. Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FAF8F2] px-7 py-7 shadow-[0_4px_20px_rgba(23,43,58,0.03)] sm:px-9 sm:py-8">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%] max-w-[460px] opacity-90 sm:opacity-100">
          <WelcomeBannerArtwork className="h-full w-full" />
        </div>

        <div
          className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[#8F9F89]/85 md:flex lg:right-12"
          aria-hidden="true"
        >
          <DashboardBrainEmblem className="h-28 w-28" strokeWidth={1.5} />
        </div>

        <div className="relative z-10 max-w-[560px]">
          <h2 className="font-editorial text-[34px] leading-[1.08] tracking-[-0.015em] text-[#172B3A] sm:text-[42px]">
            Account Settings
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#4C555C] sm:text-[15px]">
            Manage your personal account information, security, privacy and preferences.
          </p>
        </div>
      </section>

      {/* 2. Profile Information Card */}
      <section className="rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] sm:px-7">
        <div className="grid gap-6 lg:grid-cols-[290px_1fr] lg:items-start">
          {/* Left Label Block */}
          <div className="flex items-start gap-4 lg:pr-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <UserRound size={22} strokeWidth={1.85} />
            </div>
            <div className="border-l border-[#E2DDD1] pl-4">
              <h3 className="font-editorial text-[21px] leading-tight text-[#172B3A]">
                Profile Information
              </h3>
              <p className="mt-1 text-[13px] leading-snug text-[#5C676E]">
                Update your profile details.
              </p>
            </div>
          </div>

          {/* Right Form Block */}
          <form
            onSubmit={handleSaveProfile}
            className="space-y-4 lg:border-l lg:border-[#ECE8DE] lg:pl-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-[13px] font-semibold text-[#172B3A]">
                Full Name
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setProfileSaved(false);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-4 py-2.5 text-[14px] font-normal text-[#172B3A] outline-none transition-colors focus:border-[#172B3A]"
                />
              </label>

              <label className="block text-[13px] font-semibold text-[#172B3A]">
                Email Address
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setProfileSaved(false);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#DCD7CB] bg-white px-4 py-2.5 text-[14px] font-normal text-[#172B3A] outline-none transition-colors focus:border-[#172B3A]"
                />
              </label>
            </div>

            <div className="flex flex-col items-center gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-[#172B3A] px-8 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#233D51] cursor-pointer"
              >
                Save Changes
              </button>

              {profileSaved && (
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#546E52]">
                  <CheckCircle2 size={14} />
                  Profile changes saved in preview.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* 3. Account Security & Change Password Card */}
      <section className="rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] sm:px-7">
        <div className="grid gap-6 lg:grid-cols-[290px_1fr] lg:items-start">
          {/* Left Label Block */}
          <div className="flex items-start gap-4 lg:pr-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <Lock size={21} strokeWidth={1.9} />
            </div>
            <div className="border-l border-[#E2DDD1] pl-4">
              <h3 className="font-editorial text-[21px] leading-tight text-[#172B3A]">
                Account Security
              </h3>
              <p className="mt-1 text-[13px] leading-snug text-[#5C676E]">
                Keep your password up to date and review your account status.
              </p>
            </div>
          </div>

          {/* Right Security & Password Block */}
          <div className="space-y-5 lg:border-l lg:border-[#ECE8DE] lg:pl-7">
            {/* Account Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E8E4DA] bg-[#FAF8F2] px-4 py-3">
              <div>
                <p className="text-[13.5px] font-semibold text-[#172B3A]">Account status</p>
                <p className="text-[12px] text-[#5C676E]">Your account is active</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CEDBC8] bg-[#E5EDE1] px-3.5 py-1 text-[12px] font-semibold text-[#476146]">
                <span className="h-2 w-2 rounded-full bg-[#5B7D59]" />
                Active
              </span>
            </div>

            {/* Password Form */}
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <label className="block text-[13px] font-semibold text-[#172B3A]">
                Current Password
                <div className="relative mt-1.5">
                  <input
                    type={showCurrent ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => {
                      setCurrentPassword(e.target.value);
                      setPasswordSaved(false);
                    }}
                    placeholder="Enter current password"
                    className="w-full rounded-lg border border-[#DCD7CB] bg-white py-2.5 pl-4 pr-11 text-[14px] font-normal text-[#172B3A] placeholder:text-[#8E979D] outline-none transition-colors focus:border-[#172B3A]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent((v) => !v)}
                    aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#4C555C] hover:text-[#172B3A] cursor-pointer"
                  >
                    {showCurrent ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13px] font-semibold text-[#172B3A]">
                  New Password
                  <div className="relative mt-1.5">
                    <input
                      type={showNew ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        setPasswordSaved(false);
                      }}
                      placeholder="Enter new password"
                      className="w-full rounded-lg border border-[#DCD7CB] bg-white py-2.5 pl-4 pr-11 text-[14px] font-normal text-[#172B3A] placeholder:text-[#8E979D] outline-none transition-colors focus:border-[#172B3A]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((v) => !v)}
                      aria-label={showNew ? 'Hide new password' : 'Show new password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#4C555C] hover:text-[#172B3A] cursor-pointer"
                    >
                      {showNew ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </label>

                <label className="block text-[13px] font-semibold text-[#172B3A]">
                  Confirm New Password
                  <div className="relative mt-1.5">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setPasswordSaved(false);
                      }}
                      placeholder="Confirm new password"
                      className="w-full rounded-lg border border-[#DCD7CB] bg-white py-2.5 pl-4 pr-11 text-[14px] font-normal text-[#172B3A] placeholder:text-[#8E979D] outline-none transition-colors focus:border-[#172B3A]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#4C555C] hover:text-[#172B3A] cursor-pointer"
                    >
                      {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </label>
              </div>

              {passwordsMismatch && (
                <p className="text-[12px] font-medium text-[#A65345]">
                  New password and confirmation do not match.
                </p>
              )}

              <div className="flex flex-col items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={passwordsMismatch}
                  className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-[#172B3A] px-8 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#233D51] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  Update Password
                </button>

                {passwordSaved && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#546E52]">
                    <CheckCircle2 size={14} />
                    Password update simulated in frontend preview.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 4. Privacy Information Card */}
      <section className="rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-6 shadow-[0_4px_18px_rgba(23,43,58,0.025)] sm:px-7">
        <div className="grid gap-6 lg:grid-cols-[290px_1fr] lg:items-start">
          {/* Left Label Block */}
          <div className="flex items-start gap-4 lg:pr-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <ShieldCheck size={22} strokeWidth={1.85} />
            </div>
            <div className="border-l border-[#E2DDD1] pl-4">
              <h3 className="font-editorial text-[21px] leading-tight text-[#172B3A]">
                Privacy Information
              </h3>
              <p className="mt-1 text-[13px] leading-snug text-[#5C676E]">
                How your sessions and personal data are handled.
              </p>
            </div>
          </div>

          {/* Right Privacy Details */}
          <div className="space-y-4 lg:border-l lg:border-[#ECE8DE] lg:pl-7">
            <p className="text-[13.5px] leading-relaxed text-[#3D4950]">
              Psychology101 is designed with privacy in mind. The intended production policy is:
            </p>

            <ul className="space-y-2 text-[13.5px] text-[#2C3A42]">
              {PRIVACY_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8D9F88]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <NavLink
                to="/terms"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4CFC2] bg-[#FAF8F2] px-5 py-2.5 text-[13px] font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white"
              >
                <span>View Privacy Policy</span>
                <ArrowUpRight size={15} strokeWidth={2} />
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Account Actions Card */}
      <section className="rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] px-6 py-5 shadow-[0_4px_18px_rgba(23,43,58,0.025)] sm:px-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#94A58E] text-white ring-4 ring-[#E6ECE3]">
              <LogOut size={19} strokeWidth={1.9} />
            </div>
            <div className="border-l border-[#E2DDD1] pl-4">
              <h3 className="font-editorial text-[21px] leading-tight text-[#172B3A]">
                Account Actions
              </h3>
              <p className="mt-0.5 text-[13px] text-[#5C676E]">
                Sign out of your Psychology101 account.
              </p>
            </div>
          </div>

          <div className="flex items-center sm:border-l sm:border-[#E2DDD1] sm:pl-8">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex w-full min-w-[200px] items-center justify-center rounded-full border border-[#172B3A]/75 bg-white px-8 py-2.5 text-[13.5px] font-semibold text-[#172B3A] transition-colors hover:bg-[#172B3A] hover:text-white sm:w-auto cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* 6. Account Deletion Request Card */}
      <section className="rounded-xl border border-[#E5CFCB] bg-[#FDF8F6] px-6 py-6 shadow-[0_4px_18px_rgba(140,63,52,0.03)] sm:px-7">
        <div className="grid gap-5 lg:grid-cols-[290px_1fr] lg:items-start">
          {/* Left Label Block */}
          <div className="flex items-start gap-4 lg:pr-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B55D4E] text-white ring-4 ring-[#F4E3DF]">
              <AlertTriangle size={20} strokeWidth={1.9} />
            </div>
            <div className="border-l border-[#E6D1CD] pl-4">
              <h3 className="font-editorial text-[21px] leading-tight text-[#8C3F34]">
                Account Deletion Request
              </h3>
              <p className="mt-1 text-[13px] leading-snug text-[#7D5650]">
                Permanent account removal.
              </p>
            </div>
          </div>

          {/* Right Action Block */}
          <div className="space-y-4 lg:border-l lg:border-[#ECDAD6] lg:pl-7">
            <p className="text-[13.5px] leading-relaxed text-[#5C4946]">
              Request the permanent deletion of your account and associated personal information,
              subject to applicable legal and payment-record retention requirements.
            </p>

            {deletionStage === 'idle' && (
              <button
                type="button"
                onClick={() => setDeletionStage('confirm')}
                className="inline-flex items-center justify-center rounded-full border border-[#C99B93] bg-white px-6 py-2.5 text-[13px] font-semibold text-[#964236] transition-colors hover:border-[#964236] hover:bg-[#964236] hover:text-white cursor-pointer"
              >
                Request Account Deletion
              </button>
            )}

            {deletionStage === 'confirm' && (
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E5C9C3] bg-white p-3.5">
                <span className="text-[12.5px] font-medium text-[#7A382E]">
                  Confirm account deletion request? (Frontend preview only)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDeletionStage('requested')}
                    className="rounded-full bg-[#964236] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[#7D342A] cursor-pointer"
                  >
                    Confirm Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletionStage('idle')}
                    className="rounded-full border border-[#DCD7CB] px-4 py-1.5 text-[12px] font-semibold text-[#4C555C] hover:bg-[#F7F5EE] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {deletionStage === 'requested' && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5C9C3] bg-white px-4 py-3 text-[12.5px] text-[#7A382E]">
                <span>
                  Preview request recorded. In production, confirmation would be sent to{' '}
                  <strong>{email}</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => setDeletionStage('idle')}
                  className="font-semibold underline underline-offset-2 cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. Bottom Educational Disclaimer Strip */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#F7F4EB] px-5 py-4 sm:px-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block">
          <DemoBannerLeaves className="h-full w-32" />
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D9AF56] text-[15px] font-bold text-white shadow-xs"
            aria-hidden="true"
          >
            !
          </span>
          <span className="h-6 w-px bg-[#DAD4C6]" aria-hidden="true" />
          <p className="font-editorial italic text-[15.5px] leading-snug text-[#172B3A] sm:text-[16.5px]">
            This platform is an AI-assisted psychoeducational resource. It is not a substitute for
            professional mental health care.
          </p>
        </div>
      </section>
    </div>
  );
};
