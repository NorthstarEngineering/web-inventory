# RMS CEO Web Administration Portal (`ceo-admin-portal`)

**Author:** Mark Mohsen  
**Jira Scope:** `RMS-136` & Executive RMS Administration Portal Frontend  

## Implemented Screens (12 Screens — React 18 + Vite + React Router + Tailwind)

1. **CEO Sign-In (`/sign-in`)** — Corporate email & master credential authentication, password visibility toggle, invalid credential & disabled account banners.
2. **Executive Password Recovery (`/forgot-password`)** — Corporate email validation & time-bound recovery token dispatch.
3. **Reset Master Password (`/reset-password`)** — 12+ character password policy validation & confirmation check.
4. **Executive Session Expired (`/session-expired`)** — 15-minute idle lock screen with in-place re-authentication or account switch.
5. **CEO Executive Dashboard (`/dashboard`)** — Consolidated KPIs (Total Branches, Gross Sales Dine-In vs Delivery, Central Kitchen Stock-Only valuation & critical alerts, Workforce Attendance & Lateness, System Accounts), period switcher (`Today`, `This Week`, `Month to Date`, `Q3 Fiscal`), 7-day channel split, Approvals Dispatch (`Approve` / `Reject`), and Dining Branch Performance Registry.
6. **Branches Registry (`/branches`)** — Searchable & status-filterable dining branch table, CSV export, empty/error state handlers.
7. **Create Dining Branch (`/branches/create`)** — Basic Information (`Branch Name`, `Code`, `Address`, `Seating Capacity`, `Status`) + Attendance & Workforce Configuration (`Shift Start Time`, `Grace Period`, `Lateness Deduction Policy`, `Timezone`) with duplicate conflict check.
8. **Branch Details (`/branches/:id`)** — Core Branch Profile, Attendance Governance, Financial & Channel Yield, and inline profile editing.
9. **Central Kitchen Settings (`/central-kitchen`)** — Stock-Only HQ Commissary rules, chiller/freezer telemetry, safety buffer & auto-reorder toggles, fleet dispatch windows, and critical depletion alerts.
10. **System Accounts (`/accounts`)** — Corporate RBAC directory with search, role filtering, and quick status controls.
11. **Create System Account (`/accounts/create`)** — LDAP user identity + temporary password generator + Enterprise Role & Branch/HQ Operational Scope assignment.
12. **Account Details (`/accounts/:id`)** — Profile & RBAC scope editor plus confirmation modal for disabling/re-enabling system accounts.

## Quick Start

```bash
cd ceo-admin-portal
npm install
npm run dev
```

## Verification

```bash
npm test
npm run build
```
