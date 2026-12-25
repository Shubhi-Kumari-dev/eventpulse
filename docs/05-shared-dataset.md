# EventPulse — Shared Sample Dataset

All Round 2 Stitch screens and UI prototypes must read from this single dataset ([data/sample-dataset.json](../data/sample-dataset.json)) so every metric, tier allocation, ticket status, and check-in timestamp stays consistent across all views.

**Reference Clock (`referenceNow`):** `2026-12-19T19:00:00+05:30` (doors open at 6:00 PM for **AI Systems Summit 2026**, making live check-in scans valid while keeping Dec 27 and Jan 2027 events strictly upcoming).

---

## 1. Organizer Dashboard Summary (`PulseLabs Events`)

| Metric | Value | Notes |
| :--- | :--- | :--- |
| **Total Events** | `6` | `4 Published · 1 Draft · 1 Cancelled` |
| **Tickets Sold** | `400` | `76 + 118 + 60 + 146 + 0 + 0` |
| **Total Revenue** | `₹2,58,946` | `₹68,524 + ₹1,12,482 + ₹77,940 + ₹0 + ₹0 + ₹0` |
| **Live Event Check-in Rate** | `55.3%` | `42 / 76` checked in at **AI Systems Summit 2026** |

---

## 2. Events Inventory

| Event | Date & Time | City | Status | Capacity | Sold | Remaining | From Price | Revenue | Checked In |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **AI Systems Summit 2026** | Dec 19, 2026 · 6:00–10:00 PM | Bengaluru | `PUBLISHED` | 100 | 76 | 24 | ₹799 | ₹68,524 | `42 / 76` |
| **Midnight Echoes: Indie Live** | Dec 27, 2026 · 8:00–11:00 PM | Mumbai | `PUBLISHED` | 150 | 118 | 32 | ₹799 | ₹1,12,482 | `0 / 118` |
| **Design Systems Intensive** | Jan 9, 2027 · 10:00 AM–4:00 PM | Bengaluru | `PUBLISHED` (`Sold Out`) | 60 | 60 | 0 | ₹1,299 | ₹77,940 | `0 / 60` |
| **Marine Drive Sunrise 10K Run** | Jan 17, 2027 · 6:30–9:30 AM | Mumbai | `PUBLISHED` (`Free`) | 200 | 146 | 54 | ₹0 (`Free`) | ₹0 | `0 / 146` |
| **Cloud Native Architecture Bootcamp** | Jan 24, 2027 · 10:00 AM–5:00 PM | Hyderabad | `DRAFT` | 80 | 0 | 80 | ₹999 | ₹0 | Disabled |
| **Pune Rooftop Acoustic Session** | Jan 30, 2027 · 7:00–10:00 PM | Pune | `CANCELLED` | 50 | 0 | 50 | ₹599 | ₹0 | Disabled |

### Booking Close Dates (`bookingCloseAt`)
- **AI Systems Summit 2026:** `2026-12-19T22:00:00+05:30` (matches event end time `10:00 PM` so walk-in sales remain open during the event)
- **Midnight Echoes: Indie Live:** `2026-12-27T19:00:00+05:30`
- **Design Systems Intensive:** `2027-01-09T09:00:00+05:30`
- **Marine Drive Sunrise 10K Run:** `2027-01-16T22:00:00+05:30`
- **Cloud Native Architecture Bootcamp:** `2027-01-24T09:00:00+05:30`
- **Pune Rooftop Acoustic Session:** `2027-01-30T18:00:00+05:30`

Every booking includes a `createdAt` timestamp validated to fall within `[bookingOpenAt, bookingCloseAt]`.

### Ticket Tier Breakdown (AI Systems Summit 2026)
- `Early Bird` — ₹499 × `30 / 30` sold = `₹14,970` (`0` left — Sold Out)
- `General Admission` — ₹799 × `32 / 50` sold = `₹25,568` (`18` left)
- `VIP Pass` — ₹1,999 × `14 / 20` sold = `₹27,986` (`6` left)
- *From Price rule:* Lowest price among tiers with remaining seats = **₹799** (`General Admission`).

### Ticket Tier Breakdown (Midnight Echoes: Indie Live)
- `General Entry` — ₹799 × `92 / 110` sold = `₹73,508` (`18` left)
- `Backstage VIP` — ₹1,499 × `26 / 40` sold = `₹38,974` (`14` left)
- *Totals:* `118 / 150` sold (`32` left), revenue = **₹1,12,482**, From Price = **₹799**.

