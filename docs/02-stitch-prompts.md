# Step 2: EventPulse — Google Stitch UI Prompt Pack

> **Tool:** [Google Stitch](https://stitch.withgoogle.com)  
> **Goal:** Generate high-contrast, responsive UI screens for all 7 core EventPulse flows, iterate until finalized, then export HTML/CSS + design tokens for Step 4.

---

## Global Design System

- **Brand:** `EventPulse` — modern event management & QR ticketing platform
- **Style:** Clean, high-clarity SaaS aesthetic inspired by Luma and Eventbrite
- **Color Palette:**
  - Background: `#F8FAFC` (Slate 50), Card Surface: `#FFFFFF` with `1px solid #E2E8F0`
  - Primary Accent: `#4F46E5` (Indigo 600), Hover: `#4338CA`
  - Primary Text: `#0F172A` (Slate 900), Muted Text: `#64748B` (Slate 500)
  - Semantic Statuses:
    - **Valid / Available:** Emerald `#10B981` (tint `#ECFDF5`)
    - **Warning / Already Used / Low Stock:** Amber `#F59E0B` (tint `#FFFBEB`)
    - **Invalid / Error / Sold Out:** Rose/Red `#EF4444` (tint `#FEF2F2`)
    - **Wrong Event:** Purple/Crimson `#9333EA` / `#DC2626`
- **Typography:** Inter / Plus Jakarta Sans, crisp tabular numerals for prices, dates, capacities, and dashboard metrics
- **Components:** `12px` card radius, `8px` button/input radius, subtle elevation shadows, responsive desktop + mobile layout

---

## Screen 1: Public Event Discovery Page (Desktop + Mobile)

> Design a modern responsive web app homepage for an event management & ticketing platform named "EventPulse". Clean light theme (`#F8FAFC` background, `#FFFFFF` cards, `#4F46E5` indigo primary accent, `#0F172A` text). Top sticky navigation bar with "EventPulse" logo, "Discover Events" link, "My Bookings" link, and "Organizer Console" + "Sign In / Register" buttons. Hero header with title "Discover events worth showing up for" and a prominent search bar ("Search by event title or venue...") paired with inline filters: Category dropdown (Music, Tech, Workshop, Conference, Sports), City dropdown, Date Range picker, and Sort By dropdown (Soonest Date, Price: Low to High, Price: High to Low). Below, display a 3-column responsive grid of 6 published event cards. Each card has a 16:9 banner image, category pill badge, date & time, bold event title, venue + city, ticket price (or "Free"), and a subtle remaining capacity badge ("18 spots left" in emerald or "Sold Out" in red). At the bottom, include clean pagination controls ("Showing 1–12 of 240 events", Previous, page numbers 1 2 3 ... 20, Next).

---

## Screen 2: Event Detail & Ticket Booking Page

> Design a responsive Event Detail & Ticket Booking page for "EventPulse" in the same clean light SaaS style (`#F8FAFC` background, `#FFFFFF` cards, `#4F46E5` indigo accent). Top breadcrumb "← Back to Events". Large rounded 16:9 event banner image at the top. Two-column layout below: Left column (65% width) shows Category pill, Draft/Published status badge (if organizer), Event Title, Date & Time with calendar icon, Venue & City with map pin icon, Organizer name, and a structured "About This Event" description section. Right column (35% width) is a sticky Ticket Booking Card showing Ticket Price (e.g., ₹499 or $25 per ticket), Remaining Capacity progress bar ("24 of 100 seats remaining"), Quantity stepper (`- 1 +`), live Total Amount calculation, simulated payment selector ("Instant Test Pay - Simulated"), and a primary indigo CTA button "Confirm & Get QR Ticket", with a small security note "Concurrency-safe booking & tamper-proof QR pass".

---

## Screen 3: Attendee My Bookings & Scannable QR Ticket Page

> Design a clean "My Bookings & Tickets" page for an authenticated Attendee on "EventPulse" (`#F8FAFC` background, `#FFFFFF` cards, `#4F46E5` indigo accent). Page header "My Bookings" with tabs "Upcoming" and "Past". List of booking cards showing event thumbnail, event title, date & venue, ticket count ("2 Tickets"), total amount paid, green "PAID" paymentStatus pill, and check-in status badge ("Ready for Check-in" in indigo or "Checked In at 6:42 PM" in emerald). Each card has a "View QR Ticket" button. Also show an open Digital QR Ticket Modal/Drawer on the right or center: crisp pass layout with Event Name, Date/Venue, Attendee Name, Ticket Count, unique Ticket ID (e.g., `EVT-8F3A-92C1`), a large high-contrast scannable QR code placeholder, signed security badge ("Tamper-Proof HMAC Verified"), and a "Download QR Pass (PNG)" button.

---

## Screen 4: Auth Pages (Login & Register with Role Selector)

> Design a clean split-screen or centered authentication page for "EventPulse" (`#F8FAFC` background, `#FFFFFF` card, `#4F46E5` indigo accent). Include a toggle between "Sign In" and "Create Account". Fields: Full Name (on register), Email Address, Password, and a prominent Role Selector card pair on registration: "Attendee — Discover & book tickets" vs "Organizer — Publish events & scan QR passes". Include quick "Fill Demo Credentials" helper pills for testing ("Demo Attendee" and "Demo Organizer") at the bottom of the Sign In card.

---

## Screen 5: Organizer Dashboard (KPIs + Upcoming Events + Recent Bookings)

> Design an Organizer Dashboard for "EventPulse" with a left sidebar navigation ("Dashboard", "My Events", "Create Event", "QR Check-in", "Public Site") and a clean light main workspace (`#F8FAFC`). At the top, display 4 KPI summary cards in a single row: "Total Events" (with Published vs Draft subtext), "Tickets Sold", "Total Revenue" (with currency formatting), and "Check-in Rate" (percentage with mini progress bar). Below, a 2-section layout: 1) "Upcoming Events" table showing Event Title, Date & City, Status pill ("Published" emerald / "Draft" slate), Sold / Capacity progress ("84 / 100"), and action buttons ("Edit", "Publish/Unpublish", "Check-in", "Delete" with disabled/protected state indicator if bookings > 0). 2) "Recent Bookings" table showing Booking ID, Attendee Name & Email, Event Name, Tickets, Total Amount, Payment Status ("PAID"), and Check-in Status.

