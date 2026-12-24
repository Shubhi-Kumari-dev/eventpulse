# Step 1: Event Management & Ticketing Platform — Market & UX Research

> **Project:** EventPulse (Beram Pvt Ltd — Full-Stack Development Assignment, Round 2)  
> **Workflow Phase:** Step 1 of 4 (`Research → Stitch UI → Backend Architecture → Step-by-Step Build`)  
> **Evidence Rule:** Every observation below is sourced strictly from screenshots saved in `docs/research-screenshots/`. Anything not visible in those screenshots is marked `to verify`.

---

## 1. Sources Accessed

| Platform | Source URL | Access Date | Evidence Files (`docs/research-screenshots/`) |
| :--- | :--- | :--- | :--- |
| **BookMyShow** | `https://in.bookmyshow.com/`, `https://in.bookmyshow.com/list-your-show/`, `https://in.bookmyshow.com/activities/imagicaa-theme-park/ET00014607/ticket/...`, `https://in.bookmyshow.com/activities/imagicaa-theme-park/ET00014607/ticket-options/...`, and `https://in.bookmyshow.com/order-summary/...` | 2026-12-05 & 2026-12-09 | `bms-home-drawer.jpg`, `bms-list-your-show.jpg`, `bms-ticket-selector.png`, `bms-ticket-mode.jpg`, `bms-payments.jpg` |
| **District** | `https://www.district.in/`, `https://www.district.in/events/`, `https://www.district.in/movies/order-review/...`, and `https://www.district.in/sgw/events/buy-page/rolling-loud-india-2026/checkout/billing-details` | 2026-12-07 & 2026-12-09 | `district-login-filters.jpg`, `district-search-trending.jpg`, `district-events.jpg`, `district-checkout.png`, `district-event-checkout.png` |
| **Eventbrite** | `https://www.eventbrite.com/`, `https://www.eventbrite.com/organizer/overview/`, `https://www.eventbrite.com/e/make-money-with-your-voice-a-live-online-intro-to-voice-over-tickets-2005700330681`, `https://support.eventbrite.com/hc/en-us/articles/34821216103442-Find-your-tickets`, and `https://support.eventbrite.com/hc/en-us/search?query=check+in+attendees` | 2026-12-07, 2026-12-08 & 2026-12-10 | `eventbrite-home.jpg`, `eventbrite-discovery.jpg`, `eventbrite-organizer.jpg`, `eventbrite-ticket-selector.jpg`, `eventbrite-checkout.jpg`, `eventbrite-payments.jpg`, `eventbrite-find-tickets-help.jpg`, `eventbrite-checkin-help.jpg` |
| **Luma** | `https://luma.com/`, `https://luma.com/create`, `https://luma.com/thelovepotionlibrary`, `https://luma.com/thelovepotionlibrary?e=evt-...`, and `https://luma.com/check-in/evt-...` | 2026-12-07 & 2026-12-09 | `luma-home.jpg`, `luma-create.png`, `luma-calendar-discover.jpg`, `luma-checkout.png`, `luma-checkin.png` |
| **Townscript** | `https://www.townscript.com/` | 2026-12-07 & 2026-12-09 | Not accessible on 2026-12-07 and 2026-12-09; to verify |

---

## 2. Five-Platform Comparison

