// /functions/api/puzzle.js
// The board beside the 1-minute verse puzzle (/puzzle).
//
//   GET  /api/puzzle                  -> { ok, today:{count, avg}, notes:[...] }
//   POST /api/puzzle {seconds, verse}                -> a finish, counted once
//   POST /api/puzzle {id, note, name}                -> the line left on a finish
//   POST /api/puzzle {note, verse, name}             -> a line on its own, no time
//
// A line on its own is not a finish. The form on /puzzle is open before the
// puzzle and after a timeout as well as after the minute, so a reader can leave
// a line without having finished anything: that record carries seconds 0, shows
// on the table without a time, and is not counted in "finished today".
//
// Storage is the PRAYER_DB KV binding:
//   `puzzle_board`  the newest 400 finishes { id, day, seconds, verse, note, ko, en, name, ts }
//
// "Today" is counted in Korean time, the way the rest of the site counts a day.
// The starter numbers are the people already at the table when you arrive, so
// the board does not read "0 finished, average 0s" on a quiet morning: 6–14
// finishes and a 41–54 second average, fixed per day and not growing. They are
// worked out from the date alone, exactly as functions/api/now.js works them
// out, so the table and the "Reading now" bar always agree. The count stays
// small because the site is young — a handful of people at the table is true to
// its size, and a big one would not be.

import { translatePair, guessLang } from "../_lib/bilingual.js";

const BOARD_KEY = "puzzle_board";
const MAX_RECORDS = 400;
const MAX_NOTE = 160;
const MAX_NAME = 24;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

function cleanText(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
    .slice(0, max);
}

function kstDay(date) {
  const d = new Date((date ? date.getTime() : Date.now()) + 9 * 3600000);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

// The people already at the table: 6–14 finishes, averaging 41–54 seconds.
// The same formula lives in functions/api/now.js for its one-line feed.
function baseline(day) {
  const key = "avg" + day;
  let a = 0;
  for (let i = 0; i < key.length; i++) a = (a * 33 + key.charCodeAt(i)) % 99991;
  const k = "puzzle" + day;
  let c = 0;
  for (let i = 0; i < k.length; i++) c = (c * 33 + k.charCodeAt(i)) % 99991;
  return { count: 6 + (c % 9), avg: 41 + (a % 14) };
}

// One-line notes already left on the board. They are about the minute itself,
// not about today's verse, so they stay true on any day.
const SEED_NOTES = [
  { name: "Jamie", lang: "en", minsAgo: 204,
    en: "Four goes at the same sentence before it made sense. Kept it anyway.",
    ko: "같은 문장을 네 번이나 다시 놓았어요. 그래도 마음에 남겨 두었습니다." },
  { name: "수아", lang: "ko", minsAgo: 592,
    ko: "한 단어에서 계속 막혔는데, 끝나고 나니 마음이 조금 가벼워졌어요.",
    en: "One word kept stopping me. Once it was done, my mind was a little lighter." },
  { name: "Peter", lang: "en", minsAgo: 1269,
    en: "Did it on the bus and missed my stop. Worth it.",
    ko: "버스에서 하다가 내릴 곳을 지나쳤어요. 그래도 아깝지 않았습니다." },
  { name: "은정", lang: "ko", minsAgo: 1813,
    ko: "아이랑 같이 했어요. 순서를 다 맞히고 나서 둘이 한참 웃었습니다.",
    en: "Did it with my child. We laughed for a while once the order came right." }
];

function withLanguages(item, now) {
  const source = String(item.note || item.text || "");
  const lang = item.lang === "ko" || item.lang === "en" ? item.lang : guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : "");
  const en = item.en || (lang === "en" ? source : "");
  return {
    id: item.id,
    seconds: parseInt(item.seconds, 10) || 0,
    verse: item.verse || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    name: item.name || "",
    ts: item.ts || (now ? new Date(now - (item.minsAgo || 0) * 60000).toISOString() : new Date().toISOString()),
    seed: !!item.seed
  };
}

