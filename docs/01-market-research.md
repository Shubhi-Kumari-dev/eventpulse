# Step 1: Event Management & Ticketing Platform — Market & UX Research

> **Project:** Beram Pvt Ltd Full-Stack Development Assignment (Round 2)  
> **Workflow Phase:** Step 1 of 4 (Research → Stitch UI → Backend Architecture → Step-by-Step Build)

---

## 1. Competitive Landscape Analysis

We analyzed four leading event management & ticketing platforms — **Luma**, **Eventbrite**, **Humanitix**, and **Tito** — across the exact user journeys required for our assignment: **Discovery, Booking/Checkout, QR Tickets, Venue Check-in, and Organizer Dashboard**.

| Platform | Core Strength | Discovery UX | Checkout UX | QR Check-in UX | Organizer Dashboard UX |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Luma** (`lu.ma`) | Modern, ultra-clean community & creator events | Minimalist cards, poster-style cover images, date/category focus | Frictionless single-panel booking, clear capacity/remaining spots | Mobile web/app scanner, rich guest preview, separates booking vs ticket keys | Clean SaaS summary cards, upcoming event list, recent guest activity |
| **Eventbrite** | High-volume public ticketing & discovery | Search bar + city/category/date filters + sort by date/price + pagination | Multi-tier ticket quantity selector, transparent price/total breakdown | High-contrast green/red states, multi-gate check-in, manual fallback input | Dense analytics, total tickets sold, gross revenue, recent orders |
| **Humanitix** | Ethical ticketing & transparent organizer tools | Clean directory cards, strong typography, fast filtering | Clear fee & total summary, instant confirmation + downloadable ticket | Dedicated host scanner with instant Valid / Duplicate states + manual lookup | Modular KPI cards, check-in rate %, attendee list & export |
| **Tito** | Developer-first, structured conference ticketing | Focused event detail pages, clear schedule/venue metadata | Fast inline booking flow, order confirmation with unique ticket codes | Web-based check-in + fast alphanumeric/QR paste fallback | Relational table views for orders, check-in progress, event management |

---

## 2. Key UX Insights Mapped to Assignment Requirements

### A. Public Event Discovery (Attendee)
- **What works best (Eventbrite + Luma hybrid):**
  - Clean hero search bar (`Search by title or venue`) paired with compact inline filters (`Category`, `City`, `Date Range`) and a `Sort by` dropdown (`Date: Soonest`, `Price: Low to High`, `Price: High to Low`).
  - **Card Anatomy:** 16:9 banner image, category pill, date/time badge, event title, venue + city, ticket price (or `Free`), and a subtle remaining-seats indicator (e.g., `12 spots left` or `Sold Out`).
  - **Pagination:** Clean page controls (`Previous / 1 2 3 ... / Next`) with total result count so 200+ seeded events load instantaneously without N+1 queries.

### B. Event Detail & Ticket Booking Flow
- **Frictionless Booking:**
  - Show clear availability (`Capacity` vs `Remaining Seats`) right above the ticket selector.
  - Quantity stepper (`1..N`, capped at remaining capacity), live `Total Amount = count × ticketPrice`, and simulated payment trigger (`paymentStatus: PAID` / `SIMULATED_PAID`).
  - Clear inline error handling when seats sell out mid-checkout (`409 Conflict` / capacity exceeded).

### C. QR Ticket & Attendee Bookings Page
- **Self-Serve Access:**
  - Attendees can view all bookings (past & upcoming) with Booking Reference, Event details, Ticket Count, Total Paid, Payment Status, Check-in Status (`Not Checked In` / `Checked In`), and **QR Code**.
  - **Downloadable QR Ticket:** One-click PNG/SVG download or printable pass view showing the unique Ticket ID and high-contrast QR code.
  - **Security Note:** QR payload contains a **cryptographically signed token** (e.g., HMAC-SHA256 signature over `ticketId + eventId + bookingId + nonce`) — never sequential integers.

