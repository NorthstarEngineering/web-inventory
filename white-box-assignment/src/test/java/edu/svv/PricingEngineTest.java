package edu.svv;

import edu.svv.PricingEngine.CustomerTier;
import edu.svv.PricingEngine.LineItem;
import edu.svv.PricingEngine.PriceBreakdown;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class PricingEngineTest {

    @Test
    void reconstructedPublicClasses_haveAccessibleDefaultConstructors() {
        assertAll(
                () -> assertNotNull(new PricingEngine()),
                () -> assertNotNull(new CardValidator()),
                () -> assertNotNull(new DateUtil()),
                () -> assertNotNull(new RunLengthCodec())
        );
    }

    // --- taxRate(region) statement & branch coverage ---

    @ParameterizedTest
    @CsvSource({
        "EU, 0.20",
        "eu, 0.20",
        "  EU  , 0.20",
        "US-CA, 0.0825",
        "us-ca, 0.0825",
        "US-OR, 0.0",
        "EG, 0.14"
    })
    void taxRate_validRegions_returnsExpectedRate(String region, double expected) {
        assertEquals(expected, PricingEngine.taxRate(region), 1e-6);
    }

    @Test
    void taxRate_nullRegion_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> PricingEngine.taxRate(null));
    }

    @Test
    void taxRate_unknownRegion_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> PricingEngine.taxRate("JP"));
    }

    // --- price() invalid input & exception paths ---

    @Test
    void price_nullItems_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(null, CustomerTier.STANDARD, null, "EU", false));
    }

    @Test
    void price_emptyItems_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(Collections.emptyList(), CustomerTier.STANDARD, null, "EU", false));
    }

    @Test
    void price_nullTier_throwsIllegalArgumentException() {
        List<LineItem> items = List.of(new LineItem(1, 10.0, false));
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(items, null, null, "EU", false));
    }

    @Test
    void price_nullLineItem_throwsIllegalArgumentException() {
        List<LineItem> items = Arrays.asList((LineItem) null);
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(items, CustomerTier.STANDARD, null, "EU", false));
    }

    @Test
    void price_nonPositiveQuantity_throwsIllegalArgumentException() {
        List<LineItem> items = List.of(new LineItem(0, 10.0, false));
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(items, CustomerTier.STANDARD, null, "EU", false));
    }

    @Test
    void price_negativeUnitPrice_throwsIllegalArgumentException() {
        List<LineItem> items = List.of(new LineItem(1, -0.01, false));
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(items, CustomerTier.STANDARD, null, "EU", false));
    }

    @Test
    void price_unknownCoupon_throwsIllegalArgumentException() {
        List<LineItem> items = List.of(new LineItem(1, 10.0, false));
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(items, CustomerTier.STANDARD, "BADCODE", "EU", false));
    }

    @Test
    void price_nullRegion_propagatesTaxRateExceptionBeforeItemIteration() {
        List<LineItem> items = List.of(new LineItem(1, 10.0, false));
        assertThrows(IllegalArgumentException.class,
                () -> PricingEngine.price(items, CustomerTier.STANDARD, null, null, false));
    }

    @Test
    void price_nanUnitPrice_reachesRoundingAndThrowsNumberFormatException() {
        List<LineItem> items = List.of(new LineItem(1, Double.NaN, false));
        assertThrows(NumberFormatException.class,
                () -> PricingEngine.price(items, CustomerTier.STANDARD, null, "EU", false));
    }

    // --- Bulk discount boundaries (0%, 5%, 10%, 15%) ---

    @Test
    void price_bulkDiscount_allTiersAndTaxExempt() {
        // qty 9 -> 0%, qty 10 -> 5%, qty 50 -> 10%, qty 100 -> 15%
        List<LineItem> items = List.of(
                new LineItem(9, 1.0, false),    // 9.00
                new LineItem(10, 1.0, true),    // 9.50 (tax-exempt)
                new LineItem(50, 1.0, false),   // 45.00
                new LineItem(100, 1.0, false)   // 85.00
        );
        // subtotal = 148.50, taxable = 139.00
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.STANDARD, "  ", "US-OR", false);
        assertEquals(148.50, pb.subtotal(), 1e-6);
        assertEquals(0.0, pb.discount(), 1e-6);
        assertEquals(0.0, pb.tax(), 1e-6);
        assertEquals(10.0, pb.shipping(), 1e-6);
        assertEquals(158.50, pb.total(), 1e-6);
    }

    @Test
    void price_zeroUnitPrice_handlesZeroSubtotal() {
        List<LineItem> items = List.of(new LineItem(1, 0.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.STANDARD, null, "EU", false);
        assertEquals(0.0, pb.subtotal(), 1e-6);
        assertEquals(0.0, pb.discount(), 1e-6);
        assertEquals(0.0, pb.tax(), 1e-6);
        assertEquals(10.0, pb.shipping(), 1e-6);
        assertEquals(10.0, pb.total(), 1e-6);
    }

    // --- MC/DC for Tier conditions: (tier == GOLD && subtotal >= 50), (tier == SILVER && subtotal >= 100) ---

    @Test
    void price_mcdc_goldAbove50_applies10Percent() {
        List<LineItem> items = List.of(new LineItem(1, 50.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.GOLD, null, "US-OR", false);
        assertEquals(5.0, pb.discount(), 1e-6);
    }

    @Test
    void price_mcdc_goldBelow50_noTierDiscount() {
        List<LineItem> items = List.of(new LineItem(1, 49.99, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.GOLD, null, "US-OR", false);
        assertEquals(0.0, pb.discount(), 1e-6);
    }

    @Test
    void price_mcdc_silverAbove100_applies5Percent() {
        List<LineItem> items = List.of(new LineItem(1, 100.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.SILVER, null, "US-OR", false);
        assertEquals(5.0, pb.discount(), 1e-6);
    }

    @Test
    void price_mcdc_silverBelow100_noTierDiscount() {
        List<LineItem> items = List.of(new LineItem(1, 99.99, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.SILVER, null, "US-OR", false);
        assertEquals(0.0, pb.discount(), 1e-6);
    }

    // --- Coupon logic, MC/DC & 25% cap ---

    @Test
    void price_save10_above50_applies10Off() {
        List<LineItem> items = List.of(new LineItem(1, 50.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.STANDARD, " save10 ", "US-OR", false);
        assertEquals(10.0, pb.discount(), 1e-6);
    }

    @Test
    void price_save10_below50_noDiscount() {
        List<LineItem> items = List.of(new LineItem(1, 49.99, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.STANDARD, "SAVE10", "US-OR", false);
        assertEquals(0.0, pb.discount(), 1e-6);
    }

    @Test
    void price_pct20_standard_uncappedAndCappedAt100() {
        List<LineItem> small = List.of(new LineItem(1, 100.0, false));
        PriceBreakdown pbSmall = PricingEngine.price(small, CustomerTier.STANDARD, "pct20", "EU", false);
        assertEquals(20.0, pbSmall.discount(), 1e-6);
        // discountedSubtotal = 80.0, tax = 80.0 * 0.20 = 16.0
        assertEquals(16.0, pbSmall.tax(), 1e-6);

        List<LineItem> items = List.of(new LineItem(1, 600.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.STANDARD, "pct20", "US-OR", false);
        assertEquals(100.0, pb.discount(), 1e-6);
    }

    @Test
    void price_pct20_gold_notApplicable() {
        List<LineItem> items = List.of(new LineItem(1, 100.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.GOLD, "PCT20", "US-OR", false);
        // Only GOLD 10% applies = 10.0
        assertEquals(10.0, pb.discount(), 1e-6);
    }

    @Test
    void price_stacking_cappedAt25Percent() {
        // SILVER (5% = 5.0) + SAVE10 (10.0) = 15.0, but cap is 25% of 50? No, SILVER needs >= 100:
        // At 100: SILVER (5.0) + PCT20 (20.0) = 25.0 (exact 25%).
        // At 100: GOLD (10.0) + SAVE10 (10.0) = 20.0 (< 25%).
        // At 50: GOLD (5.0) + SAVE10 (10.0) = 15.0 > 25% of 50 (12.50) -> capped at 12.50!
        List<LineItem> items = List.of(new LineItem(1, 50.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.GOLD, "SAVE10", "US-OR", false);
        assertEquals(12.50, pb.discount(), 1e-6);
    }

    // --- Shipping & Tax scaling ---

    @Test
    void price_freeship_overridesExpressShipping() {
        List<LineItem> items = List.of(new LineItem(1, 50.0, false));
        PriceBreakdown pb = PricingEngine.price(items, CustomerTier.STANDARD, "freeship", "EU", true);
        assertEquals(0.0, pb.shipping(), 1e-6);
        assertEquals(10.0, pb.tax(), 1e-6);
        assertEquals(60.0, pb.total(), 1e-6);
    }

    @Test
    void price_shipping_above200_standardFree_express15() {
        List<LineItem> items = List.of(new LineItem(1, 200.0, false));
        PriceBreakdown std = PricingEngine.price(items, CustomerTier.STANDARD, null, "US-OR", false);
        PriceBreakdown exp = PricingEngine.price(items, CustomerTier.STANDARD, null, "US-OR", true);
        assertEquals(0.0, std.shipping(), 1e-6);
        assertEquals(15.0, exp.shipping(), 1e-6);
    }

    @Test
    void price_shipping_below200_standard10_express25() {
        List<LineItem> items = List.of(new LineItem(1, 199.99, false));
        PriceBreakdown std = PricingEngine.price(items, CustomerTier.STANDARD, null, "US-OR", false);
        PriceBreakdown exp = PricingEngine.price(items, CustomerTier.STANDARD, null, "US-OR", true);
        assertEquals(10.0, std.shipping(), 1e-6);
        assertEquals(25.0, exp.shipping(), 1e-6);
    }

    @Test
    void price_basisPathWitnesses_coverCombinedItemCouponAndShippingRoutes() {
        PriceBreakdown bulkTaxable = PricingEngine.price(List.of(
                new LineItem(49, 2.0, true),
                new LineItem(100, 2.0, true),
                new LineItem(150, 2.0, true)), CustomerTier.SILVER, "PCT20", "US-OR", false);
        assertEquals(518.1, bulkTaxable.subtotal(), 1e-6);
        assertEquals(125.91, bulkTaxable.discount(), 1e-6);
        assertEquals(0.0, bulkTaxable.tax(), 1e-6);

        PriceBreakdown mixedBulkAndExpress = PricingEngine.price(List.of(
                new LineItem(150, 1.0, true), new LineItem(1, 50.0, false)),
                CustomerTier.GOLD, "", "US-OR", true);
        assertEquals(177.5, mixedBulkAndExpress.subtotal(), 1e-6);
        assertEquals(17.75, mixedBulkAndExpress.discount(), 1e-6);
        assertEquals(25.0, mixedBulkAndExpress.shipping(), 1e-6);

        PriceBreakdown nonTaxableLine = PricingEngine.price(List.of(
                new LineItem(99, 2.0, true), new LineItem(49, 2.0, false),
                new LineItem(1, 1.0, true)), CustomerTier.GOLD, "", "US-OR", false);
        assertEquals(272.3, nonTaxableLine.subtotal(), 1e-6);
        assertEquals(27.23, nonTaxableLine.discount(), 1e-6);

        PriceBreakdown freeShipAfterBulk = PricingEngine.price(
                List.of(new LineItem(150, 9.99, false)), CustomerTier.GOLD,
                "FREESHIP", "US-OR", false);
        assertEquals(1273.73, freeShipAfterBulk.subtotal(), 1e-6);
        assertEquals(0.0, freeShipAfterBulk.shipping(), 1e-6);

        PriceBreakdown stackedExemptItems = PricingEngine.price(List.of(
                new LineItem(50, 99.99, true), new LineItem(100, 50.0, true)),
                CustomerTier.SILVER, "FREESHIP", "US-OR", true);
        assertEquals(8749.55, stackedExemptItems.subtotal(), 1e-6);
        assertEquals(437.48, stackedExemptItems.discount(), 1e-6);
        assertEquals(0.0, stackedExemptItems.shipping(), 1e-6);
    }
}
