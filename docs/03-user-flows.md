# EventPulse — User Flow Diagrams

This document defines the end-to-end flows for all four roles before updating the Round 2 UI and designing the backend architecture.

---

## 1. Attendee Flow

```mermaid
flowchart TD
    A[Guest visits Event Discovery] --> B[Search, filter, and sort published events]
    B --> C[Open Event Detail page]
    C --> D{Event status?}
    D -->|CANCELLED| E[View Event Cancelled page]
    D -->|PUBLISHED| F{Signed in?}
    F -->|No| G[Sign In or Register as Attendee]
    G -->|Forgot password| G1[Forgot Password / Reset flow]
    G1 --> G
    G -->|Authenticated| H[Select Ticket Tier and Quantity <= max per user]
    F -->|Yes| H
    H --> I{Event price?}
    I -->|Free Rs 0| J[Create Booking with paymentStatus = FREE]
    I -->|Paid| K[Payment Provider - Simulated]
    K -->|Success| L[Booking Confirmed + Issue per-ticket QR codes]
    K -->|Pending| M[Payment Pending screen]
    M -->|Retry / Confirm| K
    K -->|Failed| N[Payment Failed screen - release held seats]
    N -->|Retry| H
    J --> L
    L --> O[My Bookings and QR Pass]
    O -->|Add to Calendar| P[Download calendar entry]
    O -->|Cancel Booking| Q{Cancellation allowed?}
    Q -->|Free before start OR Paid >= 24h before start| R[Booking Cancelled / Refunded + Return seats to pool]
    Q -->|Paid < 24h before start| S[Show non-refundable message]
    O -->|Arrive at Venue| T[Scan QR or Enter Ticket ID at Door]
    T --> U{Door validation}
    U -->|Valid| V[Checked In - Green]
    U -->|Already scanned| W[Already Used - Amber]
    U -->|Wrong event| X[Wrong Event - Purple]
    U -->|Invalid or tampered| Y[Invalid Ticket - Red]
```

### Attendee Screen Mapping
- **Public browsing:** Event Discovery, Event Detail, Event Cancelled, 404 / Not Found
- **Auth:** Sign In / Register, Forgot Password / Reset
- **Booking & Post-booking:** Booking Form (Tier + Quantity), Payment Pending, Payment Failed, Booking Confirmed, My Bookings & QR Pass, Cancel Booking + Refund Status, Profile / Account

---

## 2. Organizer Flow

```mermaid
flowchart TD
    A[Register as Organizer] --> B[Account status = PENDING_APPROVAL]
    B --> C{Admin decision}
    C -->|Rejected| D[Show Rejected status - no organizer access]
    C -->|Approved| E[Organizer Dashboard]
    E --> F[My Events list]
    F --> G[Create Event - Draft]
    G --> H[Set details, city, start/end time, booking window, max/user, refund policy, image]
    H --> I[Configure Ticket Tiers - total tier capacity <= event capacity]
    I --> J{Publish now?}
    J -->|Save as Draft| K[Draft saved - Check-in disabled, hidden from Discovery]
    J -->|Publish| L[Published - visible in Discovery, Check-in enabled]
    L --> M[Attendees book tickets]
    M --> N[Assign event-scoped Door Staff access]
    L --> O[Venue QR Check-in - Camera / Enter Ticket ID / Search Attendee]
    M --> P[Event Analytics and Attendee List]
    P --> Q[View tier sales, check-ins over time, manual check-in, resend ticket, export CSV]
    F --> R{Remove or stop event?}
    R -->|0 bookings| S[Safe Delete allowed]
    R -->|Has bookings| T[Delete blocked - must use Cancel Event]
    T --> U[Cancel Event - auto-refund all paid bookings and notify attendees]
```

### Organizer Screen Mapping
- **Auth & Access:** Sign In / Register (with Pending Approval state), Profile / Account
- **Workspace:** Organizer Dashboard, My Events List, Create Event, Edit Event, Event Analytics & Attendee List, Venue QR Check-in (Camera / Enter Ticket ID / Attendee Search)

---

## 3. Admin Flow (Organizer Verification Only)

```mermaid
flowchart TD
    A[Admin Sign In] --> B[Organizer Approval Queue]
    B --> C[Inspect pending Organizer profile and details]
    C -->|Approve| D[Organizer status = APPROVED - Console unlocked]
    C -->|Reject| E[Organizer status = REJECTED with reason]
```

---

## 4. Door Staff Flow (Event-Scoped Gate Check-in)

```mermaid
flowchart TD
    A[Organizer issues event-scoped Door Staff code/login] --> B[Door Staff opens Venue Check-in]
    B --> C[Locked to assigned event only]
    C --> D{Input mode}
    D -->|Camera tab| E[Scan attendee QR code]
    D -->|Manual tab| F[Enter Ticket ID or Search Attendee by Name/Email]
    E --> G[Validate ticket against assigned event]
    F --> G
    G --> H[Single full-screen result: Valid / Already Used / Invalid / Wrong Event]
```

> **Access boundary:** Door Staff cannot edit events, view revenue analytics, export CSVs, or scan tickets for other events.
