# Step 2 (Round 2): EventPulse — Per-Frame Google Stitch UI Prompts

> **Design System:** Light mode only (`#F8FAFC` background, `#FFFFFF` cards, `1px solid #E2E8F0`, `#4F46E5` Indigo primary, `#0F172A` text, `#475569` muted labels, Plus Jakarta Sans + Inter + Fira Code).  
> **Global Rules for Every Prompt Below:**
> - **Currency:** Indian Rupee (`₹`) only — never `$`.
> - **Single State per Frame:** Draw only ONE UI state per frame (`default`, `loading`, `empty`, `success`, or `error`).
> - **Role-Based Navigation:** Hide `Organizer Console` from Guests/Attendees; show `Organizer Console` only to approved Organizers; show `Organizer Approvals` only to Admins; Door Staff sees only assigned `Door Check-in`.
> - **Excluded Controls:** NO dark mode toggle, NO `Corporate Invoice`, NO `Revenue by Category` chart, NO Wishlist heart icon.
> - **Images:** Use local relative paths (`../images/events/*.svg`) or CSS gradients, never Stitch-hosted `lh3.googleusercontent.com` URLs.
> - **Plain Copy:** Use **`Secure ticket`**, **`Your seats are reserved`**, **`Add to Calendar`**, and **`Enter Ticket ID`**.
> - **Shared Dataset:** Every number, tier, price, date, and attendee status must match `data/sample-dataset.json` (reference time: `Dec 19, 2026 · 7:00 PM`).

---

## Screen 1: Event Discovery (5 Frames)

### Frame 1A — Event Discovery (Default)
```text
Create a responsive desktop and mobile screen "Event Discovery — Default" for EventPulse using the EventPulse light-mode design system (#F8FAFC surface, #FFFFFF cards, #4F46E5 indigo primary, #0F172A text, #475569 muted labels, no dark mode toggle).
Role-based top navbar for a signed-out Guest: EventPulse logo, "Discover Events" (active), and "Sign In / Register" CTA (do NOT show "My Bookings" or "Organizer Console"). On mobile show only a hamburger drawer button (no bottom tab bar).
Hero section: "Discover events worth showing up for" with accessible search input ("Search by title or venue..."), Category dropdown ("All Categories"), City dropdown ("Bengaluru", "Mumbai", "Hyderabad", "Pune"), Date Range selector, and Sort dropdown ("Soonest Date").
Active filter chips bar: "All Cities" · "4 upcoming events".
Display a 3-column grid of the 4 PUBLISHED events from our shared dataset using local placeholder SVGs (../images/events/*.svg), NO wishlist heart buttons, and ₹ prices:
1) "AI Systems Summit 2026" | Conference | Sat, Dec 19, 2026 · 6:00–10:00 PM | KTPO Convention Center, Bengaluru | From ₹799 | "24 spots left" (emerald)
2) "Midnight Echoes: Indie Live" | Music | Sun, Dec 27, 2026 · 8:00–11:00 PM | AntiSocial, Mumbai | From ₹799 | "32 spots left" (emerald)
3) "Design Systems Intensive" | Workshop | Sat, Jan 9, 2027 · 10:00 AM–4:00 PM | Indiranagar Social Studio, Bengaluru | From ₹1,299 | "Sold Out" (muted grayed card, disabled "Sold Out" button; no "Notify Me")
4) "Marine Drive Sunrise 10K Run" | Sports | Sun, Jan 17, 2027 · 6:30–9:30 AM | Marine Drive Promenade, Mumbai | Free | "54 spots left" (emerald)
(Do NOT show Draft "Cloud Native Architecture Bootcamp" or Cancelled "Pune Rooftop Acoustic Session" on public Discovery.)
Bottom simple pagination bar: "Showing 1–4 of 4 published events", Previous, 1, Next.
```

### Frame 1B — Event Discovery (Loading)
```text
Create a separate frame "Event Discovery — Loading" using the same EventPulse Guest/Attendee navbar (no dark mode toggle, no Organizer Console), search/filter bar, and a 3-column grid of 6 skeleton loading cards with animated neutral gray placeholders (#E2E8F0) for banner, category pill, title, venue, price, and CTA button.
```

### Frame 1C — Event Discovery (Empty)
```text
Create a separate frame "Event Discovery — Empty" showing active filter chips ("Workshop · Pune") with a "Clear all filters" button, zero event cards, and a clean centered empty-state card: calendar-off icon, "No events match your filters", helper text "Try removing a city or category filter to see upcoming events.", and a primary indigo "Reset Filters" button.
```

### Frame 1D — Event Discovery (Error)
```text
Create a separate frame "Event Discovery — Error" showing the navbar and filter bar, plus a centered error banner/card (#FEF2F2 background, #DC2626 icon): "Unable to load events right now", short message "Please check your connection and try again.", and a "Retry" button.
```

