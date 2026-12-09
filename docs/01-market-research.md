# Step 1: Event Management & Ticketing Platform — Market & UX Research

> **Project:** EventPulse (Beram Pvt Ltd — Full-Stack Development Assignment, Round 2)  
> **Workflow Phase:** Step 1 of 4 (`Research → Stitch UI → Backend Architecture → Step-by-Step Build`)  
> **Evidence Rule:** Every observation below is sourced strictly from screenshots saved in `docs/research-screenshots/`. Anything not visible in those screenshots is marked `to verify`.

---

## 1. Sources Accessed

| Platform | Source URL | Access Date | Evidence Files (`docs/research-screenshots/`) |
| :--- | :--- | :--- | :--- |
| **BookMyShow** | `https://in.bookmyshow.com/` and `https://in.bookmyshow.com/list-your-show/` | 2026-12-05 | `bms-home-drawer.jpg`, `bms-list-your-show.jpg` |
| **District** | `https://www.district.in/`, `https://www.district.in/events/`, and `https://www.district.in/movies/order-review/...` | 2026-12-07 | `district-login-filters.jpg`, `district-search-trending.jpg`, `district-events.jpg`, `district-checkout.png` |
| **Eventbrite** | `https://www.eventbrite.com/`, `https://www.eventbrite.com/organizer/overview/`, `https://www.eventbrite.com/e/make-money-with-your-voice-a-live-online-intro-to-voice-over-tickets-2005700330681`, `https://support.eventbrite.com/hc/en-us/articles/34821216103442-Find-your-tickets`, and `https://support.eventbrite.com/hc/en-us/search?query=check+in+atendees` | 2026-12-07 & 2026-12-08 | `eventbrite-home.jpg`, `eventbrite-discovery.jpg`, `eventbrite-organizer.jpg`, `eventbrite-ticket-selector.jpg`, `eventbrite-checkout.jpg`, `eventbrite-payments.jpg`, `eventbrite-find-tickets-help.jpg`, `eventbrite-checkin-help.jpg` |
| **Luma** | `https://luma.com/` and `https://luma.com/create` | 2026-12-07 | `luma-home.jpg`, `luma-create.png` |
| **Townscript** | `https://www.townscript.com/` | 2026-12-07 | Not accessible on 2026-12-07; to verify |

---

## 2. Five-Platform Comparison

