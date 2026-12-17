#!/usr/bin/env python3
"""Compare the black-box execution register to its source workbook without printing source data."""

import csv
import sys
from collections import Counter
from pathlib import Path

try:
    from openpyxl import load_workbook
except ImportError:
    raise SystemExit("Missing dependency: install openpyxl to read the source workbook.")

ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "docs/testing/BLACK_BOX_TEST_CASES.xlsx"
REGISTER = ROOT / "docs/testing/BLACK_BOX_EXECUTION_REGISTER.csv"

SAME_TEXT_FIELDS = (
    ("Test Case Title", "Scenario"),
    (
        "Requirement / Acceptance Criterion",
        "Requirement / Acceptance Criterion (source wording; no stable REQ ID in workbook)",
    ),
    ("Preconditions", "Preconditions"),
    ("Numbered Test Steps", "Execution Steps"),
    ("Expected Result", "Expected Result"),
)


def normalize(value):
    return "" if value is None else str(value).strip()


def main():
    sheet = load_workbook(WORKBOOK, data_only=True, read_only=True).active
    rows = sheet.iter_rows(values_only=True)
    headers = next(rows)
    source_rows = [dict(zip(headers, row)) for row in rows if row and row[0]]

    with REGISTER.open(encoding="utf-8-sig", newline="") as stream:
        register_rows = list(csv.DictReader(stream))

    source_ids = [normalize(row.get("Test Case ID")) for row in source_rows]
    register_ids = [normalize(row.get("Test Case ID")) for row in register_rows]
    source_by_id = {case_id: row for case_id, row in zip(source_ids, source_rows)}
    register_by_id = {row["Test Case ID"]: row for row in register_rows}
    source_duplicates = [case_id for case_id, count in Counter(source_ids).items() if count > 1]
    duplicates = [case_id for case_id, count in Counter(register_ids).items() if count > 1]
    extra_ids = sorted(set(register_ids) - set(source_ids))
    mismatches = []

    for case_id, source in source_by_id.items():
        current = register_by_id.get(case_id)
        if current is None:
            mismatches.append((case_id, "missing register row"))
            continue
        for source_field, register_field in SAME_TEXT_FIELDS:
            if normalize(source.get(source_field)) != normalize(current.get(register_field)):
                mismatches.append((case_id, f"{source_field} differs"))

    missing_evidence = []
    for row in register_rows:
        paths = [part.strip().replace("\\", "/") for part in (row.get("Evidence Location") or "").split(";")]
        for path in filter(None, paths):
            if not (ROOT / Path(path)).exists():
                missing_evidence.append((row.get("Test Case ID", ""), path))

    missing_ids = sorted(set(source_ids) - set(register_ids))
    unmapped = sum(row.get("Requirement ID (existing matrix)") == "UNMAPPED" for row in register_rows)
    statuses = Counter(row.get("Status", "") for row in register_rows)

    print(f"Source cases: {len(source_rows)}")
    print(f"Register rows: {len(register_rows)}")
    print(f"Unique register IDs: {len(set(register_ids))}")
    print(f"Duplicate source IDs: {len(source_duplicates)}")
    print(f"Duplicate register IDs: {len(duplicates)}")
    print(f"Missing source IDs: {len(missing_ids)}")
    print(f"Extra register IDs: {len(extra_ids)}")
    print(f"Source text mismatches (5 fields/case): {len(mismatches)}")
    print(f"Missing evidence files: {len(missing_evidence)}")
    print(f"Requirement IDs marked UNMAPPED: {unmapped}")
    print("Register statuses: " + ", ".join(f"{key}={value}" for key, value in sorted(statuses.items())))

    if source_duplicates or duplicates or missing_ids or extra_ids or mismatches or missing_evidence or len(source_rows) != len(register_rows):
        print("Validation: FAIL")
        return 1
    print("Validation: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
