# EventPulse — Round 1 → Round 2 UI Review Tracker

Tracks all action items from the Round 1 UI review. All Round 2 Stitch UI frames (`58` folders + `1C`/`1E` = `60` frames) are now verified on disk under `docs/stitch-ui/round-2/`.

---

## Before UI Freeze

| Item | Status | Notes |
| :--- | :--- | :--- |
| Update `docs/01-market-research.md` comparing BookMyShow, District, Eventbrite, Luma, and Townscript (with Payments column and EventPulse takeaways) | In progress | BookMyShow, District, Eventbrite, and Luma verified across 23 screenshots in `docs/research-screenshots/`; Townscript not accessible on `2026-12-07` and `2026-12-09` (`to verify`) |
| Create Attendee and Organizer user flow diagrams | Done | Documented in [docs/03-user-flows.md](03-user-flows.md) |
| Finalize all four user roles (Attendee, Organizer, Admin, Door Staff) | Done | Documented in [docs/04-roles-and-decisions.md](04-roles-and-decisions.md) |
| Document product decisions (guest browsing vs login booking, simulated payment provider interface, max 5 tickets/user, booking close date, cancellation/refund rules) | Done | Documented in [docs/04-roles-and-decisions.md](04-roles-and-decisions.md) |

---

## Across All Screens

| Item | Status | Notes |
| :--- | :--- | :--- |
| Use one consistent shared sample dataset across every screen | Done | Verified across all `55` Round 2 folders in [docs/stitch-ui/round-2/](stitch-ui/round-2/) matching [docs/05-shared-dataset.md](05-shared-dataset.md) and [data/sample-dataset.json](../data/sample-dataset.json) |
| Separate each UI state into its own frame (`default`, `loading`, `empty`, `success`, `error`) | Done | Dedicated frames created for `default`, `loading` (`1B`, `2B`, `3C`, `5B`, `7G`, `8B`, `9B`, `14B`), `empty` (`1C`, `3D`, `5C`, `8C`, `9C`, `14C`), `success`/`toast` (`2C`, `6D`, `8D`, `11B`, `12C`, `13B`, `14D`), and `error`/`blocked` (`1D`, `2D`, `4C`, `5D`, `6C`, `7D`–`7F`, `10B`, `11C`, `13C`) |
| Replace technical jargon with plain user-facing copy (`Secure ticket`, `Your seats are reserved`, `Add to Calendar`, `Enter Ticket ID`) | Done | Plain copy applied across Round 2; zero `HMAC`, `Concurrency`, `Payload`, `Tamper`, or `Corporate Invoice` occurrences |
| Remove the dark mode toggle from all navigation bars | Done | Light mode only (`#F8FAFC` / `#FFFFFF` / `#4F46E5`); zero `dark_mode` toggles in Round 2 |
| Make navigation role-based (hide organizer links from guests and attendees) | Done | Separate Guest, Attendee, Organizer, Admin, and Door Staff navigation bars verified across all Round 2 screens |
| Replace temporary Stitch-hosted image URLs with local placeholder image paths | Done | Replaced with local SVGs in `docs/stitch-ui/round-2/images/events/` and CSS gradients; zero external image URLs |
| Sync frames with locked v1 decisions (refund text, check-in window, hold time) | Done | `06-create-event` and `06b-edit-event` use read-only Refund Policy boxes; `05-dashboard` and `09-my-events` enable Check-in only on live event; `10a-payment-pending` states `10 minutes` |

---

## Screen-by-Screen Checklist

### 1. Event Discovery

| Item | Status | Notes |
| :--- | :--- | :--- |
| Ensure displayed event cards match active filter chips (`Conference · Bengaluru`) | Done | `1A` ([01-discovery-guest](stitch-ui/round-2/01-discovery-guest/code.html)) shows all 4 published events (`All Cities`); `1E` (`01e-discovery-filtered.png`) filters to `AI Systems Summit 2026` |
| Remove the card wishlist heart button (deferred until Saved Events exists) | Done | Removed from `01-discovery-guest` |
| Move the empty search/filter state into its own dedicated frame | Done | Separated into `1C` ([01c-discovery-empty.png](stitch-ui/round-2/previews/01c-discovery-empty.png)), plus `1B` loading & `1D` error |
| Show the Organizer Console link only to approved signed-in organizers | Done | Guest Discovery navbar shows only `Discover Events` and `Sign In / Register` |

### 2. Event Detail + Booking

