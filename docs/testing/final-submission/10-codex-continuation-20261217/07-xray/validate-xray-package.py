import csv
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PACKAGE = ROOT / "docs" / "testing" / "JIRA_XRAY_IMPORT"
VALID_STATUS = {"PASS", "FAIL", "NOT VERIFIED", "BLOCKED BY EXTERNAL DEPENDENCY", "BLOCKED BY OWNER", "SKIPPED", "NOT EXECUTED"}


def load_csv(name):
    path = PACKAGE / name
    raw = path.read_bytes()
    if not raw.startswith(b"\xef\xbb\xbf"):
        raise ValueError(f"{name}: expected UTF-8 BOM encoding")
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


tests = load_csv("tests.csv")
steps = load_csv("test-steps.csv")
results = load_csv("execution-results.csv")

required_test_fields = {"Test Case ID", "Summary", "Test Type", "Priority", "Preconditions", "Requirement ID", "Requirement / Acceptance Criterion", "Execution Status", "Defect ID", "Blocker"}
required_step_fields = {"Test Case ID", "Step Number", "Action", "Expected Result"}
required_result_fields = {"Test Case ID", "Execution Status", "Actual Result", "Evidence Location", "Blocker"}

for name, rows, required in (("tests.csv", tests, required_test_fields), ("test-steps.csv", steps, required_step_fields), ("execution-results.csv", results, required_result_fields)):
    if not rows:
        raise ValueError(f"{name}: no data rows")
    missing = required - set(rows[0])
    if missing:
        raise ValueError(f"{name}: missing headers {sorted(missing)}")

ids = [row["Test Case ID"].strip() for row in tests]
if len(ids) != len(set(ids)):
    raise ValueError("tests.csv: duplicate test IDs")
id_set = set(ids)
for name, rows in (("test-steps.csv", steps), ("execution-results.csv", results)):
    unknown = sorted({row["Test Case ID"] for row in rows} - id_set)
    if unknown:
        raise ValueError(f"{name}: unknown test references {unknown}")
if Counter(row["Test Case ID"] for row in results) != Counter(ids):
    raise ValueError("execution-results.csv: each test must have exactly one result row")
for row in tests:
    for field in ("Test Case ID", "Summary", "Test Type", "Preconditions", "Requirement ID", "Requirement / Acceptance Criterion", "Execution Status"):
        if not row[field].strip():
            raise ValueError(f"tests.csv: missing {field} for {row['Test Case ID']}")
step_ids = {row["Test Case ID"] for row in steps}
if step_ids != id_set:
    raise ValueError(f"test-steps.csv: cases with no linked steps: {sorted(id_set - step_ids)}")
step_pairs = [(row["Test Case ID"], row["Step Number"]) for row in steps]
if len(step_pairs) != len(set(step_pairs)):
    raise ValueError("test-steps.csv: duplicate step numbers for a test")
for row in tests + results:
    status = row["Execution Status"].strip()
    if status not in VALID_STATUS:
        raise ValueError(f"invalid status {status!r} for {row['Test Case ID']}")
for row in steps:
    if not row["Step Number"].isdigit() or not row["Action"].strip() or not row["Expected Result"].strip():
        raise ValueError(f"invalid/empty step in {row['Test Case ID']}")
for row in results:
    for field in ("Actual Result", "Evidence Location"):
        if not row[field].strip():
            raise ValueError(f"execution-results.csv: missing {field} for {row['Test Case ID']}")
    for ref in row["Evidence Location"].split("; "):
        if ref and not (ROOT / ref).exists():
            raise ValueError(f"missing evidence path {ref!r} for {row['Test Case ID']}")

print(f"PASS: {len(tests)} unique tests, {len(steps)} linked steps, {len(results)} execution rows")
print("Statuses:", dict(Counter(row["Execution Status"] for row in results)))