| Platform | Discovery | Booking flow | Payments | Check-in | Organizer tools | What EventPulse borrows |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BookMyShow** | Unified search bar (`Movies, Events, Plays, Sports and Activities`) and top category tabs (`bms-home-drawer.jpg`); city dropdown selector (`bms-list-your-show.jpg`). | Guests can browse; `Your Orders` and `Accounts & Settings` are locked behind `Login / Register` in the account drawer (`bms-home-drawer.jpg`). Checkout steps: to verify. | To verify (not visible in captured screenshots). | `ListYourShow` shows `"Ticket scanning made easy"` for managing event entry (`bms-list-your-show.jpg`); QR/mobile details: to verify. | `ListYourShow` promotes an event creation and publishing tool with onboarding CTA `"Contact us today"` (`bms-list-your-show.jpg`); verification process: to verify. | Guest browsing with login-gated orders (`bms-home-drawer.jpg`), city selector dropdown (`bms-list-your-show.jpg`), and entry ticket scanning (`bms-list-your-show.jpg`). |
| **District** | Locality/city selector (location selector present; redacted in screenshots), typed trending dropdown (`Event`, `Venue`, `Artist`, `Movie`, `Restaurant`), quick filter chips (`Today`, `Tomorrow`, `This Weekend`, `Under 10 km`, `Bowling`, `Concerts`, `Music`), and `"₹3250 onwards"` pricing on `Events` hero cards (`district-login-filters.jpg`, `district-search-trending.jpg`, `district-events.jpg`). | `Review your booking` screen (captured on a movie order-review flow) shows a booking-completion countdown (the screenshot does not state that seats are held) (`Complete your booking in 7:53 mins`), `Cancellation available` row, and `Terms and conditions` (`district-checkout.png`). Login uses `+91` mobile OTP via SMS or WhatsApp (`district-login-filters.jpg`). Event-specific booking screens: to verify. | `Payment summary` itemizes `Order amount` + `Booking charge (incl. of GST)` = `To be paid` in `₹` with a `Pay now` button (`district-checkout.png`). Specific payment methods behind `Pay now`: to verify. | To verify (not visible in captured screenshots). | To verify (not visible in captured screenshots). | Starting-price display inspired by `"₹3250 onwards"` (`district-events.jpg`), quick-filter chips (`district-login-filters.jpg`), itemized `₹` checkout summary, and `'Cancellation available'` notice before payment (`district-checkout.png`). |
| **Eventbrite** | Split search bar (`Search events` + location input), circular category icon strip, `Find Events`, `Find my tickets`, breadcrumb city pages, and an `Online Events` section (`eventbrite-home.jpg`, `eventbrite-discovery.jpg`). | Ticket modal has promo code box, tier steppers (`- 0 +`), inclusive fee display, `"Sales end in 7 hours"`, and `"You won't be charged yet"` (`eventbrite-ticket-selector.jpg`). Checkout shows a countdown (`Time left 19:35`), optional guest checkout (`Billing information` + `"Log in for a faster experience"`), per-ticket attendee fields (`Same as billing information`), and itemized `Order summary` (`Subtotal`, `Fees`, `1 x eTicket Delivery`, `Total`) (`eventbrite-checkout.jpg`). Post-order tickets appear under `Tickets` or `Refunded Orders` (`eventbrite-find-tickets-help.jpg`). | `Pay with` options show Apple Pay, Google Pay (`Buy with G Pay`), PayPal, and Credit/Debit Card (Mastercard, Amex, Discover, Visa) with `"Secure and encrypted checkout"` and `"Place Order"` (`eventbrite-payments.jpg`). | Help Center search results document two check-in modes: computer dashboard (`Manage attendees` → `Check-in`, filter/search, `Check in` / `Check out` to undo, `Download your Check-ins report`, `Print a check-in list`) and mobile `Organizer app` (select event → `Check in` → scan QR code or manually search ticket) (`eventbrite-checkin-help.jpg`). | Organizer overview nav (`Features`, `Event Types`, `Resources`, `Pricing`) and buttons (`Create Events`, `Contact Sales`, `Get Started`, `Get started for free`) (`eventbrite-organizer.jpg`). | Keyword + location search bar, `"Find my tickets"` lookup (`eventbrite-home.jpg`), self-serve organizer entry (`eventbrite-organizer.jpg`), tier quantity steppers + itemized fee/total summary + checkout countdown (`eventbrite-ticket-selector.jpg`, `eventbrite-checkout.jpg`), and both dashboard manual search + mobile QR check-in (`eventbrite-checkin-help.jpg`). |
| **Luma** | `Discover Events →` link on landing page (`luma-home.jpg`) and top nav (`Events`, `Calendars`, `Discover`, `luma-create.png`). Discovery feed layout: to verify. | To verify (not visible in captured screenshots). | To verify (not visible in captured screenshots). | To verify (not visible in captured screenshots). | Single-screen `Create Event` form (`luma.com/create`) with cover image and image-change button, visibility selector (`Public`), `Start` and `End` date/time with timezone (`GMT+05:30 Kolkata`; top clock shows `IST`), location/virtual link, description, `Ticket Price` (`Free`), `Require Approval` toggle, and `Capacity` (`luma-create.png`). | Single-page event creation form with Start/End time, cover image selector, explicit `Free` option, capacity controls, and Require Approval toggle (what it approves is not shown in the screenshot: to verify). Note: EventPulse's approval is different (Admin approves organizers) (`luma-create.png`). |
| **Townscript** | Not accessible on 2026-12-07; to verify. | Not accessible on 2026-12-07; to verify. | Not accessible on 2026-12-07; to verify. | Not accessible on 2026-12-07; to verify. | Not accessible on 2026-12-07; to verify. | Not accessible on 2026-12-07; to verify. |

---

## 3. Gaps Still to Verify

Count of the 5 comparison columns (`Discovery`, `Booking flow`, `Payments`, `Check-in`, `Organizer tools`) still unverified or only partially observed:

