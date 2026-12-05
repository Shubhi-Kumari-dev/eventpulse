# EventPulse — Round 1 UI Review Tracker

Tracks all action items from the Round 1 UI review. Items marked **Done** are verified on disk; remaining UI items will be addressed in Round 2 Stitch frames before freezing the UI.

---

## Before UI Freeze

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Update `docs/01-market-research.md` comparing BookMyShow, District, Eventbrite, Luma, and Townscript (with Payments column and EventPulse takeaways) | Pending | Deferred until platforms are browsed and verified with screenshots in `docs/research-screenshots/` |
| - [x] Create Attendee and Organizer user flow diagrams | Done | Documented in [docs/03-user-flows.md](03-user-flows.md) |
| - [x] Finalize all four user roles (Attendee, Organizer, Admin, Door Staff) | Done | Documented in [docs/04-roles-and-decisions.md](04-roles-and-decisions.md) |
| - [x] Document product decisions (guest browsing vs login booking, simulated payment provider interface, max 5 tickets/user, booking close date, cancellation/refund rules) | Done | Documented in [docs/04-roles-and-decisions.md](04-roles-and-decisions.md) |

---

## Across All Screens

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Use one consistent shared sample dataset across every screen | Pending | Dataset and validator are ready in [docs/05-shared-dataset.md](05-shared-dataset.md) and [data/sample-dataset.json](../data/sample-dataset.json); Round 2 Stitch screens still need to apply it |
| - [ ] Separate each UI state into its own frame (`default`, `loading`, `empty`, `success`, `error`) | Pending | Round 1 combined form + confirmation, grid + empty state, and camera + manual tabs |
| - [ ] Replace technical jargon with plain user-facing copy (`Secure ticket`, `Your seats are reserved`, `Add to Calendar`, `Enter Ticket ID`) | Pending | Round 1 still contains technical phrasing |
| - [ ] Remove the dark mode toggle from all navigation bars | Pending | Round 1 screens 1–6 and 8 still show `dark_mode` icon |
| - [ ] Make navigation role-based (hide organizer links from guests and attendees) | Pending | Round 1 public discovery navbar still renders `Organizer Console` |
| - [ ] Replace temporary Stitch-hosted image URLs with local placeholder image paths | Pending | Round 1 screens 1, 2, 3, and 6 still link to external `lh3.googleusercontent.com` URLs |

---

## Screen-by-Screen Checklist

### 1. Event Discovery

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Ensure displayed event cards match active filter chips (`Tech · Bengaluru`) | Pending | Round 1 showed Music and Mumbai cards alongside `Tech · Bengaluru` |
| - [ ] Remove the card wishlist heart button (deferred until Saved Events exists) | Pending | Round 1 still includes `favorite` heart buttons |
| - [ ] Move the empty search/filter state into its own dedicated frame | Pending | Round 1 rendered the empty state inline below the grid |
| - [ ] Show the Organizer Console link only to approved signed-in organizers | Pending | Round 1 shows it to logged-out visitors |

### 2. Event Detail + Booking

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Move Booking Confirmed into its own success screen/modal frame | Pending | Round 1 rendered booking form and confirmation together |
| - [ ] Display remaining seat counts per ticket tier | Pending | Round 1 did not show per-tier remaining allocations |
| - [ ] Update ticket price label to `"From ₹499"` | Pending | Round 1 showed `"₹499 / ticket"` |
| - [ ] Remove the internal `"Published"` status badge from the public detail view | Pending | Round 1 still displays `Published` on the public event header |
| - [ ] Add refund policy summary, per-user ticket limit, venue address with map link, and share button | Pending | Missing in Round 1 |

### 3. My Bookings + QR Pass

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Fix Midnight Echoes (Dec 27) status so upcoming events show `Ready for Check-in`, not `Checked In` | Pending | Round 1 marked an upcoming Dec 27 booking as checked in |
| - [ ] Show `"Free"` or `"Confirmed"` instead of `"PAID"` on free event bookings | Pending | Round 1 still showed `PAID` on the free 10K run |
| - [ ] Apply multi-ticket QR decision (1 unique QR per seat carrying booking holder name) | Pending | Rule finalized in [docs/04-roles-and-decisions.md](04-roles-and-decisions.md); UI needs update |

### 4. Sign In / Register

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Explain organizer admin-approval step during organizer registration instead of instant open access | Pending | Round 1 allowed unrestricted organizer self-selection |
| - [ ] Add a show/hide password visibility toggle on password inputs | Pending | Missing in Round 1 |
| - [ ] Connect `"Forgot Password?"` to a dedicated reset password screen | Pending | Round 1 had a dead `#` link |
| - [ ] Label demo quick-login pills clearly as Demo Only (excluded in production) | Pending | Round 1 showed demo pills without a demo-only notice |

