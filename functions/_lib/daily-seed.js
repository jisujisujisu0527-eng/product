// functions/_lib/daily-seed.js
// The starter records on the community pages — the guestbook, the prayer wall,
// the lantern room, the puzzle table, the postcard board, the one-line notes
// under a verse and the teachers' words on a lesson — are a pool, not a fixed
// handful. Each Korean day draws a different part of that pool and stamps it
// with its own uneven hours, so:
//   • the rooms read like a place people came back to overnight,
//   • the same sentence does not turn up again tomorrow under a new date,
//   • and nobody sees a record in the future, however early they arrive.
//
// Everything here is worked out from the Korean date alone: two visitors on the
// same day read the same board, and the board does not creep while they read.

// "YYYY-MM-DD" in Korean time.
export function kstDay(ms) {
  const d = new Date((ms == null ? Date.now() : ms) + 9 * 3600000);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

// "2026.12.16 04:14", the stamp the guestbook and the prayer wall print.
export function kstStamp(ms) {
  const d = new Date(ms + 9 * 3600000);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

// Midnight of a Korean day, as a timestamp.
export function kstMidnightMs(day) {
  const parts = String(day || kstDay()).split("-").map(Number);
  return Date.UTC(parts[0], parts[1] - 1, parts[2]) - 9 * 3600000;
}

// The one thing that is the same for every day on a board whose day has turned
// while the page is open.
function hashInt(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function random(seedText) {
  let a = hashInt(seedText) || 0x9e3779b9;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// This day's handful out of the pool: `count` items, the same ones for everyone
// on the day. Each day's handful leaves out the day before's, so a reader who
// comes back tomorrow reads something they did not read today, and the pool
// comes round again after a few days. The chain starts at CHAIN_START; if a day
// would have too few fresh records left (a pool smaller than twice the count),
// the rest is filled from the day before rather than shortening the board.
// The pool's own order is kept, so a pool can be written with its most
// recent-feeling lines first and the timestamps below line up with it.
const CHAIN_START = "2026-12-01";

export function dayPick(pool, count, day, salt) {
  const list = Array.isArray(pool) ? pool : [];
  if (!list.length) return [];
  const want = Math.min(Math.max(1, count), list.length);
  const order = pickIndexes(day || kstDay(), salt, list.length, want);
  return order.sort((a, b) => a - b).map((i) => list[i]);
}

// The day's indexes, walked forward from CHAIN_START so that yesterday's
// handful is exactly the one yesterday's visitors saw.
function pickIndexes(day, salt, length, want) {
  let cursor = day > CHAIN_START ? CHAIN_START : day;
  let picked = shuffleOrder(cursor, salt, length).slice(0, want);
  let seen = new Set(picked);
  while (cursor < day && cursor < "2100-01-01") {
    cursor = nextDay(cursor);
    const order = shuffleOrder(cursor, salt, length);
    const fresh = order.filter((i) => !seen.has(i));
    const reused = order.filter((i) => seen.has(i));
    picked = fresh.length >= want ? fresh.slice(0, want) : fresh.concat(reused.slice(0, want - fresh.length));
    seen = new Set(picked);
  }
  return picked;
}

function shuffleOrder(day, salt, length) {
  const rnd = random(day + "|pick|" + salt);
  const order = [];
  for (let i = 0; i < length; i++) order.push(i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const swap = order[i];
    order[i] = order[j];
    order[j] = swap;
  }
  return order;
}

function nextDay(day) {
  const parts = String(day).split("-").map(Number);
  const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]) + 86400000);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

// The hours those records carry: uneven minutes between `fromMin` and `toMin`,
// counted from midnight of the Korean day (negative is the evening before).
// Each record gets its own band of the window with a jitter inside it, so no two
// land on the same minute and the gaps stay irregular.
export function daySlots(day, count, salt, fromMin, toMin) {
  const base = kstMidnightMs(day || kstDay());
  const n = Math.max(1, count);
  const band = (toMin - fromMin) / n;
  const rnd = random((day || kstDay()) + "|slot|" + salt);
  const slots = [];
  for (let i = 0; i < n; i++) {
    const at = Math.round(fromMin + band * (i + 0.15 + 0.7 * rnd()));
    slots.push(base + at * 60000);
  }
  return slots.sort((a, b) => b - a); // newest first
}

// A starter record never carries a time that has not happened yet. A slot still
// ahead of the clock (a reader who arrives before the morning the board was
// written for) borrows the last few minutes instead, at an uneven distance so a
// board that had to borrow does not read like a metronome.
export function notLater(ms, now, index, day) {
  const gap = 3 + index * 9 + (hashInt((day || "") + "|gap|" + index) % 11);
  return Math.min(ms, now - gap * 60000);
}

// The timestamps for this day's picked records, newest first, none in the future.
export function dayStamps(day, count, salt, fromMin, toMin, now) {
  const moment = now == null ? Date.now() : now;
  return daySlots(day, count, salt, fromMin, toMin)
    .map((ms, i) => notLater(ms, moment, i, day || kstDay()));
}