### Frame 1E — Event Discovery (Filtered: Conference · Bengaluru)
```text
Create a separate frame "Event Discovery — Filtered: Conference · Bengaluru" using the same EventPulse Guest/Attendee navbar (no dark mode toggle, no Organizer Console), with Category set to "Conference" and City set to "Bengaluru".
Active filter chips bar: "Conference ×", "Bengaluru ×", "Clear all filters", and result count "1 matching event".
Show ONLY the single matching published event card (do NOT show Music or Mumbai cards):
1) "AI Systems Summit 2026" | Conference | Sat, Dec 19, 2026 · 6:00–10:00 PM | KTPO Convention Center, Bengaluru | From ₹799 | "24 spots left" (emerald)
Bottom simple pagination bar: "Showing 1–1 of 1 matching event", Previous, 1, Next.
```

---

## Screen 2: Event Detail & Booking (5 Frames)

### Frame 2A — Event Detail & Booking (Default)
```text
Create a responsive frame "Event Detail & Booking — Default" for "AI Systems Summit 2026" in EventPulse light theme (no dark mode toggle, Guest/Attendee navbar without Organizer Console).
Top bar: "← Back to Events" and a Share button. Large 16:9 local placeholder banner (/images/events/ai-summit.jpg).
Left column (65%): Category pill "Conference" (do NOT show any "Published" badge on this public page), title "AI Systems Summit 2026", Date & Time "Sat, Dec 19, 2026 · 6:00 PM – 10:00 PM", Venue & City "KTPO Convention Center, Whitefield, Bengaluru" with a "View on Map" link, Organizer "PulseLabs Events (Verified Organizer)", "About This Event" section, and a "Cancellation & Refund Policy" box ("100% refund up to 24 hours before event start. Booking open until Dec 19, 10:00 PM.").
Right column (35%) sticky booking card: Header showing "From ₹799" (lowest tier with seats left; Early Bird is sold out). Ticket Tier radio cards with per-tier remaining allocations:
- "Early Bird — ₹499" | "0 of 30 left · Sold Out" (disabled)
- "General Admission — ₹799" | "18 of 50 left" (selected)
- "VIP Pass — ₹1,999" | "6 of 20 left"
Overall capacity bar: "24 of 100 seats remaining". Quantity stepper "- 1 +" with visible label "Tickets (Max 5 per user)". Total breakdown: "1 × ₹799 = ₹799". Simulated payment outcome selector (Success / Pending / Failed — labeled "Simulated Payment Provider"). Primary CTA: "Confirm & Get QR Ticket". Below CTA: lock icon + "Your seats are reserved during checkout · Secure ticket".
```

### Frame 2B — Event Detail & Booking (Loading)
```text
Create a separate frame "Event Detail & Booking — Loading" showing skeleton placeholders for the 16:9 banner, title, venue metadata, and sticky tier/booking panel while event details load.
```

### Frame 2C — Event Detail & Booking (Booking Confirmed Success)
```text
Create a separate frame "Booking Confirmed — Success" (separate modal/page, NOT combined with the booking form) in EventPulse light theme.
Centered confirmation card with emerald check icon, "Booking Confirmed!", subtitle "Your seats are reserved for AI Systems Summit 2026", booking ID "bk-101", attendee "Aarav Sharma", tier "Early Bird (2 Tickets)", total paid "₹998", payment status badge "PAID".
Show individual ticket preview tabs ("Ticket 1 of 2: EP-SUM-8F3A-01" and "Ticket 2 of 2: EP-SUM-8F3A-02") with a high-contrast QR code, "Secure ticket" badge, "Add to Calendar" button, and primary CTA "View in My Bookings".
```

### Frame 2D — Event Detail & Booking (Error)
```text
Create a separate frame "Event Detail & Booking — Error" showing the sticky booking card with a crisp inline rose/red error alert (#FEF2F2 / #DC2626): "Only 6 seats remain in VIP Pass" or "Maximum 5 tickets allowed per user for this event", with disabled Confirm button until quantity is adjusted.
```

### Frame 2E — Event Detail (Guest)
```text
Create a separate frame "Event Detail — Guest" for "AI Systems Summit 2026" (KTPO Convention Center, Whitefield, Bengaluru · PulseLabs Events) identical to 2A except: signed-out Guest navbar (EventPulse logo, "Discover Events", "Sign In / Register"; no "My Bookings"; mobile hamburger only), sticky booking card shows "From ₹799", "24 of 100 seats remaining", read-only tiers (Early Bird ₹499 Sold Out, General Admission ₹799 18 left, VIP Pass ₹1,999 6 left), no quantity stepper or payment selector, primary CTA "Sign In to Book", and helper "Sign in to choose tickets. You can return to this event after signing in."
```

---

## Screen 3: My Bookings & QR Pass (4 Frames)

