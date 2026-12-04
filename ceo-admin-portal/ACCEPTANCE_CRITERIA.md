# Acceptance Criteria — RMS CEO Web Administration Portal

**Assignee:** Mark Mohsen  
**Repository:** `https://github.com/NorthstarEngineering/web-inventory`  
**Branch:** `feat/RMS-136-mark-mohsen-ceo-admin-portal`  
**Jira Reference:** `RMS-136` (and associated CEO Web Admin Portal stories)

---

## 1. Executive Authentication & Session Security (`/sign-in`, `/forgot-password`, `/reset-password`, `/session-expired`)

- **AC-1.1 (Valid Executive Login):**
  - **Given** an active executive account in the corporate directory,
  - **When** the CEO submits a valid corporate email and master password on `/sign-in`,
  - **Then** the user is authenticated with Company-Wide scope and redirected to `/dashboard`.
- **AC-1.2 (Invalid Credentials & Disabled Account Handling):**
  - **Given** the CEO Sign-In screen,
  - **When** invalid credentials or a disabled system account (`status = Disabled`) is submitted,
  - **Then** access is denied and an explicit security alert banner is displayed without exposing sensitive backend details.
- **AC-1.3 (Password Recovery & Reset Policy):**
  - **Given** `/forgot-password` and `/reset-password`,
  - **When** a corporate email requests recovery and submits a new password,
  - **Then** the form enforces a minimum 12-character password policy, verifies password confirmation matching, and redirects back to `/sign-in`.
- **AC-1.4 (Idle Session Timeout Re-Authentication):**
  - **Given** an expired or idle-locked executive session (`/session-expired`),
  - **When** the CEO re-enters their Master Security Password,
  - **Then** the session is restored directly to the portal; alternatively, clicking *Terminate & Switch Executive Account* clears session state and returns to `/sign-in`.

---

## 2. CEO Executive Dashboard (`/dashboard`)

- **AC-2.1 (Company-Wide KPI Telemetry):**
  - **Given** an authenticated CEO user on `/dashboard`,
  - **When** the dashboard loads or the reporting period (`Today`, `This Week`, `Month to Date`, `Q3 Fiscal`) changes,
  - **Then** the 5 executive KPI cards update dynamically: Total Branches, Gross Sales (Dine-In vs. Delivery split), Central Kitchen (`Stock-Only` valuation & critical low-stock count), Workforce Attendance & Lateness, and Active System Accounts.
- **AC-2.2 (Executive Approvals Dispatch):**
  - **Given** pending executive requests in the Approvals Dispatch panel,
  - **When** the CEO clicks **Approve** or **Reject**,
  - **Then** the request status updates immediately with visual status confirmation.
- **AC-2.3 (Dining Branch Performance Registry):**
  - **Given** the dashboard branch performance table,
  - **When** the CEO clicks **Details** on any branch row,
  - **Then** the portal navigates to `/branches/:id` for that specific branch.

---

## 3. Dining Branches Management (`/branches`, `/branches/create`, `/branches/:id`)

- **AC-3.1 (Branches Directory, Search, Filter & CSV Export):**
  - **Given** `/branches`,
  - **When** the CEO searches by branch name/code/address or filters by status (`Active`, `Pre-Launch`, `Under Renovation`),
  - **Then** matching branches are rendered accurately, empty/error states are handled gracefully, and **Export CSV** downloads the filtered registry.
- **AC-3.2 (Provision New Dining Branch & Attendance Rules):**
  - **Given** `/branches/create`,
  - **When** the CEO submits Basic Information (`Branch Name *`, `Code *`, `Street Address *`, `Seating Capacity`, `Initial Status`) and Workforce Attendance Configuration (`Shift Start Time *`, `Grace Period`, `Lateness Deduction Policy`, `Timezone`),
  - **Then** duplicate branch names/codes are rejected with a validation alert, and valid submissions add the branch to the registry and link to its details view.
- **AC-3.3 (Branch Details & Inline Editing):**
  - **Given** `/branches/:id`,
  - **When** the CEO toggles **Inline Edit Profile**, modifies branch capacity, status, or attendance shift parameters, and saves,
  - **Then** the updated configuration persists and displays a confirmation banner.

---

## 4. Central Kitchen Administration — Stock-Only Hub (`/central-kitchen`)

- **AC-4.1 (Stock-Only Architectural Enforcement):**
  - **Given** `/central-kitchen`,
  - **When** viewing the HQ Commissary configuration,
  - **Then** the facility is explicitly badged and locked as **Stock-Only** (no direct customer dining or POS sales), displaying cold-storage/freezer telemetry and fleet dispatch windows.
- **AC-4.2 (Safety Buffer, Auto-Reorder & Critical Alerts):**
  - **Given** Central Kitchen operational parameters,
  - **When** the CEO updates the Facility Designation, Emergency Safety Stock Buffer (%), or Auto-Reorder toggle and clicks **Save Central Kitchen Settings**,
  - **Then** the parameters persist and Critical Depletion Alerts remain visible with On-Hand vs. Par quantities.

---

## 5. System Accounts & RBAC Governance (`/accounts`, `/accounts/create`, `/accounts/:id`)

- **AC-5.1 (System Accounts Registry & Role Filtering):**
  - **Given** `/accounts`,
  - **When** searching by name/email/username or filtering by Enterprise Role,
  - **Then** the matching corporate accounts, assigned operational scopes (`Company-Wide`, `Central Kitchen HQ`, or specific `Branch`), and statuses (`Active` / `Disabled`) are displayed.
- **AC-5.2 (Provision System Account with Scope Binding):**
  - **Given** `/accounts/create`,
  - **When** the CEO enters Full Legal Name, Corporate Email, Directory Username, Temporary Password (or clicks **Generate Random**), Enterprise Role, and Operational Scope,
  - **Then** duplicate emails/usernames are blocked, and valid accounts are provisioned immediately into the directory.
- **AC-5.3 (Edit Account & Disable Confirmation Modal):**
  - **Given** `/accounts/:id`,
  - **When** the CEO clicks **Disable Account** (or **Re-Enable Account**),
  - **Then** a confirmation modal (`Disable System Account: <Name>?`) prompts for explicit confirmation before toggling access status.