| Platform | Discovery | Booking flow | Payments | Check-in | Organizer tools | What EventPulse borrows |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BookMyShow** | Unified search bar (`Movies, Events, Plays, Sports and Activities`) and top category tabs (`bms-home-drawer.jpg`); city dropdown selector (`bms-list-your-show.jpg`). | Guests can browse and select tickets (`Your Orders` and `Accounts & Settings` are locked behind `Login / Register`, `bms-home-drawer.jpg`). 4-step stepper (`Date & Time > Ticket > Ticket Mode > Review & Proceed to Pay`), tier cards with `"Inclusive of taxes"`, `"You can add up to 10 tickets only"` cap, `Login To Book` prompt after selection (`bms-ticket-selector.png`), and `Ticket Mode` (`Box Office Pick Up` via email confirmation, `bms-ticket-mode.jpg`). | `Payment options` lists `Pay by any UPI App` (`Scan QR code`), `Debit/Credit Card`, `Mobile Wallets`, `Gift Voucher`, `Net Banking`, `Pay Later`, and `Redeem Points`, plus `"Registrations/Tickets once booked cannot be exchanged, cancelled or refunded"` (`bms-payments.jpg`; note: `bms-payments.jpg` is from a different BMS event, Talent Showcase, than the ticket selector `Imagicaa Theme Park`). | `ListYourShow` shows `"Ticket scanning made easy"` for managing event entry (`bms-list-your-show.jpg`); QR/mobile details: to verify. | `ListYourShow` promotes an event creation and publishing tool with onboarding CTA `"Contact us today"` (`bms-list-your-show.jpg`); verification process: to verify. | Guest browsing with login prompted at booking (`bms-home-drawer.jpg`, `bms-ticket-selector.png`), per-user ticket limit indicator (`bms-ticket-selector.png`), city selector dropdown (`bms-list-your-show.jpg`), UPI/card payment breadth (`bms-payments.jpg`), and entry ticket scanning (`bms-list-your-show.jpg`). |
| **District** | Locality/city selector (location selector present; redacted in screenshots), typed trending dropdown (`Event`, `Venue`, `Artist`, `Movie`, `Restaurant`), quick filter chips (`Today`, `Tomorrow`, `This Weekend`, `Under 10 km`, `Bowling`, `Concerts`, `Music`), and `"₹3250 onwards"` pricing on `Events` hero cards (`district-login-filters.jpg`, `district-search-trending.jpg`, `district-events.jpg`). | `Events` checkout (`Rolling Loud India 2026`) shows `Complete your booking in 09:31 mins` countdown and `Add buyer information` (`Full name`, locked Mobile number field (lock icon), `Email`, `Indian resident / International visitor`, `State`, `Continue`, `district-event-checkout.png`). Separate movie flow (`district-checkout.png`) shows `7:53 mins` countdown, `Cancellation available` row, and `Terms and conditions`. Login uses `+91` mobile OTP via SMS or WhatsApp (`district-login-filters.jpg`). | `Payment summary` (movie order-review flow) itemizes `Order amount` + `Booking charge (incl. of GST)` = `To be paid` in `₹` with a `Pay now` button (`district-checkout.png`). Specific payment methods behind `Pay now`: to verify. | To verify (not visible in captured screenshots). | To verify (not visible in captured screenshots). | Starting-price display inspired by `"₹3250 onwards"` (`district-events.jpg`), quick-filter chips (`district-login-filters.jpg`), booking-completion countdown (`district-event-checkout.png`), itemized `₹` checkout summary, and `'Cancellation available'` notice before payment (`district-checkout.png`). |
| **Eventbrite** | Split search bar (`Search events` + location input), circular category icon strip, `Find Events`, `Find my tickets`, breadcrumb city pages, and an `Online Events` section (`eventbrite-home.jpg`, `eventbrite-discovery.jpg`). | Ticket modal has promo code box, tier steppers (`- 0 +`), inclusive fee display, `"Sales end in 7 hours"`, and `"You won't be charged yet"` (`eventbrite-ticket-selector.jpg`). Checkout shows a countdown (`Time left 19:35`), optional guest checkout (`Billing information` + `"Log in for a faster experience"`), per-ticket attendee fields (`Same as billing information`), and itemized `Order summary` (`Subtotal`, `Fees`, `1 x eTicket Delivery`, `Total`) (`eventbrite-checkout.jpg`). Post-order tickets appear under `Tickets` or `Refunded Orders` (`eventbrite-find-tickets-help.jpg`). | `Pay with` options show Apple Pay, Google Pay (`Buy with G Pay`), PayPal, and Credit/Debit Card (four card-network logos; Mastercard, Amex and Visa visible) with `"Secure and encrypted checkout"` and `"Place Order"` (`eventbrite-payments.jpg`). | Help Center search results document two check-in modes: computer dashboard (`Manage attendees` → `Check-in`, filter/search, `Check in` / `Check out` to undo, `Download your Check-ins report`, `Print a check-in list`) and mobile `Organizer app` (select event → `Check in` → scan QR code or manually search ticket) (`eventbrite-checkin-help.jpg`). | Organizer overview nav (`Features`, `Event Types`, `Resources`, `Pricing`) and buttons (`Create Events`, `Contact Sales`, `Get Started`, `Get started for free`) (`eventbrite-organizer.jpg`). | Keyword + location search bar, `"Find my tickets"` lookup (`eventbrite-home.jpg`), self-serve organizer entry (`eventbrite-organizer.jpg`), tier quantity steppers + itemized fee/total summary + checkout countdown (`eventbrite-ticket-selector.jpg`, `eventbrite-checkout.jpg`), and both dashboard manual search + mobile QR check-in (`eventbrite-checkin-help.jpg`). |
| **Luma** | `Discover Events →` link (`luma-home.jpg`), top nav (`Events`, `Calendars`, `Discover`, `luma-create.png`), and chronological calendar pages grouping events by day with `Upcoming / Past` toggle, mini calendar, location map, `Follow`, `Near Capacity`, and badges (`luma-calendar-discover.jpg`; note: `luma-calendar-discover.jpg` is a single host's calendar page, not the global Discover feed — Discover feed layout: to verify). | Single-modal registration showing `Your Info` (signed-in profile details, redacted in the screenshot), event summary with date/time & timezone (`GMT-8`), `Add a coupon`, and `Total` (`luma-checkout.png`). | Registration modal collects `Credit or Debit Card` (`Card number`, `MM / YY`) with `Pay with Card` CTA (`luma-checkout.png`). | Live check-in screen provides a `Scan` button, `Search for a guest...` input, and status filter tabs with live counts (`All Guests`, `Going 0`, `Checked In 0`) (`luma-checkin.png`). | Single-screen `Create Event` form (`luma.com/create`) with cover image and image-change button, visibility selector (`Public`), `Start` and `End` date/time with timezone (`GMT+05:30 Kolkata`; top clock shows `IST`), location/virtual link, description, `Ticket Price` (`Free`), `Require Approval` toggle, and `Capacity` (`luma-create.png`). | Single-page event creation form (`luma-create.png`), `Near Capacity` indicators (`luma-calendar-discover.jpg`), compact single-modal checkout (`luma-checkout.png`), `Scan` button + `Search for a guest...` check-in (the screenshot does not say QR) (`luma-checkin.png`), and Require Approval toggle (what it approves is not shown in the screenshot: to verify; EventPulse uses Admin approval for organizers). |
| **Townscript** | Not accessible on 2026-12-07 and 2026-12-09; to verify. | Not accessible on 2026-12-07 and 2026-12-09; to verify. | Not accessible on 2026-12-07 and 2026-12-09; to verify. | Not accessible on 2026-12-07 and 2026-12-09; to verify. | Not accessible on 2026-12-07 and 2026-12-09; to verify. | Not accessible on 2026-12-07 and 2026-12-09; to verify. |

---

## 3. Gaps Still to Verify

Count of the 5 comparison columns (`Discovery`, `Booking flow`, `Payments`, `Check-in`, `Organizer tools`) still unverified or only partially observed:

- **BookMyShow:** **0** columns completely `to verify`, **2** partial (`Check-in` QR/mobile details, `Organizer tools` verification process).
- **District:** **2** columns `to verify` (`Check-in`, `Organizer tools`), plus **1** partial (`Payments` methods behind `Pay now`, and `Payment summary` screenshot was from movie flow).
- **Eventbrite:** **0** columns `to verify` (Discovery verified `2026-12-07`; Booking flow, Payments, Check-in, and Organizer tools verified via product screens and Help Center on `2026-12-08`).
- **Luma:** **0** columns completely `to verify`, **2** partial (`Discovery` global Discover feed — `luma-calendar-discover.jpg` covers a single host's calendar page; `What EventPulse borrows` — what `Require Approval` approves is not shown in `luma-create.png`).
- **Townscript:** **5 of 5** columns `to verify` (site not accessible on `2026-12-07` and `2026-12-09`).

---

## 4. What EventPulse Deliberately Skips (1-Month Scope)

To keep the Round 2 UI and backend build realistic within a one-month intern timeline, EventPulse explicitly excludes:
- **Multi-vertical marketplaces:** Movies, Dining/Restaurants, and Stream catalogs seen on BookMyShow and District (`bms-home-drawer.jpg`, `district-search-trending.jpg`).
- **Dining/food add-ons, coupon engines, and loyalty credit cards:** Food & beverages upsells and offer carousels (`district-checkout.png`), plus Play Credit Card / Rewards (`bms-home-drawer.jpg`).
- **Visual page themes on event creation:** Luma's `Theme: Minimal` style picker (`luma-create.png`).
- **Dark mode theme and toggle:** Excluded until all core flows work (`docs/04-roles-and-decisions.md`).
- **Corporate Invoice payment option and Saved Events / Wishlist:** Excluded from Round 2 UI (`docs/04-roles-and-decisions.md`).
- **Payment breadth (UPI, wallets, net banking, Apple Pay, PayPal, Pay Later, Redeem Points, gift vouchers, promo codes):** EventPulse uses one simulated payment flow (`bms-payments.jpg`, `eventbrite-payments.jpg`).

---

## 5. Mentioned in an Earlier Draft (Not Reviewed)

- **Humanitix:** `to verify` (not inspected in Round 2 screenshots).
- **Tito:** `to verify` (not inspected in Round 2 screenshots).

---

## 6. My Observations

I looked at five platforms (BookMyShow, District, Eventbrite, Luma, and Townscript) using captured screenshots. Townscript was not accessible. These are my observations, and I have not verified anything beyond what the screenshots show.

### BookMyShow
- **I noticed:** The home page can be browsed without logging in, but `"Your Orders"`, `"Stream Library"`, and `"Accounts & Settings"` are locked until login. The ListYourShow page promotes an event management tool, but the only action is `"Contact us today"`, so organizer onboarding does not look self-serve. The ticket page lets a guest choose tickets and asks for login only at `"Login To Book"`, limiting a booking to 10 tickets. The payments page lists UPI, cards, wallets, net banking, and pay later, and states booked tickets cannot be exchanged, cancelled, or refunded.
- **Idea for EventPulse:** Let guests browse events, ask for login at booking time, show the ticket limit on the selector, and display our refund policy before payment (ours is more flexible: refund up to 24h before the event).
- **I would NOT copy:** Movies, Stream, Rewards, credit card section, pay later, gift vouchers, and redeem points.

### District
- **I noticed:** Login is by mobile number with an OTP via SMS or WhatsApp. The movie review screen shows a countdown, a `"Cancellation available"` row, and a payment summary with order amount, booking charge (incl. of GST), and the total before `"Pay now"`. The events page shows `"₹3250 onwards"` and quick filter chips such as Today, Tomorrow, and This Weekend. The event checkout asks for buyer details (name, email, resident or international, state) and shows a countdown.
- **Idea for EventPulse:** Show an itemized price summary before payment, a booking-completion countdown, quick date filter chips, and a starting price on event cards; ask only for what we need at checkout.
- **I would NOT copy:** Food and beverage add-ons, the offers section, the mixed movies/dining/events layout, and the resident/international and state fields.

### Eventbrite
- **I noticed:** The search bar has separate boxes for keyword and city, `"Find my tickets"` is in the top navigation, and the organizer page has `"Get started for free"` and `"Contact Sales"`. Ticket prices include the fee, the modal says `"You won't be charged yet"`, and checkout has a countdown and an itemized order summary. Check-in works in two ways: from the dashboard, or from the Organizer app by scanning a QR code or searching; a mistaken check-in can be undone (`"Check out"`), and a check-in report can be downloaded.
- **Idea for EventPulse:** Use keyword + city search on Discovery, an easy way to reach my bookings, a clear organizer sign-up entry, itemized price summary, manual check-in with undo, attendee export, and a separate scan screen for door staff.
- **I would NOT copy:** The content-heavy home page, marketing sections, Apple Pay, PayPal, and promo codes.

### Luma
- **I noticed:** Create Event is a single page where Ticket Price starts as `"Free"`, Capacity as `"Unlimited"`, `"Require Approval"` is off, and Start and End time show the timezone. Registration is one modal, and the check-in page has a Scan button, guest search, and tabs with live counts (`All Guests`, `Going`, `Checked In`).
- **Idea for EventPulse:** Keep optional Create Event fields collapsed and use defaults so the main form stays short, and use one check-in screen with scan, search, and live counts.
- **I would NOT copy:** The theme picker, calendars, and following.
