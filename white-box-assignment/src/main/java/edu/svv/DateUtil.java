package edu.svv;

/**
 * RECONSTRUCTED PRODUCTION CLASS (not original instructor-provided source code).
 * Reconstructed faithfully from docs/ASSIGNMENT.md Section 3.3.
 */
public class DateUtil {

    public static boolean isLeapYear(int year) {
        if (year < 1) {
            throw new IllegalArgumentException("Year must be >= 1");
        }
        return (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);
    }

    public static int daysInMonth(int year, int month) {
        if (year < 1) {
            throw new IllegalArgumentException("Year must be >= 1");
        }
        return switch (month) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> isLeapYear(year) ? 29 : 28;
            default -> throw new IllegalArgumentException("Invalid month: " + month);
        };
    }

    public static int dayOfYear(int year, int month, int day) {
        int dim = daysInMonth(year, month);
        if (day < 1 || day > dim) {
            throw new IllegalArgumentException("Invalid day: " + day);
        }
        int total = day;
        for (int m = 1; m < month; m++) {
            total += daysInMonth(year, m);
        }
        return total;
    }

    public static int daysBetween(int y1, int m1, int d1, int y2, int m2, int d2) {
        int day1 = dayOfYear(y1, m1, d1);
        int day2 = dayOfYear(y2, m2, d2);

        if (y1 == y2) {
            return Math.abs(day2 - day1);
        }

        if (y1 > y2) {
            int ty = y1, tm = m1, td = d1;
            y1 = y2; m1 = m2; d1 = d2;
            y2 = ty; m2 = tm; d2 = td;
            int tday = day1;
            day1 = day2;
            day2 = tday;
        }

        int days = (isLeapYear(y1) ? 366 : 365) - day1;
        for (int y = y1 + 1; y < y2; y++) {
            days += isLeapYear(y) ? 366 : 365;
        }
        days += day2;
        return days;
    }
}