### D. Venue Check-in Scanner (Organizer)
- **Designed for Mobile & Low-Light Venue Entrances:**
  - Two seamless input modes on one screen: **Live Camera QR Scanner** (`html5-qrcode` / browser camera) + **Manual QR Payload Paste Input** (critical for desktop testing and fallback).
  - **Event Context Selector:** Organizer selects which of *their own* published events they are scanning for (`eventId`), ensuring cross-event tickets are caught immediately.
  - **4 Unambiguous Color-Coded States:**
    1. **VALID (Emerald Green):** Large checkmark, Attendee Name, Ticket Count, Ticket ID, timestamp marked checked-in.
    2. **ALREADY USED (Amber/Orange):** Warning icon, bold `"ALREADY USED"`, shows *exact prior check-in timestamp* (`Checked in at 7:14 PM`) so door staff can resolve disputes.
    3. **WRONG EVENT (Deep Purple/Red):** Clear mismatch indicator (`"Ticket belongs to a different event"` or `"You do not own this event"`).
    4. **INVALID / TAMPERED (Crimson Red):** Signature mismatch or malformed/unknown ticket (`"Invalid or forged ticket payload"`).

### E. Organizer Dashboard & Event CRUD
- **4 Top KPI Summary Cards:** `Total Events`, `Tickets Sold`, `Total Revenue`, `Check-in Rate (%)`.
- **Actionable Tables:**
  - **Upcoming Events** list with quick actions: `Edit`, `Publish / Unpublish (Draft)`, `Check-in`, and `Safe Delete` (blocked or explicit cancellation warning if bookings exist).
  - **Recent Bookings** table showing attendee, event, ticket count, amount, payment status, and check-in status.

---

## 3. Recommended Design Direction (For Step 2: Stitch UI)

- **Visual Style:** **"Luma Clarity + Eventbrite Utility"** — crisp light-mode canvas (`#F8FAFC` / `#FFFFFF`), deep slate typography (`#0F172A`), vibrant indigo/violet primary accent (`#4F46E5`), emerald/amber/red semantic status colors for check-in & seat availability.
- **Core Screens to Design in Stitch (Step 2):**
  1. **Public Event Discovery Page** (Navbar + Search/Filter Bar + Paginated 3-Column Event Grid)
  2. **Event Detail & Ticket Booking Page** (Banner, Metadata, Sticky Booking Card)
  3. **Attendee My Bookings & QR Ticket Modal/Page** (Booking History + Scannable/Downloadable QR Pass)
  4. **Auth Pages** (Login & Register with Role Selection: `Attendee` / `Organizer`)
  5. **Organizer Dashboard** (4 KPI Cards + Upcoming Events Table + Recent Bookings Table)
  6. **Organizer Event Create / Edit Form** (All 9 fields + Draft/Published toggle + Safe Delete state)
  7. **Organizer QR Check-in Console** (Camera Scan + Paste Payload + 4 Distinct Validation States)

---

## 4. Recommended Free-Tier Tech Stack (Preview for Step 3)

- **Frontend + API:** **Next.js (App Router, TypeScript) + Tailwind CSS** (deployed free on **Vercel**) — or React (Vite) + Express/FastAPI if decoupled API is preferred.
- **Database & ORM:** **PostgreSQL (Neon / Supabase free tier)** + **Prisma ORM** (supports `SELECT ... FOR UPDATE` transactions, atomic conditional updates, unique/check constraints, and fast indexed pagination).
- **Auth & Security:** `bcryptjs` password hashing + HTTP-only JWT cookies or Bearer JWT + server-side RBAC middleware (`Organizer` vs `Attendee`).
- **QR Generation & Scanning:** `qrcode` (server/client QR rendering + PNG download) + `html5-qrcode` (browser camera scanner) + Node `crypto` HMAC-SHA256 signed payloads.
