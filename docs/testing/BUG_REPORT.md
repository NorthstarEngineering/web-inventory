# Website bug investigation — 2026-12-17

## New defects

**Confirmed: 0. The required two-new-bug target remains NOT VERIFIED.** No speculative source observation or historical fixed defect is reported as a new application bug.

## Reproduction checks performed

Environment: local frontend `http://127.0.0.1:5173`, local Inventory API `http://127.0.0.1:8080`, Chromium via Playwright, JavaScript frontend + local backend, 2026-12-17. The frontend returned HTTP 200; no account credentials were supplied.

| Candidate behavior checked | Preconditions and reproduction | Expected | Actual | Outcome |
|---|---|---|---|---|
| Unauthenticated deep links might expose protected screens | With a clean browser session, navigate directly to `/products`, `/profile`, and `/users`. | Each route redirects to `/login`; protected content is not rendered. | All three routes redirected to `/login`; no access token was present. | Reproduced expected behavior; no defect. |
| Unauthenticated API request might expose branch data | Send `GET /api/v1/branches` with no Authorization header. | Authentication boundary rejects request. | HTTP **401**. | Reproduced expected behavior; no defect. |
| Invalid login may expose account validity or leave a broken login state | Submit a reserved `.test` invalid email and deliberately invalid password on `/login`. | Generic credential error; remain unauthenticated on `/login`. | Generic error shown; URL stayed `/login`. | Reproduced expected behavior; no defect. |

Execution evidence: `docs/testing/evidence/final-technical-handoff-20261217/playwright-final.log` (browser assertions) and `docs/testing/E2E_TESTING_REPORT.md`. These are negative/security-boundary checks; they do not substitute for authenticated feature verification.

## Unresolved defect discovery scope

The source cases TC-E2E-001..008 include authenticated login, profile/password, branch, product, stock, notification, dashboard, and report workflows. Each was skipped because `E2E_EMAIL` and `E2E_PASSWORD` were absent. Role-based authorization also requires valid accounts with distinct roles. Therefore those workflows could not be used to confirm or exclude application defects. No screenshots or logs of a confirmed product failure exist, so no bug record with severity/priority has been fabricated.

The historical fixed defects (`BUG-01..BUG-10` and `UX-01`) remain in `docs/BUG_AND_TEST_REPORT.md` and are not counted as new findings.


## Final scope status — 2026-12-17

No new defect was confirmed. The requirement to discover two genuine website defects is NOT VERIFIED, not PASS: authenticated workflows were not executed because authorized E2E credentials are absent and the frontend/API were not running during final reconciliation. Historical fixed defects remain separate.
