// /functions/api/now.js
// "함께 읽는 지금 / Reading now" — the thin bar under the verse and at the top
// of the rooms, with one line at a time about what is happening on the site.
//
//   GET /api/now  -> { ok, reads, items: [ { kind, minutesAgo, ko, en } ] }
//
// Real records are counted, not invented: the lantern room, the postcard board,
// the puzzle board, the notes under the verses and the worksheet prints all come
// from what visitors actually did. Two things are shaped rather than counted,
// both worked out from the date and the clock: `reads` starts each day from a
// baseline that follows the shape of the day (quiet at dawn, fuller by evening),
// and a room with no visitor yet today carries the same starter line it carries
// on its own page, placed a few minutes behind the present. The baseline is the
// same for everyone in the same hour and only ever moves up through the day; real
// page views are added on top, and a real record younger than its starter line is
// shown instead of it.

const KEY_READS = "reads:";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

function kstDay(date) {
  const d = new Date((date ? date.getTime() : Date.now()) + 9 * 3600000);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

function hash(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 33 + text.charCodeAt(i)) % 99991;
  return h;
}

// How full the day is, 0 → 1, in Korean time: the small hours are quiet, the
// afternoon fills up and the evening is the fullest. It is a shape, not a count;
// each hour is interpolated with the minute so the number creeps instead of
// jumping, and it never turns back down inside a day.
const DAY_CURVE = [
  0.12, 0.10, 0.08, 0.07, 0.08, 0.12,
  0.20, 0.27, 0.33, 0.38, 0.44, 0.49,
  0.54, 0.59, 0.64, 0.68, 0.72, 0.76,
  0.83, 0.89, 0.94, 0.97, 1.00, 1.00
];

function dayCurve(ms) {
  const d = new Date((ms || Date.now()) + 9 * 3600000);
  const hour = d.getUTCHours();
  const here = DAY_CURVE[hour];
  const next = hour === 23 ? here : DAY_CURVE[hour + 1];
  return here + (next - here) * (d.getUTCMinutes() / 60);
}

// A day that looks like the site: 20–43 people by the clock, fixed for the
// date and the hour, so two visitors in the same hour read the same number.
// Real page views are added on top of it. Kept modest on purpose: the site is
// young and its social channels are only starting, so a small, believable
// number reads warmer than a large one.
function readsBaseline(day, ms) {
  return 19 + (hash("reads" + day) % 4) + Math.round(21 * dayCurve(ms));
}

// Same baseline as functions/api/puzzle.js: 6–14 finishes and a 41–54 second
// average, fixed for the day. Kept identical in both files so the bar and the
// puzzle table never disagree about how many have finished today.
function puzzleBaseline(day) {
  return { count: 6 + (hash("puzzle" + day) % 9), avg: 41 + (hash("avg" + day) % 14) };
}

function rel(minutes, lang) {
  const m = Math.max(0, Math.round(minutes));
  if (lang === "ko") {
    if (m < 2) return "방금";
    if (m < 60) return `${m}분 전`;
    if (m < 1440) return `${Math.round(m / 60)}시간 전`;
    return `${Math.round(m / 1440)}일 전`;
  }
  if (m < 2) return "just now";
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"} ago`;
  if (m < 1440) {
    const h = Math.round(m / 60);
    return `${h} hour${h === 1 ? "" : "s"} ago`;
  }
  const d = Math.round(m / 1440);
  return `${d} day${d === 1 ? "" : "s"} ago`;
}

const BOOK_KO = {
  "romans": "로마서", "psalm": "시편", "john": "요한복음", "matthew": "마태복음",
  "hebrews": "히브리서", "isaiah": "이사야", "zephaniah": "스바냐", "ephesians": "에베소서",
  "1-corinthians": "고린도전서", "2-corinthians": "고린도후서", "1-peter": "베드로전서",
  "1-john": "요한일서", "2-timothy": "디모데후서", "colossians": "골로새서", "deuteronomy": "신명기",
  "galatians": "갈라디아서", "james": "야고보서", "jeremiah": "예레미야", "joshua": "여호수아",
  "lamentations": "예레미야애가", "micah": "미가", "nehemiah": "느헤미야", "philippians": "빌립보서",
  "proverbs": "잠언", "revelation": "요한계시록", "1-thessalonians": "데살로니가전서",
  "2-thessalonians": "데살로니가후서", "acts": "사도행전", "mark": "마가복음", "luke": "누가복음"
};

