package edu.svv;

/**
 * RECONSTRUCTED PRODUCTION CLASS (not original instructor-provided source code).
 * Reconstructed faithfully from docs/ASSIGNMENT.md Section 3.4.
 */
public class OrderStateMachine {

    public enum State {
        NEW, PAID, PACKED, SHIPPED, DELIVERED, CANCELLED, REFUNDED
    }

    private State state = State.NEW;
    private boolean paid = false;

    public State getState() {
        return state;
    }

    public void pay() {
        if (state != State.NEW) {
            throw new IllegalStateException("Cannot pay from state " + state);
        }
        state = State.PAID;
        paid = true;
    }

    public void pack() {
        if (state != State.PAID) {
            throw new IllegalStateException("Cannot pack from state " + state);
        }
        state = State.PACKED;
    }

    public void ship() {
        if (state != State.PACKED) {
            throw new IllegalStateException("Cannot ship from state " + state);
        }
        state = State.SHIPPED;
    }

    public void deliver() {
        if (state != State.SHIPPED) {
            throw new IllegalStateException("Cannot deliver from state " + state);
        }
        state = State.DELIVERED;
    }

    public void cancel() {
        if (state != State.NEW && state != State.PAID && state != State.PACKED) {
            throw new IllegalStateException("Cannot cancel from state " + state);
        }
        state = State.CANCELLED;
    }

    public void refund(int daysSinceDelivery) {
        if (daysSinceDelivery < 0) {
            throw new IllegalArgumentException("Days since delivery must be >= 0");
        }
        if (state == State.DELIVERED) {
            if (daysSinceDelivery > 30) {
                throw new IllegalStateException("Refund window expired");
            }
            state = State.REFUNDED;
        } else if (state == State.CANCELLED && paid) {
            state = State.REFUNDED;
        } else {
            throw new IllegalStateException("Cannot refund from state " + state);
        }
    }
}
