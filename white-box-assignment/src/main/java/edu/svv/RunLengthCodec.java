package edu.svv;

/**
 * RECONSTRUCTED PRODUCTION CLASS (not original instructor-provided source code).
 * Reconstructed faithfully from docs/ASSIGNMENT.md Section 3.5.
 */
public class RunLengthCodec {

    private static final int MAX_COUNT = 1_000_000;

    public static String encode(String input) {
        if (input == null) {
            throw new IllegalArgumentException("Input must not be null");
        }
        if (input.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        int i = 0;
        int n = input.length();
        while (i < n) {
            char ch = input.charAt(i);
            if (Character.isDigit(ch)) {
                throw new IllegalArgumentException("Input must not contain digits");
            }
            int count = 1;
            while (i + count < n && input.charAt(i + count) == ch) {
                count++;
            }
            sb.append(ch);
            if (count > 1) {
                sb.append(count);
            }
            i += count;
        }
        return sb.toString();
    }

    public static String decode(String encoded) {
        if (encoded == null) {
            throw new IllegalArgumentException("Encoded input must not be null");
        }
        if (encoded.isEmpty()) {
            return "";
        }
        if (Character.isDigit(encoded.charAt(0))) {
            throw new IllegalArgumentException("Encoded string cannot start with a digit");
        }
        StringBuilder sb = new StringBuilder();
        int i = 0;
        int n = encoded.length();
        while (i < n) {
            char ch = encoded.charAt(i);
            if (Character.isDigit(ch)) {
                throw new IllegalArgumentException("Unexpected digit at index " + i);
            }
            i++;
            if (i < n && Character.isDigit(encoded.charAt(i))) {
                long count = 0;
                while (i < n && Character.isDigit(encoded.charAt(i))) {
                    count = count * 10 + (encoded.charAt(i) - '0');
                    if (count > MAX_COUNT) {
                        throw new IllegalArgumentException("Count exceeds maximum of " + MAX_COUNT);
                    }
                    i++;
                }
                if (count < 2) {
                    throw new IllegalArgumentException("Explicit count must be >= 2");
                }
                for (int k = 0; k < count; k++) {
                    sb.append(ch);
                }
            } else {
                sb.append(ch);
            }
        }
        return sb.toString();
    }
}
