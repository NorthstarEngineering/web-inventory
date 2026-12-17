#!/usr/bin/env python3
"""Validate source CFG size and generate an exact edge-vector basis from Mermaid CFGs."""
from __future__ import annotations
import argparse
import re
from collections import deque
from fractions import Fraction
from pathlib import Path

EDGE = re.compile(r"^\s*N(\d+).*?(-->|-\.->)(?:\|([^|]*)\|)?\s*N(\d+)", re.M)
NODE = re.compile(r"\bN(\d+)\s*(?:\(\[|\[|\{)")
EXIT = re.compile(r'\bN(\d+)\(\["\d+ (?:Normal|Exceptional) exit"\]\)')
ENTRY = re.compile(r'\bN(\d+)\(\["\d+ Entry"\]\)')
METHODS = {
    "PricingEngine.price": ("PricingEngine-price.mmd", 28),
    "CardValidator.isLuhnValid": ("CardValidator-isLuhnValid.mmd", 8),
    "CardValidator.detectBrand": ("CardValidator-detectBrand.mmd", 16),
    "RunLengthCodec.encode": ("RunLengthCodec-encode.mmd", 8),
    "RunLengthCodec.decode": ("RunLengthCodec-decode.mmd", 12),
}

def bfs(adj, start, goal):
    queue = deque([(start, [])])
    seen = {start}
    while queue:
        node, path = queue.popleft()
        if node == goal:
            return path
        for edge_id, nxt in adj.get(node, ()):
            if nxt not in seen:
                seen.add(nxt)
                queue.append((nxt, path + [edge_id]))
    return None

def exact_rank(rows):
    pivots = {}
    for source in rows:
        row = [Fraction(x) for x in source]
        for col in range(len(row)):
            if row[col] == 0:
                continue
            if col in pivots:
                factor = row[col]
                row = [x - factor * y for x, y in zip(row, pivots[col])]
            else:
                factor = row[col]
                row = [x / factor for x in row]
                pivots[col] = row
                break
    return len(pivots)

def build(name, path, expected):
    source = path.read_text(encoding="utf-8-sig")
    declared = set(NODE.findall(source))
    parsed = EDGE.findall(source)
    dashed_targets = {dst for _, arrow, _, dst in parsed if arrow == "-.->"}
    nodes = declared - dashed_targets
    raw_edges = [(src, label.strip(), dst) for src, arrow, label, dst in parsed
                 if arrow == "-->" and src in nodes and dst in nodes]
    entry_match = ENTRY.search(source)
    if not entry_match:
        raise ValueError(f"{path}: missing numbered entry")
    entry = entry_match.group(1)
    exits = {m.group(1) for m in EXIT.finditer(source) if m.group(1) in nodes}
    if not exits:
        raise ValueError(f"{path}: no normal/exceptional terminal found")
    terminal = "EXIT"
    edges = [(src, label, terminal if dst in exits else dst)
             for src, label, dst in raw_edges]
    graph_nodes = (nodes - exits) | {terminal}
    adjacency = {n: [] for n in graph_nodes}
    for edge_id, (src, _, dst) in enumerate(edges):
        adjacency[src].append((edge_id, dst))

    paths = []
    for edge_id, (src, label, dst) in enumerate(edges):
        prefix = bfs(adjacency, entry, src)
        suffix = bfs(adjacency, dst, terminal)
        if prefix and suffix:
            candidate = prefix + [edge_id] + suffix
            if candidate not in paths:
                paths.append(candidate)
    vectors = []
    node_paths = []
    for path_edges in paths:
        vector = [0] * len(edges)
        nodes_in_path = [entry]
        for edge_id in path_edges:
            src, _, dst = edges[edge_id]
            if nodes_in_path[-1] != src:
                raise ValueError(f"invalid generated edge sequence in {name}")
            nodes_in_path.append(dst)
            vector[edge_id] += 1
        vectors.append(vector)
        node_paths.append(nodes_in_path)
    rank = exact_rank(vectors)
    n, e = len(graph_nodes), len(edges)
    complexity = e - n + 2
    if complexity != expected or rank != expected:
        raise ValueError(f"{name}: E={e}, N={n}, V={complexity}, expected={expected}, rank={rank}")
    return {"name": name, "nodes": n, "edges": e, "complexity": complexity,
            "rank": rank, "edge_labels": edges, "paths": node_paths,
            "path_edges": paths, "vectors": vectors}

def markdown(results):
    out = ["# CFG edge-vector basis validation", "",
           "Generated from the five checked-in Mermaid CFGs. Exceptional exits represented in each graph are merged with normal exits into one synthetic terminal. Dashed helper-call exception annotations are omitted from intraprocedural graphs. Edge vectors count edge traversals; exact Gaussian elimination over the rational numbers establishes independence.",
           "", "| Method | N | E | E−N+2 | Candidate paths | Exact rank |", "|---|---:|---:|---:|---:|---:|"]
    for r in results:
        out.append(f"| `{r['name']}` | {r['nodes']} | {r['edges']} | {r['complexity']} | {len(r['paths'])} | {r['rank']} |")
    out.extend(["", "The path generator creates one entry-to-exit path through each reachable edge, deduplicates identical edge sequences, assigns a sparse edge-traversal vector, and runs exact rational row reduction. This validates the structural CFG dimension and one independent structural basis. Generated candidates are graph-theoretic: a candidate can violate source predicates and be infeasible. The companion execution trace matrix separately verifies source-level feasibility and JUnit witness execution.", ""])
    for r in results:
        out.extend([f"## `{r['name']}`", "", f"Matrix: {len(r['paths'])} candidate path rows × {r['edges']} CFG edge columns; exact rank {r['rank']} = V(G) {r['complexity']}.", "", "| Path ID | CFG node sequence | CFG edge IDs / labels |", "|---|---|---|"])
        prefix = {"PricingEngine.price":"PE", "CardValidator.isLuhnValid":"LU", "CardValidator.detectBrand":"DB", "RunLengthCodec.encode":"RE", "RunLengthCodec.decode":"RD"}[r['name']]
        for i, (nodes, edge_ids) in enumerate(zip(r['paths'], r['path_edges']), 1):
            node_text = '→'.join(f"{int(node):02d}" if node != "EXIT" else "EXIT" for node in nodes)
            edge_text = ' · '.join(f"e{j:02d}:{r['edge_labels'][j][0]}→{r['edge_labels'][j][2]} ({r['edge_labels'][j][1] or 'unlabeled'})" for j in edge_ids)
            out.append(f"| {prefix}-{i:02d} | `{node_text}` | `{edge_text}` |")
        out.append("")
    return "\n".join(out)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--diagram-dir', type=Path, default=Path('docs/testing/diagrams/white-box-assignment'))
    ap.add_argument('--output', type=Path)
    args=ap.parse_args()
    results=[build(name,args.diagram_dir/file,expected) for name,(file,expected) in METHODS.items()]
    rendered=markdown(results)
    if args.output:
        args.output.parent.mkdir(parents=True,exist_ok=True)
        args.output.write_text(rendered,encoding='utf-8')
    else:
        print(rendered)
    for r in results:
        print(f"VALID {r['name']}: N={r['nodes']} E={r['edges']} V={r['complexity']} exact-rank={r['rank']}")
if __name__=='__main__': main()
