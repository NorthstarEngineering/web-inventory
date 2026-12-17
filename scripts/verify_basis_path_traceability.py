#!/usr/bin/env python3
"""Validate CFG dimensions and exact ranks in the generated path matrix."""
from collections import defaultdict
from fractions import Fraction
import re
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_basis_path_traceability as build  # noqa: E402


CFG_FILES = {
    "PricingEngine.price": "PricingEngine-price.mmd",
    "PricingEngine.taxRate": "PricingEngine-taxRate.mmd",
    "PricingEngine.round2": "PricingEngine-round2.mmd",
    "CardValidator.normalize": "CardValidator-normalize.mmd",
    "CardValidator.isAcceptable": "CardValidator-isAcceptable.mmd",
    "CardValidator.isLuhnValid": "CardValidator-isLuhnValid.mmd",
    "CardValidator.detectBrand": "CardValidator-detectBrand.mmd",
    "DateUtil.isLeapYear": "DateUtil-isLeapYear.mmd",
    "DateUtil.daysInMonth": "DateUtil-daysInMonth.mmd",
    "DateUtil.dayOfYear": "DateUtil-dayOfYear.mmd",
    "DateUtil.daysBetween": "DateUtil-daysBetween.mmd",
    "OrderStateMachine.getState": "OrderStateMachine-getState.mmd",
    "OrderStateMachine.pay": "OrderStateMachine-pay.mmd",
    "OrderStateMachine.pack": "OrderStateMachine-pack.mmd",
    "OrderStateMachine.ship": "OrderStateMachine-ship.mmd",
    "OrderStateMachine.deliver": "OrderStateMachine-deliver.mmd",
    "OrderStateMachine.cancel": "OrderStateMachine-cancel.mmd",
    "OrderStateMachine.refund": "OrderStateMachine-refund.mmd",
    "RunLengthCodec.encode": "RunLengthCodec-encode.mmd",
    "RunLengthCodec.decode": "RunLengthCodec-decode.mmd",
}
EDGE_RE = re.compile(r"^\s*N(\d+).*?(-->|-\.->)(?:\|([^|]*)\|)?\s*N(\d+)", re.M)
NODE_RE = re.compile(r"\bN(\d+)\s*(?:\(\[|\[|\{)")


def exact_rank(rows):
    pivots = {}
    for original in rows:
        row = [Fraction(value) for value in original]
        for col, value in enumerate(row):
            if not value:
                continue
            if col in pivots:
                row = [left - value * right for left, right in zip(row, pivots[col])]
            else:
                pivots[col] = [item / value for item in row]
                break
    return len(pivots)


def graph(method):
    text = (ROOT / "docs/testing/diagrams/white-box-assignment" / CFG_FILES[method]).read_text(encoding="utf-8")
    parsed = EDGE_RE.findall(text)
    nodes = set(NODE_RE.findall(text)) - {dst for _, arrow, _, dst in parsed if arrow == "-.->"}
    solid = [(src, label.strip(), dst) for src, arrow, label, dst in parsed
             if arrow == "-->" and src in nodes and dst in nodes]
    exits = nodes - {src for src, _, _ in solid}
    edges = [(f"{int(src):02d}", label, "X" if dst in exits else f"{int(dst):02d}")
             for src, label, dst in solid]
    graph_nodes = (nodes - exits) | {"X"}
    complexity = len(edges) - len(graph_nodes) + 2  # each method CFG is one connected component
    return edges, len(graph_nodes), complexity


def vector(method, node_text, edges):
    nodes = node_text.split("→")
    lookup = {(src, dst): index for index, (src, _, dst) in enumerate(edges)}
    result = [0] * len(edges)
    for src, dst in zip(nodes, nodes[1:]):
        if (src, dst) not in lookup:
            raise RuntimeError(f"{method}: matrix route includes absent CFG edge {src}->{dst}")
        result[lookup[(src, dst)]] += 1
    return result


def main():
    prior = build.old_rows()
    executed = build.executable_rows()
    infeasible = build.infeasible_rows()
    graphs = {method: graph(method) for method in CFG_FILES}
    ranks = defaultdict(list)
    for row in prior + executed:
        method = row[1]
        ranks[method].append(vector(method, row[2], graphs[method][0]))

    print("Exact rational verification of current source CFGs and executed route vectors")
    structural = 0
    feasible_rank = 0
    for method in CFG_FILES:
        edges, nodes, complexity = graphs[method]
        method_rank = exact_rank(ranks[method])
        structural += complexity
        feasible_rank += method_rank
        print(f"{method}: N={nodes} E={len(edges)} V={complexity}; PASS routes={len(ranks[method])} exact rank={method_rank}")
        if method_rank > complexity:
            raise RuntimeError(f"{method}: executed vector rank exceeds structural complexity")

    print(f"Totals: 20 CFGs; structural V={structural}; executed feasible route rank={feasible_rank}; infeasible structural candidates={len(infeasible)}")
    print(f"Previous rows={len(prior)}; current executed rows={len(executed)}; PASS rows={len(prior)+len(executed)}")
    if structural != 126 or feasible_rank != 124 or len(prior) != 52 or len(executed) != 72 or len(infeasible) != 2:
        raise SystemExit("Unexpected basis matrix totals: inspect CFG changes, route inventory, and execution evidence")


if __name__ == "__main__":
    main()
