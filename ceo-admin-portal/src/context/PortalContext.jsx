import React, { createContext, useContext, useEffect, useState } from 'react';

const INITIAL_BRANCHES = [
  {
    id: 'BR-0101',
    code: 'BR-0101',
    name: 'Downtown Flagship',
    address: '450 Lexington Ave, Manhattan, NY 10017',
    city: 'New York, NY',
    seatingCapacity: 140,
    tableCount: 42,
    status: 'Active',
    shiftStart: '08:00',
    gracePeriodMinutes: 10,
    latenessMultiplier: '1.5x Hourly Deduction',
    timezone: 'America/New_York (EST)',
    manager: 'Elena Rostova',
    dailyRevenue: 28450,
    dineInPct: 68,
    deliveryPct: 32,
    staffCount: 46,
    onTimeRate: '98.2%',
  },
  {
    id: 'BR-0102',
    code: 'BR-0102',
    name: 'Midtown Culinary Hub',
    address: '820 7th Ave, New York, NY 10019',
    city: 'New York, NY',
    seatingCapacity: 110,
    tableCount: 34,
    status: 'Active',
    shiftStart: '08:30',
    gracePeriodMinutes: 10,
    latenessMultiplier: '1.5x Hourly Deduction',
    timezone: 'America/New_York (EST)',
    manager: 'David Thorne',
    dailyRevenue: 24180,
    dineInPct: 61,
    deliveryPct: 39,
    staffCount: 38,
    onTimeRate: '96.5%',
  },
  {
    id: 'BR-0103',
    code: 'BR-0103',
    name: 'Brooklyn Waterfront',
    address: '55 Water St, DUMBO, Brooklyn, NY 11201',
    city: 'Brooklyn, NY',
    seatingCapacity: 96,
    tableCount: 28,
    status: 'Active',
    shiftStart: '09:00',
    gracePeriodMinutes: 15,
    latenessMultiplier: '1.25x Hourly Deduction',
    timezone: 'America/New_York (EST)',
    manager: 'Tariq Al-Mansoor',
    dailyRevenue: 19840,
    dineInPct: 72,
    deliveryPct: 28,
    staffCount: 32,
    onTimeRate: '95.8%',
  },
  {
    id: 'BR-0104',
    code: 'BR-0104',
    name: 'SoHo Bistro Annex',
    address: '112 Mercer St, New York, NY 10012',
    city: 'New York, NY',
    seatingCapacity: 78,
    tableCount: 22,
    status: 'Under Renovation',
    shiftStart: '09:00',
    gracePeriodMinutes: 10,
    latenessMultiplier: '1.5x Hourly Deduction',
    timezone: 'America/New_York (EST)',
    manager: 'Clara Chen',
    dailyRevenue: 0,
    dineInPct: 0,
    deliveryPct: 0,
    staffCount: 14,
    onTimeRate: '97.0%',
  },
  {
    id: 'BR-0105',
    code: 'BR-0105',
    name: 'Upper East Terrace',
    address: '985 Madison Ave, New York, NY 10075',
    city: 'New York, NY',
    seatingCapacity: 124,
    tableCount: 36,
    status: 'Pre-Launch',
    shiftStart: '08:00',
    gracePeriodMinutes: 10,
    latenessMultiplier: '2.0x Strict Tier',
    timezone: 'America/New_York (EST)',
    manager: 'Julian Mercer',
    dailyRevenue: 12650,
    dineInPct: 58,
    deliveryPct: 42,
    staffCount: 29,
    onTimeRate: '94.9%',
  },
];

