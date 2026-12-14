// /functions/api/stats.js
// Pure measured numbers only — what visitors actually did, with none of the
// baselines and starter records the public pages show so they do not open empty.
//
//   GET /api/stats -> { ok, today, reads, prayer, lanterns, postcards,
//                       puzzle, verseNotes, lessons, comments }
//
// Two rules matter here:
//   1. Nothing in this file adds a baseline. /api/now, /api/prayer, /api/puzzle,
//      /api/verse-wall and /api/lessons each work out a "people already here"
//      number from the date and the hour; those are left out, and only the KV
//      counters written by real taps are counted.
//   2. Reading this endpoint is not a visit. It never bumps `reads:{day}` — only
//      /api/now does that, once per real page load.
//
// Counters live in the PRAYER_DB KV binding the rest of the site already uses.

const KEY_READS = "reads:";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

// Korean time, the way every other function on the site counts a day.
function kstParts(offsetDays) {
  const d = new Date(Date.now() + 9 * 3600000 - (offsetDays || 0) * 86400000);
  const p = (n) => String(n).padStart(2, "0");
  return {
    year: `${d.getUTCFullYear()}`,
    day: `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`,
    dotted: `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())}`
  };
}

async function readJson(db, key, fallback) {
  try {
    const stored = await db.get(key, "json");
    return stored == null ? fallback : stored;
  } catch (e) {
    return fallback;
  }
}

async function readNumber(db, key) {
  try {
    const raw = await db.get(key);
    return parseInt(raw, 10) || 0;
  } catch (e) {
    return 0;
  }
}

function sumValues(map) {
  if (!map || typeof map !== "object" || Array.isArray(map)) return 0;
  return Object.keys(map).reduce((sum, key) => sum + (parseInt(map[key], 10) || 0), 0);
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const today = kstParts(0);

  if (!db) {
    return json({
      ok: false,
      error: "KV DB not bound",
      today: today.day,
      reads: { today: 0, last7days: [] },
      prayer: { todayClicks: 0, yearlyClicks: 0, realRequests: 0 },
      lanterns: { realPosts: 0, realAmens: 0, seedLampClicks: 0 },
      postcards: { realBoard: 0 },
      puzzle: { todayReal: 0, totalBoard: 0 },
      verseNotes: { realNotes: 0, realReactions: 0 },
      lessons: { realPrints: 0, realReviews: 0 },
      comments: { realComments: 0 }
    });
  }

  // The last seven Korean days, oldest first, so a small bar chart reads left to right.
  const days = [];
  for (let i = 6; i >= 0; i--) days.push(kstParts(i).day);

  const [
    readCounts,
    prayerDaily,
    prayerYearly,
    prayerRequests,
    lanterns,
    amenMap,
    postcardBoard,
    puzzleBoard,
    verseNotes,
    reactions,
    lessonUsage,
    lessonReviews,
    siteComments
  ] = await Promise.all([
    Promise.all(days.map((day) => readNumber(db, KEY_READS + day))),
    readNumber(db, `daily_${today.dotted}`),
    readNumber(db, `yearly_${today.year}`),
    readJson(db, "prayer_requests", []),
    readJson(db, "lanterns", []),
    readJson(db, "lantern_amens", {}),
    readJson(db, "postcards_board", []),
    readJson(db, "puzzle_board", []),
    readJson(db, "verse_notes", []),
    readJson(db, "verse_reactions", {}),
    readJson(db, "lessons_usage", {}),
    readJson(db, "lesson_reviews", []),
    readJson(db, "site_comments", [])
  ]);

  const lanternList = Array.isArray(lanterns) ? lanterns : [];
  const puzzleList = Array.isArray(puzzleBoard) ? puzzleBoard : [];

  return json({
    ok: true,
    today: today.day,
    // Page loads that called /api/now today, straight from the counter.
    reads: {
      today: readCounts[readCounts.length - 1] || 0,
      last7days: days.map((day, i) => ({ date: day, count: readCounts[i] || 0 }))
    },
    // Prayer chain taps (the home-page button and every "함께 기도했어요"),
    // and the prayer wall's own records.
    prayer: {
      todayClicks: prayerDaily,
      yearlyClicks: prayerYearly,
      realRequests: Array.isArray(prayerRequests) ? prayerRequests.length : 0
    },
    // Lamps left by visitors and the amens they gave each other. `seedLampClicks`
    // is kept apart: those are real taps, but on the 18 starter lamps.
    lanterns: {
      realPosts: lanternList.length,
      realAmens: lanternList.reduce((sum, item) => sum + (parseInt(item && item.amens, 10) || 0), 0),
      seedLampClicks: sumValues(amenMap)
    },
    postcards: {
      realBoard: Array.isArray(postcardBoard) ? postcardBoard.length : 0
    },
    puzzle: {
      todayReal: puzzleList.filter((item) => item && item.day === today.day).length,
      totalBoard: puzzleList.length
    },
    verseNotes: {
      realNotes: Array.isArray(verseNotes) ? verseNotes.length : 0,
      realReactions: sumValues(reactions)
    },
    lessons: {
      realPrints: sumValues(lessonUsage),
      realReviews: Array.isArray(lessonReviews) ? lessonReviews.length : 0
    },
    comments: {
      realComments: Array.isArray(siteComments) ? siteComments.length : 0
    }
  });
}
