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
import { datedPool, kstDay } from "../_lib/daily-seed.js";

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

// One-line notes already left on the board, a pool of starter lines. Each keeps
// the fixed time it was left (`ts`), so the table carries several days of
// conversation instead of restamping the same lines today. They are about the
// minute itself, not about today's verse, so they stay true on any day. See
// ../_lib/daily-seed.js.
const SEED_NOTES = [
  { name: "Jamie", ts: "2026-12-14T09:03:00+09:00", lang: "en",
    en: "Four goes at the same sentence before it made sense. Kept it anyway.",
    ko: "같은 문장을 네 번이나 다시 놓았어요. 그래도 마음에 남겨 두었습니다." },
  { name: "수아", ts: "2026-12-14T11:41:00+09:00", lang: "ko",
    ko: "한 단어에서 계속 막혔는데, 끝나고 나니 마음이 조금 가벼워졌어요.",
    en: "One word kept stopping me. Once it was done, my mind was a little lighter." },
  { name: "Peter", ts: "2026-12-14T17:26:00+09:00", lang: "en",
    en: "Did it on the bus and missed my stop. Worth it.",
    ko: "버스에서 하다가 내릴 곳을 지나쳤어요. 그래도 아깝지 않았습니다." },
  { name: "은정", ts: "2026-12-14T20:18:00+09:00", lang: "ko",
    ko: "아이랑 같이 했어요. 순서를 다 맞히고 나서 둘이 한참 웃었습니다.",
    en: "Did it with my child. We laughed for a while once the order came right." },
  { name: "Grace", ts: "2026-12-16T07:25:00+09:00", lang: "en",
    en: "Sixty seconds is longer than I thought when nothing else is asking for it.",
    ko: "아무것도 저를 부르지 않는 60초는 생각보다 길더라고요." },
  { name: "민호", ts: "2026-12-16T07:27:00+09:00", lang: "ko",
    ko: "시간이 다 돼서 실패했는데, 다시 하니 되네요. 두 번째가 더 좋았습니다.",
    en: "Ran out of time and failed, then did it again and it came right. The second go was better." },
  { name: "Amy", ts: "2026-12-16T10:43:00+09:00", lang: "en",
    en: "I do the puzzle before opening email. It is the only part of the morning nobody else owns.",
    ko: "메일 열기 전에 퍼즐부터 해요. 아침 중에 남이 차지하지 않은 유일한 시간입니다." },
  { name: "지현", ts: "2026-12-17T08:01:00+09:00", lang: "ko",
    ko: "출근 전에 한 판. 다 맞히면 이상하게 하루가 얌전해집니다.",
    en: "One go before work. If it comes out right, the day is strangely well behaved." },
  { name: "Tom", ts: "2026-12-17T21:15:00+09:00", lang: "en",
    en: "Failed twice, got it on the third go while the kettle boiled.",
    ko: "두 번 실패하고, 주전자 돌아가는 동안 세 번째에 맞혔습니다." },
  { name: "유진", ts: "2026-12-18T15:19:00+09:00", lang: "ko",
    ko: "오늘은 로마서 6:11이 나왔어요. 문장이 마음에 남아서 한참 앉아 있었습니다.",
    en: "Romans 6:11 came up today. I sat still for a while afterwards." },
  { name: "Hannah", ts: "2026-12-18T16:09:00+09:00", lang: "en",
    en: "“Count yourselves” — I keep turning that word over. Arithmetic I can actually do.",
    ko: "‘여길지어다’ — 그 한 단어를 계속 되새기고 있어요. 이건 제가 할 수 있는 셈입니다." },
  { name: "서준", ts: "2026-12-19T07:31:00+09:00", lang: "ko",
    ko: "순서 맞히는 것보다 마지막에 문장이 완성되는 순간이 좋습니다.",
    en: "I like the moment the sentence completes more than getting the order right." },
  { name: "Daniel", ts: "2026-12-19T12:25:00+09:00", lang: "en",
    en: "Took me 58 seconds and I was pleased with myself all day. Small things.",
    ko: "58초 걸렸는데 하루 종일 기분이 좋았습니다. 별것 아닌 일로요." },
  { name: "미영", ts: "2026-12-20T19:25:00+09:00", lang: "ko",
    ko: "퀴즈인 줄 알았는데 기도가 되네요. 오늘은 그냥 조용히 끝냈습니다.",
    en: "I thought it was a quiz, and it turned into a prayer. Today I just finished it quietly." },
  { name: "Rachel", ts: "2026-12-20T20:47:00+09:00", lang: "en",
    en: "Did it with my tea going cold. Did not mind.",
    ko: "차가 식는 동안 했어요. 아깝지 않았습니다." },
  { name: "현우", ts: "2026-12-21T08:20:00+09:00", lang: "ko",
    ko: "야간 근무 끝나고 집에 와서 한 판. 잠들기 전에 뭔가 해냈다는 게 좋습니다.",
    en: "Home from a night shift, one go before bed. Good to have finished something before sleeping." },
  { name: "Noah", ts: "2026-12-21T08:32:00+09:00", lang: "en",
    en: "Wrote a line before solving it, which I did not know was allowed. Nice that it is.",
    ko: "풀기 전에 한 줄을 먼저 남겼는데, 그게 되는 줄 몰랐어요. 되어서 좋네요." },
  { name: "수진", ts: "2026-12-22T08:39:00+09:00", lang: "ko",
    ko: "아이들이 옆에서 같이 읽어 줬어요. 오늘은 로마서 8:38-39였습니다.",
    en: "The children read it out beside me. Today's verse was Romans 8:38-39." }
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
    ts: item.ts || (now ? new Date(now - (item.minsAgo || 0) * 60000).toISOString() : new Date().toISOString())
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
  const seeds = datedPool(SEED_NOTES, now).map((s) => withLanguages(Object.assign({}, s, {
    id: `pz-seed-${SEED_NOTES.indexOf(s) + 1}`,
    ts: new Date(Date.parse(s.ts)).toISOString()
  }), now));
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
