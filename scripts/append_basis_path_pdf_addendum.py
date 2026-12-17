#!/usr/bin/env python3
"""Append verified current basis-path and coverage results to the existing assignment PDF."""
from pathlib import Path
from hashlib import sha256
import shutil
import tempfile

from pypdf import PdfReader, PdfWriter
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (Image, PageBreak, Paragraph, SimpleDocTemplate,
                                Spacer, Table, TableStyle)

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "white-box-assignment/REPORT.pdf"
BASE = ROOT / "docs/testing/evidence/REPORT-before-basis-path-addendum-20261217.pdf"
BACKUP = ROOT / "docs/testing/evidence/REPORT-before-final-reconciliation-v8-20261217.pdf"
ADDENDUM = ROOT / "docs/testing/evidence/basis-path-final-20261217/report-addendum-reconciled-v8.pdf"
MERGED = ROOT / "docs/testing/evidence/basis-path-final-20261217/REPORT.reconciled-v8.tmp.pdf"

def digest(path):
    h = sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()

def page(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#475569"))
    canvas.drawString(0.65 * inch, 0.42 * inch, "White-box final technical addendum — 17 December 2026")
    canvas.drawRightString(7.85 * inch, 0.42 * inch, f"Addendum page {doc.page}")
    canvas.restoreState()

def build_cover():
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.enums import TA_CENTER
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
    cover = ROOT / "docs/testing/evidence/basis-path-final-20261217/current-results-cover.pdf"
    styles = getSampleStyleSheet()
    title = ParagraphStyle("CoverTitle", parent=styles["Title"], alignment=TA_CENTER, fontSize=19, leading=24)
    body = ParagraphStyle("CoverBody", parent=styles["BodyText"], fontSize=10, leading=14)
    story = [Paragraph("White-Box Assignment — Current Results", title), Spacer(1, 18),
             Paragraph("Current summary (17 December 2026). The following 34-page report body is preserved historical material and may contain earlier counts, including 94 tests and 52/124 path mappings. The four-page dated addendum after it contains the current detailed evidence. This cover and addendum supersede those historical snapshots.", body), Spacer(1, 14)]
    data = [["Measure", "Current verified result"],
            ["JUnit", "104 passed; 0 failed; 0 errors; 0 skipped"],
            ["JaCoCo", "Instructions 100%; branches 100%; lines 100%; methods 100%; complexity 100%"],
            ["PIT", "188/191 killed (98.43%); three analyzed survivors"],
            ["Basis-path vectors", "122/124 vectors from selected structural bases have executed JUnit witnesses; two selected vectors are infeasible. Alternate feasible-basis completeness is NOT VERIFIED."],
            ["Source scope", "Five classes reconstructed from the written specification; original instructor implementations were not recovered."],
            ["Overall status", "NOT READY FOR SUBMISSION: authenticated E2E, two-new-bug requirement, requirement traceability, and source-provenance clarification remain open."]]
    header_style = ParagraphStyle("CoverHeader", parent=body, textColor=colors.white, fontName="Helvetica-Bold")
    wrapped = [[Paragraph(str(cell), header_style if ri == 0 else body) for cell in row] for ri,row in enumerate(data)]
    table = Table(wrapped, colWidths=[1.75*inch, 5.45*inch])
    table.setStyle(TableStyle([("BACKGROUND", (0,0), (-1,0), colors.HexColor("#1f2937")),
        ("TEXTCOLOR", (0,0), (-1,0), colors.white), ("FONTNAME", (0,0), (-1,0), "Helvetica-Bold"),
        ("GRID", (0,0), (-1,-1), .5, colors.grey), ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("FONTSIZE", (0,0), (-1,-1), 9), ("LEFTPADDING", (0,0), (-1,-1), 7),
        ("RIGHTPADDING", (0,0), (-1,-1), 7), ("TOPPADDING", (0,0), (-1,-1), 7),
        ("BOTTOMPADDING", (0,0), (-1,-1), 7)]))
    story += [table, Spacer(1, 18), Paragraph("The full verification logs, source-level path traces, coverage reports, PIT survivor analysis, and limitations are cited in the current-results addendum and `docs/testing/` handoff reports. No historical pages have been deleted.", body)]
    SimpleDocTemplate(str(cover), pagesize=LETTER, leftMargin=.65*inch, rightMargin=.65*inch, topMargin=.7*inch, bottomMargin=.7*inch).build(story)
    return cover

def build_addendum():
    styles = getSampleStyleSheet()
    title = ParagraphStyle("TitleCentered", parent=styles["Title"], alignment=TA_CENTER, fontSize=17, leading=21)
    h2 = ParagraphStyle("AddendumHeading", parent=styles["Heading2"], fontSize=11, leading=14, spaceBefore=7, spaceAfter=4)
    body = ParagraphStyle("Compact", parent=styles["BodyText"], fontSize=8.5, leading=11)
    small = ParagraphStyle("Small", parent=body, fontSize=7.3, leading=9)
    story = [
        Paragraph("Final White-Box Results and Basis-Path Addendum", title),
        Spacer(1, 5),
        Paragraph("This dated addendum supersedes earlier white-box progress counts in the preserved report pages. The five classes are reconstructed from the assignment specification because original instructor source files were unavailable. Existing report pages and diagrams are retained unchanged.", body),
        Paragraph("Clean execution and fresh coverage", h2),
    ]
    summary = [
        ["JUnit", "104 passed · 0 failed · 0 errors · 0 skipped"],
        ["JaCoCo instructions", "1,083 / 1,083 (100%)"],
        ["JaCoCo branches", "203 / 203 (100%)"],
        ["JaCoCo lines / methods", "226 / 226 (100%) · 30 / 30 (100%)"],
        ["JaCoCo complexity", "135 / 135 (100%)"],
        ["PIT", "191 generated · 188 killed · 3 equivalent survivors · 0 no-coverage (98.43%)"],
    ]
    t = Table(summary, colWidths=[1.65 * inch, 5.55 * inch])
    t.setStyle(TableStyle([("GRID", (0,0), (-1,-1), .35, colors.grey),
                           ("BACKGROUND", (0,0), (0,-1), colors.HexColor("#e2e8f0")),
                           ("FONTNAME", (0,0), (0,-1), "Helvetica-Bold"),
                           ("FONTSIZE", (0,0), (-1,-1), 8), ("VALIGN", (0,0), (-1,-1), "TOP"),
                           ("LEFTPADDING", (0,0), (-1,-1), 5), ("RIGHTPADDING", (0,0), (-1,-1), 5)]))
    story += [t, Paragraph("Independent path coverage", h2),
              Paragraph("The 124 source-CFG dimensions are retained as the structural denominator. Exact edge-vector analysis and executed JUnit witnesses establish 122 dimensions. Two dimensions are infeasible because the candidate immediately exits an item/input loop after a guard has established non-empty input. Therefore, 122/124 vectors from the selected structural bases have executed JUnit witnesses. PE-18 and RE-03 are infeasible selected candidates. An alternate feasible basis has not been ruled out, so complete feasible-basis coverage is PARTIAL / NOT VERIFIED. No exhaustive loop-path claim is made.", body)]
    data = [["Method", "CFG V(G)", "Executed rank", "Path status"],
            ["PricingEngine.price", "28", "27", "PARTIAL; PE-18 infeasible"],
            ["CardValidator.isLuhnValid", "8", "8", "8/8 selected vectors executed"],
            ["CardValidator.detectBrand", "16", "16", "16/16 selected vectors executed"],
            ["RunLengthCodec.encode", "8", "7", "PARTIAL; RE-03 infeasible"],
            ["RunLengthCodec.decode", "12", "12", "12/12 selected vectors executed"],
            ["Previously mapped methods", "52", "52", "52 executed mappings"],
            ["Total", "124", "122", "PARTIAL / NOT VERIFIED"]]
    tb = Table(data, colWidths=[2.25*inch, .85*inch, 1.0*inch, 3.1*inch], repeatRows=1)
    tb.setStyle(TableStyle([("BACKGROUND", (0,0), (-1,0), colors.HexColor("#1f2937")),
                            ("TEXTCOLOR", (0,0), (-1,0), colors.white),
                            ("FONTNAME", (0,0), (-1,0), "Helvetica-Bold"),
                            ("GRID", (0,0), (-1,-1), .35, colors.grey),
                            ("FONTSIZE", (0,0), (-1,-1), 7.4), ("VALIGN", (0,0), (-1,-1), "TOP"),
                            ("BACKGROUND", (0,-1), (-1,-1), colors.HexColor("#dcfce7"))]))
    story += [tb, Paragraph("Infeasibility evidence", h2),
              Paragraph("PE-18: 00->01->02->03->05->06->07->18->25->26->27->34->61->35->43->44->45->46->48->49->52->59->EXIT takes the item iterator false edge immediately although validation established a non-null, non-empty item list. RE-03: 00->01->03->04->05->17->EXIT initializes encoding after the empty-input return and immediately takes `i < n` false, although reaching initialization proves n > 0. Exact CFG edge IDs and rank calculations are in docs/testing/BASIS_PATH_INDEPENDENCE_ANALYSIS.md.", small),
              PageBreak(), Paragraph("Test-to-Path, Screenshots, and Compliance", title),
              Paragraph("Added meaningful tests", h2)]
    additions = [["JUnit witness", "Input → asserted result"],
                 ["encode_twoCharacterRun_encodesMinimumExplicitCount", "aa → a2"],
                 ["decode_minimumExplicitCount_thenLiteral_decodesBothSegments", "a2b → aab"],
                 ["decode_countRunAtEnd_andAfterLiteral_decodesRun", "a2 → aa; ab2 → abb"],
                 ["decode_countBelow2_throwsIllegalArgumentException", "a1b → IllegalArgumentException"],
                 ["detectBrand_boundariesAndMcdc (parameter row)", "510000000000 → UNKNOWN"]]
    at = Table(additions, colWidths=[4.0*inch, 3.2*inch], repeatRows=1)
    at.setStyle(TableStyle([("BACKGROUND", (0,0), (-1,0), colors.HexColor("#e2e8f0")),
                            ("GRID", (0,0), (-1,-1), .35, colors.grey),
                            ("FONTSIZE", (0,0), (-1,-1), 7.3), ("VALIGN", (0,0), (-1,-1), "TOP")]))
    story += [at, Paragraph("Coverage and mutation evidence", h2),
              Paragraph("The existing report includes all 20 method CFG diagrams (supplement pages 10–31). Current rendered reports: white-box-assignment/target/site/jacoco/index.html and white-box-assignment/target/pit-reports/index.html. Full-size screenshots below were captured from the actual current JaCoCo and PIT report pages and preserved under docs/testing/evidence/basis-path-final-20261217/.", small), Spacer(1, 4)]
    img1 = ROOT / "docs/testing/evidence/basis-path-final-20261217/jacoco-summary-final-crop-1000.png"
    img2 = ROOT / "docs/testing/evidence/basis-path-final-20261217/pit-overview-final-crop-1000.png"
    story += [Paragraph("Instructor requirement audit", h2)]
    compliance = [["Requirement", "Evidence", "Status"],
                  ["Five-class CFGs and method complexity", "Original PDF CFG pages 10–31; updated N/E/P/V worksheet", "Complete"],
                  ["Basis-path tests and traceability", "BASIS_PATH_TRACEABILITY_MATRIX.md; 122/124 selected vectors executed; alternative feasible basis unresolved", "PARTIAL / NOT VERIFIED"],
                  ["JUnit and JaCoCo", "Fresh log and report; 104 tests, all counters 100%", "Complete"],
                  ["PIT and survivors", "Fresh PIT report; 188 killed, 3 equivalent survivors analyzed", "Complete; score 98.43%"],
                  ["Screenshots", "Embedded JaCoCo and PIT report screenshots", "Complete"],
                  ["BUGS.md", "Findings limited to reconstructed implementations; originals unavailable", "Partial for available source; instructor clarification needed"]]
    compliance_header_style = ParagraphStyle("ComplianceHeader", parent=small, textColor=colors.white, fontName="Helvetica-Bold")
    ct_rows = [[Paragraph(str(cell), compliance_header_style if ri == 0 else small) for cell in row] for ri,row in enumerate(compliance)]
    ct = Table(ct_rows, colWidths=[1.6*inch, 4.35*inch, 1.25*inch], repeatRows=1)
    ct.setStyle(TableStyle([("BACKGROUND", (0,0), (-1,0), colors.HexColor("#1f2937")),
                            ("TEXTCOLOR", (0,0), (-1,0), colors.white),
                            ("FONTNAME", (0,0), (-1,0), "Helvetica-Bold"),
                            ("GRID", (0,0), (-1,-1), .35, colors.grey),
                            ("FONTSIZE", (0,0), (-1,-1), 6.8), ("VALIGN", (0,0), (-1,-1), "TOP")]))
    story += [ct, Spacer(1, 5), Paragraph("This addendum follows the preserved historical report pages and provides current results. Source route traces are reconstructed from method logic and actual test data, not runtime bytecode instrumentation. The five classes are reconstructed from the assignment specification, not recovered production code.", small), PageBreak(),
              Paragraph("JaCoCo report screenshot", h2), Paragraph("Actual current HTML report page; full-size evidence image.", small),
              Image(str(img1), width=7.15*inch), PageBreak(),
              Paragraph("PIT report screenshot", h2), Paragraph("Actual current PIT overview; full-size evidence image.", small),
              Image(str(img2), width=7.15*inch)]
    doc = SimpleDocTemplate(str(ADDENDUM), pagesize=LETTER, leftMargin=.65*inch,
                            rightMargin=.65*inch, topMargin=.62*inch, bottomMargin=.65*inch)
    doc.build(story, onFirstPage=page, onLaterPages=page)

def main():
    if not PDF.exists() or not BASE.exists():
        raise FileNotFoundError(PDF if not PDF.exists() else BASE)
    for path in (BACKUP, ADDENDUM, MERGED):
        if path.exists():
            raise FileExistsError(f"Refusing to overwrite existing file: {path}")
    source_hash = digest(BASE)
    original_pages = len(PdfReader(str(BASE)).pages)
    current_hash = digest(PDF)
    BACKUP.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(PDF, BACKUP)
    if digest(BACKUP) != current_hash:
        raise RuntimeError("Current PDF backup hash mismatch")
    build_addendum()
    cover = build_cover()
    writer = PdfWriter()
    for page_obj in PdfReader(str(cover)).pages:
        writer.add_page(page_obj)
    for page_obj in PdfReader(str(BASE)).pages:
        writer.add_page(page_obj)
    for page_obj in PdfReader(str(ADDENDUM)).pages:
        writer.add_page(page_obj)
    with MERGED.open("wb") as stream:
        writer.write(stream)
    merged_reader = PdfReader(str(MERGED))
    if len(merged_reader.pages) != 1 + original_pages + len(PdfReader(str(ADDENDUM)).pages):
        raise RuntimeError("Merged PDF page count validation failed")
    if digest(BASE) != source_hash:
        raise RuntimeError("Base PDF evidence changed during merge")
    MERGED.replace(PDF)
    print(f"PASS: current cover pages=1; preserved historical pages={original_pages}; addendum pages={len(PdfReader(str(ADDENDUM)).pages)}; final pages={len(PdfReader(str(PDF)).pages)}")
    print(f"Previous final PDF backup={BACKUP.relative_to(ROOT)} sha256={current_hash}")

if __name__ == "__main__":
    main()