const INITIAL_ACCOUNTS = [
  {
    id: 'ACC-9001',
    fullName: 'Marcus Vance',
    email: 'marcus.vance@rms-executive.internal',
    username: 'm.vance',
    role: 'CEO / Master Executive',
    scope: 'Company-Wide (All Branches & HQ)',
    branchId: 'ALL',
    status: 'Active',
    lastLogin: '2 mins ago',
    mfaEnabled: true,
    department: 'Executive Board',
  },
  {
    id: 'ACC-9002',
    fullName: 'Elena Rostova',
    email: 'elena.rostova@rms-executive.internal',
    username: 'e.rostova',
    role: 'Branch General Manager',
    scope: 'Downtown Flagship (BR-0101)',
    branchId: 'BR-0101',
    status: 'Active',
    lastLogin: '18 mins ago',
    mfaEnabled: true,
    department: 'Branch Operations',
  },
  {
    id: 'ACC-9003',
    fullName: 'Henrik Lindqvist',
    email: 'henrik.lindqvist@rms-executive.internal',
    username: 'h.lindqvist',
    role: 'Central Kitchen Director',
    scope: 'Central Kitchen HQ (Stock-Only)',
    branchId: 'CK-HQ',
    status: 'Active',
    lastLogin: '44 mins ago',
    mfaEnabled: true,
    department: 'Commissary & Supply Chain',
  },
  {
    id: 'ACC-9004',
    fullName: 'David Thorne',
    email: 'david.thorne@rms-executive.internal',
    username: 'd.thorne',
    role: 'Branch General Manager',
    scope: 'Midtown Culinary Hub (BR-0102)',
    branchId: 'BR-0102',
    status: 'Active',
    lastLogin: '2 hours ago',
    mfaEnabled: true,
    department: 'Branch Operations',
  },
  {
    id: 'ACC-9005',
    fullName: 'Nadia Al-Fayed',
    email: 'nadia.alfayed@rms-executive.internal',
    username: 'n.alfayed',
    role: 'HR & Attendance Auditor',
    scope: 'Company-Wide Read',
    branchId: 'ALL',
    status: 'Disabled',
    lastLogin: '14 days ago',
    mfaEnabled: false,
    department: 'Workforce Governance',
  },
];

const INITIAL_KITCHEN = {
  facilityName: 'RMS Central Commissary & Cold-Chain Hub (HQ)',
  facilityCode: 'CK-HQ-01',
  mode: 'Stock-Only (No Direct Customer Dining / POS)',
  address: '1900 Industrial Pkwy, Long Island City, NY 11101',
  director: 'Henrik Lindqvist',
  rawValuation: 412800,
  dispatchesToday: 19,
  coldStorageTempC: 2.4,
  freezerTempC: -18.6,
  autoReorderEnabled: true,
  emergencyBufferPct: 18,
  dispatchWindows: [
    { id: 'DW-1', label: 'Morning Prep Wave', time: '05:30 AM', status: 'Completed', trucks: 9 },
    { id: 'DW-2', label: 'Midday Replenishment', time: '11:30 AM', status: 'In Transit', trucks: 6 },
    { id: 'DW-3', label: 'Evening Cold-Chain Run', time: '04:30 PM', status: 'Scheduled', trucks: 4 },
  ],
  depletionAlerts: [
    { id: 'AL-1', sku: 'CK-WAGYU-01', item: 'Prime Ribeye Sub-Primal', onHand: '42 kg', par: '120 kg', severity: 'Critical' },
    { id: 'AL-2', sku: 'CK-DAIRY-08', item: 'Cultured Unsalted Butter', onHand: '65 kg', par: '150 kg', severity: 'Critical' },
    { id: 'AL-3', sku: 'CK-OIL-03', item: 'Cold-Pressed Olive Oil (Tin)', onHand: '28 L', par: '90 L', severity: 'Warning' },
    { id: 'AL-4', sku: 'CK-FLOUR-02', item: 'Artisan 00 Flour Sacks', onHand: '34 bags', par: '100 bags', severity: 'Warning' },
  ],
};

const INITIAL_APPROVALS = [
  { id: 'APR-401', title: 'Emergency Cold-Chain Transfer — BR-0101', requester: 'Elena Rostova', amount: '$4,280', type: 'Stock Dispatch', status: 'Pending' },
  { id: 'APR-402', title: 'Overtime Cap Waiver — Brooklyn Waterfront', requester: 'Tariq Al-Mansoor', amount: '18 hrs', type: 'Workforce', status: 'Pending' },
  { id: 'APR-403', title: 'Pre-Launch Kitchen Equipment Sign-Off — BR-0105', requester: 'Julian Mercer', amount: '$19,500', type: 'CapEx', status: 'Pending' },
];

const PortalContext = createContext(null);

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    if (err instanceof SyntaxError || err instanceof DOMException) return fallback;
    throw err;
  }
}

function saveStored(key, payload) {
  try {
    if (payload === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(payload));
  } catch (err) {
    if (err instanceof DOMException) return;
    throw err;
  }
}

