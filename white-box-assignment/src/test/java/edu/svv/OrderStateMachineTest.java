package edu.svv;

import edu.svv.OrderStateMachine.State;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class OrderStateMachineTest {

    @Test
    void happyPath_newToDelivered_andRefundWithin30Days() {
        OrderStateMachine osm = new OrderStateMachine();
        assertEquals(State.NEW, osm.getState());
        osm.pay();
        assertEquals(State.PAID, osm.getState());
        osm.pack();
        assertEquals(State.PACKED, osm.getState());
        osm.ship();
        assertEquals(State.SHIPPED, osm.getState());
        osm.deliver();
        assertEquals(State.DELIVERED, osm.getState());
        osm.refund(30);
        assertEquals(State.REFUNDED, osm.getState());
    }

    @Test
    void refund_delivered_boundary0Days_succeeds() {
        OrderStateMachine osm = new OrderStateMachine();
        osm.pay(); osm.pack(); osm.ship(); osm.deliver();
        osm.refund(0);
        assertEquals(State.REFUNDED, osm.getState());
    }

    @Test
    void refund_delivered_negativeDays_throwsIllegalArgumentException() {
        OrderStateMachine osm = new OrderStateMachine();
        osm.pay(); osm.pack(); osm.ship(); osm.deliver();
        assertThrows(IllegalArgumentException.class, () -> osm.refund(-1));
    }

    @Test
    void refund_delivered_over30Days_throwsIllegalStateException() {
        OrderStateMachine osm = new OrderStateMachine();
        osm.pay(); osm.pack(); osm.ship(); osm.deliver();
        assertThrows(IllegalStateException.class, () -> osm.refund(31));
    }

    @Test
    void cancel_fromNew_thenRefund_throwsIllegalStateException() {
        OrderStateMachine osm = new OrderStateMachine();
        osm.cancel();
        assertEquals(State.CANCELLED, osm.getState());
        assertThrows(IllegalStateException.class, () -> osm.refund(0));
    }

    @Test
    void cancel_fromPaid_thenRefund_succeeds() {
        OrderStateMachine osm = new OrderStateMachine();
        osm.pay();
        osm.cancel();
        assertEquals(State.CANCELLED, osm.getState());
        osm.refund(5);
        assertEquals(State.REFUNDED, osm.getState());
    }

    @Test
    void cancel_fromPacked_thenRefund_succeeds() {
        OrderStateMachine osm = new OrderStateMachine();
        osm.pay();
        osm.pack();
        osm.cancel();
        assertEquals(State.CANCELLED, osm.getState());
        osm.refund(0);
        assertEquals(State.REFUNDED, osm.getState());
    }

    @Test
    void invalidTransitions_throwIllegalStateException() {
        OrderStateMachine osm = new OrderStateMachine();
        // From NEW: pack, ship, deliver, refund invalid
        assertThrows(IllegalStateException.class, osm::pack);
        assertThrows(IllegalStateException.class, osm::ship);
        assertThrows(IllegalStateException.class, osm::deliver);
        assertThrows(IllegalStateException.class, () -> osm.refund(0));

        osm.pay();
        // From PAID: pay, ship, deliver, refund invalid
        assertThrows(IllegalStateException.class, osm::pay);
        assertThrows(IllegalStateException.class, osm::ship);
        assertThrows(IllegalStateException.class, osm::deliver);
        assertThrows(IllegalStateException.class, () -> osm.refund(0));

        osm.pack();
        // From PACKED: pay, pack, deliver, refund invalid
        assertThrows(IllegalStateException.class, osm::pay);
        assertThrows(IllegalStateException.class, osm::pack);
        assertThrows(IllegalStateException.class, osm::deliver);
        assertThrows(IllegalStateException.class, () -> osm.refund(0));

        osm.ship();
        // From SHIPPED: pay, pack, ship, cancel, refund invalid
        assertThrows(IllegalStateException.class, osm::pay);
        assertThrows(IllegalStateException.class, osm::pack);
        assertThrows(IllegalStateException.class, osm::ship);
        assertThrows(IllegalStateException.class, osm::cancel);
        assertThrows(IllegalStateException.class, () -> osm.refund(0));

        osm.deliver();
        // From DELIVERED: pay, pack, ship, deliver, cancel invalid
        assertThrows(IllegalStateException.class, osm::pay);
        assertThrows(IllegalStateException.class, osm::pack);
        assertThrows(IllegalStateException.class, osm::ship);
        assertThrows(IllegalStateException.class, osm::deliver);
        assertThrows(IllegalStateException.class, osm::cancel);
    }
}
