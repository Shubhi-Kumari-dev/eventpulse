const fs = require('fs');
const path = require('path');
const assert = require('assert');

const HOLD_MINUTES = 10;

const datasetPath = path.join(__dirname, '..', 'data', 'sample-dataset.json');
const promptsPath = path.join(__dirname, '..', 'docs', '02-stitch-prompts-v2.md');
const data = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));

assert(!('peopleAndVenues' in data), 'peopleAndVenues block must be removed from sample-dataset.json');

const now = new Date(data.referenceNow);
assert(!Number.isNaN(now.getTime()), 'Invalid referenceNow');

const eventsById = new Map(data.events.map((e) => [e.id, e]));
const usersById = new Map(data.users.map((u) => [u.id, u]));

// Email domain & doorStaff demoOnly checks
for (const u of data.users) {
  assert(u.email.endsWith('@example.com'), `${u.id}: email must use @example.com (${u.email})`);
}
for (const o of data.organizers) {
  assert(o.email.endsWith('@example.com'), `${o.id}: email must use @example.com (${o.email})`);
}
for (const d of data.doorStaff) {
  const evt = eventsById.get(d.eventId);
  assert(evt, `${d.id}: unknown doorStaff eventId ${d.eventId}`);
  assert(d.expiresAt, `${d.id}: doorStaff entry must define expiresAt`);
  const expiresMs = Date.parse(d.expiresAt);
  const endMs = Date.parse(evt.endAt);
  assert(!Number.isNaN(expiresMs) && !Number.isNaN(endMs), `${d.id}: invalid expiresAt or event endAt`);
  assert(expiresMs > endMs, `${d.id}: doorStaff expiresAt (${d.expiresAt}) must be after event endAt (${evt.endAt})`);
  if (d.accessCode) {
    assert.strictEqual(d.demoOnly, true, `${d.id}: doorStaff with accessCode must have demoOnly: true`);
  }
}

let recomputedTicketsSold = 0;
let recomputedTotalRevenueInr = 0;
let publishedCount = 0;
let draftCount = 0;
let cancelledCount = 0;

for (const event of data.events) {
  if (event.status === 'PUBLISHED') publishedCount++;
  else if (event.status === 'DRAFT') draftCount++;
  else if (event.status === 'CANCELLED') {
    cancelledCount++;
    assert(event.cancelledAt, `${event.id}: CANCELLED event must have cancelledAt`);
    const evtCancelledAt = new Date(event.cancelledAt);
    assert(!Number.isNaN(evtCancelledAt.getTime()), `${event.id}: invalid cancelledAt`);
    assert(evtCancelledAt <= now, `${event.id}: cancelledAt cannot be after referenceNow`);
  } else {
    assert.fail(`Unexpected event status: ${event.status}`);
  }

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

  // Recompute tier & event totals from tier sold * price
  let tierCapacitySum = 0;
  let tierSoldSum = 0;
  let tierRevSum = 0;

  for (const t of event.tiers) {
    assert(t.soldCount <= t.capacity, `${t.id}: soldCount exceeds tier capacity`);
    const expectedTierRevenue = t.soldCount * t.priceInr;
    assert.strictEqual(t.revenueInr, expectedTierRevenue, `${t.id}: tier revenue mismatch (expected ${expectedTierRevenue}, got ${t.revenueInr})`);
    tierCapacitySum += t.capacity;
    tierSoldSum += t.soldCount;
    tierRevSum += expectedTierRevenue;
  }

  // "From" price = lowest price among tiers that still have remaining seats (fallback to min tier price if sold out)
  const availableTiers = event.tiers.filter((t) => t.soldCount < t.capacity);
  const expectedFromPrice = availableTiers.length > 0
    ? Math.min(...availableTiers.map((t) => t.priceInr))
    : Math.min(...event.tiers.map((t) => t.priceInr));

  assert(tierCapacitySum <= event.capacity, `${event.id}: tier capacity (${tierCapacitySum}) exceeds event capacity (${event.capacity})`);
  assert.strictEqual(event.fromPriceInr, expectedFromPrice, `${event.id}: fromPriceInr mismatch (expected ${expectedFromPrice}, got ${event.fromPriceInr})`);
  assert.strictEqual(event.soldCount, tierSoldSum, `${event.id}: soldCount mismatch`);
  assert.strictEqual(event.remainingSeats, event.capacity - tierSoldSum, `${event.id}: remainingSeats mismatch`);
  assert.strictEqual(event.revenueInr, tierRevSum, `${event.id}: event revenueInr mismatch (expected ${tierRevSum}, got ${event.revenueInr})`);

  // Check-in invariants
  assert(event.checkedInCount <= tierSoldSum, `${event.id}: checkedInCount exceeds soldCount`);
  if (start > now) {
    assert.strictEqual(event.checkedInCount, 0, `${event.id}: future event cannot have check-ins`);
  }
  if (event.status === 'DRAFT' || event.status === 'CANCELLED') {
    assert.strictEqual(tierSoldSum, 0, `${event.id}: ${event.status} event must have 0 active soldCount`);
    assert.strictEqual(event.checkedInCount, 0, `${event.id}: ${event.status} event must have 0 check-ins`);
  }

  recomputedTicketsSold += tierSoldSum;
  recomputedTotalRevenueInr += tierRevSum;
}