### Frame 3A — My Bookings & QR Pass (Default)
```text
Create a responsive frame "My Bookings & QR Pass — Default" for signed-in Attendee "Aarav Sharma" (Attendee navbar: Discover Events, My Bookings active, Profile/Aarav Sharma — NO Organizer Console, NO dark mode toggle).
Tabs: "Upcoming (3)" and "Past (0)". List Aarav's 3 exact bookings from the shared dataset:
1) "AI Systems Summit 2026" | Sat, Dec 19, 2026 · 6:00–10:00 PM | KTPO Convention Center, Bengaluru | Early Bird · 2 Tickets | ₹998 | green "PAID" badge | "1 of 2 Checked In (6:14 PM)" | Buttons: "Cancel Booking" (disabled, with note "Cancellation closed (event has started)"), "View QR Ticket".
2) "Midnight Echoes: Indie Live" | Sun, Dec 27, 2026 · 8:00–11:00 PM | AntiSocial, Mumbai | General Entry · 1 Ticket | ₹799 | green "PAID" badge | indigo "Ready for Check-in" badge (NOT Checked In) | Buttons: "Add to Calendar", "Cancel Booking", "View QR Ticket".
3) "Marine Drive Sunrise 10K Run" | Sun, Jan 17, 2027 · 6:30–9:30 AM | Marine Drive Promenade, Mumbai | Community Runner Pass · 2 Tickets | Free | indigo "FREE" badge (NOT "PAID") | "Ready for Check-in" | Buttons: "Add to Calendar", "Cancel Booking", "View QR Ticket".
Use local placeholder thumbnails (/images/events/*.jpg).
```

### Frame 3B — My Bookings & QR Pass (QR Pass Modal Open)
```text
Create a separate frame "My Bookings — QR Pass Modal" showing the open digital QR ticket modal for booking "bk-101" (AI Systems Summit 2026).
Display: Event title, "Sat, Dec 19, 2026 · 6:00–10:00 PM", "KTPO Convention Center, Bengaluru", Booking Holder "Aarav Sharma", Tier "Early Bird".
Include a ticket switcher pill bar: "Ticket 1 of 2 (Checked In · 6:14 PM)" and "Ticket 2 of 2 (Ready)" — with Ticket 2 selected: unique ID "EP-SUM-8F3A-02" in Fira Code monospace, large high-contrast QR code, "Tip: Increase screen brightness for fast door scan", "Secure ticket" badge, and "Download QR Pass (PNG)" button.
```

### Frame 3C — My Bookings & QR Pass (Loading)
```text
Create a separate frame "My Bookings — Loading" showing 3 skeleton booking row cards with pulsing gray blocks for thumbnail, event title, badges, and action buttons.
```

### Frame 3D — My Bookings & QR Pass (Empty)
```text
Create a separate frame "My Bookings — Empty" with tabs "Upcoming (0)" and "Past (0)", showing a clean centered empty state: ticket icon, "No bookings yet", "Explore upcoming conferences, concerts, and workshops near you.", and primary CTA "Discover Events".
```

---

## Screen 4: Auth — Sign In & Register (4 Frames)

### Frame 4A — Sign In (Default)
```text
Create a centered light-mode screen "Sign In — Default" for EventPulse (no dark mode toggle). Clean white card on #F8FAFC canvas.
Toggle tabs: "Sign In" (active) and "Create Account".
Inputs with explicit labels: "Email Address" and "Password" with an eye show/hide password toggle icon. Link below password: "Forgot Password?".
Primary indigo button: "Sign In" (no Google login in v1).
At the bottom, inside a dashed border box labeled "Demo only — not available in production", show quick-fill pills: "Demo Attendee", "Demo Organizer", "Demo Admin".
```

### Frame 4B — Register (Default with Role Approval Notice)
```text
Create a separate frame "Register — Default" with "Create Account" tab active.
Inputs with visible labels: "Full Name", "Email address", "Password" (with eye show/hide toggle).
Role selector card pair:
1) "Attendee" — "Discover events, book tickets, and access QR passes immediately."
2) "Organizer" — "Create events and manage door check-in. Requires Admin approval before publishing."
Notice banner when Organizer is selected: amber info box "New organizer accounts start in Pending Approval status until verified by an Admin."
Primary button: "Create Account" (no Google login in v1).
```

### Frame 4C — Sign In / Register (Error)
```text
Create a separate frame "Sign In — Error" showing a rose/red error alert at the top of the Sign In card: "Invalid email or password. Please try again." and red field validation border on Email/Password.
```

### Frame 4D — Organizer Pending Approval State
```text
Create a separate frame "Organizer Account — Pending Approval" shown when an unapproved organizer signs in ("StageCraft Live · hello@example.com").
Centered status card with amber clock icon, badge "PENDING APPROVAL", title "Your organizer account is under review", text "An EventPulse Admin verifies organizer applications before you can publish events. You can still browse or book events as an attendee.", and button "Back to Event Discovery".
```

---

## Screen 5: Organizer Dashboard (4 Frames)

