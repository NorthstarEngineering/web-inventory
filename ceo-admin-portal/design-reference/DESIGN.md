---
name: Executive RMS Portal
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#444651'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#757682'
  outline-variant: '#c5c5d3'
  surface-tint: '#4059aa'
  primary: '#00236f'
  on-primary: '#ffffff'
  primary-container: '#1e3a8a'
  on-primary-container: '#90a8ff'
  inverse-primary: '#b6c4ff'
  secondary: '#0051d5'
  on-secondary: '#ffffff'
  secondary-container: '#316bf3'
  on-secondary-container: '#fefcff'
  tertiary: '#003120'
  on-tertiary: '#ffffff'
  tertiary-container: '#004a32'
  on-tertiary-container: '#4ac08f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#00164e'
  on-primary-fixed-variant: '#264191'
  secondary-fixed: '#dbe1ff'
  secondary-fixed-dim: '#b4c5ff'
  on-secondary-fixed: '#00174b'
  on-secondary-fixed-variant: '#003ea8'
  tertiary-fixed: '#85f8c4'
  tertiary-fixed-dim: '#68dba9'
  on-tertiary-fixed: '#002114'
  on-tertiary-fixed-variant: '#005137'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  data-metric:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  data-tabular:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-lg: 1.5rem
  margin: 1rem
  margin-md: 1.5rem
  margin-lg: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

The design system serves C-suite executives, multi-unit franchise operators, and executive culinary directors managing complex, high-volume restaurant enterprises. The brand personality conveys institutional authority, operational precision, fiduciary clarity, and calm control amidst volatile operational realities.

The interface combines **Corporate / Modern** discipline with **Minimalist** density management:
- Clean white and cool-slate surfaces prevent cognitive fatigue across long analytical sessions.
- High-contrast visual anchoring directs focus immediately to critical alerts (e.g., stock depletion, labor variances, revenue dips).
- Pure structural grid discipline replaces decorative elements, treating layout as an analytical instrument.
- Tactile, crisp interactions feature restrained motion (micro-transitions below 150ms) to ensure immediate responsiveness.

## Colors

The palette balances administrative neutrality with strict semantic color coding for multi-location performance metrics:

- **Primary Canvas & Neutrals**: Surface rendering relies on an off-white foundation (`#F8FAFC`) to minimize glare, paired with `#FFFFFF` for elevated analytic cards. Slate steps (`#E2E8F0`, `#CBD5E1`) define structural gridlines and metric containers. Text uses `#0F172A` (slate-900) for primary analytical data and `#334155` (slate-700) for supporting copy.
- **Enterprise Brand**: Deep Navy (`#1E3A8A`) establishes executive authority for primary navigation anchors, selected table rows, and key actions. Royal Blue (`#2563EB`) handles interactive links, active pagination steps, and primary interactive buttons with hover states at `#1D4ED8`.
- **Operational Status & Semantics**:
  - **Success / Healthy Margins**: Emerald (`#059669`) with subtle `#ECFDF5` container tints for positive target attainment, operational readiness, and resolved alerts.
  - **Warning / Stock Alerts**: Amber (`#D97706`) with `#FFFBEB` backgrounds for par-level deficits, inventory depletion risks, and overtime thresholds.
  - **Critical / Lateness / Shrinkage**: Rose (`#DC2626`) with `#FEF2F2` backgrounds for compliance violations, gross revenue leakage, and kitchen delays.
  - **Central Kitchen & Logistics**: Violet (`#7C3AED`) with `#F5F3FF` fills to isolate commissary batches, transfer manifests, and supply pipeline modules.

## Typography

The type system is built on **Inter** to ensure maximum legibility when reading dense reports, table grids, and executive summaries.

- **Tabular Figures**: All data displays, currencies, inventory quantities, percentages, and time durations must apply the OpenType feature `font-variant-numeric: tabular-nums;` (or CSS `tnum`). This prevents layout shift across live real-time socket updates.
- **Section Headers & Metric Cards**: Primary executive summary figures leverage `data-metric` with tight negative tracking (`-0.02em`), emphasizing financial values without consuming vertical space.
- **Micro-Copy & System Tags**: `label-sm` applies uppercase transformation with expanded letter-spacing (`0.04em`) exclusively for status pills, badge containers, and column group headers.

## Layout & Spacing

The portal uses a structured **fluid-responsive layout system** designed to adapt across multi-monitor executive setups down to mobile floor-check devices:

- **Desktop (1280px and above)**: A 12-column fluid grid system with `gutter-lg` (24px) gutters and `margin-lg` (32px) margins. A persistent 260px left navigation rail is paired with a sticky 64px top administrative header.
- **Tablet (768px - 1279px)**: The navigation rail collapses to an icon-only 72px rail. Grid transitions to an 8-column layout with `gutter` (16px) gutters and `margin-md` (24px) outer section margins.
- **Mobile (below 768px)**: Navigation converts to a drawer sheet overlay. A 4-column layout is enforced with `margin` (16px) outer canvas margins. Multi-column financial tables convert into stacked summary cards with accordion disclosures.
- **Vertical Spacing Rhythms**: Component internals strictly adhere to 4px multiples: dense table rows maintain a fixed 40px height, standard rows 48px, and metric cards enforce `space-lg` (24px) internal padding.

## Elevation & Depth

Visual hierarchy relies on crisp borders and tonal layering rather than heavy drop shadows:

