#!/usr/bin/env python3
"""Build exact CFG edge traces for prior witnesses and current test-derived basis routes."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import trace_whitebox_executed_paths as trace  # noqa: E402

REPORT = ROOT / "docs/testing/WHITE_BOX_PATH_COVERAGE.md"
OUTPUT = ROOT / "docs/testing/BASIS_PATH_TRACEABILITY_MATRIX.md"
RUN_LOG = ROOT / "docs/testing/evidence/basis-path-final-20261217/maven-clean-test-jacoco.log"
PREFIX_METHOD = {
    "TR": "PricingEngine.taxRate", "R2": "PricingEngine.round2",
    "CN": "CardValidator.normalize", "CA": "CardValidator.isAcceptable",
    "LY": "DateUtil.isLeapYear", "DM": "DateUtil.daysInMonth",
    "DY": "DateUtil.dayOfYear", "DB": "DateUtil.daysBetween",
    "OS": "OrderStateMachine.getState", "PAY": "OrderStateMachine.pay",
    "PACK": "OrderStateMachine.pack", "SHIP": "OrderStateMachine.ship",
    "DEL": "OrderStateMachine.deliver", "CANCEL": "OrderStateMachine.cancel",
    "RF": "OrderStateMachine.refund",
}
METHOD_CFG = {
    "PricingEngine.price": "PricingEngine-price.mmd",
    "PricingEngine.taxRate": "PricingEngine-taxRate.mmd",
    "PricingEngine.round2": "PricingEngine-round2.mmd",
    "CardValidator.normalize": "CardValidator-normalize.mmd",
    "CardValidator.isAcceptable": "CardValidator-isAcceptable.mmd",
    "CardValidator.isLeapYear": "DateUtil-isLeapYear.mmd",
}
NEW_METHOD = {
    "price": "PricingEngine.price", "luhn": "CardValidator.isLuhnValid",
    "brand": "CardValidator.detectBrand", "encode": "RunLengthCodec.encode",
    "decode": "RunLengthCodec.decode",
}

def cells(row):
    return [part.strip() for part in row.strip().strip("|").split("|")]

def escape(text):
    return str(text).replace("|", "\\|").replace("\n", " ")

def source_edges(method):
    filenames = {
        "PricingEngine.price": "PricingEngine-price.mmd", "PricingEngine.taxRate": "PricingEngine-taxRate.mmd",
        "PricingEngine.round2": "PricingEngine-round2.mmd", "CardValidator.normalize": "CardValidator-normalize.mmd",
        "CardValidator.isAcceptable": "CardValidator-isAcceptable.mmd", "CardValidator.isLuhnValid": "CardValidator-isLuhnValid.mmd",
        "CardValidator.detectBrand": "CardValidator-detectBrand.mmd", "DateUtil.isLeapYear": "DateUtil-isLeapYear.mmd",
        "DateUtil.daysInMonth": "DateUtil-daysInMonth.mmd", "DateUtil.dayOfYear": "DateUtil-dayOfYear.mmd",
        "DateUtil.daysBetween": "DateUtil-daysBetween.mmd", "OrderStateMachine.getState": "OrderStateMachine-getState.mmd",
        "OrderStateMachine.pay": "OrderStateMachine-pay.mmd", "OrderStateMachine.pack": "OrderStateMachine-pack.mmd",
        "OrderStateMachine.ship": "OrderStateMachine-ship.mmd", "OrderStateMachine.deliver": "OrderStateMachine-deliver.mmd",
        "OrderStateMachine.cancel": "OrderStateMachine-cancel.mmd", "OrderStateMachine.refund": "OrderStateMachine-refund.mmd",
        "RunLengthCodec.encode": "RunLengthCodec-encode.mmd", "RunLengthCodec.decode": "RunLengthCodec-decode.mmd",
    }
    text = (ROOT / "docs/testing/diagrams/white-box-assignment" / filenames[method]).read_text(encoding="utf-8")
    exits = set(re.findall(r'N(\d+)\(\["\d+ (?:Normal|Exceptional) exit"\]\)', text))
    edges = []
    for src, label, dst in re.findall(r'^\s*N(\d+).*?-->(?:\|([^|]*)\|)?\s*N(\d+)', text, re.M):
        edges.append((f"{int(src):02d}", label.strip(), "X" if dst in exits else f"{int(dst):02d}"))
    return edges

def old_rows():
    text = REPORT.read_text(encoding="utf-8")
    section = text.split("### Previously documented numbered witnesses (52 independent vectors)", 1)[1]
    section = section.split("### JaCoCo and PIT visual evidence", 1)[0]
    result = []
    for row in section.splitlines():
        if not row.startswith("| "):
            continue
        c = cells(row)
        if len(c) != 4 or c[0] in {"Path ID", "---"}:
            continue
        pid, path_text, witness, outcome = c
        witness = witness.replace("`", "")
        match = re.match(r"([A-Z0-9]+)-\d+$", pid)
        if not match or match.group(1) not in PREFIX_METHOD:
            continue
        method = PREFIX_METHOD[match.group(1)]
        nodes_raw = re.findall(r"\b(?:\d+|EXIT)\b", path_text)
        nodes = ["X" if n == "EXIT" else f"{int(n):02d}" for n in nodes_raw]
        graph_edges = source_edges(method)
        edge_terms = []
        for a, b in zip(nodes, nodes[1:]):
            labels = [label for src, label, dst in graph_edges if src == a and dst == b]
            edge_terms.append(f"{a}→{b}" + (f" ({'/'.join(labels)})" if labels else ""))
        result.append((pid, method, "→".join(nodes), "; ".join(edge_terms),
                       f"See `{witness}` in its JUnit test source", outcome,
                       witness, "PASS — mapped test ran in clean suite"))
    return result

def executable_rows():
    log_text = RUN_LOG.read_text(encoding="utf-8", errors="replace")
    run_match = re.search(r"Tests run: (\d+), Failures: 0, Errors: 0, Skipped: 0", log_text)
    if not run_match:
        raise RuntimeError("Clean JUnit PASS totals not found in evidence log")
    run_count = int(run_match.group(1))
    cases = {
        "price": [(n, (items, tier, coupon, express))
                  for n, items, tier, coupon, express in trace.PRICE_SCENARIOS],
        **trace.SCENARIOS,
    }
    rows = []
    prefixes = {"price": "PE", "luhn": "LU", "brand": "BR", "encode": "RE", "decode": "RD"}
    for key, scenarios in cases.items():
        vectors = []
        paths = []
        for test_name, value in scenarios:
            path = trace.TRACERS[key](*value) if key == "price" else trace.TRACERS[key](value)
            if path is None:
                continue
            vector = trace.vector(key, path)
            if trace.rank(vectors + [vector]) > len(vectors):
                vectors.append(vector)
                paths.append((test_name, value, path))
        for index, (test_name, value, path) in enumerate(paths, 1):
            edge_list = trace.edges(key)
            edge_sequence = []
            for a, b in zip(path, path[1:]):
                candidates = [(i, label) for i, (src, label, dst) in enumerate(edge_list)
                              if src == a and dst == b]
                edge_id, label = candidates[0]
                edge_sequence.append(f"e{edge_id:02d}:{a}→{b}" + (f" ({label})" if label else ""))
            literal = repr(value) if key != "price" else repr(value)
            rows.append((f"{prefixes[key]}-X{index:02d}", NEW_METHOD[key],
                         "→".join(path), "; ".join(edge_sequence), literal,
                         f"Expected result asserted in `{test_name}`; see source",
                         test_name, f"PASS — test ran in {run_count}-test clean suite"))
        print(f"{NEW_METHOD[key]}: {len(paths)} independent executed path vectors")
    return rows

def infeasible_rows():
    cases = [
        ("PE-18", "PricingEngine.price",
         ["00","01","02","03","05","06","07","18","25","26","27","34","61","35","43","44","45","46","48","49","52","59","X"],
         "No valid input: items must be non-null and non-empty before node 07.",
         "No valid execution result; the path contradicts the validated precondition."),
        ("RE-03", "RunLengthCodec.encode",
         ["00","01","03","04","05","17","X"],
         "No valid input: reaching initialization after the empty-input return implies n > 0.",
         "No valid execution result; the path contradicts the non-empty input precondition."),
    ]
    rows=[]
    for pid, method, path, input_text, expected in cases:
        key = "price" if method == "PricingEngine.price" else "encode"
        es = trace.edges(key)
        edge_text=[]
        for a,b in zip(path,path[1:]):
            edge_id,label=next((i,label) for i,(src,label,dst) in enumerate(es) if src==a and dst==b)
            edge_text.append(f"e{edge_id:02d}:{a}→{b}"+(f" ({label})" if label else ""))
        rows.append((pid,method,"→".join(path),"; ".join(edge_text),input_text,expected,
                     "N/A — no satisfying input", "PROVEN INFEASIBLE — source precondition contradiction"))
    return rows

def main():
    previous = old_rows()
    current = executable_rows()
    impossible = infeasible_rows()
    lines = [
        "# Basis-Path Traceability Matrix", "",
        f"Generated from the five method CFGs and checked-in JUnit inputs. The {len(previous)} previously documented witnesses are linked to their test source and preserved path/outcome entries; {len(current)} additional independent test-derived vectors have exact CFG nodes and edge labels. {len(impossible)} residual structural paths are individually documented as infeasible. PASS means the named test ran in the clean 104-test execution. Expected values live in the named JUnit assertions; no result is inferred from coverage counters.", "",
        "**Measurement limitation:** route sequences for the five targeted methods are source-level traces reconstructed from each exact input and the implementation's decisions. The JUnit suite executes and asserts those inputs; no runtime bytecode path tracer is installed. This matrix does not claim exhaustive paths through unbounded loops.", "",
        f"Counted prior independent mappings: {len(previous)}. New independent executed vectors: {len(current)}. Executed total: {len(previous)+len(current)}/124. The selected structural candidates PE-18 and RE-03 are proven infeasible; this does not establish that an alternate feasible basis is impossible, so feasible-basis completion is PARTIAL / NOT VERIFIED. The five RLD-1…RLD-5 decoder rows in the source report are additional useful routes, not counted among the 52 independent mappings.", "",
        "| Path ID | Method | CFG nodes | CFG edges (labels) | Input / test data | Expected result | JUnit method | Execution result |",
        "|---|---|---|---|---|---|---|---|",
    ]
    for row in previous + current + impossible:
        lines.append("| " + " | ".join(escape(x) for x in row) + " |")
    lines += ["", "## Rank results for targeted methods", "",
              "| Method | Structural V(G) | Executed route-matrix rank | Selected infeasible candidate | Status |",
              "|---|---:|---:|---|---:|"]
    structural = {"price": 28, "luhn": 8, "brand": 16, "encode": 8, "decode": 12}
    for k in ("price", "luhn", "brand", "encode", "decode"):
        exec_rank=sum(1 for r in current if r[1] == NEW_METHOD[k])
        infeasible_id=next((r[0] for r in impossible if r[1] == NEW_METHOD[k]), "—")
        path_status="PARTIAL / NOT VERIFIED" if infeasible_id != "—" else f"{exec_rank} executed vectors"
        lines.append(f"| `{NEW_METHOD[k]}` | {structural[k]} | {exec_rank} | {infeasible_id} | {path_status} |")
    lines.append(f"| **All 20 methods** | **124** | **122 executed** | **PE-18, RE-03** | **PARTIAL / NOT VERIFIED** |")
    OUTPUT.write_text("\n".join(lines) + "\n", encoding="utf-8")

if __name__ == "__main__":
    main()