### Frame 5A — Organizer Dashboard (Default)
```text
Create a responsive frame "Organizer Dashboard — Default" for approved organizer "PulseLabs Events" (organizer@example.com). Left sidebar (240px desktop, mobile hamburger drawer): "Dashboard" (active), "My Events", "Create Event", "QR Check-in", "Public Site" — NO dark mode toggle.
Top 4 KPI cards with exact numbers from data/sample-dataset.json:
1) "Total Events": "6" ("4 Published · 1 Draft · 1 Cancelled")
2) "Tickets Sold": "400" ("Across all active events")
3) "Total Revenue": "₹2,58,946" ("Settled bookings")
4) "Live Event Check-in Rate": "55.3%" ("42 / 76 at AI Systems Summit 2026")
Below KPIs, show a 2-column analytics section:
- Left chart: "Per-Event Ticket Sales & Revenue (₹)" horizontal bar chart comparing AI Systems Summit (76 sold · ₹68,524), Midnight Echoes (118 sold · ₹1,12,482 — General Entry 92 × ₹799 + Backstage VIP 26 × ₹1,499), Design Systems Intensive (60 sold · ₹77,940), Marine Drive 10K (146 sold · Free). (Do NOT show "Revenue by Category".)
- Right card: "Upcoming & Active Events" compact table showing Edit, Check-in (enabled only on AI Systems Summit 2026; disabled on other Published events with tooltip "Check-in opens on the event day (2 hours before start)", and disabled on Draft/Cancelled events with existing tooltips), and "⋯" overflow menu (Publish/Unpublish, Analytics & Attendees, Export CSV, Cancel Event, Safe Delete).
Bottom table: "Recent Bookings" showing exact shared dataset rows: Aarav Sharma (bk-101, ₹998, PAID, 1/2 Checked In), Priya Venkatesh (bk-102, ₹1,999, PAID, Checked In), Rohan Mehta (bk-103, ₹799, PAID, Checked In 6:42 PM), Ananya Nair (bk-104, ₹499, PAID, Ready), Vikramaditya Rao (bk-107, ₹1,999, REFUNDED, Void).
```

### Frame 5B — Organizer Dashboard (Loading)
```text
Create a separate frame "Organizer Dashboard — Loading" with the organizer sidebar and skeleton placeholders for the 4 KPI cards, per-event sales chart, and tables.
```

### Frame 5C — Organizer Dashboard (Empty — New Approved Organizer)
```text
Create a separate frame "Organizer Dashboard — Empty" showing 4 zeroed KPI cards (0 Events, 0 Tickets Sold, ₹0, 0%) and a centered empty state: "Create your first event", helper text "Publish an event to start selling tickets and tracking door check-ins.", and primary CTA "Create Event".
```

### Frame 5D — Organizer Dashboard (Error)
```text
Create a separate frame "Organizer Dashboard — Error" showing a clean top error alert (#FEF2F2 / #DC2626) "Failed to load dashboard metrics" with a "Retry" button inside the organizer workspace.
```

---

## Screen 6: Create Event & Edit Event (4 Frames)

### Frame 6A — Create Event (Default)
```text
Create a responsive frame "Create Event — Default" inside the Organizer workspace (no dark mode toggle, mobile drawer included). Page title strictly "Create Event" (NOT "Create / Edit Event").
Form fields in a clean 2-column grid with explicit labels:
- Event Title, Category dropdown (Conference, Workshop, Tech, Music, Sports), Description textarea
- Venue Name, Venue Map URL, City dropdown (matching Discovery: Bengaluru, Mumbai, Hyderabad, Pune)
  Display rule: cards show the text before the first comma of the venue plus the city; detail pages show the full venue plus the city.
- Start Date & Time picker, End Date & Time picker (e.g., 6:00 PM – 10:00 PM)
- Booking Open Date & Time, Booking Close Date & Time (helper: "Set to event end time to allow walk-in sales")
- Total Capacity (numeric), Max Tickets per User (default 5), Refund Policy read-only box with lock icon ("100% refund up to 24 hours before event start." and helper "Platform rule. Applies to every event.")
- Banner Image Upload dropzone (file upload preview using local asset, NOT an external URL text field)
Below, "Ticket Tiers" builder pre-filled with the sample Draft event ("Cloud Native Architecture Bootcamp", T-Hub Phase 2, Madhapur, Hyderabad, Standard Pass ₹999, capacity 80) — do NOT include a separate "Base Price" field, show derived note "Discovery price: From ₹999 (cheapest tier with seats)" and live validation meter "Tier allocations: 80 / 80 capacity".
Footer actions: "Save as Draft" secondary button and "Publish Event" primary indigo button.
```

### Frame 6B — Edit Event (Default with Safe Delete & Cancel Event)
```text
Create a separate frame "Edit Event — Default" for "AI Systems Summit 2026" (title strictly "Edit Event"). Pre-fill exact dataset values: Bengaluru, KTPO Convention Center, Dec 19, 2026 · 6:00 PM to 10:00 PM, Booking Close Dec 19, 10:00 PM, Capacity 100, Max 5/user, read-only Refund Policy box with lock icon ("100% refund up to 24 hours before event start." and helper "Platform rule. Applies to every event."), Tiers Early Bird ₹499 (30), General Admission ₹799 (50), VIP Pass ₹1,999 (20).
At the bottom, show TWO distinct danger-zone cards:
1) Amber "Cancel Event": "Cancelling notifies all attendees and automatically refunds paid bookings." Button: "Cancel Event".
2) Red "Safe Delete Event": Disabled delete button with lock notice "Deletion blocked: 76 tickets have already been booked for this event. Use Cancel Event instead."
```

