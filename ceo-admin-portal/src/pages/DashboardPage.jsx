import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ExecutiveLayout from '../components/ExecutiveLayout.jsx';
import { usePortal } from '../context/PortalContext.jsx';

const PERIOD_MULTIPLIERS = {
  Today: 1,
  'This Week': 6.4,
  'Month to Date': 24.8,
  'Q3 Fiscal': 76.5,
};

export default function DashboardPage() {
  const { branches, accounts, kitchen, approvals, handleApproval } = usePortal();
  const [period, setPeriod] = useState('Today');
  const [lastSynced, setLastSynced] = useState('Updated just now');

  const multiplier = PERIOD_MULTIPLIERS[period] || 1;
  const baseSales = branches.reduce((sum, b) => sum + (Number(b.dailyRevenue) || 0), 0) || 184920;
  const grossSales = Math.round(baseSales * multiplier);
  const activeBranches = branches.filter((b) => b.status === 'Active').length;
  const activeAccounts = accounts.filter((a) => a.status === 'Active').length;

  return (
    <ExecutiveLayout breadcrumb="CEO Executive Dashboard">
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                Consolidated Executive Suite
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Telemetry Active
              </span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface">CEO Executive Dashboard</h1>
            <p className="text-sm text-on-surface-variant">
              Company-wide restaurant branch performance, central kitchen custody, and governance approvals
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex bg-surface-container-low p-1 rounded-lg">
              {Object.keys(PERIOD_MULTIPLIERS).map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setPeriod(label)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    period === label ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLastSynced(`Synced ${new Date().toLocaleTimeString()}`)}
              className="px-3 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-primary flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">sync</span>
              <span>{lastSynced}</span>
            </button>
          </div>
        </div>

        {/* 5 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-on-surface-variant">Total Branches</span>
              <span className="material-symbols-outlined text-primary">storefront</span>
            </div>
            <div className="my-3">
              <div className="text-2xl font-bold tabular-nums">{branches.length} Locations</div>
              <p className="text-xs text-on-surface-variant mt-1">{activeBranches} Active Dining Outlets</p>
            </div>
            <Link to="/branches" className="text-xs font-semibold text-secondary hover:underline">
              Open Branches Registry →
            </Link>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-on-surface-variant">Gross Sales ({period})</span>
              <span className="material-symbols-outlined text-secondary">payments</span>
            </div>
            <div className="my-3">
              <div className="text-2xl font-bold tabular-nums">${grossSales.toLocaleString()}</div>
              <p className="text-xs text-on-surface-variant mt-1">Dine-In 64% • Delivery 36%</p>
            </div>
            <span className="text-[11px] text-outline">Top-line Gross Revenue</span>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-on-surface-variant">Central Kitchen (HQ)</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-tertiary-container text-on-tertiary-container font-bold">
                Stock-Only
              </span>
            </div>
            <div className="my-3">
              <div className="text-2xl font-bold tabular-nums">${kitchen.rawValuation.toLocaleString()}</div>
              <p className="text-xs text-error font-semibold mt-1">
                {kitchen.depletionAlerts.length} Critical Low Stock Alerts
              </p>
            </div>
            <Link to="/central-kitchen" className="text-xs font-semibold text-secondary hover:underline">
              Inspect Commissary →
            </Link>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-on-surface-variant">Workforce Attendance</span>
              <span className="material-symbols-outlined text-primary">badge</span>
            </div>
            <div className="my-3">
              <div className="text-2xl font-bold tabular-nums">482 Staff</div>
              <p className="text-xs text-emerald-700 font-semibold mt-1">96.4% On-Time • 14 Late Cases</p>
            </div>
            <span className="text-[11px] text-outline">Automated Payroll Policy</span>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-on-surface-variant">System Accounts</span>
              <span className="material-symbols-outlined text-primary">manage_accounts</span>
            </div>
            <div className="my-3">
              <div className="text-2xl font-bold tabular-nums">{accounts.length} Accounts</div>
              <p className="text-xs text-on-surface-variant mt-1">{activeAccounts} Active RBAC Identities</p>
            </div>
            <Link to="/accounts" className="text-xs font-semibold text-secondary hover:underline">
              Manage Governance →
            </Link>
          </div>
        </div>

        {/* Middle Grid: Channel Split + Executive Approvals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-on-surface">Revenue Channel Split (7-Day Trend)</h2>
                <p className="text-xs text-on-surface-variant">Consolidated Dine-In vs Delivery across active branches</p>
              </div>
              <Link to="/branches/create" className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold">
                + Create Branch
              </Link>
            </div>

            <div className="space-y-3">
              {[
                ['Mon', 72, 28, '$162,400'],
                ['Tue', 68, 32, '$171,100'],
                ['Wed', 65, 35, '$176,850'],
                ['Thu', 66, 34, '$181,300'],
                ['Fri', 62, 38, '$214,600'],
                ['Sat', 60, 40, '$229,400'],
                ['Sun', 64, 36, '$184,920'],
              ].map(([day, dineIn, delivery, total]) => (
                <div key={day} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <span className="col-span-1 font-semibold text-on-surface-variant">{day}</span>
                  <div className="col-span-8 h-3 rounded-full bg-surface-container overflow-hidden flex">
                    <div style={{ width: `${dineIn}%` }} className="bg-primary" title={`Dine-In ${dineIn}%`} />
                    <div style={{ width: `${delivery}%` }} className="bg-secondary-container" title={`Delivery ${delivery}%`} />
                  </div>
                  <span className="col-span-3 text-right font-semibold tabular-nums">{total}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="mb-4">
              <h2 className="text-base font-bold text-on-surface">Approvals Dispatch</h2>
              <p className="text-xs text-on-surface-variant">Executive sign-offs requiring Grade-0 CEO authority</p>
            </div>
            <div className="space-y-3">
              {approvals.map((item) => (
                <div key={item.id} className="p-3.5 rounded-xl bg-surface-container-low border border-slate-200/80">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-primary">{item.id} • {item.type}</span>
                    <span className="font-bold tabular-nums">{item.amount}</span>
                  </div>
                  <p className="text-sm font-semibold text-on-surface">{item.title}</p>
                  <div className="flex items-center justify-between mt-2.5">
                    <span className="text-xs text-on-surface-variant">By {item.requester}</span>
                    {item.status === 'Pending' ? (
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleApproval(item.id, 'Approved')}
                          className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-semibold"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApproval(item.id, 'Rejected')}
                          className="px-2.5 py-1 rounded bg-white border border-slate-300 text-xs font-semibold text-error"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded ${
                          item.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Dining Branch Performance Registry */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-on-surface">Dining Branch Performance Registry</h2>
              <p className="text-xs text-on-surface-variant">Click any branch to view profile, attendance policy, and channel yield</p>
            </div>
            <Link to="/branches" className="text-xs font-semibold text-secondary hover:underline">
              View Full Registry →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant">
                <tr>
                  <th className="py-3 px-5">Branch</th>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Manager</th>
                  <th className="py-3 px-4">Capacity</th>
                  <th className="py-3 px-4">Daily Gross</th>
                  <th className="py-3 px-4">On-Time</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {branches.map((branch) => (
                  <tr key={branch.id} className="hover:bg-slate-50/80">
                    <td className="py-3.5 px-5 font-semibold text-on-surface">{branch.name}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-primary">{branch.code}</td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{branch.manager}</td>
                    <td className="py-3.5 px-4 tabular-nums">{branch.seatingCapacity} seats</td>
                    <td className="py-3.5 px-4 font-semibold tabular-nums">${Number(branch.dailyRevenue).toLocaleString()}</td>
                    <td className="py-3.5 px-4 tabular-nums text-emerald-700 font-semibold">{branch.onTimeRate}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          branch.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : branch.status === 'Pre-Launch'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {branch.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Link
                        to={`/branches/${branch.id}`}
                        className="px-3 py-1 rounded-lg bg-surface-container text-primary text-xs font-semibold hover:bg-surface-container-high"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ExecutiveLayout>
  );
}
