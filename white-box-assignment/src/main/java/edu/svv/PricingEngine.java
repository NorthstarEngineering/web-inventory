package edu.svv;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

/**
 * RECONSTRUCTED PRODUCTION CLASS (not original instructor-provided source code).
 * Reconstructed faithfully from docs/ASSIGNMENT.md Section 3.1.
 */
public class PricingEngine {

    public enum CustomerTier {
        STANDARD, SILVER, GOLD
    }

    public record LineItem(int quantity, double unitPrice, boolean taxExempt) {}

    public record PriceBreakdown(
            double subtotal,
            double discount,
            double tax,
            double shipping,
            double total
    ) {}

    public static PriceBreakdown price(
            List<LineItem> items,
            CustomerTier tier,
            String coupon,
            String region,
            boolean express) {

        if (items == null || items.isEmpty() || tier == null) {
            throw new IllegalArgumentException("Items and tier must be non-null and non-empty");
        }

        double rate = taxRate(region);

        double subtotal = 0.0;
        double taxableSubtotal = 0.0;

        for (LineItem item : items) {
            if (item == null || item.quantity() <= 0 || item.unitPrice() < 0) {
                throw new IllegalArgumentException("Invalid line item");
            }
            double rawLine = item.quantity() * item.unitPrice();
            double bulkRate;
            if (item.quantity() >= 100) {
                bulkRate = 0.15;
            } else if (item.quantity() >= 50) {
                bulkRate = 0.10;
            } else if (item.quantity() >= 10) {
                bulkRate = 0.05;
            } else {
                bulkRate = 0.0;
            }
            double lineTotal = rawLine * (1.0 - bulkRate);
            subtotal += lineTotal;
            if (!item.taxExempt()) {
                taxableSubtotal += lineTotal;
            }
        }

        double tierDiscount = 0.0;
        if (tier == CustomerTier.GOLD && subtotal >= 50.0) {
            tierDiscount = subtotal * 0.10;
        } else if (tier == CustomerTier.SILVER && subtotal >= 100.0) {
            tierDiscount = subtotal * 0.05;
        }

        String normalizedCoupon = (coupon == null) ? "" : coupon.trim().toUpperCase();
        double couponDiscount = 0.0;
        boolean freeShip = false;

        if (!normalizedCoupon.isEmpty()) {
            switch (normalizedCoupon) {
                case "SAVE10" -> {
                    if (subtotal >= 50.0) {
                        couponDiscount = 10.0;
                    }
                }
                case "PCT20" -> {
                    if (tier != CustomerTier.GOLD) {
                        couponDiscount = Math.min(subtotal * 0.20, 100.0);
                    }
                }
                case "FREESHIP" -> freeShip = true;
                default -> throw new IllegalArgumentException("Unknown coupon: " + coupon);
            }
        }

        double totalDiscount = Math.min(tierDiscount + couponDiscount, subtotal * 0.25);
        double discountedSubtotal = subtotal - totalDiscount;

        double discountFactor = (subtotal == 0.0) ? 1.0 : (discountedSubtotal / subtotal);
        double tax = taxableSubtotal * discountFactor * rate;

        double shipping;
        if (freeShip) {
            shipping = 0.0;
        } else if (discountedSubtotal >= 200.0) {
            shipping = express ? 15.0 : 0.0;
        } else {
            shipping = express ? 25.0 : 10.0;
        }

        double rSubtotal = round2(subtotal);
        double rDiscount = round2(totalDiscount);
        double rTax = round2(tax);
        double rShipping = round2(shipping);
        double rTotal = round2(discountedSubtotal + tax + shipping);

        return new PriceBreakdown(rSubtotal, rDiscount, rTax, rShipping, rTotal);
    }

    public static double taxRate(String region) {
        if (region == null) {
            throw new IllegalArgumentException("Region must not be null");
        }
        return switch (region.trim().toUpperCase()) {
            case "EU" -> 0.20;
            case "US-CA" -> 0.0825;
            case "US-OR" -> 0.0;
            case "EG" -> 0.14;
            default -> throw new IllegalArgumentException("Unknown region: " + region);
        };
    }

    private static double round2(double value) {
        return BigDecimal.valueOf(value).setScale(2, RoundingMode.HALF_UP).doubleValue();
    }
}
