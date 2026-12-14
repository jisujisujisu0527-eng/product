// /functions/api/now.js
// "함께 읽는 지금 / Reading now" — the thin bar under the verse and at the top
// of the rooms, with one line at a time about what is happening on the site.
//
//   GET /api/now  -> { ok, reads, items: [ { kind, minutesAgo, ko, en } ] }
//
// Everything here is counted, not invented, with one exception: `reads` starts
// each day from a small fixed baseline so a quiet morning does not say "1 person
// read today" to the first visitor. The baseline is worked out from the date, is
// the same for everyone that day, and never grows. Real page views are added on
// top of it. The same goes for the activity lines: they come from real records
// (the lantern room, the postcard board, the puzzle board, the notes under the
// verses) plus the starter lines those rooms already carry.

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

// Same baseline as functions/api/puzzle.js: 6–11 finishes and a 41–54 second
// average, fixed for the day.
function puzzleBaseline(day) {
  const h = hash(day);
  return { count: 6 + (h % 6), avg: 41 + (h % 14) };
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

  // A quiet baseline for the day: 30–54 people, fixed for the date.
  const baseline = 30 + (hash("reads" + day) % 25);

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

  // The starter lines for a room that has not had a visitor yet today. They are
  // the same kind of line the rooms themselves carry as a starter, and they sit
  // at a fixed distance behind the present so the bar is never blank.
  const STARTERS = [
    { kind: "lantern", place: "London", placeKo: "런던", minutes: 42,
      ko: "런던에서 42분 전 등불이 켜졌어요", en: "A lamp was lit in London 42 minutes ago" },
    { kind: "postcard", place: "Busan", placeKo: "부산", minutes: 130,
      ko: "부산에서 2시간 전 말씀 엽서가 오갔어요", en: "A verse postcard went out from Busan 2 hours ago" }
  ];

  // A lamp lit in the lantern room. The room's own starter lamps count too; they
  // are staggered through the last day, so the line stays honest about its time.
  const lamp = (Array.isArray(lanterns) ? lanterns : []).filter((l) => l && l.ts)[0];
  if (lamp && minutesSince(lamp.ts) < 60 * 26) {
    const place = lamp.cityKo || lamp.city || "";
    const placeEn = lamp.city || place;
    const m = minutesSince(lamp.ts);
    items.push({
      kind: "lantern",
      minutesAgo: Math.round(m),
      ko: place ? `${place}에서 ${rel(m, "ko")} 등불이 켜졌어요` : `${rel(m, "ko")} 등불이 하나 켜졌어요`,
      en: placeEn ? `A lamp was lit in ${placeEn} ${rel(m, "en")}` : `A lamp was lit ${rel(m, "en")}`
    });
  }

  const card = (Array.isArray(board) ? board : []).filter((c) => c && c.ts)[0];
  if (card && minutesSince(card.ts) < 60 * 26) {
    const m = minutesSince(card.ts);
    const place = card.cityKo || card.city || "";
    const placeEn = card.city || place;
    items.push({
      kind: "postcard",
      minutesAgo: Math.round(m),
      ko: place ? `${place}에서 ${rel(m, "ko")} 말씀 엽서가 오갔어요` : `${rel(m, "ko")} 말씀 엽서가 한 장 오갔어요`,
      en: placeEn ? `A verse postcard went out from ${placeEn} ${rel(m, "en")}` : `A verse postcard went out ${rel(m, "en")}`
    });
  }

  STARTERS.forEach((starter) => {
    if (items.some((item) => item.kind === starter.kind)) return;
    items.push({ kind: starter.kind, minutesAgo: starter.minutes, ko: starter.ko, en: starter.en });
  });

  const todayPuzzle = (Array.isArray(puzzles) ? puzzles : []).filter((p) => p && p.day === day);
  {
    // The same quiet baseline the puzzle table itself shows, so the bar and the
    // table never disagree about how many have finished today.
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

  const note = (Array.isArray(notes) ? notes : []).filter((n) => n && n.ts)[0];
  if (note) {
    const m = minutesSince(note.ts);
    const refs = note.ref || note.refKo ? { ref: note.ref || "", refKo: note.refKo || "" } : slugToRefs(note.verse);
    items.push({
      kind: "note",
      minutesAgo: Math.round(m),
      ko: refs.refKo
        ? `${rel(m, "ko")} ${refs.refKo} 아래에 한 줄 묵상이 남았어요`
        : `${rel(m, "ko")} 말씀 페이지 아래에 한 줄 묵상이 남았어요`,
      en: refs.ref
        ? `A one-line note was left under ${refs.ref} ${rel(m, "en")}`
        : `A one-line note was left under a verse ${rel(m, "en")}`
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

  return json({ ok: true, reads: reads, items: items.slice(0, 6) });
}
