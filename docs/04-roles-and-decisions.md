# EventPulse — Roles and Product Decisions

This document locks the user roles, business rules, copy standards, and Round 2 scope before updating the Stitch UI and designing the backend architecture.

---

## 1. User Roles and Permissions

| Role | Access Method | Allowed Actions | Restricted Actions |
| :--- | :--- | :--- | :--- |
| **Guest** | Unauthenticated | Browse Event Discovery, search/filter/sort published events, view Event Detail | Cannot book tickets, view My Bookings, or access Organizer/Admin consoles |
| **Attendee** | Email/password (Google OAuth deferred post-v1 per Section 5d) | Book tickets (up to per-event limit), view/download QR passes, cancel bookings per policy, view refunds, edit own profile | Cannot create events, scan tickets, or approve organizers |
| **Organizer** | Register as Organizer + **Admin approval** | Create/edit/publish/unpublish own events, configure ticket tiers, cancel own events, safe-delete events with 0 bookings, view dashboard & analytics, export attendee CSV, manual check-in, resend tickets, issue event-scoped Door Staff access | Cannot access other organizers' events or approve organizers; cannot delete events that already have bookings |
| **Admin** | Pre-seeded / privileged account | View pending organizer applications; **approve or reject organizers only** | Does not create events, book tickets, or scan passes |
| **Door Staff** | Event-scoped access/code issued by an event's Organizer | Open Venue Check-in for that single assigned event, scan QR, enter Ticket ID, search attendees by name/email, and mark check-in | Cannot edit events, view revenue/analytics, export CSVs, or check in tickets for any other event |

---

## 2. Core Product Decisions

### 2.1 Guest Browsing vs. Authenticated Booking
- **Decision:** Guests can browse public Event Discovery and Event Detail pages without logging in.
- **Rule:** Login (`Attendee` or approved `Organizer`) is required to complete a booking. Unauthenticated users clicking **Book Ticket** are redirected to Sign In and returned to the event page after login.
- **UI Impact:** Role-based navigation hides **Organizer Console** from Guests and Attendees, and hides **Admin Approvals** from non-Admins.

### 2.2 Payments Architecture
- **Decision:** Payments are simulated with explicit **`Success`**, **`Pending`**, and **`Failed`** states behind a `PaymentProvider` interface (`createPayment`, `verifyPayment`, `refundPayment`).
- **Extensibility:** The interface allows **Razorpay Test Mode** to be plugged in later without changing booking transactions or schema contracts.
- **Payment Statuses:**
  - `FREE` — `₹0` tickets (never labeled `PAID`)
  - `PENDING` — payment awaiting confirmation
  - `PAID` — confirmed paid booking
  - `FAILED` — payment failed; seats are not consumed
  - `REFUNDED` — full refund processed after valid cancellation or organizer event cancellation
  - `CANCELLED` — cancelled free booking

### 2.3 Ticket Purchase Limits, Booking Windows & Multi-Ticket QR Passes
- **Limit:** Default maximum of **5 tickets per user per event** (`maxTicketsPerUser`, configurable by the organizer on Create/Edit Event). Enforced server-side across all active bookings by that user for the event.
- **Booking Window (`bookingOpenAt` / `bookingCloseAt`):** Every event defines explicit `bookingOpenAt` and `bookingCloseAt` timestamps (`bookingCloseAt <= endAt`). Organizers can set `bookingCloseAt` to the event's `endAt` (for example, `10:00 PM` on Dec 19, 2026 for AI Systems Summit 2026) so walk-in ticket sales stay open during the event. Bookings created before `bookingOpenAt` or after `bookingCloseAt` are rejected.
- **Multi-Ticket QR Decision:** One **Booking** generates **one individual Ticket + signed QR pass per seat** (e.g., `Ticket 1 of 2`, `Ticket 2 of 2`).
  - Each ticket carries the booking holder's name (no extra per-guest form required at checkout to keep booking fast), a unique Ticket ID, and an independent `CHECKED_IN` status so attendees in a group can arrive separately and door check-in counts (`42 / 76`) map 1:1 to sold tickets.