- **BookMyShow:** **1** column fully `to verify` (`Payments`), plus **3** partial (`Booking flow` checkout steps, `Check-in` QR/mobile details, `Organizer tools` verification process).
- **District:** **2** columns fully `to verify` (`Check-in`, `Organizer tools`), plus **2** partial (`Booking flow` event-specific steps, `Payments` methods behind `Pay now`).
- **Eventbrite:** **0** columns `to verify` (Discovery verified `2026-12-07`; Booking flow, Payments, Check-in, and Organizer tools verified via product screens and Help Center on `2026-12-08`).
- **Luma:** **3** columns fully `to verify` (`Booking flow`, `Payments`, `Check-in`), plus **1** partial (`Discovery` feed layout).
- **Townscript:** **5 of 5** columns `to verify` (site not accessible on `2026-12-07`).

---

## 4. What EventPulse Deliberately Skips (1-Month Scope)

To keep the Round 2 UI and backend build realistic within a one-month intern timeline, EventPulse explicitly excludes:
- **Multi-vertical marketplaces:** Movies, Dining/Restaurants, and Stream catalogs seen on BookMyShow and District (`bms-home-drawer.jpg`, `district-search-trending.jpg`).
- **Dining/food add-ons, coupon engines, and loyalty credit cards:** Food & beverages upsells and offer carousels (`district-checkout.png`), plus Play Credit Card / Rewards (`bms-home-drawer.jpg`).
- **Visual page themes on event creation:** Luma's `Theme: Minimal` style picker (`luma-create.png`).
- **Dark mode theme and toggle:** Excluded until all core flows work (`docs/04-roles-and-decisions.md`).
- **Corporate Invoice payment option and Saved Events / Wishlist:** Excluded from Round 2 UI (`docs/04-roles-and-decisions.md`).

---

## 5. Mentioned in an Earlier Draft (Not Reviewed)

- **Humanitix:** `to verify` (not inspected in Round 2 screenshots).
- **Tito:** `to verify` (not inspected in Round 2 screenshots).

---

## 6. My Observations

I looked at five platforms (BookMyShow, District, Eventbrite, Luma, and Townscript) using captured screenshots. Townscript was not accessible. These are my observations, and I have not verified anything beyond what the screenshots show.

### BookMyShow
- **I noticed:** The home page can be browsed without logging in, but `"Your Orders"`, `"Stream Library"`, and `"Accounts & Settings"` are locked until login. The ListYourShow page promotes an event management tool, but the only action is `"Contact us today"`, so organizer onboarding does not look self-serve.
- **Idea for EventPulse:** Let guests browse events and ask for login only when they book. This matches our decision.
- **I would NOT copy:** Movies, Stream, Rewards, and the credit card section — they are out of our scope.

### District
- **I noticed:** Login is by mobile number with an OTP via SMS or WhatsApp. The review screen shows a countdown, a `"Cancellation available"` row, and a payment summary with order amount, booking charge (incl. of GST), and the total before `"Pay now"`. The events page shows `"₹3250 onwards"` and quick filter chips such as Today, Tomorrow, and This Weekend.
- **Idea for EventPulse:** Show an itemized price summary before payment, a booking-completion countdown, quick date filter chips, and a starting price on event cards.
- **I would NOT copy:** Food and beverage add-ons, the offers section, and the mixed movies/dining/events layout.

### Eventbrite
- **I noticed:** The search bar has separate boxes for keyword and city. `"Find my tickets"` is in the top navigation. The organizer page has `"Get started for free"` and `"Contact Sales"`.
- **Idea for EventPulse:** Use a keyword + city search on Discovery, an easy way to reach my bookings, and a clear organizer sign-up entry.
- **I would NOT copy:** The content-heavy home page and marketing sections.

### Luma
- **I noticed:** Create Event is a single page. Ticket Price starts as `"Free"`, Capacity as `"Unlimited"`, and `"Require Approval"` is off, so the form works with sensible defaults. Start and End time show the timezone.
- **Idea for EventPulse:** Our Create Event form is long (tiers, booking dates, refund policy). Keeping optional fields collapsed and using defaults can keep the main form short.
- **I would NOT copy:** The theme picker.