// Organizer summary invariants (recomputed from events)
const s = data.organizerSummary;
assert.strictEqual(s.totalEvents, data.events.length, 'summary.totalEvents mismatch');
assert.strictEqual(s.publishedEvents, publishedCount, 'summary.publishedEvents mismatch');
assert.strictEqual(s.draftEvents, draftCount, 'summary.draftEvents mismatch');
assert.strictEqual(s.cancelledEvents, cancelledCount, 'summary.cancelledEvents mismatch');
assert.strictEqual(s.ticketsSold, recomputedTicketsSold, `summary.ticketsSold mismatch (expected ${recomputedTicketsSold}, got ${s.ticketsSold})`);
assert.strictEqual(s.totalRevenueInr, recomputedTotalRevenueInr, `summary.totalRevenueInr mismatch (expected ${recomputedTotalRevenueInr}, got ${s.totalRevenueInr})`);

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
  const eventStart = new Date(event.startAt);
  assert(!Number.isNaN(created.getTime()), `${bk.id}: invalid createdAt`);
  assert(created >= bookingOpen, `${bk.id}: created before bookingOpenAt`);
  assert(created <= bookingClose, `${bk.id}: created after event bookingCloseAt (${event.bookingCloseAt})`);

  const tier = event.tiers.find((t) => t.id === bk.tierId);
  assert(tier, `${bk.id}: unknown tierId`);
  assert(bk.quantity >= 1 && bk.quantity <= event.maxTicketsPerUser, `${bk.id}: quantity exceeds maxTicketsPerUser`);
  assert.strictEqual(bk.totalAmountInr, bk.quantity * tier.priceInr, `${bk.id}: totalAmountInr mismatch`);

  if (bk.bookingStatus === 'PENDING') {
    assert(created <= now, `${bk.id}: PENDING booking createdAt cannot be after referenceNow`);
    const ageMinutes = (now.getTime() - created.getTime()) / 60000;
    assert(ageMinutes <= HOLD_MINUTES, `${bk.id}: PENDING booking expired (${ageMinutes.toFixed(1)}m > ${HOLD_MINUTES}m hold)`);
  }

  if (bk.bookingStatus === 'CANCELLED') {
    assert(bk.cancelledAt, `${bk.id}: CANCELLED booking must have cancelledAt`);
    assert(bk.cancelledBy === 'ATTENDEE' || bk.cancelledBy === 'ORGANIZER', `${bk.id}: invalid cancelledBy (${bk.cancelledBy})`);
    const cancelledAt = new Date(bk.cancelledAt);
    assert(!Number.isNaN(cancelledAt.getTime()), `${bk.id}: invalid cancelledAt`);
    assert(cancelledAt >= created, `${bk.id}: cancelledAt (${bk.cancelledAt}) cannot be before createdAt (${bk.createdAt})`);
    assert(cancelledAt <= now, `${bk.id}: cancelledAt (${bk.cancelledAt}) cannot be after referenceNow`);

    if (bk.paymentStatus === 'REFUNDED' && tier.priceInr > 0 && bk.cancelledBy === 'ATTENDEE') {
      const hoursBeforeStart = (eventStart.getTime() - cancelledAt.getTime()) / (60 * 60 * 1000);
      assert(hoursBeforeStart >= 24, `${bk.id}: REFUNDED paid attendee cancellation must be >= 24h before startAt (got ${hoursBeforeStart.toFixed(2)}h)`);
    }
  }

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