### Frame 6C — Create / Edit Event (Validation Error)
```text
Create a separate frame "Edit Event — Validation Error" highlighting the Ticket Tiers section in red (#FEF2F2 / #DC2626) showing: "Tier capacity sum (120) exceeds total event capacity (100). Reduce tier allocations or increase event capacity." and "End time must be after start time."
```

### Frame 6D — Create / Edit Event (Save Success)
```text
Create a separate frame "Edit Event — Saved Success" showing a green confirmation banner (#ECFDF5 / #047857) at the top: "AI Systems Summit 2026 updated and published." with a quick link "View Public Event Page".
```

---

## Screen 7: Venue QR Check-in — Mobile (7 Frames)

### Frame 7A — Door Check-in (Camera Tab Default)
```text
Create a mobile-first frame "Venue QR Check-in — Camera Tab" for Organizer or Door Staff ("Arjun Verma · Gate 1").
Header: "Door Check-in", Sound & Vibrate toggle. Live progress bar: "Checked In: 42 / 76 sold tickets (55.3%)" (explicitly against tickets sold 76, NOT capacity 100).
Event dropdown locked/selected: "AI Systems Summit 2026 (Dec 19 · Live)". (Draft events are disabled/not selectable.)
Two-tab switcher: "Camera" (active) and "Enter Ticket ID".
Show ONLY the Camera scanner viewport (do NOT show manual Ticket ID input or scan result cards in this frame): square camera frame with indigo corner brackets, "Align attendee QR pass inside frame", and "Stop Camera" button.
```

### Frame 7B — Door Check-in (Enter Ticket ID & Attendee Search Tab)
```text
Create a separate mobile-first frame "Venue QR Check-in — Enter Ticket ID Tab" with the "Enter Ticket ID" tab active (do NOT show the camera viewport).
Show:
1) Input labeled "Enter Ticket ID" (placeholder e.g. EP-SUM-7A40-01) + primary button "Verify Ticket".
2) Divider "Or search attendee manually" + search input ("Search by name or email...") showing 2 matching rows from shared dataset:
- "Ananya Nair · ananya.nair@example.com · Early Bird (₹499) · Ready" + primary "Check In" button.
- "Rohan Mehta · rohan.mehta@example.com · General Admission (₹799) · Checked In 6:42 PM" + disabled "Checked In" pill.
```

### Frame 7C — Scan Result: VALID (Full-Screen Card)
```text
Create a separate mobile-first frame "Scan Result — VALID" showing ONE full-screen high-contrast Emerald Green result (#047857 / #ECFDF5) readable at arm's length (do NOT show the other 3 result cards):
Large check_circle icon, bold "VALID TICKET", attendee "Ananya Nair", tier "Early Bird (Ticket 1 of 1)", Ticket ID "EP-SUM-7A40-01", "Checked in just now · Counter updated to 43 / 76", and "Scan Next Ticket" button.
```

### Frame 7D — Scan Result: ALREADY USED (Full-Screen Card)
```text
Create a separate mobile-first frame "Scan Result — ALREADY USED" showing ONE full-screen Amber warning result (#B45309 / #FFFBEB):
Large warning icon, bold "ALREADY USED", attendee "Rohan Mehta", tier "General Admission", Ticket ID "EP-SUM-5E11-01", exact timestamp "Previously checked in at 6:42 PM (Gate 1)", and "Dismiss / Scan Next" button.
```

### Frame 7E — Scan Result: INVALID (Full-Screen Card)
```text
Create a separate mobile-first frame "Scan Result — INVALID" showing ONE full-screen Crimson Red result (#DC2626 / #FEF2F2):
Large cancel icon, bold "INVALID TICKET", message "Unrecognized or altered ticket code. Entry denied.", and "Scan Next Ticket" button.
```

### Frame 7F — Scan Result: WRONG EVENT (Full-Screen Card)
```text
Create a separate mobile-first frame "Scan Result — WRONG EVENT" showing ONE full-screen Purple result (#9333EA / #FAF5FF):
Large event_busy icon, bold "WRONG EVENT", message "Ticket EP-ECH-4B19-01 is for Midnight Echoes: Indie Live (Dec 27), not AI Systems Summit 2026.", and "Scan Next Ticket" button.
```

### Frame 7G — Door Check-in (Loading / Verifying)
```text
Create a separate mobile-first frame "Venue QR Check-in — Verifying" showing an active spinner overlay inside the scanner card with "Verifying ticket...".
```

---

## Screen 8: Event Analytics & Attendee List (4 Frames)

