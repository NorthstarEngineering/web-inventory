package edu.svv;

/**
 * RECONSTRUCTED PRODUCTION CLASS (not original instructor-provided source code).
 * Reconstructed faithfully from docs/ASSIGNMENT.md Section 3.2.
 */
public class CardValidator {

    public enum CardBrand {
        VISA, MASTERCARD, AMEX, UNKNOWN
    }

    public static boolean isLuhnValid(String raw) {
        String s = normalize(raw);
        if (s.isEmpty()) {
            return false;
        }
        int sum = 0;
        boolean doubleDigit = false;
        for (int i = s.length() - 1; i >= 0; i--) {
            char c = s.charAt(i);
            if (c < '0' || c > '9') {
                return false;
            }
            int d = c - '0';
            if (doubleDigit) {
                d *= 2;
                if (d > 9) {
                    d -= 9;
                }
            }
            sum += d;
            doubleDigit = !doubleDigit;
        }
        return sum % 10 == 0;
    }

    public static CardBrand detectBrand(String raw) {
        String s = normalize(raw);
        if (s.isEmpty()) {
            return CardBrand.UNKNOWN;
        }
        for (int i = 0; i < s.length(); i++) {
            if (!Character.isDigit(s.charAt(i))) {
                return CardBrand.UNKNOWN;
            }
        }
        int len = s.length();
        if (s.startsWith("4") && (len == 13 || len == 16 || len == 19)) {
            return CardBrand.VISA;
        }
        if (len == 16) {
            int p2 = Integer.parseInt(s.substring(0, 2));
            int p4 = Integer.parseInt(s.substring(0, 4));
            if ((p2 >= 51 && p2 <= 55) || (p4 >= 2221 && p4 <= 2720)) {
                return CardBrand.MASTERCARD;
            }
        }
        if (len == 15 && (s.startsWith("34") || s.startsWith("37"))) {
            return CardBrand.AMEX;
        }
        return CardBrand.UNKNOWN;
    }

    public static boolean isAcceptable(String raw) {
        return detectBrand(raw) != CardBrand.UNKNOWN && isLuhnValid(raw);
    }

    private static String normalize(String raw) {
        if (raw == null) {
            throw new IllegalArgumentException("Card number must not be null");
        }
        return raw.replace(" ", "").replace("-", "");
    }
}
