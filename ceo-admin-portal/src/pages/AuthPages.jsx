import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext.jsx';

export function SignInPage() {
  const navigate = useNavigate();
  const { login } = usePortal();
  const [email, setEmail] = useState('mark.mohsen@rms-executive.internal');
  const [password, setPassword] = useState('ExecutiveMaster2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setBanner(null);
    setTimeout(() => {
      const res = login(email, password);
      setLoading(false);
      if (!res.ok) {
        setBanner({ type: 'error', text: res.message });
      } else {
        navigate('/dashboard');
      }
    }, 250);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between items-center p-6">
      <header className="w-full max-w-5xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow">
            <span className="material-symbols-outlined">corporate_fare</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-on-surface">RMS</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-primary text-[11px] font-semibold uppercase tracking-wider">
                Executive
              </span>
            </div>
            <p className="text-xs text-on-surface-variant">Enterprise Administration Suite v4.8</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Link to="/dashboard" className="px-3 py-1.5 rounded-lg bg-surface-container text-primary font-semibold hover:bg-surface-container-high">
            Open Live Portal →
          </Link>
        </div>
      </header>

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden my-8">
        <div className="lg:col-span-5 bg-primary-container text-white p-8 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 text-[11px] font-semibold uppercase tracking-wider mb-6">
              <span className="material-symbols-outlined text-[15px]">shield</span> Fiduciary Command
            </span>
            <h2 className="text-2xl font-bold mb-2">Institutional Authority</h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              Multi-unit restaurant management, central kitchen stock custody, branch attendance governance, and executive RBAC.
            </p>
          </div>

          <div className="mt-8 bg-slate-900/40 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between text-[11px] text-blue-200 uppercase mb-1">
              <span>Aggregated Network Flow</span>
              <span className="font-bold text-emerald-300 tabular-nums">14 Locations</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold tabular-nums">$184,920</span>
              <span className="text-xs text-emerald-300 font-semibold">+3.4% vs Par</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-8">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                Level 1 Authentication
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary text-[11px] font-bold">
                SSO &amp; RBAC
              </span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface">CEO Administration Portal</h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Sign in with your executive directory credentials to manage branches, accounts, and HQ stock.
            </p>
          </div>

          {/* Quick AC State Simulator */}
          <div className="flex flex-wrap gap-1.5 mb-4 text-[11px]">
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="px-2.5 py-1 rounded bg-surface-container-low hover:bg-surface-container font-medium"
            >
              Normal State
            </button>
            <button
              type="button"
              onClick={() =>
                setBanner({
                  type: 'error',
                  text: 'Invalid credentials: Corporate email or password did not match executive records.',
                })
              }
              className="px-2.5 py-1 rounded bg-error-container/50 text-on-error-container font-medium"
            >
              Simulate Invalid Login
            </button>
            <button
              type="button"
              onClick={() =>
                setBanner({
                  type: 'warning',
                  text: 'Account Disabled: nadia.alfayed@rms-executive.internal is suspended by governance.',
                })
              }
              className="px-2.5 py-1 rounded bg-amber-100 text-amber-900 font-medium"
            >
              Simulate Disabled Account
            </button>
            <Link
              to="/session-expired"
              className="px-2.5 py-1 rounded bg-surface-container-high text-primary font-medium"
            >
              Session Expired Screen
            </Link>
          </div>

          {banner && (
            <div
              role="alert"
              className={`mb-4 p-3 rounded-lg text-xs font-medium flex items-center gap-2 ${
                banner.type === 'error'
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-amber-50 text-amber-900 border border-amber-300'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{banner.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="exec-email" className="block text-xs font-semibold text-on-surface mb-1.5">
                Executive Username / Corporate Email
              </label>
              <input
                id="exec-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-secondary"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="exec-password" className="text-xs font-semibold text-on-surface">
                  Master Enterprise Credential
                </label>
                <Link to="/forgot-password" className="text-xs text-secondary font-semibold hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="exec-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-16 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-secondary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant font-semibold"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-lg bg-primary hover:bg-primary-container text-white font-semibold text-sm shadow transition-colors"
            >
              {loading ? 'Authenticating Executive Session…' : 'Sign In to Executive Portal'}
            </button>
          </form>
        </div>
      </div>

      <footer className="text-xs text-on-surface-variant">
        RMS Executive Administration Portal • Authorized C-Suite Access Only
      </footer>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('mark.mohsen@rms-executive.internal');
  const [status, setStatus] = useState('idle'); // idle | error | sent

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('sent');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <span className="inline-block px-2.5 py-1 rounded bg-surface-container text-primary text-[11px] font-bold uppercase mb-3">
          Credential Recovery
        </span>
        <h1 className="text-2xl font-bold text-on-surface">Executive Password Recovery</h1>
        <p className="text-sm text-on-surface-variant mt-1 mb-6">
          Enter your corporate directory email to receive a time-bound cryptographic reset link.
        </p>

        {status === 'sent' ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3">
            <div className="font-semibold text-sm">Recovery Token Dispatched</div>
            <p className="text-xs">
              If <b>{email}</b> matches an active executive account, a 15-minute reset link has been sent.
            </p>
            <div className="pt-2 flex gap-2">
              <Link
                to="/reset-password"
                className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold"
              >
                Proceed to Reset Password Form →
              </Link>
              <Link
                to="/sign-in"
                className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {status === 'error' && (
              <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                Enter a valid corporate email address.
              </div>
            )}
            <div>
              <label htmlFor="rec-email" className="block text-xs font-semibold mb-1.5">
                Enterprise Email / Account Identifier
              </label>
              <input
                id="rec-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-container"
            >
              Send Recovery Link
            </button>
            <div className="text-center pt-2">
              <Link to="/sign-in" className="text-xs font-semibold text-secondary hover:underline">
                ← Return to CEO Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 12) {
      setError('Master password must be at least 12 characters with mixed case and symbols.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Confirmation password does not match.');
      return;
    }
    setError('');
    setDone(true);
    setTimeout(() => navigate('/sign-in'), 1200);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <span className="inline-block px-2.5 py-1 rounded bg-surface-container text-primary text-[11px] font-bold uppercase mb-3">
          Security Rotation
        </span>
        <h1 className="text-2xl font-bold text-on-surface">Set New Master Password</h1>
        <p className="text-sm text-on-surface-variant mt-1 mb-6">
          Enforce minimum 12-character entropy policy for executive portal access.
        </p>

        {done ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold">
            Master password updated successfully! Redirecting to Sign In…
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div role="alert" className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="new-pass" className="block text-xs font-semibold mb-1.5">
                New Enterprise Password
              </label>
              <input
                id="new-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 12 characters"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label htmlFor="confirm-pass" className="block text-xs font-semibold mb-1.5">
                Confirm New Password
              </label>
              <input
                id="confirm-pass"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-container"
            >
              Save &amp; Update Credentials
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function SessionExpiredPage() {
  const navigate = useNavigate();
  const { user, login, logout } = usePortal();
  const [password, setPassword] = useState('ExecutiveMaster2026!');
  const [error, setError] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    const res = login(user?.email || 'mark.mohsen@rms-executive.internal', password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-900/95 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white text-on-surface rounded-2xl shadow-2xl p-8">
        <div className="flex items-center gap-2 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-xs font-semibold mb-4">
          <span className="material-symbols-outlined text-[18px]">timer_off</span>
          Idle Inactivity Lock (15m Security Policy)
        </div>
        <h1 className="text-2xl font-bold">Executive Session Timeout</h1>
        <p className="text-sm text-on-surface-variant mt-1 mb-6">
          Re-enter your Master Security Password for <b>{user?.fullName || 'Mark Mohsen'}</b> to resume your workspace without losing unsaved context.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleUnlock} className="space-y-4">
          <div>
            <label htmlFor="unlock-pass" className="block text-xs font-semibold mb-1.5">
              Master Security Password
            </label>
            <input
              id="unlock-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-container"
          >
            Re-Authenticate &amp; Resume Session
          </button>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/sign-in');
            }}
            className="w-full h-10 rounded-lg border border-slate-300 text-xs font-semibold text-on-surface-variant hover:bg-slate-50"
          >
            Terminate &amp; Switch Executive Account
          </button>
        </form>
      </div>
    </div>
  );
}