| Item | Status | Notes |
| :--- | :--- | :--- |
| Move Booking Confirmed into its own success screen/modal frame | Done | Separated into `2C` ([02c-booking-confirmed](stitch-ui/round-2/02c-booking-confirmed/code.html)); `2A`, `2E` (`02-detail-guest`), `2B`, and `2D` handle detail, guest, loading, and error states |
| Display remaining seat counts per ticket tier | Done | Shows Early Bird `Sold out`, General Admission `18 left`, VIP Pass `6 left` (`02-detail-attendee`, `02-detail-guest`, `02d-detail-error`) |
| Update ticket price label to `"From ₹799"` (cheapest tier with remaining seats) | Done | Updated across `01-discovery-guest`, `02-detail-attendee`, `02-detail-guest`, and `02d-detail-error` |
| Remove the internal `"Published"` status badge from the public detail view | Done | Verified absent across all public detail frames |
| Add refund policy summary, per-user ticket limit, venue address with map link, and share button | Done | Included in `02-detail-attendee` and `02-detail-guest` (`View on Map`, `Share`, 24h refund policy, max 5/user) |

### 3. My Bookings + QR Pass

| Item | Status | Notes |
| :--- | :--- | :--- |
| Fix Midnight Echoes (Dec 27) status so upcoming events show `Ready for Check-in`, not `Checked In` | Done | `03-my-bookings` shows `Ready for Check-in` (`PAID`) on `Midnight Echoes`; `03b-qr-pass-modal`, `03c`, and `03d` complete QR, loading, and empty states |
| Show `"Free"` or `"Confirmed"` instead of `"PAID"` on free event bookings | Done | `Marine Drive Sunrise 10K Run` uses neutral grey `FREE` badge in `03-my-bookings` and `03b-qr-pass-modal` |
| Apply multi-ticket QR decision (1 unique QR per seat carrying booking holder name) | Done | `02c-booking-confirmed` and `03b-qr-pass-modal` show per-ticket switcher tabs (`EP-SUM-8F3A-01`, `EP-SUM-8F3A-02`) and booking holder `Aarav Sharma` |

### 4. Sign In / Register

| Item | Status | Notes |
| :--- | :--- | :--- |
| Explain organizer admin-approval step during organizer registration instead of instant open access | Done | Covered in `4B` ([04b-register](stitch-ui/round-2/04b-register/code.html)) notice banner and `4D` ([04d-pending-approval](stitch-ui/round-2/04d-pending-approval/code.html)) |
| Add a show/hide password visibility toggle on password inputs | Done | Eye toggle added across `04-sign-in`, `04b-register`, `04c-sign-in-error`, `12b-reset-password`, `13-profile`, `13b`, and `13c` |
| Connect `"Forgot Password?"` to a dedicated reset password screen | Done | `12A` (`12a-forgot-password`), `12B` (`12b-reset-password`), and `12C` (`12c-reset-success`) created |
| Label demo quick-login pills clearly as Demo Only (excluded in production) | Done | Dashed `"Demo only — not available in production"` box in `04-sign-in` and `04c-sign-in-error` |

### 5. Organizer Dashboard

| Item | Status | Notes |
| :--- | :--- | :--- |
| Disable the Check-in action for `Draft` and `Cancelled` events | Done | Disabled with tooltip in `05-dashboard` and `09-my-events` (`Draft` Bootcamp and `Cancelled` Acoustic Session) |
| Replace `"Revenue by Category"` chart with a per-event sales breakdown | Done | `05-dashboard` shows `"Per-Event Ticket Sales & Revenue"` across the 4 published events (`05b`/`05c`/`05d` handle loading/empty/error) |
| Update dashboard KPIs and tables to match shared dataset (`6` events, `400` tickets, `₹2,58,946`, `55.3%` live event rate) | Done | Verified in `05-dashboard` matching `organizerSummary` |

### 6. Create / Edit Event

| Item | Status | Notes |
| :--- | :--- | :--- |
| Remove `"Base Price"` field and derive `"From"` price from cheapest tier | Done | Removed in `06-create-event` and `06b-edit-event`; derived note shows `"Discovery price: From ₹999"` / `"From ₹799"` |
| Add an End Time field alongside Start Time | Done | Included in `06-create-event`, `06b-edit-event`, `06c-edit-event-error`, and `06d-edit-event-saved` |
| Convert City input into a dropdown matching Discovery filters | Done | `Bengaluru`, `Mumbai`, `Hyderabad`, `Pune` dropdown in `06-create-event`–`06d-edit-event-saved` |
| Replace Banner Image URL input with an image upload control | Done | Dropzone `"Drag an image here or browse"` with preview in `06`–`06d` |
| Validate live that sum of tier capacities does not exceed total event capacity | Done | Green meter (`80 / 80` in `6A`, `100 / 100` in `6B`) and red overflow error (`120 / 100` in `6C`) |
| Add booking open date, booking close date, max tickets per user, and refund policy fields | Done | Included in `06-create-event` through `06d-edit-event-saved` |
| Add a `"Cancel Event"` action (with attendee notification and auto-refund) separate from `"Delete"` | Done | `06b-edit-event` separates amber `Cancel Event` from red locked `Safe Delete Event` |
| Separate page headings for `"Create Event"` and `"Edit Event"` | Done | `06-create-event` titled `"Create Event"`; `06b`–`06d` titled `"Edit Event"` |

### 7. Venue QR Check-in (Mobile)

