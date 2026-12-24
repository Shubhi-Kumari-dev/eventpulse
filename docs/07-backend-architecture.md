# EventPulse: Backend Architecture (Step 3)

Status: **Draft for review**. Product rules come from `docs/04-roles-and-decisions.md`. Data comes from `data/sample-dataset.json`.

## 1. Stack




| Layer | Choice |
| :--- | :--- |
| App | Next.js App Router, TypeScript, Tailwind CSS (one repo; pin latest stable Next.js 15/16 release at scaffold time) |
| Database | PostgreSQL (Neon or Supabase) |
| ORM | Prisma (`@prisma/adapter-pg`, matching schema/client version verified at scaffold time) |
| Validation | Zod on every request body and query |
| Auth | Email and password, database sessions, `argon2id` (mark `argon2` in `next.config.ts` `serverExternalPackages` for native `.node` compatibility) |
| Banner uploads | Object storage (Supabase Storage or Vercel Blob); **PNG, JPG, or WebP only** (reject user-uploaded SVGs to prevent stored XSS; verify magic bytes, max 5 MB) |
| QR | `qrcode` to render, camera scanner on the client, HMAC-SHA256 on the server |

## 2. System architecture

```mermaid
flowchart LR
  B[Browser] --> P[Server Components]
  B --> R["Route Handlers /api/*"]
  P --> S[Services]
  R --> G[Auth and role guards] --> S
  S --> DB[(PostgreSQL)]
  S --> PP[PaymentProvider: simulated]
  S --> M[Mailer: in-app outbox]
  C[Cleanup cron: optional] --> R
```

Rules:
- Route Handlers only parse, authorize, and respond. Business rules live in `src/server/services`.
- Server Components call services directly, not their own HTTP API.
- Every service checks ownership (`event.organizerId === user.id`). `proxy.ts` is for redirects only, never the sole authorization check.

```text
prisma/                schema.prisma, migrations, seed.ts
prisma.config.ts
src/app/               pages and api/**/route.ts
src/server/services/   auth, events, booking, checkin, analytics
src/server/payments/   provider.ts, simulated.ts
src/server/            db.ts, session.ts, guards.ts, qr.ts, clock.ts, errors.ts
```

## 3. Prisma schema

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

enum Role          { ATTENDEE ORGANIZER ADMIN }
enum OrgStatus     { PENDING_APPROVAL APPROVED REJECTED }
enum EventStatus   { DRAFT PUBLISHED CANCELLED }
enum BookingStatus { PENDING CONFIRMED FAILED CANCELLED }
enum PaymentStatus { FREE PENDING PAID FAILED REFUNDED CANCELLED }
enum CancelledBy   { ATTENDEE ORGANIZER }
enum TicketStatus  { VALID VOID }
enum CheckInMethod { QR TICKET_ID SEARCH }

model User {
  id              String     @id @default(cuid())
  name            String
  email           String     @unique // stored lowercase
  passwordHash    String
  role            Role       @default(ATTENDEE)
  orgName         String?
  orgStatus       OrgStatus? // organizers only
  orgNotes        String?
  rejectionReason String?
  phone           String?
  preferredCity   String?
  isDemo          Boolean    @default(false)
  createdAt       DateTime        @default(now()) @db.Timestamptz(3)
  sessions        Session[]
  passwordResets  PasswordReset[]
  events          Event[]
  bookings        Booking[]
}

model Session {
  id           String      @id @default(cuid())
  tokenHash    String      @unique
  userId       String?
  doorAccessId String?
  expiresAt    DateTime    @db.Timestamptz(3)
  user         User?       @relation(fields: [userId], references: [id], onDelete: Cascade)
  doorAccess   DoorAccess? @relation(fields: [doorAccessId], references: [id], onDelete: Cascade)
}

