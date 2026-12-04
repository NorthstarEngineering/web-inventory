import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext.jsx';

const PHASE_2_MODULES = [
  { label: 'Employees & Attendance', icon: 'badge' },
  { label: 'Menu & Recipes', icon: 'restaurant_menu' },
  { label: 'Inventory Management', icon: 'inventory_2' },
  { label: 'Sales & Orders', icon: 'point_of_sale' },
  { label: 'Financial & Costing', icon: 'monitoring' },
  { label: 'Audit Logs', icon: 'history_edu' },
];

export default function ExecutiveLayout({ breadcrumb, children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, branches } = usePortal();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/sign-in');
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('kitchen') || q.includes('stock')) navigate('/central-kitchen');
    else if (q.includes('account') || q.includes('user') || q.includes('role')) navigate('/accounts');
    else if (q.includes('branch') || q.includes('br-')) navigate('/branches');
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      {/* Left Executive Navigation Rail */}
      <aside
        className={`fixed inset-y-0 left-0 w-72 bg-inverse-surface text-inverse-on-surface z-50 flex flex-col justify-between transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
            <Link to="/dashboard" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-white font-bold shadow">
                RMS
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white leading-tight">RMS Executive</span>
                <span className="text-[11px] text-surface-variant uppercase tracking-wider">Portal v4.8</span>
              </div>
            </Link>
            <span className="text-[11px] bg-white/10 text-white px-2 py-0.5 rounded font-semibold">C-Suite</span>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            <NavLinkItem
              to="/dashboard"
              icon="dashboard"
              label="Dashboard"
              active={location.pathname === '/dashboard' || location.pathname === '/'}
              onClick={() => setMobileOpen(false)}
            />

            <div className="pt-4 pb-1 px-3 text-[11px] text-surface-variant uppercase tracking-wider font-semibold">
              Organization
            </div>
            <NavLinkItem
              to="/branches"
              icon="storefront"
              label="Branches"
              active={location.pathname.startsWith('/branches')}
              onClick={() => setMobileOpen(false)}
            />
            <NavLinkItem
              to="/central-kitchen"
              icon="kitchen"
              label="Central Kitchen"
              badge="Stock-Only"
              active={location.pathname.startsWith('/central-kitchen')}
              onClick={() => setMobileOpen(false)}
            />

            <div className="pt-4 pb-1 px-3 text-[11px] text-surface-variant uppercase tracking-wider font-semibold">
              Governance
            </div>
            <NavLinkItem
              to="/accounts"
              icon="manage_accounts"
              label="System Accounts"
              active={location.pathname.startsWith('/accounts')}
              onClick={() => setMobileOpen(false)}
            />

            <div className="pt-4 pb-1 px-3 text-[11px] text-surface-variant uppercase tracking-wider font-semibold">
              Auth &amp; Session Screens
            </div>
            <NavLinkItem
              to="/sign-in"
              icon="login"
              label="CEO Sign-In Screen"
              active={location.pathname === '/sign-in'}
              onClick={() => setMobileOpen(false)}
            />
            <NavLinkItem
              to="/forgot-password"
              icon="lock_reset"
              label="Forgot Password"
              active={location.pathname === '/forgot-password'}
              onClick={() => setMobileOpen(false)}
            />
            <NavLinkItem
              to="/reset-password"
              icon="password"
              label="Reset Password"
              active={location.pathname === '/reset-password'}
              onClick={() => setMobileOpen(false)}
            />
            <NavLinkItem
              to="/session-expired"
              icon="timer_off"
              label="Session Expired"
              active={location.pathname === '/session-expired'}
              onClick={() => setMobileOpen(false)}
            />

            <div className="pt-4 pb-1 px-3 text-[11px] text-surface-variant uppercase tracking-wider font-semibold">
              Enterprise Operations
            </div>
            {PHASE_2_MODULES.map((mod) => (
              <div
                key={mod.label}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-white/40 cursor-not-allowed"
              >
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px]">{mod.icon}</span>
                  <span>{mod.label}</span>
                </span>
                <span className="text-[10px] bg-white/10 text-white/50 px-1.5 py-0.5 rounded">Phase 2</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="bg-white/10 rounded-xl p-3.5 text-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] text-surface-variant font-semibold uppercase">System Scope</span>
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse" />
            </div>
            <p className="text-sm font-semibold">Company-Wide</p>
            <p className="text-[11px] text-white/70">Master Executive Authority</p>
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/80">
              <span>Live Synced</span>
              <span className="tabular-nums font-semibold">{branches.length} Branches</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        <header className="sticky top-0 h-16 bg-white/95 backdrop-blur border-b border-slate-200 z-40 px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-surface-container-low"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="flex items-center gap-2 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">corporate_fare</span>
              <span className="font-medium text-on-surface">RMS Central</span>
              <span>/</span>
              <span className="text-primary font-semibold">{breadcrumb}</span>
            </div>
            <form onSubmit={handleQuickSearch} className="hidden md:block relative w-72">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search branches, accounts, HQ..."
                className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-secondary/30"
              />
            </form>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/central-kitchen"
              title="Critical Kitchen Alerts"
              className="relative w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-error text-white text-[10px] font-bold flex items-center justify-center">
                4
              </span>
            </Link>

            <div className="flex items-center gap-2.5 bg-surface-container-low py-1.5 px-3 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                {(user?.fullName || 'MM')
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">{user?.fullName || 'Mark Mohsen'}</span>
                  <span className="text-[10px] bg-primary-fixed text-on-primary-fixed px-1.5 py-0.5 rounded font-bold">
                    CEO
                  </span>
                </div>
                <span className="text-[11px] text-on-surface-variant">Company-Wide Scope</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Executive Logout"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-on-error-container transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}

function NavLinkItem({ to, icon, label, badge, active, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
        active
          ? 'bg-primary text-white font-semibold shadow-sm'
          : 'text-white/80 hover:bg-white/10 hover:text-white'
      }`}
    >
      <span className="flex items-center gap-2.5">
        <span className="material-symbols-outlined text-[19px]">{icon}</span>
        <span>{label}</span>
      </span>
      {badge && (
        <span className="text-[10px] bg-tertiary-container text-on-tertiary-container px-1.5 py-0.5 rounded font-semibold">
          {badge}
        </span>
      )}
    </Link>
  );
}