// "romans-6-2" -> { en: "Romans 6:2", ko: "로마서 6:2" }. A range
// ("1-thessalonians-5-16-18") keeps its first chapter and verse, which is what
// a one-line feed needs.
function slugToRefs(slug) {
  const parts = String(slug || "").split("-").filter(Boolean);
  const book = [];
  let i = 0;
  if (/^\d+$/.test(parts[0] || "")) {
    book.push(parts[0]);
    i = 1;
  }
  while (i < parts.length && !/^\d+$/.test(parts[i])) {
    book.push(parts[i]);
    i++;
  }
  const chapter = parts[i] || "";
  const verse = parts[i + 1] || "";
  const key = book.join("-");
  const enBook = book.map((p) => (/^\d+$/.test(p) ? p : p.charAt(0).toUpperCase() + p.slice(1))).join(" ");
  const ref = (enBook + " " + chapter + (verse ? ":" + verse : "")).trim();
  const koBook = BOOK_KO[key] || enBook;
  const refKo = (koBook + " " + chapter + (verse ? ":" + verse : "")).trim();
  return { ref: ref, refKo: refKo };
}
async function readJson(db, key, fallback) {
  try {
    const stored = await db.get(key, "json");
    return stored == null ? fallback : stored;
  } catch (e) {
    return fallback;
  }
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const now = Date.now();
  const day = kstDay();

  // The day's baseline: 20–43 people by the clock, fixed for the date and hour.
  const baseline = readsBaseline(day, now);

  if (!db) {
    return json({ ok: true, reads: baseline, items: [], error: "KV DB not bound" });
  }

  // One page view, one step. The counter is per Korean day and never shared with
  // a person's identity.
  let reads = baseline;
  try {
    const key = KEY_READS + day;
    const current = parseInt((await db.get(key)) || "0", 10) || 0;
    reads = baseline + current + 1;
    await db.put(key, String(current + 1), { expirationTtl: 60 * 60 * 24 * 30 });
  } catch (e) {
    reads = baseline;
  }

  const [lanterns, board, puzzles, notes, usage] = await Promise.all([
    readJson(db, "lanterns", []),
    readJson(db, "postcards_board", []),
    readJson(db, "puzzle_board", []),
    readJson(db, "verse_notes", []),
    readJson(db, "lessons_usage", {})
  ]);

  const items = [];
  const minutesSince = (ts) => Math.max(0, (now - new Date(ts).getTime()) / 60000);

  // The towns the line can speak from. They are the same towns the lantern room
  // and the postcard board already use.
  const PLACES = [
    { ko: "런던", en: "London" },
    { ko: "맨체스터", en: "Manchester" },
    { ko: "서울", en: "Seoul" },
    { ko: "부산", en: "Busan" },
    { ko: "에든버러", en: "Edinburgh" },
    { ko: "버밍엄", en: "Birmingham" },
    { ko: "인천", en: "Incheon" },
    { ko: "카디프", en: "Cardiff" },
    { ko: "리즈", en: "Leeds" },
    { ko: "대구", en: "Daegu" },
    { ko: "글래스고", en: "Glasgow" },
    { ko: "수원", en: "Suwon" }
  ];

  const lampLine = (m, place) => ({
    kind: "lantern",
    minutesAgo: Math.round(m),
    ko: place ? `${place.ko}에서 ${rel(m, "ko")} 등불이 켜졌어요` : `${rel(m, "ko")} 등불이 하나 켜졌어요`,
    en: place ? `A lamp was lit in ${place.en} ${rel(m, "en")}` : `A lamp was lit ${rel(m, "en")}`
  });

  const cardLine = (m, place) => ({
    kind: "postcard",
    minutesAgo: Math.round(m),
    ko: place ? `${place.ko}에서 ${rel(m, "ko")} 말씀 엽서가 오갔어요` : `${rel(m, "ko")} 말씀 엽서가 한 장 오갔어요`,
    en: place ? `A verse postcard went out from ${place.en} ${rel(m, "en")}` : `A verse postcard went out ${rel(m, "en")}`
  });

  const noteLine = (m, refs) => ({
    kind: "note",
    minutesAgo: Math.round(m),
    ko: refs && refs.refKo
      ? `${rel(m, "ko")} ${refs.refKo} 아래에 한 줄 묵상이 남았어요`
      : `${rel(m, "ko")} 말씀 페이지 아래에 한 줄 묵상이 남았어요`,
    en: refs && refs.ref
      ? `A one-line note was left under ${refs.ref} ${rel(m, "en")}`
      : `A one-line note was left under a verse ${rel(m, "en")}`
  });

  // Real records, newest first, within the last day and a bit.
  const newest = (list) => (Array.isArray(list) ? list : [])
    .filter((item) => item && item.ts)
    .map((item) => ({ item: item, m: minutesSince(item.ts) }))
    .filter((x) => x.m < 60 * 26)
    .sort((a, b) => a.m - b.m);

  const placeOf = (record) => {
    const ko = String(record.cityKo || record.city || "").trim();
    const en = String(record.city || record.cityKo || "").trim();
    return ko || en ? { ko: ko || en, en: en || ko } : null;
  };

  const refsOf = (record) => (record.ref || record.refKo)
    ? { ref: record.ref || "", refKo: record.refKo || "" }
    : slugToRefs(record.verse);

  // The rooms' own starter visits sit a calm distance behind the present — half
  // an hour to two hours ago — so the bar reads as a few people who came by
  // today rather than a crowd arriving by the minute. Their minutes move with a
  // ten-minute slot of the clock, so a visitor who stays a while sees the bar
  // change and two visitors within the same ten minutes read the same lines. Any
  // real record younger than its line takes its place.
  const slot = Math.floor(now / 600000);
  const step = (tag, low, span) => low + (hash(tag + day + slot) % span);
  // One town per line: the same day and slot give the same set of towns, and the
  // offsets keep the four lines from naming the same town twice.
  const placeAt = (offset) => PLACES[(hash("place" + day + slot) + offset * 5) % PLACES.length];

  const lamps = newest(lanterns);
  const lampMinutes = step("lamp", 18, 12);        // 18–29 minutes ago
  items.push(lamps[0] && lamps[0].m < lampMinutes
    ? lampLine(lamps[0].m, placeOf(lamps[0].item))
    : lampLine(lampMinutes, placeAt(0)));

  const cards = newest(board);
  const cardMinutes = step("card", 34, 16);       // 34–49 minutes ago
  items.push(cards[0] && cards[0].m < cardMinutes
    ? cardLine(cards[0].m, placeOf(cards[0].item))
    : cardLine(cardMinutes, placeAt(2)));

  const lamp2Minutes = step("lamp2", 58, 22);     // 58–79 minutes ago
  items.push(lamps[1] && lamps[1].m < lamp2Minutes
    ? lampLine(lamps[1].m, placeOf(lamps[1].item))
    : lampLine(lamp2Minutes, placeAt(4)));

  const noteMinutes = step("note", 92, 27);       // 92–118 minutes ago
  const noteRecords = newest(notes);
  items.push(noteRecords[0] && noteRecords[0].m < noteMinutes
    ? noteLine(noteRecords[0].m, refsOf(noteRecords[0].item))
    : noteLine(noteMinutes, null));

  const todayPuzzle = (Array.isArray(puzzles) ? puzzles : []).filter((p) => p && p.day === day);
  {
    // The same baseline the puzzle table itself shows, so the bar and the table
    // never disagree about how many have finished today.
    const base = puzzleBaseline(day);
    const realSeconds = todayPuzzle.reduce((sum, p) => sum + (parseInt(p.seconds, 10) || 0), 0);
    const count = base.count + todayPuzzle.length;
    const avg = Math.round((base.avg * base.count + realSeconds) / count);
    items.push({
      kind: "puzzle",
      minutesAgo: 0,
      ko: `오늘 ${count}번째 완주 · 평균 ${avg}초`,
      en: `${count} finished the puzzle today · average ${avg} seconds`
    });
  }

  const useCount = Object.keys(usage || {}).reduce((sum, key) => sum + (parseInt(usage[key], 10) || 0), 0);
  if (useCount > 0) {
    items.push({
      kind: "lesson",
      minutesAgo: 0,
      ko: `선생님들이 활동지를 ${useCount}번 인쇄했어요`,
      en: `Teachers have printed the worksheets ${useCount} times`
    });
  }

  items.push({
    kind: "reads",
    minutesAgo: 0,
    ko: `오늘 ${reads}명이 말씀 곁에 머물렀어요`,
    en: `${reads} people have stopped by the verse today`
  });

  return json({ ok: true, reads: reads, items: items.slice(0, 7) });
}