// Prompt cross-check derived directly from users, organizers, doorStaff, and events[].venue
const jsonEmails = new Set([
  ...data.users.map((u) => u.email),
  ...data.organizers.map((o) => o.email),
]);
const jsonNames = new Set([
  ...data.users.map((u) => u.name),
  ...data.organizers.map((o) => o.name),
  ...data.doorStaff.map((d) => d.name),
]);
const jsonVenueNames = new Set();
for (const ev of data.events) {
  jsonVenueNames.add(ev.venue);
  jsonVenueNames.add(ev.venue.split(',')[0].trim());
}

const promptsText = fs.readFileSync(promptsPath, 'utf8');

// 1. Every email mentioned in prompts must exist in JSON
const promptEmails = promptsText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g) || [];
for (const email of new Set(promptEmails)) {
  assert(jsonEmails.has(email), `Prompt email not found in sample-dataset.json: ${email}`);
}

// 2. Every person/organizer name referenced in prompts must exist in JSON
const knownPeopleInPrompts = [
  'Aarav Sharma',
  'Priya Venkatesh',
  'Rohan Mehta',
  'Ananya Nair',
  'Vikramaditya Rao',
  'Meera Kulkarni',
  'Kabir Joshi',
  'Sneha Iyer',
  'Kavita Nair',
  'Arjun Verma',
  'PulseLabs Events',
  'StageCraft Live',
];
for (const person of knownPeopleInPrompts) {
  if (promptsText.includes(person)) {
    assert(jsonNames.has(person), `Prompt person/org not found in sample-dataset.json: ${person}`);
  }
}

const tablePersonMatches = [...promptsText.matchAll(/^- ([A-Z][a-z]+ [A-Z][a-z]+) \|/gm)].map((m) => m[1]);
for (const name of tablePersonMatches) {
  assert(jsonNames.has(name), `Attendee table person in prompts missing from JSON: ${name}`);
}

// 3. Every venue referenced in prompts must exist in events[].venue
const venueCandidates = [
  ...new Set([
    ...[...promptsText.matchAll(/\|\s*([^|\n]+?),\s*(Bengaluru|Mumbai|Hyderabad|Pune)\s*\|/g)].map((m) => m[1].trim()),
    ...[...promptsText.matchAll(/(KTPO Convention Center(?:, Whitefield)?|AntiSocial(?:, Lower Parel)?|Indiranagar Social Studio|Marine Drive Promenade|T-Hub Phase 2(?:, Madhapur)?|Koregaon Park Terrace)/g)].map((m) => m[1].trim()),
  ]),
];
for (const vName of venueCandidates) {
  assert(jsonVenueNames.has(vName), `Prompt venue not found in events[].venue: ${vName}`);
}

console.log('Dataset validation PASSED');
console.log(`Events: ${data.events.length} (${publishedCount} published, ${draftCount} draft, ${cancelledCount} cancelled)`);
console.log(`Tickets Sold: ${recomputedTicketsSold} | Total Revenue: INR ${recomputedTotalRevenueInr}`);
console.log(`Live Event (${liveEvent.title}): ${liveEvent.checkedInCount} / ${liveEvent.soldCount} checked in (${expectedRate}%)`);
console.log(`Featured Bookings Validated: ${data.featuredBookings.length} | Unique Tickets: ${seenTicketCodes.size}`);
console.log(`Prompts Cross-Check: ${new Set(promptEmails).size} emails, ${knownPeopleInPrompts.length} people/orgs, ${venueCandidates.length} venues verified`);
