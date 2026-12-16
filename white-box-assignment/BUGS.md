# BUGS.md — Defect Report

## Important Disclosure on Production Source Code

The original instructor-provided production source files (`PricingEngine.java`, `CardValidator.java`, `DateUtil.java`, `OrderStateMachine.java`, `RunLengthCodec.java`) are **not present** in `D:\Restaurant-Inventory-Branches-Management-system` or its Git history.

In accordance with the owner directive, the five production classes were **reconstructed faithfully** from `docs/ASSIGNMENT.md` (Section 3) under `white-box-assignment/src/main/java/edu/svv/` so that the white-box verification assignment could be executed end-to-end.

## Discovered Defects

No genuine defects were discovered in the reconstructed implementation against `docs/ASSIGNMENT.md` Section 3:
- All JUnit 5 tests in `PricingEngineTest`, `CardValidatorTest`, `DateUtilTest`, `OrderStateMachineTest`, and `RunLengthCodecTest` are derived directly from the written specification.
- Because the original instructor-provided source code is unavailable, actual instructor-source defects cannot be established.
- No artificial defects were injected and no bugs were fabricated.
