#!/usr/bin/env python3
"""Explore bounded equivalence representatives for the two residual CFG ranks.

This is a source-level path-vector analysis, not a JUnit run or runtime tracer.
It imports the checked-in control-flow tracer and uses exact rational rank.
"""
from itertools import product
from random import Random
from runpy import run_path

analysis = run_path("scripts/trace_whitebox_executed_paths.py")
exact_rank = analysis["rank"]


def vector_from_path(method, path):
    method_edges = analysis["edges"](method)
    edge_index = {(source, target): index for index, (source, _label, target) in enumerate(method_edges)}
    vector = [0] * len(method_edges)
    for source, target in zip(path, path[1:]):
        vector[edge_index[(source, target)]] += 1
    return tuple(vector)


def price_rank():
    method_edges = analysis["edges"]("price")
    vectors = set()

    def add(items, tier, coupon, express, region="EU"):
        path = analysis["price"](items, tier, coupon, express, region)
        vectors.add(vector_from_path("price", path))

    # Include all current documented invalid/edge-case source scenarios.
    for scenario in analysis["PRICE_SCENARIOS"]:
        _name, items, tier, coupon, express, *region_value = scenario
        add(items, tier, coupon, express, region_value[0] if region_value else "EU")

    # Check whether rejecting a bad item after already processing valid items
    # exposes a path dimension absent from first-item validation failures.
    valid_items = [
        (quantity, 1.0, tax_exempt)
        for quantity in (1, 10, 50, 100)
        for tax_exempt in (False, True)
    ]
    invalid_items = [(None, 1.0, False), (0, 1.0, False), (1, -1.0, False)]
    invalid_after_prefix = 0
    for prefix_length in (0, 1, 2):
        for prefix in product(valid_items, repeat=prefix_length):
            for invalid_item in invalid_items:
                add(list(prefix) + [invalid_item], "STANDARD", None, False)
                invalid_after_prefix += 1

    # Representatives include each quantity-discount partition and values on
    # each subtotal/shipping threshold. Both tax-exempt states are included.
    quantities = [1, 9, 10, 49, 50, 99, 100]
    raw_totals = [0, 1, 9.99, 10, 49.99, 50, 99.99, 100, 199.99, 200, 599.99, 600]
    items = [
        (quantity, raw_total / quantity, tax_exempt)
        for quantity in quantities
        for raw_total in raw_totals
        for tax_exempt in (False, True)
    ]
    scenarios = 0
    for item_count in (1, 2):
        for line_items in product(items, repeat=item_count):
            for tier in ("STANDARD", "SILVER", "GOLD"):
                for coupon in (None, "", "SAVE10", "PCT20", "FREESHIP"):
                    for express in (False, True):
                        add(line_items, tier, coupon, express)
                        scenarios += 1

    # Exercise loop counts beyond the one-/two-item Cartesian representatives.
    randomizer = Random(481516)
    for _ in range(10_000):
        line_items = [randomizer.choice(items) for _ in range(randomizer.randint(1, 12))]
        for tier in ("STANDARD", "SILVER", "GOLD"):
            for coupon in (None, "", "SAVE10", "PCT20", "FREESHIP"):
                add(line_items, tier, coupon, bool(randomizer.getrandbits(1)))
    scenarios += 150_000
    return scenarios, invalid_after_prefix, len(vectors), exact_rank(vectors), len(method_edges)


def encode_rank():
    method_edges = analysis["edges"]("encode")
    edge_index = {(source, target): index for index, (source, _label, target) in enumerate(method_edges)}
    vectors = set()
    scenarios = 0
    # For this method the control predicates depend on null/empty, digit vs
    # nondigit, character equality, and run length. Enumerate these categories
    # for strings through length 8, plus null.
    for length in range(9):
        for chars in product("ab1", repeat=length):
            path = analysis["encode"]("".join(chars))
            vector = [0] * len(method_edges)
            for source, target in zip(path, path[1:]):
                vector[edge_index[(source, target)]] += 1
            vectors.add(tuple(vector))
            scenarios += 1
    # Target long runs and long outer-loop sequences: loop edge counts are
    # unbounded even when branch predicates use only these character classes.
    for count in range(1, 101):
        for text in (
            "a" * count,
            "ab" * count,
            "a" * count + "b",
            "a" * count + "b" * count,
            "a" * count + "1",
        ):
            path = analysis["encode"](text)
            vector = [0] * len(method_edges)
            for source, target in zip(path, path[1:]):
                vector[edge_index[(source, target)]] += 1
            vectors.add(tuple(vector))
            scenarios += 1
    path = analysis["encode"](None)
    vector = [0] * len(method_edges)
    for source, target in zip(path, path[1:]):
        vector[edge_index[(source, target)]] += 1
    vectors.add(tuple(vector))
    return scenarios + 1, len(vectors), exact_rank(vectors), len(method_edges)


if __name__ == "__main__":
    price = price_rank()
    encode = encode_rank()
    print(
        "PricingEngine.price: "
        f"{price[0]} generated boundary/random representatives, {price[1]} invalid-after-prefix cases, "
        f"plus existing invalid scenarios; {price[2]} distinct edge vectors; exact rank {price[3]}; "
        f"{price[4]} edge columns; structural V(G)=28"
    )
    print(
        "RunLengthCodec.encode: "
        f"{encode[0]} category and long-loop inputs including null; {encode[1]} distinct edge vectors; "
        f"exact rank {encode[2]}; {encode[3]} edge columns; structural V(G)=8"
    )