### Frame 8A — Event Analytics & Attendee List (Default)
```text
Create a responsive frame "Event Analytics & Attendee List — Default" for "AI Systems Summit 2026" inside the Organizer workspace (no dark mode toggle).
Header: "← Back to Dashboard", title "AI Systems Summit 2026", "Sat, Dec 19, 2026 · 6:00–10:00 PM · KTPO Convention Center, Bengaluru", and "Export Attendee CSV" button.
Top 3 KPI cards matching shared dataset:
1) "Event Revenue": "₹68,524"
2) "Tickets Sold": "76 / 100" ("76% capacity")
3) "Live Event Check-in Rate": "55.3%" ("42 / 76 checked in")
Analytics charts row (2 charts):
1) "Tickets Sold by Tier": Early Bird 30/30 (₹14,970), General Admission 32/50 (₹25,568), VIP Pass 14/20 (₹27,986).
2) "Event-Day Check-ins Over Time": bar/area chart spanning 6:00–7:00 PM in 15-minute buckets (total 42 check-ins).
Attendee Table with Search input, Tier dropdown, and Status dropdown (All, Checked In, Ready, Refunded, Cancelled) + columns: Attendee Name, Email, Ticket ID, Tier, Payment Status, Check-in Status, Check-in Time, and Actions ("Manual Check In" for Ready rows, "Resend Ticket" for confirmed rows):
- Aarav Sharma | aarav.sharma@example.com | EP-SUM-8F3A-01 | Early Bird (₹499) | PAID | Checked In | 6:14 PM | Resend Ticket
- Aarav Sharma | aarav.sharma@example.com | EP-SUM-8F3A-02 | Early Bird (₹499) | PAID | Ready | — | Check In · Resend Ticket
- Priya Venkatesh | priya.v@example.com | EP-SUM-2C9D-01 | VIP Pass (₹1,999) | PAID | Checked In | 6:28 PM | Resend Ticket
- Rohan Mehta | rohan.mehta@example.com | EP-SUM-5E11-01 | General Admission (₹799) | PAID | Checked In | 6:42 PM | Resend Ticket
- Ananya Nair | ananya.nair@example.com | EP-SUM-7A40-01 | Early Bird (₹499) | PAID | Ready | — | Check In · Resend Ticket
- Vikramaditya Rao | vikram.rao@example.com | EP-SUM-1K88-01 | VIP Pass (₹1,999) | REFUNDED | Void | — | —
Table caption: "Showing 1–6 of 6 sample records".
```

### Frame 8B — Event Analytics & Attendee List (Loading)
```text
Create a separate frame "Event Analytics — Loading" with skeleton placeholders for the 3 KPI cards, 2 charts, and 6 attendee table rows.
```

### Frame 8C — Event Analytics & Attendee List (Empty)
```text
Create a separate frame "Event Analytics — Empty" for a newly published or filtered attendee search showing "No attendees match your search" with a "Clear Filters" button.
```

### Frame 8D — Event Analytics & Attendee List (Action Success / Error Toast)
```text
Create a separate frame "Event Analytics — Action Feedback" showing an emerald toast banner "Ticket EP-SUM-7A40-01 resent to ananya.nair@example.com" (and reference inline error alert "Unable to export CSV. Please retry.").
```

---

## Missing Screens (Screens 9–16, Separate State Frames)

### Screen 9: My Events List (Organizer — 3 Frames)

#### Frame 9A — My Events List (Default)
```text
Create a responsive frame "My Events — Default" inside the Organizer sidebar workspace (linked from "My Events" nav item, active).
Top controls: Search events, Status filter tabs ("All (6)", "Published (4)", "Draft (1)", "Cancelled (1)"), and primary CTA "+ Create Event".
List all 6 events from shared dataset:
1) AI Systems Summit 2026 | Dec 19, 2026 | Bengaluru | PUBLISHED | 76/100 | ₹68,524 | Actions: Edit, Check-in (enabled), ⋯ (Analytics, Cancel Event)
2) Midnight Echoes: Indie Live | Dec 27, 2026 | Mumbai | PUBLISHED | 118/150 (General Entry 92/110 · 18 left; Backstage VIP 26/40 · 14 left) | ₹1,12,482 | Actions: Edit, Check-in (disabled; tooltip "Check-in opens on the event day (2 hours before start)"), ⋯
3) Design Systems Intensive | Jan 9, 2027 | Bengaluru | PUBLISHED (Sold Out) | 60/60 | ₹77,940 | Actions: Edit, Check-in (disabled; tooltip "Check-in opens on the event day (2 hours before start)"), ⋯
4) Marine Drive Sunrise 10K Run | Jan 17, 2027 | Mumbai | PUBLISHED (Free) | 146/200 | ₹0 | Actions: Edit, Check-in (disabled; tooltip "Check-in opens on the event day (2 hours before start)"), ⋯
5) Cloud Native Architecture Bootcamp | Jan 24, 2027 | Hyderabad | DRAFT | 0/80 | ₹0 | Actions: Edit, Check-in (disabled), ⋯ (Publish, Safe Delete)
6) Pune Rooftop Acoustic Session | Jan 30, 2027 | Pune | CANCELLED | 0/50 | ₹0 | Actions: View Summary, Check-in (disabled)
```

