const fs = require('fs');
const path = require('path');
const assert = require('assert');

const datasetPath = path.join(__dirname, '..', 'data', 'sample-dataset.json');
const data = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));

const now = new Date(data.referenceNow);
assert(!Number.isNaN(now.getTime()), 'Invalid referenceNow');

const eventsById = new Map(data.events.map((e) => [e.id, e]));
const usersById = new Map(data.users.map((u) => [u.id, u]));

let totalTicketsSold = 0;
let totalRevenueInr = 0;
let publishedCount = 0;
let draftCount = 0;
let cancelledCount = 0;

for (const event of data.events) {
  // Status counts
  if (event.status === 'PUBLISHED') publishedCount++;
  else if (event.status === 'DRAFT') draftCount++;
  else if (event.status === 'CANCELLED') cancelledCount++;
  else assert.fail(`Unexpected event status: ${event.status}`);

  // Image paths must be local, not temporary Stitch links
  assert(!event.bannerImage.startsWith('http'), `External URL not allowed for bannerImage: ${event.bannerImage}`);

  // Date ordering
  assert(event.bookingOpenAt && event.bookingCloseAt, `${event.id}: missing bookingOpenAt or bookingCloseAt`);
  const start = new Date(event.startAt);
  const end = new Date(event.endAt);
  const open = new Date(event.bookingOpenAt);
  const close = new Date(event.bookingCloseAt);
  assert(!Number.isNaN(open.getTime()) && !Number.isNaN(close.getTime()), `${event.id}: invalid booking window date`);
  assert(end > start, `${event.id}: endAt must be after startAt`);
  assert(close > open, `${event.id}: bookingCloseAt must be after bookingOpenAt`);
  assert(close <= end, `${event.id}: bookingCloseAt must not exceed endAt`);

  // Tier math
  const tierCapacitySum = event.tiers.reduce((sum, t) => sum + t.capacity, 0);
  const tierSoldSum = event.tiers.reduce((sum, t) => sum + t.soldCount, 0);
  const tierRevSum = event.tiers.reduce((sum, t) => sum + t.soldCount * t.priceInr, 0);
  const minTierPrice = Math.min(...event.tiers.map((t) => t.priceInr));

  assert(tierCapacitySum <= event.capacity, `${event.id}: tier capacity (${tierCapacitySum}) exceeds event capacity (${event.capacity})`);
  assert.strictEqual(event.fromPriceInr, minTierPrice, `${event.id}: fromPriceInr must equal cheapest tier`);
  assert.strictEqual(event.soldCount, tierSoldSum, `${event.id}: soldCount mismatch`);
  assert.strictEqual(event.remainingSeats, event.capacity - event.soldCount, `${event.id}: remainingSeats mismatch`);
  assert.strictEqual(event.revenueInr, tierRevSum, `${event.id}: revenueInr mismatch`);

  for (const t of event.tiers) {
    assert(t.soldCount <= t.capacity, `${t.id}: soldCount exceeds tier capacity`);
    assert.strictEqual(t.revenueInr, t.soldCount * t.priceInr, `${t.id}: tier revenue mismatch`);
  }

  // Check-in invariants
  assert(event.checkedInCount <= event.soldCount, `${event.id}: checkedInCount exceeds soldCount`);
  if (start > now) {
    assert.strictEqual(event.checkedInCount, 0, `${event.id}: future event cannot have check-ins`);
  }
  if (event.status === 'DRAFT' || event.status === 'CANCELLED') {
    assert.strictEqual(event.soldCount, 0, `${event.id}: ${event.status} event must have 0 active soldCount`);
    assert.strictEqual(event.checkedInCount, 0, `${event.id}: ${event.status} event must have 0 check-ins`);
  }

  totalTicketsSold += event.soldCount;
  totalRevenueInr += event.revenueInr;
}

// Organizer summary invariants
const s = data.organizerSummary;
assert.strictEqual(s.totalEvents, data.events.length, 'summary.totalEvents mismatch');
assert.strictEqual(s.publishedEvents, publishedCount, 'summary.publishedEvents mismatch');
assert.strictEqual(s.draftEvents, draftCount, 'summary.draftEvents mismatch');
assert.strictEqual(s.cancelledEvents, cancelledCount, 'summary.cancelledEvents mismatch');
assert.strictEqual(s.ticketsSold, totalTicketsSold, 'summary.ticketsSold mismatch');
assert.strictEqual(s.totalRevenueInr, totalRevenueInr, 'summary.totalRevenueInr mismatch');