- **Canvas Level (Elevation 0)**: Base application background set at `#F8FAFC`. Zero elevation, non-interactive foundation.
- **Card & Data Container Level (Elevation 1)**: Elevated on `#FFFFFF` backgrounds bordered by an explicit 1px stroke of `#E2E8F0`. Depth is reinforced with a subtle, non-intrusive shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.02)`.
- **Dropdowns & Popovers (Elevation 2)**: Used for action menus, date range pickers, and filter popovers. Rendered on `#FFFFFF` with a 1px border `#CBD5E1` and ambient elevation: `0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.03)`.
- **Slide-over Drawers & Modals (Elevation 3)**: Modals and order audit side-drawers sit atop a 40% opacity `#0F172A` backdrop blur. Surface rests on `0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.05)`.
- **State Changes**: On hover, interactive analytical cards do not jump upward; instead, they transition their border color from `#E2E8F0` to `#CBD5E1` with an ambient glow shadow shift.

## Shapes

The design system implements a **Soft** shape language (`roundedness: 1`), conveying enterprise precision, space optimization, and operational efficiency:

- **Base Elements**: Buttons, text inputs, search fields, table headers, and alert banners use `0.25rem` (4px) corner radii.
- **Card Containers**: Primary analytics modules, KPI metrics, chart panels, and modal shells use `rounded-lg` at `0.5rem` (8px).
- **Overlays & Drawers**: Slide-over panels retain 0px corners on their docking edges and `rounded-xl` (`0.75rem` / 12px) on mobile bottom sheets.
- **Status Pills & Chips**: Pill-like badge indicators (e.g., "Phase 2", "In Transit", "Critical Deficit") use full circular borders (`9999px`) to create clear shape differentiation against rectangular inputs and square data cells.

## Components

### Buttons
- **Primary**: Solid Deep Navy (`#1E3A8A`) background, white text, 4px radius, 36px standard height (`space-md` horizontal padding). Hover: `#1D4ED8`. Active: `#172554`. Focus: 2px ring offset with `#2563EB`.
- **Secondary**: `#FFFFFF` background, 1px border in `#CBD5E1`, text `#334155`. Hover: `#F8FAFC` background with text `#0F172A`.
- **Destructive**: Soft red `#FEF2F2` background, text `#DC2626`, 1px border in `#FECACA`. Hover: `#DC2626` solid with white text.

### Topbar & Navigation Rail
- **Sidebar**: Dark slate theme (`#0F172A`) for high executive contrast. Navigation items feature 36px height, text in `#94A3B8`, leading operational icons (20px), and an active state marked by `#1E293B` background with a 3px `#2563EB` left border marker.
- **Module Status Badges**: Modules in development or limited rollout feature inline badges with `label-sm` typography, `#1E293B` background, and `#94A3B8` text reading "Phase 2" or "Beta".
- **Topbar**: Fixed 64px height, `#FFFFFF` background, bottom border in `#E2E8F0`. Contains:
  - RMS wordmark paired with an interactive branch/entity switcher selector (`#F1F5F9` background, `0.25rem` radius).
  - Breadcrumb navigation pathing using `#64748B` separators.
  - Global search field (280px width) with keyboard shortcut trigger (`Ctrl + K`).
  - Alert center badge icon with real-time discrepancy counter in `#DC2626`.
  - Executive profile avatar with initial initials and quick dropdown menu.

### Data Tables
- **Container**: Border in `#E2E8F0` with `0.5rem` rounded outer corners. Zero outer drop shadow.
- **Header**: `#F8FAFC` background, 36px height, bottom border in `#CBD5E1`. Typography set to `label-sm`, uppercase, `#64748B`.
- **Rows**: Alternating rows optional; standard is clean `#FFFFFF` with `#F8FAFC` on hover. 44px dense row height. Cells enforce tabular numeric formatting with right-alignment for all monetary, volumetric, and percentage metrics.
- **Action Column**: Pinned right-side column with ghost icon triggers (`#64748B` to `#0F172A` on hover) revealing row actions.

### Metric / KPI Cards
- Base surface `#FFFFFF` with a 1px `#E2E8F0` border, `space-lg` internal padding.
- Card layout: Top row holds the metric title (`label-md`, `#64748B`) alongside the contextual scope icon. Center displays the numeric balance in `data-metric`. Bottom row features delta indicators: an up/down arrow pill displaying percentage variance compared to last period, tinted green (`#ECFDF5`/`#059669`) or red (`#FEF2F2`/`#DC2626`).

### Input Fields & Controls
- **Inputs**: 36px height, `#FFFFFF` surface, 1px border in `#CBD5E1`, text in `#0F172A`, placeholder in `#94A3B8`. Focus ring: 1px `#2563EB` with a soft blue spread.
- **Checkboxes & Radios**: 16px square/circle, border `#CBD5E1`. Checked state: solid `#2563EB` fill with white indicator icon.
- **Status Pills**: 22px height, 8px horizontal padding, full pill radius. Strict semantic application:
  - Open / OK: `#ECFDF5` fill, `#059669` text.
  - Warning / Par Level: `#FFFBEB` fill, `#D97706` text.
  - Critical / Overdue: `#FEF2F2` fill, `#DC2626` text.
  - Central Commissary: `#F5F3FF` fill, `#7C3AED` text.

### Modals, Drawers & Toast Notifications
- **Modals**: Fixed max-width variants (480px, 640px, 800px), centered with `0.5rem` radius, bordered header and footer actions.
- **Slide-out Drawers**: Slide from right edge (440px width on desktop) for granular drill-downs (e.g., complete ingredient waste logs, shift audit trails) without losing parent page context.
- **Toast Alerts**: Pinned top-right (24px margin), 320px width, floating with Elevation 2 depth. Left edge has a 4px semantic indicator bar matching status severity.