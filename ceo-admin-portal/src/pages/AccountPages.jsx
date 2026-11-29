import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ExecutiveLayout from '../components/ExecutiveLayout.jsx';
import { usePortal } from '../context/PortalContext.jsx';

const ROLES = [
  'CEO / Master Executive',
  'Branch General Manager',
  'Central Kitchen Director',
  'Inventory & Supply Controller',
  'HR & Attendance Auditor',
];

export function SystemAccountsPage() {
  const { accounts, updateAccount } = usePortal();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const filtered = accounts.filter((acc) => {
    const matchesSearch = `${acc.fullName} ${acc.email} ${acc.username}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || acc.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <ExecutiveLayout breadcrumb="System Accounts">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">Identity &amp; RBAC</span>
            <h1 className="text-2xl font-bold text-on-surface">System Accounts</h1>
            <p className="text-sm text-on-surface-variant">
              Provision corporate accounts, assign branch or HQ operational scopes, and enforce access governance
            </p>
          </div>
          <Link
            to="/accounts/create"
            className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-container shadow-sm"
          >
            + Create System Account
          </Link>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by full name, email, or username…"
            className="h-9 px-3 rounded-lg border border-slate-300 text-xs w-72"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-300 text-xs"
          >
            <option value="ALL">All Enterprise Roles</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <span className="text-xs text-on-surface-variant ml-auto tabular-nums">
            Showing {filtered.length} of {accounts.length} accounts
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant">
              <tr>
                <th className="py-3.5 px-5">Identity</th>
                <th className="py-3.5 px-4">Username</th>
                <th className="py-3.5 px-4">Enterprise Role</th>
                <th className="py-3.5 px-4">Operational Scope</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((acc) => (
                <tr key={acc.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-on-surface">{acc.fullName}</div>
                    <div className="text-xs text-on-surface-variant">{acc.email}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs">{acc.username}</td>
                  <td className="py-3.5 px-4 font-medium">{acc.role}</td>
                  <td className="py-3.5 px-4 text-xs text-on-surface-variant">{acc.scope}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        acc.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-800'
                      }`}
                    >
                      {acc.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right space-x-2">
                    <Link
                      to={`/accounts/${acc.id}`}
                      className="px-3 py-1.5 rounded-lg bg-surface-container text-primary text-xs font-semibold"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        updateAccount(acc.id, { status: acc.status === 'Active' ? 'Disabled' : 'Active' })
                      }
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-100"
                    >
                      {acc.status === 'Active' ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ExecutiveLayout>
  );
}

export function CreateAccountPage() {
  const navigate = useNavigate();
  const { branches, createAccount } = usePortal();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    username: '',
    password: 'Tmp#RmsExec2026!Xy9',
    role: 'Branch General Manager',
    scope: branches[0] ? `${branches[0].name} (${branches[0].code})` : 'Company-Wide',
    status: 'Active',
  });
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);

  const generatePassword = () => {
    const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
    setForm({ ...form, password: `Rms!${rand}#2026Exec` });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 12) {
      setError('Temporary password must be at least 12 characters.');
      return;
    }
    const res = createAccount(form);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setCreated(res.account);
  };

  return (
    <ExecutiveLayout breadcrumb="Create System Account">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-secondary">RBAC Provisioning</span>
            <h1 className="text-2xl font-bold text-on-surface">Create System Account</h1>
            <p className="text-sm text-on-surface-variant">
              Issue corporate LDAP credentials and bind strict branch or HQ operational scope
            </p>
          </div>
          <Link to="/accounts" className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold">
            ← Back to Accounts
          </Link>
        </div>

        {error && (
          <div role="alert" className="p-4 rounded-xl bg-error-container text-on-error-container text-xs font-semibold">
            {error}
          </div>
        )}

        {created && (
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm">
                Account Provisioned: {created.fullName} ({created.id})
              </div>
              <p className="text-xs mt-0.5">Role: {created.role} • Scope: {created.scope}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/accounts/${created.id}`)}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold"
            >
              View Account Details →
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold border-b border-slate-100 pb-3">1. User Identity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="acc-name" className="block text-xs font-semibold mb-1">
                  Full Legal Name *
                </label>
                <input
                  id="acc-name"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Omar Mansour"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="acc-email" className="block text-xs font-semibold mb-1">
                  Corporate Email Address *
                </label>
                <input
                  id="acc-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@rms-executive.internal"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label htmlFor="acc-user" className="block text-xs font-semibold mb-1">
                  Directory Username *
                </label>
                <input
                  id="acc-user"
                  required
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="o.mansour"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="acc-pass" className="text-xs font-semibold">
                    Initial Temporary Password *
                  </label>
                  <button
                    type="button"
                    onClick={generatePassword}
                    className="text-[11px] text-secondary font-semibold hover:underline"
                  >
                    Generate Random
                  </button>
                </div>
                <input
                  id="acc-pass"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold border-b border-slate-100 pb-3">2. Role &amp; Scope Governance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="acc-role" className="block text-xs font-semibold mb-1">
                  Enterprise Role Designation *
                </label>
                <select
                  id="acc-role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="acc-scope" className="block text-xs font-semibold mb-1">
                  Assigned Branch / Operational Scope *
                </label>
                <select
                  id="acc-scope"
                  value={form.scope}
                  onChange={(e) => setForm({ ...form, scope: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                >
                  <option value="Company-Wide (All Branches & HQ)">Company-Wide (All Branches &amp; HQ)</option>
                  <option value="Central Kitchen HQ (Stock-Only)">Central Kitchen HQ (Stock-Only)</option>
                  {branches.map((b) => (
                    <option key={b.id} value={`${b.name} (${b.code})`}>
                      {b.name} ({b.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-3">
            <Link to="/accounts" className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold">
              Cancel
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-container shadow"
            >
              Provision System Account
            </button>
          </div>
        </form>
      </div>
    </ExecutiveLayout>
  );
}

export function AccountDetailsPage() {
  const { id } = useParams();
  const { accounts, branches, updateAccount } = usePortal();
  const account = accounts.find((a) => a.id === id) || accounts[0];

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(() => ({ ...account }));
  const [confirmDisableOpen, setConfirmDisableOpen] = useState(false);
  const [toast, setToast] = useState('');

  if (!account) {
    return (
      <ExecutiveLayout breadcrumb="Account Not Found">
        <p className="text-sm">System account not found.</p>
      </ExecutiveLayout>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateAccount(account.id, {
      fullName: draft.fullName,
      email: draft.email,
      role: draft.role,
      scope: draft.scope,
    });
    setEditing(false);
    setToast('Account profile and RBAC scope updated.');
    setTimeout(() => setToast(''), 2500);
  };

  const toggleStatusConfirmed = () => {
    const nextStatus = account.status === 'Active' ? 'Disabled' : 'Active';
    updateAccount(account.id, { status: nextStatus });
    setConfirmDisableOpen(false);
    setToast(`System account status changed to ${nextStatus}.`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <ExecutiveLayout breadcrumb={`Account Details • ${account.username}`}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs bg-surface-container px-2 py-0.5 rounded font-bold text-primary">
                {account.id}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-xs font-semibold ${
                  account.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-800'
                }`}
              >
                {account.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface">{account.fullName}</h1>
            <p className="text-sm text-on-surface-variant">
              {account.role} • {account.scope}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft({ ...account });
                setEditing(!editing);
              }}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold"
            >
              {editing ? 'Cancel Edit' : 'Edit Account'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmDisableOpen(true)}
              className="px-4 py-2 rounded-lg border border-rose-300 text-rose-700 bg-rose-50 text-xs font-semibold"
            >
              {account.status === 'Active' ? 'Disable Account' : 'Re-Enable Account'}
            </button>
          </div>
        </div>

        {toast && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
            {toast}
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold">Identity &amp; RBAC Assignment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Full Legal Name</label>
              <input
                disabled={!editing}
                value={editing ? draft.fullName : account.fullName}
                onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Corporate Email</label>
              <input
                disabled={!editing}
                value={editing ? draft.email : account.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Enterprise Role</label>
              <select
                disabled={!editing}
                value={editing ? draft.role : account.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Operational Scope</label>
              <select
                disabled={!editing}
                value={editing ? draft.scope : account.scope}
                onChange={(e) => setDraft({ ...draft, scope: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 disabled:bg-slate-50"
              >
                <option value="Company-Wide (All Branches & HQ)">Company-Wide (All Branches &amp; HQ)</option>
                <option value="Central Kitchen HQ (Stock-Only)">Central Kitchen HQ (Stock-Only)</option>
                {branches.map((b) => (
                  <option key={b.id} value={`${b.name} (${b.code})`}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {editing && (
            <div className="pt-3 flex justify-end">
              <button type="submit" className="px-5 py-2 rounded-lg bg-primary text-white text-xs font-semibold">
                Save Account Changes
              </button>
            </div>
          )}
        </form>

        {/* Disable System Account Confirmation Modal */}
        {confirmDisableOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div role="dialog" aria-modal="true" className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <h2 className="text-lg font-bold text-on-surface">
                {account.status === 'Active'
                  ? `Disable System Account: ${account.fullName}?`
                  : `Re-Enable System Account: ${account.fullName}?`}
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {account.status === 'Active'
                  ? 'Revoking access will immediately terminate active JWT sessions and block portal sign-in for this user while preserving historical audit logs.'
                  : 'Restoring access will allow this user to authenticate into their assigned operational scope.'}
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmDisableOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={toggleStatusConfirmed}
                  className="px-4 py-2 rounded-lg bg-error text-white text-xs font-semibold"
                >
                  Confirm Status Change
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ExecutiveLayout>
  );
}