| Item | Status | Notes |
| :--- | :--- | :--- |
| Display one full-screen result per scan instead of showing all four state cards simultaneously | Done | Separate full-screen mobile frames: `7C` (`07c-scan-valid`), `7D` (`07d-scan-already-used`), `7E` (`07e-scan-invalid`), `7F` (`07f-scan-wrong-event`), plus `7G` (`07g-checkin-verifying`) |
| Calculate check-in counter against tickets sold (`42 / 76`), not total capacity (`42 / 100`) | Done | `07a`, `07b`, and `07g` all show `42 / 76 sold tickets (55.3%)` |
| Render only the active tab content (`Camera` or `Enter Ticket ID`) per frame | Done | Camera-only in `07a-checkin-camera`; manual entry + search only in `07b-checkin-manual` |
| Rename `"Paste QR Payload"` tab/label to `"Enter Ticket ID"` | Done | Renamed in `07a`, `07b`, and `07g` |
| Add a `"Check In"` action button on attendee name/email search results | Done | `07b-checkin-manual` includes `Check In` for `Ananya Nair` (`Ready`) and disabled `Checked In` pill for `Rohan Mehta` |

### 8. Event Analytics + Attendee List

| Item | Status | Notes |
| :--- | :--- | :--- |
| Add per-tier ticket sales breakdown and event-day check-ins over time chart | Done | Included in `08-analytics` and `08d-analytics-toast` (`6:00–7:00 PM` in 15-min buckets, total `42`) |
| Add per-row actions for manual check-in and resend ticket | Done | `Manual Check In` and `Resend Ticket` per row in `08-analytics` and `08d-analytics-toast` |
| Support `Refunded` and `Cancelled` payment statuses in table and filters | Done | Includes `REFUNDED` (`Vikramaditya Rao`, `Void`) and Status filter dropdown (`All`, `Checked In`, `Ready`, `Refunded`, `Cancelled`) |
| Add pagination controls for attendee lists | Done | `08-analytics` shows `"Showing 1–6 of 6 sample records"` with disabled `Previous`, current `1`, and disabled `Next` pagination controls (`08d` keeps the toast state; `08b`/`08c` cover loading/empty); multi-page pagination activates with the 200+ backend seed |

---

## Missing Screens

| Item | Status | Notes |
| :--- | :--- | :--- |
| Organizer `My Events` list screen | Done | `9A` ([09-my-events](stitch-ui/round-2/09-my-events/code.html)), `9B` (`09b-my-events-loading`), `9C` (`09c-my-events-empty`) |
| Attendee `Payment Pending` and `Payment Failed` screens | Done | `10A` ([10a-payment-pending](stitch-ui/round-2/10a-payment-pending/code.html)) and `10B` ([10b-payment-failed](stitch-ui/round-2/10b-payment-failed/code.html)) |
| Attendee `Cancel Booking + Refund Status` screen | Done | `11A` ([11a-cancel-confirm](stitch-ui/round-2/11a-cancel-confirm/code.html)), `11B` ([11b-cancel-refunded](stitch-ui/round-2/11b-cancel-refunded/code.html)), `11C` (`11c-cancel-blocked`) |
| `Forgot Password / Reset Password` flow | Done | `12A` (`12a-forgot-password`), `12B` (`12b-reset-password`), `12C` (`12c-reset-success`) |
| `Profile / Account` screen | Done | `13A` (`13-profile`), `13B` (`13b-profile-saved`), `13C` (`13c-profile-error`) |
| Admin `Organizer Approval` queue screen | Done | `14A` (`14-admin-approvals`), `14B` (`14b-admin-loading`), `14C` (`14c-admin-empty`), `14D` (`14d-admin-approved`) |
| Attendee `Event Cancelled` notice screen | Done | `15A` (`15a-event-cancelled`) and `15B` (`15b-event-cancelled-booking`) |
| `404 / Not Found` screen | Done | `16A` ([16-not-found](stitch-ui/round-2/16-not-found/code.html)) |
| Door Staff Sign In & Organizer Door Staff Access screens | Done | `17A` ([17-door-staff-signin](stitch-ui/round-2/17-door-staff-signin/code.html)) and `18A` ([18-door-staff-access](stitch-ui/round-2/18-door-staff-access/code.html)) |

---

## Out of Scope (Deferred Until Core Flows Work)

| Item | Status | Notes |
| :--- | :--- | :--- |
| Dark mode theme and navbar toggle | Deferred | Excluded from Round 2 UI |
| `Corporate Invoice` payment option | Deferred | Excluded from Round 2 UI |
| `Revenue by Category` dashboard chart | Deferred | Replaced by per-event sales breakdown |
| `Saved Events / Wishlist` heart icon and page | Deferred | Excluded until Saved Events page is prioritized |
| Heavy 200+ event admin pagination UI | Deferred | Keep simple pagination in Round 2 UI; 200+ seed runs in backend build |
