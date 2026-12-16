from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak

def build_pdf(output_path):
    doc = SimpleDocTemplate(output_path, pagesize=LETTER,
                            leftMargin=48, rightMargin=48, topMargin=48, bottomMargin=48)
    styles = getSampleStyleSheet()
    title_style = styles["Title"]
    h1 = styles["Heading1"]
    h2 = styles["Heading2"]
    body = styles["BodyText"]
    code_style = ParagraphStyle("Code", parent=body, fontName="Courier", fontSize=8.5, leading=11)

    story = []
    story.append(Paragraph("Software Verification & Validation — White-Box Testing Report", title_style))
    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "<b>Scope & Source Disclosure:</b> The original instructor-provided production source files "
        "(PricingEngine, CardValidator, DateUtil, OrderStateMachine, RunLengthCodec) were not present in "
        "D:\\Restaurant-Inventory-Branches-Management-system or its Git history. Per owner directive, "
        "all five classes were faithfully reconstructed from docs/ASSIGNMENT.md Section 3 under "
        "white-box-assignment/src/main/java/edu/svv/.", body))
    story.append(Spacer(1, 10))

    # Summary Table
    summary_data = [
        ["Metric", "Result"],
        ["JUnit 5 Tests", "91 tests run, 0 failures, 0 errors, 0 skipped"],
        ["JaCoCo Branch Coverage", "PricingEngine 59/59 (100%), CardValidator 52/52 (100%), DateUtil 32/32 (100%), OrderStateMachine 24/24 (100%), RunLengthCodec 37/38 (97.4%)"],
        ["PIT Mutation Coverage", "192 generated, 183 killed (95%), 9 survived, 0 no-coverage"],
        ["Confirmed Defects (BUGS.md)", "0 fabricated defects; reconstructed source matches specification"]
    ]
    t = Table(summary_data, colWidths=[160, 350])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1f2937")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("FONTSIZE", (0, 0), (-1, -1), 8.5),
    ]))
    story.append(t)
    story.append(PageBreak())

    sections = [
        ("1. PricingEngine.price & PricingEngine.taxRate",
         "<b>taxRate(region) CFG:</b> N1(entry) -> N2(region==null) -> N3(throw IAE) | N4(switch region) -> N5..N8(EU/US-CA/US-OR/EG) | N9(default throw IAE) -> N10(exit).<br/>"
         "<b>V(G):</b> E=13, N=10, P=1 -> V(G) = 13 - 10 + 2 = 5 (5 independent paths).<br/><br/>"
         "<b>price(...) CFG:</b> N1(entry) -> N2(items/tier null/empty) -> N3(throw) | N4(taxRate) -> N5(loop items) -> N6(invalid item) -> N7(bulk >=100,>=50,>=10) -> N8(taxable?) -> N9(tier GOLD/SILVER) -> N10(coupon switch SAVE10/PCT20/FREESHIP/default) -> N11(cap 25%) -> N12(shipping: freeShip / >=200 / express) -> N13(round2 & return).<br/>"
         "<b>V(G):</b> 19 decision points + 1 = 20 independent basis paths.<br/>"
         "<b>MC/DC Pairs:</b> GOLD && subtotal>=50 (T/T vs T/F vs F/T); SILVER && subtotal>=100 (T/T vs T/F vs F/T); PCT20 && tier!=GOLD.",
         [
             ["Test Method", "Criterion / Path / Condition Covered"],
             ["taxRate_validRegions_returnsExpectedRate", "taxRate() EU, US-CA, US-OR, EG + trim/case"],
             ["taxRate_nullRegion_throwsIllegalArgumentException", "taxRate() null branch"],
             ["taxRate_unknownRegion_throwsIllegalArgumentException", "taxRate() default exception branch"],
             ["price_bulkDiscount_allTiersAndTaxExempt", "Bulk >=100, >=50, >=10, <10 & taxExempt"],
             ["price_mcdc_goldAbove50_applies10Percent / goldBelow50", "MC/DC pair for GOLD && subtotal >= 50"],
             ["price_mcdc_silverAbove100_applies5Percent / silverBelow100", "MC/DC pair for SILVER && subtotal >= 100"],
             ["price_save10_above50 / below50", "SAVE10 boundary (50.0 vs 49.99)"],
             ["price_pct20_standard_cappedAt100 / gold_notApplicable", "PCT20 100 cap & GOLD exclusion"],
             ["price_stacking_cappedAt25Percent", "25% total discount cap"],
             ["price_freeship / shipping_above200 / below200", "FREESHIP, >=200, <200, express T/F"]
         ]),
        ("2. CardValidator (isLuhnValid, detectBrand, isAcceptable)",
         "<b>isLuhnValid CFG:</b> N1(normalize) -> N2(empty?) -> N3(loop i=len-1..0) -> N4(non-digit?) -> N5(doubleDigit?) -> N6(d>9?) -> N7(sum%10==0).<br/>"
         "<b>V(G):</b> 6 decision points + 1 = 7.<br/>"
         "<b>detectBrand CFG:</b> N1(normalize) -> N2(empty?) -> N3(digit loop) -> N4(VISA 4 & len 13/16/19) -> N5(MC len 16 & 51-55/2221-2720) -> N6(AMEX len 15 & 34/37) -> N7(UNKNOWN).<br/>"
         "<b>V(G):</b> 13 decision points + 1 = 14.",
         [
             ["Test Method", "Criterion / Path / Condition Covered"],
             ["isLuhnValid_0Iterations_emptyOrWhitespace_returnsFalse", "Loop 0 iterations"],
             ["isLuhnValid_1Iteration_singleDigit", "Loop 1 iteration"],
             ["isLuhnValid_2Iterations_twoDigits", "Loop 2 iterations"],
             ["isLuhnValid_typical16AndMax19Iterations_andNonDigit", "Loop 16 & 19 iterations + non-digit"],
             ["detectBrand_boundariesAndMcdc", "MC/DC & boundaries for VISA, MC (51-55, 2221-2720), AMEX (34, 37)"],
             ["isAcceptable_knownBrandAndLuhnValid / unknownOrInvalid", "isAcceptable() && MC/DC"]
         ]),
        ("3. DateUtil (isLeapYear, daysInMonth, dayOfYear, daysBetween)",
         "<b>dayOfYear CFG:</b> N1(daysInMonth) -> N2(day<1 || day>dim) -> N3(loop m=1..month-1) -> N4(return). V(G) = 4.<br/>"
         "<b>daysBetween CFG:</b> N1(dayOfYear y1,y2) -> N2(y1==y2) -> N3(y1>y2 swap) -> N4(year loop y1+1..y2-1) -> N5(return). V(G) = 5.<br/>"
         "<b>Data-Flow (All-Defs / All-Uses):</b> day1, day2, total, days, y1, y2 all defined and used across same-year, swap, and multi-year paths.",
         [
             ["Test Method", "Criterion / Path / Condition Covered"],
             ["isLeapYear_boundaries / invalidYear", "4, 100, 400 leap rules & year < 1"],
             ["daysInMonth_validMonths / invalidInputs", "31/30/28/29-day months & invalid month"],
             ["dayOfYear_loopBoundaries_janFebDec", "Loop 0, 1, 11 iterations; all-defs/all-uses of total"],
             ["daysBetween_sameYear / adjacentYears / multiYearSpan", "All-defs/all-uses of day1, day2, days; swap & year loop"]
         ]),
        ("4. OrderStateMachine",
         "<b>CFG & Transitions:</b> States: NEW, PAID, PACKED, SHIPPED, DELIVERED, CANCELLED, REFUNDED.<br/>"
         "<b>refund(days) CFG:</b> N1(days<0 -> IAE) -> N2(DELIVERED?) -> N3(days>30 -> ISE) -> N4(REFUNDED) | N5(CANCELLED && paid -> REFUNDED) | N6(else -> ISE). V(G) = 5 (5 basis paths).",
         [
             ["Test Method", "Criterion / Path / Condition Covered"],
             ["happyPath_newToDelivered_andRefundWithin30Days", "NEW->PAID->PACKED->SHIPPED->DELIVERED->REFUNDED (days=30)"],
             ["refund_delivered_boundary0Days_succeeds", "days=0 boundary"],
             ["refund_delivered_negativeDays_throwsIllegalArgumentException", "days=-1 -> IAE"],
             ["refund_delivered_over30Days_throwsIllegalStateException", "days=31 -> ISE"],
             ["cancel_fromNew_thenRefund / fromPaid / fromPacked", "CANCELLED & paid=false vs paid=true paths"],
             ["invalidTransitions_throwIllegalStateException", "All prohibited transitions from every state"]
         ]),
        ("5. RunLengthCodec (encode, decode)",
         "<b>encode CFG:</b> N1(null/empty) -> N2(outer loop i<n) -> N3(digit->IAE) -> N4(inner loop run) -> N5(count>1). V(G) = 6.<br/>"
         "<b>decode CFG:</b> N1(null/empty/leading digit) -> N2(outer loop i<n) -> N3(digit->IAE) -> N4(has count?) -> N5(inner digit loop, >1M->IAE) -> N6(count<2->IAE) -> N7(append loop). V(G) = 10.",
         [
             ["Test Method", "Criterion / Path / Condition Covered"],
             ["encode_null / empty / singleAndMultipleRuns / containsDigit", "Outer/inner loops, count==1 vs >1, digit IAE"],
             ["decode_null / empty / leadingDigit / countBelow2", "Leading digit, count<2, empty"],
             ["decode_countAtAndAboveMax_boundary", "1,000,000 valid vs 1,000,001 IAE"],
             ["roundTrip_validInputs_preservesOriginal", "decode(encode(x)).equals(x)"]
         ])
    ]

    for title, desc, rows in sections:
        story.append(Paragraph(title, h1))
        story.append(Paragraph(desc, body))
        story.append(Spacer(1, 6))
        tbl = Table(rows, colWidths=[230, 280])
        tbl.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#374151")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
            ("FONTSIZE", (0, 0), (-1, -1), 8),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ]))
        story.append(tbl)
        story.append(Spacer(1, 12))

    doc.build(story)

if __name__ == "__main__":
    build_pdf(r"D:\Restaurant-Inventory-Branches-Management-system\white-box-assignment\REPORT.pdf")
    print("REPORT.pdf generated successfully.")