---

## 3. Featured Attendee Bookings and Check-in States

| Booking | Attendee | Event | Tier | Qty | Amount | Payment Status | Ticket State |
| :--- | :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| `bk-101` | Aarav Sharma | AI Systems Summit 2026 | Early Bird | 2 | ₹998 | `PAID` | `EP-SUM-8F3A-01` Checked In (`6:14 PM`), `EP-SUM-8F3A-02` Ready |
| `bk-102` | Priya Venkatesh | AI Systems Summit 2026 | VIP Pass | 1 | ₹1,999 | `PAID` | `EP-SUM-2C9D-01` Checked In (`6:28 PM`) |
| `bk-103` | Rohan Mehta | AI Systems Summit 2026 | General Admission | 1 | ₹799 | `PAID` | `EP-SUM-5E11-01` Checked In (`6:42 PM`) — *also `Already Used` on scanner* |
| `bk-104` | Ananya Nair | AI Systems Summit 2026 | Early Bird | 1 | ₹499 | `PAID` | `EP-SUM-7A40-01` Ready |
| `bk-105` | Aarav Sharma | Midnight Echoes: Indie Live | General Entry | 1 | ₹799 | `PAID` | `EP-ECH-4B19-01` Ready *(future Dec 27 event)* |
| `bk-106` | Aarav Sharma | Marine Drive Sunrise 10K Run | Community Runner Pass | 2 | ₹0 | `FREE` | `EP-RUN-9D02-01` & `-02` Ready |
| `bk-107` | Vikramaditya Rao | AI Systems Summit 2026 | VIP Pass | 1 | ₹1,999 | `REFUNDED` | `EP-SUM-1K88-01` Void *(cancelled Dec 15 by `ATTENDEE`)* |
| `bk-108` | Meera Kulkarni | Pune Rooftop Acoustic Session | Standard Seat | 2 | ₹1,198 | `REFUNDED` | `EP-ACO-3M12-01` & `-02` Void *(event cancelled Dec 14 by `ORGANIZER`)* |
| `bk-109` | Kabir Joshi | Midnight Echoes: Indie Live | General Entry | 1 | ₹799 | `PENDING` | Pending payment (`createdAt` 6:55 PM, within 10-min hold) — no QR issued |
| `bk-110` | Sneha Iyer | Design Systems Intensive | Workshop Seat | 1 | ₹1,299 | `FAILED` | Payment failed — no QR issued |

---

## 4. People and Venues

Derived directly from `users`, `organizers`, `doorStaff`, and `events[].venue` in [data/sample-dataset.json](../data/sample-dataset.json).

### Roles & Accounts
- **Admin:** Kavita Nair (`admin@example.com`)
- **Approved Organizer:** PulseLabs Events (`organizer@example.com`)
- **Pending Organizer:** StageCraft Live (`hello@example.com`, submitted `2026-12-05`)
- **Door Staff:** Arjun Verma (`Gate 1`, assigned to `evt-summit` / AI Systems Summit 2026, `expiresAt`: `2026-12-19T23:59:00+05:30`, `demoOnly: true`)
- **Attendees:** Aarav Sharma (`aarav.sharma@example.com`), Priya Venkatesh (`priya.v@example.com`), Rohan Mehta (`rohan.mehta@example.com`), Ananya Nair (`ananya.nair@example.com`), Vikramaditya Rao (`vikram.rao@example.com`), Meera Kulkarni (`meera.k@example.com`), Kabir Joshi (`kabir.joshi@example.com`), Sneha Iyer (`sneha.iyer@example.com`)

### Event Venues
- `KTPO Convention Center, Whitefield` (Bengaluru) — AI Systems Summit 2026 (`evt-summit`)
- `AntiSocial, Lower Parel` (Mumbai) — Midnight Echoes: Indie Live (`evt-echoes`)
- `Indiranagar Social Studio` (Bengaluru) — Design Systems Intensive (`evt-design`)
- `Marine Drive Promenade` (Mumbai) — Marine Drive Sunrise 10K Run (`evt-run`)
- `T-Hub Phase 2, Madhapur` (Hyderabad) — Cloud Native Architecture Bootcamp (`evt-cloud`)
- `Koregaon Park Terrace` (Pune) — Pune Rooftop Acoustic Session (`evt-acoustic`)

---

## 5. Verification Script

Run the consistency check before updating Stitch screens:

```powershell
node scripts/check-dataset.js
```