---

## Screen 6: Organizer Event Create / Edit Form

> Design a clean "Create / Edit Event" form page inside the EventPulse Organizer workspace (`#FFFFFF` form card on `#F8FAFC` background, `#4F46E5` primary accent). Organize all required fields clearly in a 2-column responsive grid: Event Title, Category dropdown, Description (multi-line textarea), Venue Name, City, Date & Time picker, Ticket Price (numeric), Capacity (numeric), and Banner Image URL with a live image preview box. At the bottom, include a clear Status toggle ("Save as Draft" vs "Publish Event Immediately" — with helper text explaining drafts are hidden from public discovery), plus a "Safe Delete Event" danger zone card explaining that events with existing bookings cannot be orphaned or silently deleted.

---

## Screen 7: Organizer Venue QR Check-in Console (Mobile-First + Desktop)

> Design a mobile-first responsive "Venue QR Check-in Scanner" screen for EventPulse Organizers, optimized for fast door scanning (`#F8FAFC` background, high-contrast status feedback). At the top: "Select Event to Scan For" dropdown (showing only the organizer's own events) and quick live counter ("Checked In: 42 / 100"). Main section has two tabs or stacked panels: 1) Live Camera QR Scanner viewport with corner scan guides and "Start / Stop Camera" toggle, and 2) "Paste QR Payload" text input + "Verify Ticket" button for manual/fallback entry. Below the scanner, display all 4 distinct validation result states clearly as reference cards: 1) Emerald Green card: "VALID TICKET — Welcome, Aarav Sharma (2 Tickets) · Checked in just now", 2) Amber/Orange warning card: "ALREADY USED — Duplicate scan detected · Previously checked in at 6:42 PM", 3) Crimson Red card: "INVALID TICKET — Tampered signature or unknown QR payload", 4) Deep Purple/Red card: "WRONG EVENT — Ticket belongs to a different event".