#### Frame 9B — My Events List (Loading)
```text
Create a separate frame "My Events — Loading" showing skeleton table/card rows inside the Organizer workspace.
```

#### Frame 9C — My Events List (Empty)
```text
Create a separate frame "My Events — Empty" showing empty state for a filter or new organizer: "No events found in Drafts" with "+ Create Event" CTA.
```

---

### Screen 10: Payment Pending & Payment Failed (Attendee — 2 Frames)

#### Frame 10A — Payment Pending
```text
Create a centered frame "Payment Pending" for Attendee "Kabir Joshi" (booking bk-109, Midnight Echoes: Indie Live, General Entry · 1 Ticket · ₹799).
Amber clock status icon, badge "PAYMENT PENDING", title "Waiting for payment confirmation", helper "Your seats are reserved for 10 minutes while payment completes. No ticket QR is issued until payment succeeds.", button "Check Payment Status" (primary) and "Cancel & Return to Event" (secondary).
```

#### Frame 10B — Payment Failed
```text
Create a centered frame "Payment Failed" for Attendee "Sneha Iyer" (booking bk-110, Design Systems Intensive, Workshop Seat · 1 Ticket · ₹1,299).
Crimson error icon, badge "PAYMENT FAILED", title "Payment could not be completed", helper "You were not charged and no seats were held. We'll re-check seat availability when you retry.", primary CTA "Try Payment Again", secondary link "Back to Event Detail".
```

---

### Screen 11: Cancel Booking & Refund Status (Attendee — 3 Frames)

#### Frame 11A — Cancel Booking Confirmation (Eligible)
```text
Create a centered modal/screen "Cancel Booking — Confirm" for Aarav Sharma's booking "bk-105" (Midnight Echoes: Indie Live, Dec 27, 2026, General Entry · 1 Ticket · ₹799 PAID).
Show clear refund breakdown: "Original Paid: ₹799 · Refund Amount: ₹799 (100% — cancelled more than 24h before event start)". Warning note: "Your QR pass will be voided immediately and seats will return to the pool." Buttons: "Keep Booking" (secondary) and "Confirm Cancellation & Refund" (red).
```

#### Frame 11B — Cancel Booking Success (Refunded)
```text
Create a separate frame "Cancel Booking — Refunded Status" for Vikramaditya Rao's booking "bk-107" (AI Systems Summit 2026, VIP Pass · ₹1,999).
Show green/slate confirmation card: badge "REFUNDED", title "Booking Cancelled & Refund Processed", details "Booking bk-107 · Ticket EP-SUM-1K88-01 voided · ₹1,999 refunded via Simulated Payment Provider", and button "Back to My Bookings".
```

#### Frame 11C — Cancel Booking Blocked (< 24h Error)
```text
Create a separate frame "Cancel Booking — Window Closed Error" showing an inline amber/red alert for a paid booking within 24 hours of start: "Self-cancellation is closed within 24 hours of event start. Free events remain cancellable until start time." with "Back to My Bookings" button.
```

---

### Screen 12: Forgot / Reset Password (3 Frames)

#### Frame 12A — Forgot Password (Request Link)
```text
Create a centered frame "Forgot Password — Request" in the EventPulse Auth layout (no dark mode toggle).
Title "Reset your password", subtitle "Enter the email associated with your EventPulse account.", labeled input "Email Address", primary button "Send Reset Link", and "← Back to Sign In".
```

#### Frame 12B — Reset Password (Set New Password)
```text
Create a separate frame "Reset Password — New Password" with labeled inputs "New Password" (with show/hide eye toggle), "Confirm New Password" (with show/hide eye toggle), password rules hint ("Minimum 8 characters"), and primary button "Update Password".
```

#### Frame 12C — Reset Password (Success & Error States)
```text
Create a separate frame "Reset Password — Success" showing emerald check icon, "Password updated successfully", and primary CTA "Sign In Now" (plus a compact reference note for expired/invalid reset token error: "This reset link has expired. Request a new one.").
```

---

### Screen 13: Profile / Account (3 Frames)

#### Frame 13A — Profile / Account (Default)
```text
Create a responsive frame "Profile / Account — Default" for signed-in user "Aarav Sharma" (role badge "ATTENDEE", email "aarav.sharma@example.com", mobile bottom nav "Account" active).
Sections:
1) Profile Details form (Full Name, Email read-only, Phone optional, City preference dropdown: Bengaluru / Mumbai / Hyderabad / Pune) + "Save Changes" button.
2) Security section: "Change Password" (Current Password, New Password with eye toggles) + "Update Password" button.
3) Session section: "Sign Out" button.
```

#### Frame 13B — Profile / Account (Save Success)
```text
Create a separate frame "Profile / Account — Saved" showing an emerald confirmation banner "Profile details updated." at the top of the Account card.
```

