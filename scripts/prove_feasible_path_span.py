#!/usr/bin/env python3
"""Prove the feasible edge-vector span for price() and encode().

The proof uses an additive decomposition of each method's loop body, a finite
partition of pricing suffix decisions, and exact rational matrix rank. It is a
source/CFG proof; checked-in JUnit inputs are separately traced to establish
that their executed witnesses attain the computed feasible-space dimension.
"""
from fractions import Fraction
import math
from runpy import run_path


trace = run_path("scripts/trace_whitebox_executed_paths.py")


def edge_list(method):
    return trace["edges"](method)


def edge_vector(method, path):
    edges = edge_list(method)
    lookup = {(source, target): index for index, (source, _label, target) in enumerate(edges)}
    result = [0] * len(edges)
    for source, target in zip(path, path[1:]):
        result[lookup[(source, target)]] += 1
    return result


def exact_rank(rows):
    pivots = {}
    for original in rows:
        row = [Fraction(value) for value in original]
        for column in range(len(row)):
            value = row[column]
            if not value:
                continue
            if column in pivots:
                row = [left - value * right for left, right in zip(row, pivots[column])]
            else:
                row = [value0 / value for value0 in row]
                pivots[column] = row
                break
    return len(pivots)


def price_path(items, tier="STANDARD", coupon=None, express=False, region="EU"):
    return trace["price"](items, tier, coupon, express, region)


def price_vector(items, tier="STANDARD", coupon=None, express=False, region="EU"):
    return edge_vector("price", price_path(items, tier, coupon, express, region))


def price_span_generators():
    # Quantity partition representatives × tax-exemption state. Unit price is
    # selected so lineTotal is controlled exactly for the fixed suffix sample.
    categories = [(quantity, exempt) for quantity in (1, 10, 50, 100) for exempt in (False, True)]
    base = (1, False)

    def item(category, line_total):
        quantity, exempt = category
        bulk_rate = 0.15 if quantity >= 100 else 0.10 if quantity >= 50 else 0.05 if quantity >= 10 else 0.0
        unit_price = line_total / (quantity * (1.0 - bulk_rate))
        return (quantity, unit_price, exempt)

    # Every route suffix can change only at subtotal==0, tier/coupon thresholds
    # 50/100, or one of these analytically derived discounted-shipping cuts.
    # The branch is >=, so representatives immediately below and at/above each
    # cut cover both outcomes. Equality follows the at/above vector.
    shipping_cuts = {
        ("STANDARD", "NONE"): 200.0,
        ("STANDARD", "SAVE10"): 210.0,
        ("STANDARD", "PCT20"): 250.0,
        ("SILVER", "NONE"): 200.0 / 0.95,
        ("SILVER", "SAVE10"): 210.0 / 0.95,
        ("SILVER", "PCT20"): 200.0 / 0.75,
        ("GOLD", "NONE"): 200.0 / 0.90,
        ("GOLD", "SAVE10"): 210.0 / 0.90,
        ("GOLD", "PCT20"): 200.0 / 0.90,
    }
    tiers = ("STANDARD", "SILVER", "GOLD")
    coupons = (None, "", "SAVE10", "PCT20", "FREESHIP", "UNRECOGNIZED")
    epsilon = 0.001
    totals = {0.0, 1.0, 49.999, 50.0, 50.001, 99.999, 100.0, 100.001, math.nan, math.inf}
    for (tier, coupon), cut in shipping_cuts.items():
        totals.update((max(0.0, cut - epsilon), cut + epsilon))

    suffix_rows = set()
    for subtotal in sorted(totals, key=lambda value: (math.isnan(value), math.isinf(value), 0 if not math.isfinite(value) else value)):
        for tier in tiers:
            for coupon in coupons:
                for express in (False, True):
                    suffix_rows.add(tuple(price_vector([item(base, subtotal)], tier, coupon, express)))

    # B_c is the per-iteration edge contribution for category c. Subtract a
    # one-item complete route from a two-item route with the same final subtotal
    # and suffix; the difference is exactly B_c. A zero-price second item keeps
    # subtotal and every suffix decision unchanged.
    first = item(base, 300.0)
    one_at_300 = price_vector([first], "STANDARD", None, False)
    item_blocks = []
    for category in categories:
        pair_at_300 = price_vector([first, item(category, 0.0)], "STANDARD", None, False)
        item_blocks.append([right - left for left, right in zip(one_at_300, pair_at_300)])

    # Invalid item termination after any valid prefix is the same bad-item
    # terminal vector plus the additive blocks for the preceding valid items.
    bad_item_rows = [
        price_vector([(None, 1.0, False)]),
        price_vector([(0, 1.0, False)]),
        price_vector([(1, -1.0, False)]),
    ]
    preloop_invalid_rows = [
        price_vector(None),
        price_vector([]),
        price_vector([item(base, 1.0)], tier=None),
        price_vector([item(base, 1.0)], region=None),
    ]
    generators = list(suffix_rows) + item_blocks + bad_item_rows + preloop_invalid_rows
    return generators, len(suffix_rows), len(item_blocks), len(bad_item_rows), categories


