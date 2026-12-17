package edu.svv;

import edu.svv.CardValidator.CardBrand;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.*;

class CardValidatorTest {

    @Test
    void nullInput_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> CardValidator.isLuhnValid(null));
        assertThrows(IllegalArgumentException.class, () -> CardValidator.detectBrand(null));
        assertThrows(IllegalArgumentException.class, () -> CardValidator.isAcceptable(null));
    }

    // --- Loop testing for isLuhnValid: 0, 1, 2, typical (16), max (19) iterations ---

    @Test
    void isLuhnValid_0Iterations_emptyOrWhitespace_returnsFalse() {
        assertFalse(CardValidator.isLuhnValid(""));
        assertFalse(CardValidator.isLuhnValid("  - - "));
    }

    @Test
    void isLuhnValid_1Iteration_singleDigit() {
        assertTrue(CardValidator.isLuhnValid("0"));
        assertTrue(CardValidator.isLuhnValid("59")); // boundary '9' (5*2-9 + 9 = 10)
        assertFalse(CardValidator.isLuhnValid("5"));
    }

    @Test
    void isLuhnValid_2Iterations_twoDigits() {
        // 18 -> 8 + (1*2) = 10 -> valid
        assertTrue(CardValidator.isLuhnValid("18"));
        assertFalse(CardValidator.isLuhnValid("19"));
    }

    @Test
    void isLuhnValid_typical16AndMax19Iterations_andNonDigit() {
        assertTrue(CardValidator.isLuhnValid("4532 0151 1283 0366"));
        assertTrue(CardValidator.isLuhnValid("4000-0000-0000-0000-006")); // 19 digits, sum = 4 + 6 = 10 -> valid
        assertFalse(CardValidator.isLuhnValid("4532015112830367"));
        assertFalse(CardValidator.isLuhnValid("4532a15112830366"));
        assertFalse(CardValidator.isLuhnValid("4532/15112830366"));
    }

    // --- detectBrand: MC/DC & boundary values ---

    @Test
    void detectBrand_emptyOrNonDigit_returnsUnknown() {
        assertEquals(CardBrand.UNKNOWN, CardValidator.detectBrand(""));
        assertEquals(CardBrand.UNKNOWN, CardValidator.detectBrand("411111111111111a"));
    }

    @ParameterizedTest
    @CsvSource({
        "4000000000000, VISA",           // len 13
        "4000000000000000, VISA",        // len 16
        "4000000000000000000, VISA",     // len 19
        "400000000000, UNKNOWN",         // len 12
        "40000000000000, UNKNOWN",       // len 14
        "40000000000000000, UNKNOWN",    // len 17
        "400000000000000000, UNKNOWN",   // len 18
        "5099999999999999, UNKNOWN",     // MC 50xx
        "5100000000000000, MASTERCARD",  // MC 51
        "5599999999999999, MASTERCARD",  // MC 55
        "5600000000000000, UNKNOWN",     // MC 56
        "2220999999999999, UNKNOWN",     // MC 2220
        "2221000000000000, MASTERCARD",  // MC 2221
        "2720999999999999, MASTERCARD",  // MC 2720
        "2721000000000000, UNKNOWN",     // MC 2721
        "510000000000, UNKNOWN",         // non-VISA issuer prefix at invalid 12-digit length
        "510000000000000, UNKNOWN",      // len 15 MC prefix -> UNKNOWN
        "340000000000000, AMEX",         // len 15, 34
        "370000000000000, AMEX",         // len 15, 37
        "350000000000000, UNKNOWN",      // len 15, 35
        "3400000000000000, UNKNOWN"      // len 16, 34
    })
    void detectBrand_boundariesAndMcdc(String number, CardBrand expected) {
        assertEquals(expected, CardValidator.detectBrand(number));
    }

    // --- isAcceptable ---

    @Test
    void isAcceptable_knownBrandAndLuhnValid_returnsTrue() {
        assertTrue(CardValidator.isAcceptable("4532-0151-1283-0366"));
    }

    @Test
    void isAcceptable_unknownBrandOrInvalidLuhn_returnsFalse() {
        assertFalse(CardValidator.isAcceptable("6011000000000004")); // unknown brand, valid Luhn
        assertFalse(CardValidator.isAcceptable("4532015112830367")); // VISA, invalid Luhn
    }
}