export function PortalProvider({ children }) {
  const [user, setUser] = useState(() =>
    loadStored('rms.ceo.user', {
      fullName: 'Mark Mohsen',
      email: 'mark.mohsen@rms-executive.internal',
      role: 'CEO',
      scope: 'Company-Wide Scope',
    })
  );
  const [sessionLocked, setSessionLocked] = useState(false);
  const [branches, setBranches] = useState(() => loadStored('rms.ceo.branches', INITIAL_BRANCHES));
  const [accounts, setAccounts] = useState(() => loadStored('rms.ceo.accounts', INITIAL_ACCOUNTS));
  const [kitchen, setKitchen] = useState(() => loadStored('rms.ceo.kitchen', INITIAL_KITCHEN));
  const [approvals, setApprovals] = useState(() => loadStored('rms.ceo.approvals', INITIAL_APPROVALS));

  useEffect(() => saveStored('rms.ceo.user', user), [user]);
  useEffect(() => saveStored('rms.ceo.branches', branches), [branches]);
  useEffect(() => saveStored('rms.ceo.accounts', accounts), [accounts]);
  useEffect(() => saveStored('rms.ceo.kitchen', kitchen), [kitchen]);
  useEffect(() => saveStored('rms.ceo.approvals', approvals), [approvals]);

  const login = (email, password) => {
    const matched = accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
    if (matched && matched.status === 'Disabled') {
      return { ok: false, reason: 'DISABLED', message: 'This executive account has been disabled by governance policy.' };
    }
    if (!password || password.length < 6) {
      return { ok: false, reason: 'INVALID', message: 'Invalid corporate credentials. Verify your Master Enterprise Password.' };
    }
    const nextUser = {
      fullName: matched?.fullName || 'Mark Mohsen',
      email: email.trim(),
      role: 'CEO',
      scope: 'Company-Wide Scope',
    };
    setUser(nextUser);
    setSessionLocked(false);
    return { ok: true, user: nextUser };
  };

  const logout = () => {
    setUser(null);
    setSessionLocked(false);
  };

  const createBranch = (payload) => {
    const duplicate = branches.some(
      (b) =>
        b.code.toLowerCase() === payload.code.trim().toLowerCase() ||
        b.name.toLowerCase() === payload.name.trim().toLowerCase()
    );
    if (duplicate) {
      return { ok: false, message: 'A dining branch with this Name or Code already exists in the registry.' };
    }
    const newBranch = {
      id: payload.code.trim(),
      code: payload.code.trim(),
      name: payload.name.trim(),
      address: payload.address.trim(),
      city: payload.city?.trim() || 'Corporate Metro',
      seatingCapacity: Number(payload.seatingCapacity) || 80,
      tableCount: Number(payload.tableCount) || 24,
      status: payload.status || 'Active',
      shiftStart: payload.shiftStart || '08:00',
      gracePeriodMinutes: Number(payload.gracePeriodMinutes) || 10,
      latenessMultiplier: payload.latenessMultiplier || '1.5x Hourly Deduction',
      timezone: payload.timezone || 'America/New_York (EST)',
      manager: payload.manager || 'Unassigned',
      dailyRevenue: 0,
      dineInPct: 65,
      deliveryPct: 35,
      staffCount: 0,
      onTimeRate: '100%',
    };
    setBranches((prev) => [newBranch, ...prev]);
    return { ok: true, branch: newBranch };
  };

  const updateBranch = (id, patch) => {
    setBranches((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const createAccount = (payload) => {
    const duplicate = accounts.some(
      (a) =>
        a.email.toLowerCase() === payload.email.trim().toLowerCase() ||
        a.username.toLowerCase() === payload.username.trim().toLowerCase()
    );
    if (duplicate) {
      return { ok: false, message: 'Duplicate corporate email or directory username detected in LDAP.' };
    }
    const newAccount = {
      id: `ACC-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      username: payload.username.trim(),
      role: payload.role,
      scope: payload.scope,
      branchId: payload.branchId || 'ALL',
      status: payload.status || 'Active',
      lastLogin: 'Never (Provisioned)',
      mfaEnabled: true,
      department: payload.department || 'Operations',
    };
    setAccounts((prev) => [newAccount, ...prev]);
    return { ok: true, account: newAccount };
  };

  const updateAccount = (id, patch) => {
    setAccounts((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const updateKitchen = (patch) => {
    setKitchen((prev) => ({ ...prev, ...patch }));
  };

  const handleApproval = (id, decision) => {
    setApprovals((prev) => prev.map((item) => (item.id === id ? { ...item, status: decision } : item)));
  };

  return (
    <PortalContext.Provider
      value={{
        user,
        sessionLocked,
        setSessionLocked,
        login,
        logout,
        branches,
        createBranch,
        updateBranch,
        accounts,
        createAccount,
        updateAccount,
        kitchen,
        updateKitchen,
        approvals,
        handleApproval,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used within PortalProvider');
  return ctx;
}