#### Frame 13C — Profile / Account (Validation Error)
```text
Create a separate frame "Profile / Account — Error" showing a rose/red inline alert "Current password is incorrect" on the Security section.
```

---

### Screen 14: Organizer Approval — Admin (4 Frames)

#### Frame 14A — Organizer Approval Queue (Default)
```text
Create a responsive frame "Admin — Organizer Approvals (Default)" for Admin "Kavita Nair" (admin@example.com). Role-based Admin navbar showing ONLY "EventPulse Admin" and "Organizer Approvals (active)" + "Sign Out" (NO Organizer Console or Attendee booking clutter).
Tabs: "Pending (1)", "Approved (1)", "Rejected (0)".
Pending application card/row from shared dataset:
- Organization: "StageCraft Live" | Email: "hello@example.com" | Status pill: "PENDING APPROVAL" (amber) | Submitted: "Dec 5, 2026" | Notes: "Live music & indie venue collective in Pune & Mumbai."
Action buttons: "Approve Organizer" (emerald/indigo primary) and "Reject" (red outline, opens optional reason input).
```

#### Frame 14B — Organizer Approval Queue (Loading)
```text
Create a separate frame "Admin — Organizer Approvals (Loading)" showing skeleton placeholders for the tabs and 3 organizer application cards.
```

#### Frame 14C — Organizer Approval Queue (Empty)
```text
Create a separate frame "Admin — Organizer Approvals (Empty)" showing "Pending (0)" with a clean centered check state: "All organizer applications reviewed", "New organizer requests will appear here for verification."
```

#### Frame 14D — Organizer Approval Queue (Action Success / Error)
```text
Create a separate frame "Admin — Organizer Approvals (Success)" showing an emerald confirmation banner "StageCraft Live has been approved and can now create and publish events."
```

---

### Screen 15: Event Cancelled — Attendee (2 Frames)

#### Frame 15A — Event Cancelled (Public / Attendee View)
```text
Create a responsive frame "Event Cancelled — Attendee View" for "Pune Rooftop Acoustic Session" (evt-acoustic, Jan 30, 2027 · Koregaon Park Terrace, Pune).
Display a prominent slate/rose status banner: "Event Cancelled by Organizer". Show event title, original date/venue, organizer "PulseLabs Events", and clear notice: "Ticket sales are closed. All existing paid bookings have been automatically refunded." Primary CTA: "Browse Other Events".
```

#### Frame 15B — Event Cancelled (Attendee Booking Detail View)
```text
Create a separate frame "Event Cancelled — My Booking Refund Notice" for Meera Kulkarni's booking "bk-108" showing "Pune Rooftop Acoustic Session" marked "CANCELLED", payment status badge "REFUNDED (₹1,198)", voided ticket codes "EP-ACO-3M12-01" and "EP-ACO-3M12-02" (QR disabled), and CTA "View Other Music Events".
```

---

### Screen 16: 404 / Not Found (1 Frame)

#### Frame 16A — 404 Not Found
```text
Create a clean centered frame "404 — Page or Event Not Found" in EventPulse light theme (role-aware navbar, no dark mode toggle).
Display clean "404" badge, headline "We couldn't find that event or page", helper text "The event link may be incorrect, expired, or removed.", primary indigo button "Discover Events", and secondary link "Go to My Bookings".
```

---

### Screen 17: Door Staff Sign In — Mobile (1 Frame)

#### Frame 17A — Door Staff Sign In (Default)
```text
Create a MOBILE screen (390px wide) "Door Staff Sign In — Default" in EventPulse light theme (no navigation bar, no bottom tab bar, no dark mode toggle). Centered EventPulse pulse-line logo at the top.
White card with title "Door staff sign in", subtitle "Enter the access code from the event organizer.", labeled input "Access code" (placeholder "GATE-XXXX-00"), primary full-width button "Start Check-in", and note "Access is limited to one event and expires automatically."
Below the card: dashed box "Demo only — not available in production" with one pill "Demo Door Staff" filling the field with GATE-SUMMIT-01.
```

---

### Screen 18: Door Staff Access — Organizer (1 Frame)

#### Frame 18A — Door Staff Access (Default)
```text
Create a responsive web screen "Door Staff Access — Default" in the Organizer sidebar workspace (Dashboard, My Events [active], Create Event, QR Check-in, Public Site, account block PL / PulseLabs Events; mobile hamburger drawer).
Header: "← Back to Event", title "Door Staff Access", subtitle "AI Systems Summit 2026 · Sat, Dec 19, 2026".
Card "Issue a new access code": fields "Staff name" (placeholder "e.g. Arjun Verma"), "Gate (optional)" (placeholder "e.g. Gate 1"), "Expires" (value "Dec 19, 2026 · 11:59 PM"), primary button "Generate Code", and helper "The code is shown only once. It works for this event only.".
Card "Active access codes": table with columns Staff, Gate, Expires, Status, Action and row "Arjun Verma | Gate 1 | Dec 19, 2026 · 11:59 PM | Active | Revoke", plus note "Codes are hidden after creation.".
```
