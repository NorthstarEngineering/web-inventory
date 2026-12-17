package edu.svv;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.*;

class DateUtilTest {

    // --- isLeapYear ---

    @Test
    void isLeapYear_invalidYear_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> DateUtil.isLeapYear(0));
        assertThrows(IllegalArgumentException.class, () -> DateUtil.isLeapYear(-4));
    }

    @ParameterizedTest
    @CsvSource({
        "1, false",
        "2023, false",
        "2024, true",
        "1900, false",
        "2000, true"
    })
    void isLeapYear_boundaries(int year, boolean expected) {
        assertEquals(expected, DateUtil.isLeapYear(year));
    }

    // --- daysInMonth ---

    @Test
    void daysInMonth_invalidInputs_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> DateUtil.daysInMonth(0, 1));
        assertThrows(IllegalArgumentException.class, () -> DateUtil.daysInMonth(2024, 0));
        assertThrows(IllegalArgumentException.class, () -> DateUtil.daysInMonth(2024, 13));
    }

    @ParameterizedTest
    @CsvSource({
        "1, 1, 31",
        "2023, 1, 31",
        "2023, 2, 28",
        "2024, 2, 29",
        "2023, 4, 30",
        "2023, 12, 31"
    })
    void daysInMonth_validMonths(int year, int month, int expected) {
        assertEquals(expected, DateUtil.daysInMonth(year, month));
    }

    // --- dayOfYear (all-defs / all-uses + loop 0, 1, 11 iterations) ---

    @Test
    void dayOfYear_invalidDay_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> DateUtil.dayOfYear(2024, 1, 0));
        assertThrows(IllegalArgumentException.class, () -> DateUtil.dayOfYear(2023, 2, 29));
        assertThrows(IllegalArgumentException.class, () -> DateUtil.dayOfYear(2024, 2, 30));
    }

    @Test
    void dayOfYear_loopBoundaries_janFebDec() {
        assertEquals(1, DateUtil.dayOfYear(2024, 1, 1));      // 0 loop iterations
        assertEquals(32, DateUtil.dayOfYear(2024, 2, 1));     // 1 loop iteration
        assertEquals(366, DateUtil.dayOfYear(2024, 12, 31));  // 11 iterations (leap)
        assertEquals(365, DateUtil.dayOfYear(2023, 12, 31));  // 11 iterations (non-leap)
    }

    // --- daysBetween (all-defs / all-uses + same year, forward, reversed, multi-year) ---

    @Test
    void daysBetween_sameYear_returnsAbsoluteDifference() {
        assertEquals(0, DateUtil.daysBetween(2024, 3, 1, 2024, 3, 1));
        assertEquals(10, DateUtil.daysBetween(2024, 3, 1, 2024, 3, 11));
        assertEquals(10, DateUtil.daysBetween(2024, 3, 11, 2024, 3, 1));
    }

    @Test
    void daysBetween_adjacentYears_leapAndNonLeap() {
        // 2024-12-31 to 2025-01-01 = 1 day
        assertEquals(1, DateUtil.daysBetween(2024, 12, 31, 2025, 1, 1));
        // Reversed: 2025-01-01 to 2024-12-31 = 1 day
        assertEquals(1, DateUtil.daysBetween(2025, 1, 1, 2024, 12, 31));
        // 2023-01-01 to 2024-01-01 = 365 days
        assertEquals(365, DateUtil.daysBetween(2023, 1, 1, 2024, 1, 1));
    }

    @Test
    void daysBetween_multiYearSpan_exercisesYearLoop() {
        // 2023 (365) + 2024 (366) + 2025 (365) = 1096
        assertEquals(1096, DateUtil.daysBetween(2023, 1, 1, 2026, 1, 1));
    }

    @Test
    void daysBetween_singleIntermediateLeapYear_detectsLeapYearMutation() {
        // 2023 (365) + 2024 (366) = 731; kills negated isLeapYear(y) mutant
        assertEquals(731, DateUtil.daysBetween(2023, 1, 1, 2025, 1, 1));
    }

    @Test
    void daysBetween_reversedMultiYearSpanWithIntermediateLeapYear_remainsAbsolute() {
        // Exercise both the endpoint-swap path and the intermediate-year loop.
        assertEquals(1096, DateUtil.daysBetween(2026, 1, 1, 2023, 1, 1));
    }
}