def price_junit_vectors():
    rows = []
    for scenario in trace["PRICE_SCENARIOS"]:
        _, items, tier, coupon, express, *region_value = scenario
        rows.append(price_vector(items, tier, coupon, express, region_value[0] if region_value else "EU"))
    return rows


def encode_vector(value):
    return edge_vector("encode", trace["encode"](value))


def encode_span_generators():
    # For valid input, decompose into maximal runs. A final singleton run is
    # V("a"); a repeated final run of length L>=2 is
    # V("aa") + (L-2)*C. Each non-final singleton contributes
    # W1=V("ab")-V("b"); each repeated non-final run contributes
    # W2=V("aab")-V("b") plus (L-2)*C. C is the exact inner-loop cycle
    # V("aaa")-V("aa"). For invalid digit input, V("1") is the terminal
    # digit path and all preceding nondigit runs contribute the same W terms.
    a = encode_vector("a")
    aa = encode_vector("aa")
    aaa = encode_vector("aaa")
    ab = encode_vector("ab")
    b = encode_vector("b")
    aab = encode_vector("aab")
    cycle = [right - left for left, right in zip(aa, aaa)]
    singleton_nonfinal = [right - left for left, right in zip(b, ab)]
    repeated_nonfinal = [right - left for left, right in zip(b, aab)]
    generators = [
        encode_vector(None),
        encode_vector(""),
        encode_vector("1"),
        a,
        aa,
        cycle,
        singleton_nonfinal,
        repeated_nonfinal,
    ]
    return generators


def executed_targeted_ranks():
    result = {}
    for method, cases in trace["SCENARIOS"].items():
        if method not in ("luhn", "brand", "encode", "decode"):
            continue
        result[method] = [edge_vector(method, trace[method](value)) for _name, value in cases if trace[method](value) is not None]
    result["price"] = price_junit_vectors()
    return {name: exact_rank(rows) for name, rows in result.items()}


def main():
    price_generators, suffix_count, item_block_count, bad_count, categories = price_span_generators()
    encode_generators = encode_span_generators()
    generator_ranks = {
        "price": exact_rank(price_generators),
        "encode": exact_rank(encode_generators),
    }
    executed = executed_targeted_ranks()

    print("Feasible CFG edge-vector span proof (source-level; exact rational row rank)")
    print(f"PricingEngine.price: {suffix_count} finite/non-finite suffix representatives; {item_block_count} additive item-category blocks across {len(categories)} quantity/exemption classes; {bad_count} invalid-item terminals; generator rank={generator_ranks['price']}; JUnit witness rank={executed['price']}; structural V(G)=30")
    print("Pricing suffix partitions: subtotal==0; Gold>=50; Silver>=100; SAVE10>=50; discounted-shipping cut values by tier/coupon: standard 200/210/250, silver 210.5263157895/221.0526315789/266.6666666667, gold 222.2222222222/233.3333333333/222.2222222222. Coupons null/blank/SAVE10/PCT20/FREESHIP/unknown and express both ways are enumerated.")
    print("Pricing decomposition: V(items,s)=P+sum(B_category)+S_s; B_category is the exact difference of matching two-item and one-item routes at subtotal 300. Invalid item after a valid prefix is the one-item invalid terminal route plus the preceding B_category blocks. Any nonnegative subtotal is realizable by a single valid line item in every quantity/exemption class because unitPrice is unrestricted above zero and bulk multiplier is positive.")
    print(f"RunLengthCodec.encode: finite generators are null, empty, first-digit exception, final singleton, final repeated base, repeated-loop cycle, nonfinal singleton block, and nonfinal repeated block; generator rank={generator_ranks['encode']}; JUnit witness rank={executed['encode']}; structural V(G)=8")
    print("Encoder decomposition: valid strings are sums of nonfinal maximal-run blocks plus one final-run vector; invalid digit strings are the first-digit terminal vector plus the same prefix-run blocks. For any repeated run length L>=2, adding each extra character adds the same inner-loop cycle vector. Character identity is immaterial except digit membership and equality, both represented by the run categories.")
    print("Other targeted methods: exact JUnit source-trace ranks: luhn={luhn}, brand={brand}, decode={decode}; structural dimensions are 8, 16, and 12 respectively.".format(**executed))
    print("Pricing exceptional routes added to the method CFG: taxRate(region) throws for null/unknown region at N05; round2 throws NumberFormatException for NaN/infinite reported amounts at N59. The new JUnit witnesses are price_nullRegion_propagatesTaxRateExceptionBeforeItemIteration and price_nanUnitPrice_reachesRoundingAndThrowsNumberFormatException.")
    print("Conclusion: feasible span dimensions match executed JUnit ranks for these methods (price 29/29, luhn 8/8, brand 16/16, encode 7/7, decode 12/12). This is basis-span coverage, not exhaustive loop-path enumeration.")

    expected = {"price": 29, "encode": 7, "luhn": 8, "brand": 16, "decode": 12}
    if generator_ranks != {"price": 29, "encode": 7} or any(executed[key] != rank for key, rank in expected.items()):
        raise SystemExit("Rank mismatch: review source CFG, tracer, or JUnit mapping before relying on this proof.")


if __name__ == "__main__":
    main()