### 2.4 Cancellation, Refunds, and Safe Deletes
- **Free Events (`₹0`):** Attendees can cancel anytime up until `event.startAt`. Cancelled seats immediately return to the tier and event pool; booking status becomes `CANCELLED` (`paymentStatus = CANCELLED`).
- **Paid Events:** Attendees receive a **100% full refund** if cancelled **at least 24 hours before `event.startAt`**. Cancellations within 24 hours of start are blocked on self-service.
- **Organizer Event Cancellation:** Organizers can cancel an event with existing bookings. Event status becomes `CANCELLED`, attendees see the **Event Cancelled** notice, all `PAID` bookings are automatically marked `REFUNDED`, and all `FREE` bookings are marked `CANCELLED`.
- **Safe Delete:** Deleting an event with any bookings (`bookingsCount > 0`) is **blocked** on both UI and API to prevent orphaned records. Organizers must use **Cancel Event** instead.

---

## 3. User-Facing Copy Rules (No Technical Jargon)

| Technical Text (Avoid in UI) | Approved User-Facing Text |
| :--- | :--- |
| Tamper-Proof HMAC Verified | **Secure ticket** |
| Concurrency-safe booking | **Your seats are reserved** |
| .ics Calendar Invite | **Add to Calendar** |
| Paste QR Payload | **Enter Ticket ID** |

- Remove internal labels such as `Published` badges from public Attendee Event Detail pages.
- Mark demo quick-login buttons clearly as **Demo Only** (disabled in production builds).

---

## 4. Round 2 UI Scope Boundaries

**Included in Round 2 UI:**
- Consistent `₹` (INR) formatting and shared dataset numbers across all screens.
- One state per frame (`default`, `loading`, `empty`, `success`, `error`).
- Local placeholder images (no temporary Stitch CDN image URLs).
- Missing screens: `My Events`, `Payment Failed / Pending`, `Cancel Booking + Refund Status`, `Forgot Password / Reset`, `Profile / Account`, `Organizer Approval (Admin)`, `Event Cancelled`, `404 / Not Found`.

**Deferred Until Core Flows Work (Out of Scope for Round 2):**
- Dark mode toggle and dark theme screens
- `Corporate Invoice` payment option
- `Revenue by Category` dashboard chart (replaced with per-event sales)
- `Saved Events / Wishlist` heart icon (excluded unless a Saved Events page is built)
- Heavy 200+ event admin pagination UI (keep simple pagination for Round 2)

---

## 5. v1 Decisions Locked for Architecture & Build

All 7 proposed defaults below are **decided and locked for v1** (aligned with the Round 2 Stitch UI and ready for Step 3 backend architecture):

- **(a) Checkout seat hold & pending expiry:** **Decided (v1):** 10-minute seat hold during checkout; `PENDING` bookings auto-expire to `FAILED` and release held seats after 10 minutes (`HOLD_MINUTES = 10`).
- **(b) Refund policy editing:** **Decided (v1):** Refund policy is shown as read-only platform text (`100% refund up to 24 hours before start` for paid events; `Free` events cancellable anytime before start), not editable per event in v1.
- **(c) Email delivery in v1:** **Decided (v1):** Emails (password reset links, resend ticket, cancellation notices) are simulated in v1 and shown in-app rather than sent via live SMTP.
- **(d) Google OAuth login in v1:** **Decided (v1):** No Google login in v1; email and password authentication only.
- **(e) Door check-in active window:** **Decided (v1):** Check-in is allowed only on event day, from 2 hours before `event.startAt` until `event.endAt`.
- **(f) Door Staff access mechanism:** **Decided (v1):** Event-scoped access code with an expiry timestamp issued by the event's Organizer.
- **(g) Sold-out event action:** **Decided (v1):** Plain `Sold Out` state with no `"Notify Me"` or waitlist signup in v1.
