// functions/_lib/daily-seed.js
// The starter records on the community pages — the guestbook, the prayer wall,
// the lantern room, the puzzle table, the postcard board, the one-line notes
// under a verse and the teachers' words on a lesson — each carry their own
// posted time (`ts`), written as a Korean-time ISO string such as
// "2026-12-22T09:14:00+09:00".
//
// A record never moves to today. The comment written on the 21st stays dated
// the 21st however many days later a visitor opens the page; the daily update
// simply appends one or two new records dated that day to each pool (see the
// ✝️ 데일리바이블UK 매일 업데이트 action). A record dated later than the clock
// is held back until its time has come, so nobody reads a record from the
// future however early in the day they arrive.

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

// The moment a starter record was posted, in ms; 0 if it carries no time.
export function seedMs(item) {
  const ms = item && item.ts ? Date.parse(item.ts) : NaN;
  return isNaN(ms) ? 0 : ms;
}

// This pool's records whose time has come, newest first. A record with no
// readable time is left out rather than guessed at, so a missing ts shows up
// as a gap instead of silently collecting on today.
export function datedPool(pool, now) {
  const moment = now == null ? Date.now() : now;
  return (Array.isArray(pool) ? pool : [])
    .map((item, index) => ({ item, index, ms: seedMs(item) }))
    .filter((entry) => entry.ms > 0 && entry.ms <= moment)
    .sort((a, b) => (b.ms - a.ms) || (a.index - b.index))
    .map((entry) => entry.item);
}