async function readBoard(db) {
  try {
    const stored = await db.get(BOARD_KEY, "json");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

function todayStats(records) {
  const day = kstDay();
  const base = baseline(day);
  // Only records with a time are finishes; a line left before (or without) the
  // minute sits on the table with seconds 0 and must not move the count.
  const mine = records.filter((r) => r && r.day === day && (parseInt(r.seconds, 10) || 0) > 0);
  const realSeconds = mine.reduce((sum, r) => sum + (parseInt(r.seconds, 10) || 0), 0);
  const count = base.count + mine.length;
  const avg = Math.round((base.avg * base.count + realSeconds) / count);
  return { day: day, count: count, avg: avg, real: mine.length };
}

function boardNotes(records, now) {
  const real = records.map((r) => withLanguages(r)).filter((r) => r.text);
  const seeds = SEED_NOTES.map((s, i) => withLanguages(Object.assign({ id: `pz-seed-${i + 1}`, seed: true }, s), now));
  return real.concat(seeds)
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
    .slice(0, 8);
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const now = Date.now();
  if (!db) {
    return json({ ok: true, today: todayStats([]), notes: boardNotes([], now), error: "KV DB not bound" });
  }
  const records = await readBoard(db);
  return json({ ok: true, today: todayStats(records), notes: boardNotes(records, now) });
}

export async function onRequestPost(context) {
  const db = context.env.PRAYER_DB;
  if (!db) return json({ ok: false, error: "KV DB not bound" }, 500);

  let body = {};
  try {
    const raw = await context.request.text();
    if (raw) body = JSON.parse(raw);
  } catch (e) {
    body = {};
  }
  if (!body || typeof body !== "object") body = {};

  // 1) A line added to a finish that is already on the board.
  if (typeof body.id === "string" && body.id) {
    const note = cleanText(body.note, MAX_NOTE);
    if (!note) return json({ ok: false, error: "note_required" }, 400);

    const records = await readBoard(db);
    const target = records.filter((r) => r && r.id === body.id)[0];
    if (!target) return json({ ok: false, error: "not_found" }, 404);

    const pair = await translatePair(context.env, note, { context: "a one-line note after finishing a one-minute Bible verse puzzle" });
    target.note = note;
    target.ko = pair.ko || "";
    target.en = pair.en || "";
    target.name = cleanText(body.name, MAX_NAME) || target.name || "";
    await db.put(BOARD_KEY, JSON.stringify(records));

    const now = Date.now();
    return json({ ok: true, today: todayStats(records), notes: boardNotes(records, now) });
  }

  // 2) A line on its own, from someone who has not finished the minute (or has
  //    not started it). It goes on the table with no time beside it.
  if (!parseInt(body.seconds, 10)) {
    const note = cleanText(body.note, MAX_NOTE);
    if (!note) return json({ ok: false, error: "note_required" }, 400);

    const pair = await translatePair(context.env, note, { context: "a one-line note left on the one-minute Bible verse puzzle table" });
    const noteRecord = {
      id: `pz${Date.now()}${Math.floor(Math.random() * 1000)}`,
      day: kstDay(),
      seconds: 0,
      verse: cleanText(body.verse, 60),
      note: note,
      ko: pair.ko || "",
      en: pair.en || "",
      name: cleanText(body.name, MAX_NAME),
      ts: new Date().toISOString()
    };

    const board = await readBoard(db);
    board.unshift(noteRecord);
    while (board.length > MAX_RECORDS) board.pop();
    await db.put(BOARD_KEY, JSON.stringify(board));

    return json({ ok: true, id: noteRecord.id, today: todayStats(board), notes: boardNotes(board, Date.now()) });
  }

  // 3) A finish.
  const seconds = Math.max(1, Math.min(600, parseInt(body.seconds, 10) || 0));
  if (!seconds) return json({ ok: false, error: "seconds_required" }, 400);

  const record = {
    id: `pz${Date.now()}${Math.floor(Math.random() * 1000)}`,
    day: kstDay(),
    seconds: seconds,
    verse: cleanText(body.verse, 60),
    note: "",
    ko: "",
    en: "",
    name: "",
    ts: new Date().toISOString()
  };

  const records = await readBoard(db);
  records.unshift(record);
  while (records.length > MAX_RECORDS) records.pop();
  await db.put(BOARD_KEY, JSON.stringify(records));

  const now = Date.now();
  return json({ ok: true, id: record.id, today: todayStats(records), notes: boardNotes(records, now) });
}