const liveEvent = eventsById.get(s.liveEventId);
assert(liveEvent, 'summary.liveEventId not found');
assert.strictEqual(s.liveEventCheckedIn, liveEvent.checkedInCount, 'summary.liveEventCheckedIn mismatch');
assert.strictEqual(s.liveEventTicketsSold, liveEvent.soldCount, 'summary.liveEventTicketsSold mismatch');
const expectedRate = Number(((liveEvent.checkedInCount / liveEvent.soldCount) * 100).toFixed(1));
assert.strictEqual(s.liveEventCheckInRatePct, expectedRate, 'summary.liveEventCheckInRatePct mismatch');

// Booking and ticket invariants
const seenTicketCodes = new Set();
const seenUserCheckIns = new Set();

for (const bk of data.featuredBookings) {
  const user = usersById.get(bk.userId);
  const event = eventsById.get(bk.eventId);
  assert(user, `${bk.id}: unknown userId`);
  assert(event, `${bk.id}: unknown eventId`);

  assert(bk.createdAt, `${bk.id}: missing createdAt`);
  const created = new Date(bk.createdAt);
  const bookingOpen = new Date(event.bookingOpenAt);
  const bookingClose = new Date(event.bookingCloseAt);
  assert(!Number.isNaN(created.getTime()), `${bk.id}: invalid createdAt`);
  assert(created >= bookingOpen, `${bk.id}: created before bookingOpenAt`);
  assert(created <= bookingClose, `${bk.id}: created after event bookingCloseAt (${event.bookingCloseAt})`);

  const tier = event.tiers.find((t) => t.id === bk.tierId);
  assert(tier, `${bk.id}: unknown tierId`);
  assert(bk.quantity >= 1 && bk.quantity <= event.maxTicketsPerUser, `${bk.id}: quantity exceeds maxTicketsPerUser`);
  assert.strictEqual(bk.totalAmountInr, bk.quantity * tier.priceInr, `${bk.id}: totalAmountInr mismatch`);

  if (tier.priceInr === 0 && bk.bookingStatus === 'CONFIRMED') {
    assert.strictEqual(bk.paymentStatus, 'FREE', `${bk.id}: free confirmed booking must use FREE, not PAID`);
  }

  if (bk.bookingStatus === 'PENDING' || bk.bookingStatus === 'FAILED') {
    assert.strictEqual(bk.tickets.length, 0, `${bk.id}: ${bk.bookingStatus} booking must not issue tickets`);
  } else {
    assert.strictEqual(bk.tickets.length, bk.quantity, `${bk.id}: must issue 1 ticket per unit booked`);
  }

  for (const ticket of bk.tickets) {
    assert(!seenTicketCodes.has(ticket.ticketCode), `Duplicate ticketCode: ${ticket.ticketCode}`);
    seenTicketCodes.add(ticket.ticketCode);

    if (ticket.status === 'CHECKED_IN') {
      assert(ticket.checkedInAt, `${ticket.ticketCode}: missing checkedInAt`);
      const scanTime = new Date(ticket.checkedInAt);
      const eventStart = new Date(event.startAt);
      assert(eventStart <= now, `${ticket.ticketCode}: cannot check in for future event ${event.id}`);
      assert(scanTime >= eventStart && scanTime <= now, `${ticket.ticketCode}: checkedInAt out of event window`);

      const dedupKey = `${bk.userId}:${ticket.checkedInAt}`;
      assert(!seenUserCheckIns.has(dedupKey), `Conflicting duplicate check-in timestamp for ${bk.userId}`);
      seenUserCheckIns.add(dedupKey);
    } else {
      assert.strictEqual(ticket.checkedInAt, null, `${ticket.ticketCode}: non-checked-in ticket must have null checkedInAt`);
    }
  }
}

console.log('Dataset validation PASSED');
console.log(`Events: ${data.events.length} (${publishedCount} published, ${draftCount} draft, ${cancelledCount} cancelled)`);
console.log(`Tickets Sold: ${totalTicketsSold} | Total Revenue: INR ${totalRevenueInr}`);
console.log(`Live Event (${liveEvent.title}): ${liveEvent.checkedInCount} / ${liveEvent.soldCount} checked in (${expectedRate}%)`);
console.log(`Featured Bookings Validated: ${data.featuredBookings.length} | Unique Tickets: ${seenTicketCodes.size}`);
