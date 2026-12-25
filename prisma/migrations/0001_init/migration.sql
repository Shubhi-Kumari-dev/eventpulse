
-- Manual CHECK constraints (from docs/07-backend-architecture.md Section 3)
ALTER TABLE "TicketTier" ADD CONSTRAINT tier_inventory_check
  CHECK ("sold" >= 0 AND "held" >= 0 AND "sold" + "held" <= "capacity");
ALTER TABLE "Booking" ADD CONSTRAINT booking_qty_check
  CHECK ("quantity" > 0);
ALTER TABLE "Session" ADD CONSTRAINT session_principal_check
  CHECK (("userId" IS NOT NULL AND "doorAccessId" IS NULL) OR ("userId" IS NULL AND "doorAccessId" IS NOT NULL));