model PasswordReset {
  tokenHash String    @id
  userId    String
  expiresAt DateTime  @db.Timestamptz(3)
  usedAt    DateTime? @db.Timestamptz(3)
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model RateLimit {
  key     String   @id
  count   Int
  resetAt DateTime @db.Timestamptz(3)
}

model Event {
  id                String       @id @default(cuid())
  organizerId       String
  title             String
  description       String
  category          String
  city              String
  venue             String
  mapUrl            String?
  imagePath         String?
  capacity          Int          // sum of tier capacities must not exceed this
  bookingOpenAt     DateTime     @db.Timestamptz(3)
  bookingCloseAt    DateTime     @db.Timestamptz(3) // <= endAt
  startAt           DateTime     @db.Timestamptz(3)
  endAt             DateTime     @db.Timestamptz(3)
  status            EventStatus  @default(DRAFT)
  maxTicketsPerUser Int          @default(5)
  cancelledAt       DateTime?    @db.Timestamptz(3)
  organizer         User         @relation(fields: [organizerId], references: [id])
  tiers             TicketTier[]
  bookings          Booking[]
  tickets           Ticket[]
  doorAccess        DoorAccess[]

  @@index([status, startAt])
  @@index([city, category])
  @@index([organizerId])
}

model TicketTier {
  id       String    @id @default(cuid())
  eventId  String
  name     String
  priceInr Int       // whole rupees; 0 = free
  capacity Int
  sold     Int       @default(0) // PAID + FREE seats
  held     Int       @default(0) // PENDING seats
  event    Event     @relation(fields: [eventId], references: [id], onDelete: Cascade)
  bookings Booking[]

  @@unique([eventId, name])
}

model Booking {
  id             String        @id @default(cuid())
  eventId        String
  userId         String
  tierId         String
  quantity       Int
  unitPriceInr   Int           // price at time of booking
  status         BookingStatus
  paymentStatus  PaymentStatus
  cancelledAt    DateTime?     @db.Timestamptz(3)
  cancelledBy    CancelledBy?
  totalInr       Int
  idempotencyKey String
  requestHash    String        // SHA-256 of canonical {eventId, tierId, quantity}
  holdExpiresAt  DateTime?     @db.Timestamptz(3)
  createdAt      DateTime      @default(now()) @db.Timestamptz(3)
  event          Event         @relation(fields: [eventId], references: [id], onDelete: Restrict)
  user           User          @relation(fields: [userId], references: [id])
  tier           TicketTier    @relation(fields: [tierId], references: [id], onDelete: Restrict)
  tickets        Ticket[]
  payments       Payment[]

  @@unique([userId, idempotencyKey])
  @@index([status, holdExpiresAt])
  @@index([eventId, status])
}

model Payment {
  id          String   @id @default(cuid())
  bookingId   String
  providerRef String   @unique
  amountInr   Int
  outcome     String   // SUCCESS | PENDING | FAILED | REFUNDED
  createdAt   DateTime @default(now()) @db.Timestamptz(3)
  booking     Booking  @relation(fields: [bookingId], references: [id], onDelete: Cascade)
}

model Ticket {
  id            String         @id @default(cuid())
  code          String         @unique // shown as "Ticket ID"
  bookingId     String
  eventId       String
  tierId        String
  status        TicketStatus   @default(VALID)
  checkedInAt   DateTime?      @db.Timestamptz(3)
  checkInMethod CheckInMethod?
  checkedInBy   String?        // user id or door access id
  booking       Booking        @relation(fields: [bookingId], references: [id], onDelete: Cascade)
  event         Event          @relation(fields: [eventId], references: [id], onDelete: Restrict)

  @@index([eventId, checkedInAt])
  @@index([bookingId])
}

model DoorAccess {
  id        String    @id @default(cuid())
  eventId   String
  staffName String
  gate      String?
  codeHash  String    @unique
  expiresAt DateTime  @db.Timestamptz(3)
  revokedAt DateTime? @db.Timestamptz(3)
  event     Event     @relation(fields: [eventId], references: [id], onDelete: Cascade)
  sessions  Session[]
}

model OutboxMessage {
  id        String   @id @default(cuid())
  toEmail   String
  type      String
  body      String
  createdAt DateTime @default(now()) @db.Timestamptz(3)
}
```

Add these by hand to the first migration, because the Prisma schema cannot express them:

```sql
ALTER TABLE "TicketTier" ADD CONSTRAINT tier_inventory_check
  CHECK ("sold" >= 0 AND "held" >= 0 AND "sold" + "held" <= "capacity");
ALTER TABLE "Booking" ADD CONSTRAINT booking_qty_check CHECK ("quantity" > 0);
ALTER TABLE "Session" ADD CONSTRAINT session_principal_check
  CHECK (("userId" IS NOT NULL AND "doorAccessId" IS NULL) OR ("userId" IS NULL AND "doorAccessId" IS NOT NULL));
```

## 4. Booking and concurrency

### 4.1 State machine

```mermaid
stateDiagram-v2
  [*] --> PENDING: paid tier, seats held
  [*] --> CONFIRMED: free tier (payment FREE)
  PENDING --> CONFIRMED: payment success within hold (PAID)
  PENDING --> FAILED: payment failed, hold expired or event cancelled
  CONFIRMED --> CANCELLED: cancel (REFUNDED if paid, CANCELLED if free)
```

`status` is the booking's state and `paymentStatus` is the money's state, matching the dataset.

### 4.2 Sequence

```mermaid
sequenceDiagram
  actor A as Attendee
  participant API
  participant DB
  participant Pay as PaymentProvider
  A->>API: POST /api/bookings
  API->>DB: release expired holds
  API->>DB: TX: lock, check limit, hold seats, insert PENDING
  API-->>A: bookingId, holdExpiresAt (+10 min)
  A->>API: POST /api/bookings/{id}/pay
  API->>Pay: createPayment, verifyPayment
  alt success and hold still valid
    API->>DB: TX: PENDING to CONFIRMED (PAID), held to sold, issue tickets
    API-->>A: tickets
  else pending
    API-->>A: still PENDING, can retry until expiry
  else failed
    API->>DB: TX: PENDING to FAILED, release held
  else success after expiry
    API->>Pay: refundPayment
    API-->>A: hold expired, not charged
  end
```

### 4.3 Create booking (one transaction)

1. `SELECT pg_advisory_xact_lock(hashtext(userId || ':' || eventId))`. This stops two parallel requests from one user beating `maxTicketsPerUser`.
2. If `(userId, idempotencyKey)` exists, verify `requestHash` matches (`409` on parameter mismatch) and return that booking.
3. Lock the event row `FOR SHARE`. Require `PUBLISHED` and `bookingOpenAt <= now <= bookingCloseAt`. Walk-in sales after `startAt` are allowed when the window says so.
4. Sum the user's `PENDING` and `CONFIRMED` quantities for the event. Reject if the new total exceeds the limit.
5. Run the atomic hold below on the chosen tier. Zero rows updated means sold out: roll back.
6. Insert the booking (one tier and a quantity), using the server-side price. Never accept a price from the client.

```sql
UPDATE "TicketTier"
SET "held" = "held" + $1
WHERE "id" = $2 AND "eventId" = $3
  AND "sold" + "held" + $1 <= "capacity";
```

The `UPDATE` locks the row and re-checks the condition after any concurrent writer commits, so two buyers cannot both take the last seat. A free booking runs the same statement on `sold`, then issues tickets immediately.

### 4.4 Hold expiry

`releaseExpiredHolds(eventId)` handles each expired booking in its own transaction:

```sql
UPDATE "Booking" SET "status" = 'FAILED', "paymentStatus" = 'FAILED'
WHERE "id" = $1 AND "status" = 'PENDING' AND "holdExpiresAt" <= $2
RETURNING "id";
```

Only if a row comes back, subtract its quantity from `held`. This makes a double release impossible.

Call it before event detail reads, booking creation, and dashboard reads. A cron job is only housekeeping, so correctness never depends on its schedule (useful where free hosting limits cron frequency).

### 4.5 Locking rules

- Order is always **event, then booking, then tier**.
- Confirm, cancel, and create lock the event `FOR SHARE`. Organizer cancellation and tier/capacity edits lock it `FOR UPDATE`, so no booking can slip in during a cancellation or capacity change (`SUM(TicketTier.capacity) <= Event.capacity`).
- Confirm uses `WHERE status = 'PENDING' AND holdExpiresAt > now` inside a single transaction using the same captured `now`. If two parallel `/pay` calls race outside the transaction, any request whose atomic update updates `0` rows after `PaymentProvider` returns `SUCCESS` must call `refundPayment(providerRef)` (whether expired or already confirmed) so double charges cannot occur.
- Retry the transaction up to 3 times on deadlock or serialization errors.

### 4.6 Cancellation and refunds

| Case | Rule | Result |
| :--- | :--- | :--- |
| Attendee, `PENDING` (Screen 10A) | Explicit cancel before payment completes | `PENDING` to `FAILED`, payment `FAILED`, `held` decreases immediately |
| Attendee, free (`CONFIRMED`) | `event.status = 'PUBLISHED'` and `now < startAt` | `CANCELLED`, payment `CANCELLED` |
| Attendee, paid (`CONFIRMED`) | `event.status = 'PUBLISHED'` and `startAt - now >= 24h` | `CANCELLED`, payment `REFUNDED`, 100% |
| Any attendee cancel (`CONFIRMED`) | No ticket in the booking is checked in (`checkedInAt IS NULL` on all tickets) | Tickets `VOID`, `sold` decreases |
| Organizer cancels event | One transaction (`PUBLISHED` or `DRAFT` -> `CANCELLED`) | Event and confirmed bookings `CANCELLED`; payment `PAID` to `REFUNDED`, `FREE` to `CANCELLED`; `PENDING` bookings `FAILED`; tickets `VOID`; outbox notices |
| Organizer unpublishes event | `event.status = 'PUBLISHED'` and 0 `PENDING`/`CONFIRMED` bookings | `PUBLISHED` to `DRAFT` (never unpublish `CANCELLED`) |

Void tickets with `WHERE bookingId = $1 AND status = 'VALID' AND checkedInAt IS NULL` and roll back if `updatedCount !== booking.quantity`. This closes the race between a cancel and a gate scan.

## 5. Payment provider

```ts
type Outcome = 'SUCCESS' | 'PENDING' | 'FAILED';

interface PaymentProvider {
  createPayment(input: { bookingId: string; amountInr: number; simulate?: Outcome }):
    Promise<{ providerRef: string }>;
  verifyPayment(providerRef: string): Promise<{ outcome: Outcome; amountInr: number }>;
  refundPayment(providerRef: string): Promise<{ refunded: boolean }>;
}
```

The simulated provider stores its result in `Payment`. Confirmation reads it on the server and checks that the amount matches `totalInr`. Keep provider calls outside database transactions.

## 6. QR tickets and check-in

Token: `EP1.<ticket code>.<base64url(HMAC-SHA256(secret, "EP1." + code))>`

- `TICKET_SECRET` is at least 32 random bytes, in env only. The token is derived on demand, not stored.
- Verify with `crypto.timingSafeEqual`, checking lengths first.
- Codes are random, not sequential.
- The signature proves EventPulse issued the ticket. The database decides whether it is still usable.

```mermaid
sequenceDiagram
  actor D as Door Staff
  participant API
  participant DB
  D->>API: POST /api/checkin {eventId, token or code}
  API->>API: session scope, signature, time window
  API->>DB: atomic update
  alt one row updated
    API-->>D: Checked In
  else no row
    API->>DB: look up reason
    API-->>D: Already Used, Cancelled, Wrong Event or Not Found
  end
```

```sql
UPDATE "Ticket"
SET "checkedInAt" = $1, "checkInMethod" = $2, "checkedInBy" = $3
WHERE "code" = $4 AND "eventId" = $5
  AND "status" = 'VALID' AND "checkedInAt" IS NULL;
```

Window: `event.status === 'PUBLISHED'` and `startAt - 2h <= now <= endAt`, restricted to the event day in `Asia/Kolkata` (`DRAFT` and `CANCELLED` events reject check-in and door-code login). Store UTC, display IST.

## 7. API contract

Success: `{ "data": ... }`. Error: `{ "error": { "code": "SOLD_OUT", "message": "..." } }`.

| Status | Codes |
| :--- | :--- |
| 400 | `VALIDATION` |
| 401 / 403 | `UNAUTHENTICATED`, `FORBIDDEN`, `ORG_PENDING` |
| 404 | `NOT_FOUND` |
| 409 | `SOLD_OUT`, `LIMIT_EXCEEDED`, `HOLD_EXPIRED`, `ALREADY_USED`, `NOT_CANCELLABLE`, `HAS_BOOKINGS` |
| 422 | `OUTSIDE_CHECKIN_WINDOW` |
| 429 | `RATE_LIMITED` |

| Method and path (`/api`) | Access | Purpose |
| :--- | :--- | :--- |
| `POST /auth/signup`, `/login`, `/logout` | Public | Organizer signup starts pending |
| `POST /auth/forgot`, `/reset` | Public | Simulated reset |
| `POST /auth/door` | Public | Exchange door code for event session |
| `GET`, `PATCH /me`; `POST /me/password` | Signed in | Profile, change password |
| `POST /organizer/uploads` | Approved organizer | Banner image |
| `GET /events`, `/events/{id}` | Public | Published only, with search and filters |
| `POST /bookings` | Attendee or Organizer (not Admin / Door Staff) | `{eventId, tierId, quantity}` plus `Idempotency-Key` header |
| `POST /bookings/{id}/pay`, `/cancel` | Owner | Pay or cancel (`CONFIRMED` or `PENDING`) |
| `GET /bookings`, `/bookings/{id}` | Owner | Bookings and QR passes |
| `GET /organizer/dashboard` | Approved organizer | Summary KPIs, sales breakdown, recent bookings |
| `GET`, `POST /organizer/events` | Approved organizer | List, create |
| `GET`, `PATCH`, `DELETE /organizer/events/{id}` | Owning organizer | Delete only with zero bookings |
| `POST /organizer/events/{id}/publish`, `/unpublish`, `/cancel` | Owning organizer | Status changes |
| `GET /organizer/events/{id}/analytics`, `/attendees`, `/export.csv` | Owning organizer | Dashboard data |
| `POST /organizer/events/{id}/door-access` | Owning organizer | Issue code, shown once |
| `DELETE /organizer/events/{id}/door-access/{accessId}` | Owning organizer | Revoke Door Staff code & active sessions |
| `POST /organizer/tickets/{id}/resend` | Owning organizer | Outbox entry |
| `POST /checkin` | Door staff or owning organizer | QR, Ticket ID, or search result |
| `GET /checkin/search` | Door staff or owning organizer | Name, `Ready` / `Checked In` only |
| `GET /admin/organizers`, `POST /admin/organizers/{id}/decision` | Admin | Approve or reject |

## 8. Security

- Session cookie: random token, `HttpOnly`, `Secure`, `SameSite=Lax`. Only its hash is stored.
- Invalidate all `Session` rows for `userId` on `POST /auth/reset` and all other `Session` rows on `POST /me/password`.
- Always resolve `user.role` and `user.orgStatus` from the current DB row joined via `Session` (approved organizers require `role === 'ORGANIZER' && orgStatus === 'APPROVED'`).
- Check `Origin` on all state-changing requests.
- Door sessions re-check `expiresAt > now`, `revokedAt IS NULL`, and `event.status === 'PUBLISHED'` on every request and are locked to one event.
- Rate limit login, door code, reset, and manual Ticket ID entry using the shared PostgreSQL `RateLimit` table (atomic `INSERT ... ON CONFLICT DO UPDATE`), not process memory.
- **Simulated reset links are an account takeover risk** if shown to whoever types an email. Show them only when `DEMO_MODE=true`, only for `isDemo` non-admin accounts.
- `GATE-SUMMIT-01` is guessable. Seed it only in demo mode.
- CSV export: prefix cells beginning with `=`, `+`, `-`, or `@` with `'`.
- Seed passwords and secrets come from env. Commit only `.env.example`.

## 9. Analytics and seed

- Revenue: sum of `totalInr` where `paymentStatus = PAID`. Tickets sold: sum of `sold`. Check-in rate: checked-in valid tickets / valid tickets.
- Canonical seed must reproduce **400 sold and ₹2,58,946**. The 10 featured bookings are not enough, so generate filler bookings and tickets rather than only setting counters.
- Assert after seeding: each tier's `sold` equals its valid ticket count.
- The dataset points to `/images/events/*.jpg`, but the repo has SVGs. Map seeds to `/images/events/*.svg`, using `generic.svg` for the cloud and acoustic events.
- `bk-109` adds one `held` seat on Midnight Echoes, so 31 seats are bookable until the hold expires, while 32 are unsold.
- Put bulk "200+" seed data under a separate demo organizer so PulseLabs totals stay unchanged.
- **Demo clock:** the dataset's reference time (19 Dec 2026) is past. All services take `now` from `clock.ts`, which applies an optional `CLOCK_OFFSET_MS` in demo mode (`bk-109` uses `holdExpiresAt` anchored cleanly to the reference clock so its 10-min hold stays active on initial demo load). Tests inject a fixed time.

## 10. Tests required before deploy

- 50 parallel requests for the last seat: exactly one succeeds.
- Parallel requests by one user never exceed the limit.
- Expiry and payment racing: one outcome, counters correct.
- The same QR scanned twice in parallel: one `Checked In`.
- Boundaries: refund at exactly 24h, check-in at `startAt - 2h`.
- Cross-organizer and cross-event access is refused.

Run these against real PostgreSQL, not a mock.

## 11. Build order

Schema and migrations, auth, event CRUD, seed, booking, QR check-in, dashboard, deploy.

## 12. Assumptions to confirm

1. Unpublish is allowed only when the event has no pending or confirmed bookings.
2. Cancelled attendee seats return to sale.
3. Safe delete is blocked by any booking record, including failed ones.
4. Tier capacity cannot be edited below `sold + held`.
5. Refund policy text is generated from the locked platform rule, not stored per event.
6. "200+ seed" means 200 or more events.