### 5. Organizer Dashboard

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Disable the Check-in action for `Draft` and `Cancelled` events | Pending | Round 1 did not disable Draft check-in |
| - [ ] Replace `"Revenue by Category"` chart with a per-event sales breakdown | Pending | Round 1 still contains `Revenue by Category` |
| - [ ] Update dashboard KPIs and tables to match shared dataset (`6` events, `400` tickets, `₹2,58,946`, `55.3%` live event rate) | Pending | Round 1 showed mismatched totals (`₹34,82,900` / `1,482`) |

### 6. Create / Edit Event

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Remove `"Base Price"` field and derive `"From"` price from cheapest tier | Pending | Round 1 still had a Base Price input |
| - [ ] Add an End Time field alongside Start Time | Pending | Missing in Round 1 |
| - [ ] Convert City input into a dropdown matching Discovery filters | Pending | Needs explicit matching dropdown values |
| - [ ] Replace Banner Image URL input with an image upload control | Pending | Round 1 used a URL text input |
| - [ ] Validate live that sum of tier capacities does not exceed total event capacity | Pending | Missing in Round 1 |
| - [ ] Add booking open date, booking close date, max tickets per user, and refund policy fields | Pending | Missing in Round 1 |
| - [ ] Add a `"Cancel Event"` action (with attendee notification and auto-refund) separate from `"Delete"` | Pending | Missing in Round 1 |
| - [ ] Separate page headings for `"Create Event"` and `"Edit Event"` | Pending | Round 1 combined both into `"Create / Edit Event"` |

### 7. Venue QR Check-in (Mobile)

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Display one full-screen result per scan instead of showing all four state cards simultaneously | Pending | Round 1 stacked all 4 validation result cards at once |
| - [ ] Calculate check-in counter against tickets sold (`42 / 76`), not total capacity (`42 / 100`) | Pending | Round 1 showed `42 / 100` |
| - [ ] Render only the active tab content (`Camera` or `Enter Ticket ID`) per frame | Pending | Round 1 stacked both modes together |
| - [ ] Rename `"Paste QR Payload"` tab/label to `"Enter Ticket ID"` | Pending | Round 1 used `"Paste QR Payload"` |
| - [ ] Add a `"Check In"` action button on attendee name/email search results | Pending | Missing in Round 1 |

### 8. Event Analytics + Attendee List

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Add per-tier ticket sales breakdown and event-day check-ins over time chart | Pending | Missing in Round 1 |
| - [ ] Add per-row actions for manual check-in and resend ticket | Pending | Missing in Round 1 |
| - [ ] Support `Refunded` and `Cancelled` payment statuses in table and filters | Pending | Round 1 only showed `PAID` |
| - [ ] Add pagination controls for attendee lists | Pending | Missing in Round 1 |

---

## Missing Screens

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Organizer `My Events` list screen | Pending | Linked from sidebar; not yet designed |
| - [ ] Attendee `Payment Pending` and `Payment Failed` screens | Pending | Needed for non-success payment outcomes |
| - [ ] Attendee `Cancel Booking + Refund Status` screen | Pending | Needed for self-serve cancellations and policy blocks |
| - [ ] `Forgot Password / Reset Password` flow | Pending | Linked from Sign In |
| - [ ] `Profile / Account` screen | Pending | Linked from mobile nav / account menu |
| - [ ] Admin `Organizer Approval` queue screen | Pending | Needed to approve/reject organizer signups |
| - [ ] Attendee `Event Cancelled` notice screen | Pending | Shown when an organizer cancels an event |
| - [ ] `404 / Not Found` screen | Pending | Handles invalid or expired event links |

---

## Out of Scope (Deferred Until Core Flows Work)

| Item | Status | Notes |
| :--- | :--- | :--- |
| - [ ] Dark mode theme and navbar toggle | Deferred | Excluded from Round 2 UI |
| - [ ] `Corporate Invoice` payment option | Deferred | Excluded from Round 2 UI |
| - [ ] `Revenue by Category` dashboard chart | Deferred | Replaced by per-event sales breakdown |
| - [ ] `Saved Events / Wishlist` heart icon and page | Deferred | Excluded until Saved Events page is prioritized |
| - [ ] Heavy 200+ event admin pagination UI | Deferred | Keep simple pagination in Round 2 UI; 200+ seed runs in backend build |
