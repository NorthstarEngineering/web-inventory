import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ExecutiveLayout from '../components/ExecutiveLayout.jsx';
import { usePortal } from '../context/PortalContext.jsx';

export function BranchesPage() {
  const { branches } = usePortal();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [simMode, setSimMode] = useState('NORMAL'); // NORMAL | EMPTY | ERROR

  const filtered = branches.filter((b) => {
    const matchesSearch = `${b.name} ${b.code} ${b.address} ${b.manager}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const exportCsv = () => {
    const header = ['Code,Name,Address,SeatingCapacity,ShiftStart,Status'];
    const rows = filtered.map((b) => `"${b.code}","${b.name}","${b.address}",${b.seatingCapacity},"${b.shiftStart}","${b.status}"`);
    const blob = new Blob([header.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rms-branches-registry.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ExecutiveLayout breadcrumb="Branches Registry">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">Organization Directory</span>
            <h1 className="text-2xl font-bold text-on-surface">Branches Registry</h1>
            <p className="text-sm text-on-surface-variant">
              Manage dining locations, seating capacity, attendance shift thresholds, and operational lifecycle
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50"
            >
              Export CSV
            </button>
            <Link
              to="/branches/create"
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-container shadow-sm"
            >
              + Create New Dining Branch
            </Link>
          </div>
        </div>

        {/* Filters & State Simulator */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by branch name, code, or address…"
              className="h-9 px-3 rounded-lg border border-slate-300 text-xs w-72"
            />
            {['ALL', 'Active', 'Pre-Launch', 'Under Renovation'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  statusFilter === st ? 'bg-primary text-white' : 'bg-surface-container-low text-on-surface-variant'
                }`}
              >
                {st === 'ALL' ? 'All Statuses' : st}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5 text-[11px]">
            {['NORMAL', 'EMPTY', 'ERROR'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSimMode(mode)}
                className={`px-2.5 py-1 rounded font-semibold ${
                  simMode === mode ? 'bg-secondary text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {simMode === 'ERROR' ? (
          <div role="alert" className="p-6 rounded-xl bg-error-container text-on-error-container text-sm font-semibold">
            Registry Telemetry Error: Unable to synchronize branch records. Click NORMAL to restore live feed.
          </div>
        ) : simMode === 'EMPTY' || filtered.length === 0 ? (
          <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-outline">storefront</span>
            <h2 className="text-lg font-bold">No Dining Branches Found</h2>
            <p className="text-xs text-on-surface-variant">
              Adjust your search criteria or provision a new dining branch into the corporate network.
            </p>
            <Link to="/branches/create" className="inline-block px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold">
              + Create Dining Branch
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant">
                <tr>
                  <th className="py-3.5 px-5">Branch Name</th>
                  <th className="py-3.5 px-4">Code</th>
                  <th className="py-3.5 px-4">Street Address</th>
                  <th className="py-3.5 px-4">Capacity</th>
                  <th className="py-3.5 px-4">Shift Start</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-5 font-semibold">{b.name}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-primary">{b.code}</td>
                    <td className="py-3.5 px-4 text-xs text-on-surface-variant">{b.address}</td>
                    <td className="py-3.5 px-4 tabular-nums">{b.seatingCapacity} seats ({b.tableCount} tables)</td>
                    <td className="py-3.5 px-4 tabular-nums">{b.shiftStart} ({b.gracePeriodMinutes}m grace)</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          b.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : b.status === 'Pre-Launch'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Link
                        to={`/branches/${b.id}`}
                        className="px-3 py-1.5 rounded-lg bg-surface-container text-primary text-xs font-semibold hover:bg-surface-container-high"
                      >
                        View / Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ExecutiveLayout>
  );
}

export function CreateBranchPage() {
  const navigate = useNavigate();
  const { branches, createBranch } = usePortal();
  const nextNum = String(branches.length + 101).padStart(4, '0');

  const [form, setForm] = useState({
    name: '',
    code: `BR-${nextNum}`,
    address: '',
    seatingCapacity: '120',
    tableCount: '32',
    status: 'Active',
    shiftStart: '08:00',
    gracePeriodMinutes: '10',
    latenessMultiplier: '1.5x Hourly Deduction',
    timezone: 'America/New_York (EST)',
    manager: 'Mark Mohsen',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.address.trim()) {
      setError('Branch Name and Physical Street Address are mandatory fields.');
      return;
    }
    const res = createBranch(form);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setSuccess(res.branch);
  };

  return (
    <ExecutiveLayout breadcrumb="Create New Dining Branch">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-secondary">Branch Provisioning</span>
            <h1 className="text-2xl font-bold text-on-surface">Create New Dining Branch</h1>
            <p className="text-sm text-on-surface-variant">
              Configure location profile, seating capacity, and automated workforce attendance rules
            </p>
          </div>
          <Link to="/branches" className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold">
            ← Back to Branches
          </Link>
        </div>

        {error && (
          <div role="alert" className="p-4 rounded-xl bg-error-container text-on-error-container text-xs font-semibold">
            {error}
          </div>
        )}

        {success && (
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm">Branch Provisioned Successfully: {success.name} ({success.code})</div>
              <p className="text-xs mt-0.5">Live telemetry and attendance policies are now active.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/branches/${success.id}`)}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold"
            >
              Open Branch Details →
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1 */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold border-b border-slate-100 pb-3">Section 1: Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="br-name" className="block text-xs font-semibold mb-1">
                  Branch Name *
                </label>
                <input
                  id="br-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Chelsea Harbor Dining"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="br-code" className="block text-xs font-semibold mb-1">
                  Code / Identifier *
                </label>
                <input
                  id="br-code"
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="br-address" className="block text-xs font-semibold mb-1">
                  Physical Location &amp; Street Address *
                </label>
                <input
                  id="br-address"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, District, City, Postal Code"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="br-seats" className="block text-xs font-semibold mb-1">
                  Seating Capacity (Max Occupancy)
                </label>
                <input
                  id="br-seats"
                  type="number"
                  min="1"
                  value={form.seatingCapacity}
                  onChange={(e) => setForm({ ...form, seatingCapacity: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="br-status" className="block text-xs font-semibold mb-1">
                  Initial Operational Status
                </label>
                <select
                  id="br-status"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                >
                  <option value="Active">Active</option>
                  <option value="Pre-Launch">Pre-Launch</option>
                  <option value="Under Renovation">Under Renovation</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold border-b border-slate-100 pb-3">
              Section 2: Attendance &amp; Workforce Configuration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="br-shift" className="block text-xs font-semibold mb-1">
                  Official Attendance Start Time *
                </label>
                <input
                  id="br-shift"
                  type="time"
                  required
                  value={form.shiftStart}
                  onChange={(e) => setForm({ ...form, shiftStart: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="br-grace" className="block text-xs font-semibold mb-1">
                  Grace Period Tolerance (Minutes)
                </label>
                <input
                  id="br-grace"
                  type="number"
                  min="0"
                  max="60"
                  value={form.gracePeriodMinutes}
                  onChange={(e) => setForm({ ...form, gracePeriodMinutes: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="br-penalty" className="block text-xs font-semibold mb-1">
                  Lateness Deduction Rate Policy
                </label>
                <select
                  id="br-penalty"
                  value={form.latenessMultiplier}
                  onChange={(e) => setForm({ ...form, latenessMultiplier: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                >
                  <option>1.25x Hourly Deduction</option>
                  <option>1.5x Hourly Deduction</option>
                  <option>2.0x Strict Tier</option>
                </select>
              </div>
              <div>
                <label htmlFor="br-tz" className="block text-xs font-semibold mb-1">
                  Operational Timezone
                </label>
                <input
                  id="br-tz"
                  value={form.timezone}
                  onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-3">
            <Link to="/branches" className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold">
              Cancel
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-container shadow"
            >
              Provision Dining Branch
            </button>
          </div>
        </form>
      </div>
    </ExecutiveLayout>
  );
}

export function BranchDetailsPage() {
  const { id } = useParams();
  const { branches, updateBranch } = usePortal();
  const branch = branches.find((b) => b.id === id) || branches[0];

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(() => ({ ...branch }));
  const [savedToast, setSavedToast] = useState(false);

  if (!branch) {
    return (
      <ExecutiveLayout breadcrumb="Branch Not Found">
        <p className="text-sm">Branch not found.</p>
      </ExecutiveLayout>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateBranch(branch.id, {
      name: draft.name,
      address: draft.address,
      seatingCapacity: Number(draft.seatingCapacity),
      status: draft.status,
      shiftStart: draft.shiftStart,
      gracePeriodMinutes: Number(draft.gracePeriodMinutes),
      latenessMultiplier: draft.latenessMultiplier,
    });
    setEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <ExecutiveLayout breadcrumb={`Branch Details • ${branch.code}`}>
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-primary bg-surface-container px-2 py-0.5 rounded">
                {branch.code}
              </span>
              <span className="text-xs font-semibold text-emerald-700">{branch.status}</span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface">{branch.name}</h1>
            <p className="text-sm text-on-surface-variant">{branch.address}</p>
          </div>
          <div className="flex gap-2">
            <Link to="/branches" className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold">
              ← Registry
            </Link>
            <button
              type="button"
              onClick={() => {
                setDraft({ ...branch });
                setEditing(!editing);
              }}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold"
            >
              {editing ? 'Cancel Edit' : 'Inline Edit Profile'}
            </button>
          </div>
        </div>

        {savedToast && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
            Branch configuration saved and synchronized across payroll &amp; POS gateways.
          </div>
        )}

        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold">Core Branch Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Branch Name</label>
                <input
                  disabled={!editing}
                  value={editing ? draft.name : branch.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  Branch Code (Read-Only)
                </label>
                <input
                  disabled
                  value={branch.code}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-slate-100 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Seating Capacity</label>
                <input
                  type="number"
                  disabled={!editing}
                  value={editing ? draft.seatingCapacity : branch.seatingCapacity}
                  onChange={(e) => setDraft({ ...draft, seatingCapacity: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Operational Status</label>
                <select
                  disabled={!editing}
                  value={editing ? draft.status : branch.status}
                  onChange={(e) => setDraft({ ...draft, status: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
                >
                  <option value="Active">Active</option>
                  <option value="Pre-Launch">Pre-Launch</option>
                  <option value="Under Renovation">Under Renovation</option>
                </select>
              </div>
            </div>

            <h2 className="text-base font-bold pt-4 border-t border-slate-100">
              Attendance &amp; Workforce Governance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Shift Start</label>
                <input
                  type="time"
                  disabled={!editing}
                  value={editing ? draft.shiftStart : branch.shiftStart}
                  onChange={(e) => setDraft({ ...draft, shiftStart: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Grace Period (Min)</label>
                <input
                  type="number"
                  disabled={!editing}
                  value={editing ? draft.gracePeriodMinutes : branch.gracePeriodMinutes}
                  onChange={(e) => setDraft({ ...draft, gracePeriodMinutes: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Lateness Policy</label>
                <input
                  disabled={!editing}
                  value={editing ? draft.latenessMultiplier : branch.latenessMultiplier}
                  onChange={(e) => setDraft({ ...draft, latenessMultiplier: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
                />
              </div>
            </div>

            {editing && (
              <div className="pt-3 flex justify-end">
                <button type="submit" className="px-5 py-2 rounded-lg bg-primary text-white text-xs font-semibold">
                  Save Branch Updates
                </button>
              </div>
            )}
          </section>

          <section className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold">Financial &amp; Channel Yield</h2>
            <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
              <div className="text-xs text-on-surface-variant">Daily Gross Sales</div>
              <div className="text-2xl font-bold tabular-nums">${Number(branch.dailyRevenue).toLocaleString()}</div>
              <div className="text-xs text-on-surface-variant">
                Dine-In {branch.dineInPct}% • Delivery {branch.deliveryPct}%
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low space-y-1">
              <div className="text-xs text-on-surface-variant">Assigned General Manager</div>
              <div className="text-sm font-bold">{branch.manager}</div>
              <div className="text-xs text-emerald-700 font-semibold">
                {branch.staffCount} Active Staff • {branch.onTimeRate} On-Time
              </div>
            </div>
          </section>
        </form>
      </div>
    </ExecutiveLayout>
  );
}
