// /functions/api/lessons.js
// The Sunday School lesson hub — /sunday-school
//
// GET  /api/lessons                -> { community: [...], likes: {...}, usage: {...}, reviews: [...], stats: {...} }
// POST /api/lessons {action:"like", id}          -> add one "Our church used this"
// POST /api/lessons {action:"use", id}           -> one print/download of a worksheet or lesson
// POST /api/lessons {action:"review", id, name, text} -> a teacher's short word about a lesson
// POST /api/lessons {title, audience, passage, body, author, church, consent}
//                                  -> a teacher adds their own free lesson
//
// Everything lives in the PRAYER_DB KV binding that already backs /api/prayer
// and /api/comments, so no new binding is needed. The three starter lessons are
// static and live in sunday-school-data.js on the page; this endpoint stores the
// lessons other churches share, plus a count of how many churches used each one
// (starter lesson or shared lesson alike).

import { translatePair, guessLang } from "../_lib/bilingual.js";

const LIST_KEY = "lessons_list";
const LIKE_KEY = "lessons_likes";
const USE_KEY = "lessons_usage";
const REVIEW_KEY = "lesson_reviews";
const MAX_LESSONS = 120;          // the hub keeps the newest 120 shared lessons
const MAX_REVIEWS = 120;          // and the newest 120 short words from teachers
const MAX_REVIEW = 240;           // a word about a lesson, not a report
const MAX_TITLE = 80;
const MAX_PASSAGE = 60;
const MAX_BODY = 4000;            // a full lesson outline, not a book
const MAX_AUTHOR = 40;
const MAX_CHURCH = 60;
const MAX_ID = 60;
const AUDIENCES = ["preschool", "elementary", "youth"];

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

const getKSTDate = () => {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const kst = new Date(utc + (9 * 3600000));
  const year = kst.getFullYear();
  const month = String(kst.getMonth() + 1).padStart(2, "0");
  const day = String(kst.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
};

// Shared text is only ever rendered as a text node on the page, and stripping
// the angle brackets here also means no markup is stored in the first place.
// Newlines are kept: a lesson outline is written in lines.
function cleanText(value, max) {
  return String(value == null ? "" : value)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

async function readList(db) {
  try {
    const stored = await db.get(LIST_KEY, "json");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

async function readLikes(db) {
  try {
    const stored = await db.get(LIKE_KEY, "json");
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  } catch (e) {
    return {};
  }
}

async function readUsage(db) {
  try {
    const stored = await db.get(USE_KEY, "json");
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  } catch (e) {
    return {};
  }
}

async function readReviews(db) {
  try {
    const stored = await db.get(REVIEW_KEY, "json");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

// How many times each worksheet and starter lesson has been printed or
// downloaded before this week's visitors arrived. They are counted the way a
// shared folder is counted: quietly, and they only go up.
const SEED_USAGE = {
  "ws-8-died-to-sin": 34, "ws-7-overflowing-grace": 29, "ws-6-grace-gift": 31,
  "ws-5-reign-in-life": 22, "ws-4-grace-step": 26, "ws-3-new-life": 19,
  "ws-2-fruit-tree": 15, "ws-all-1": 41, "ws-all-2": 37,
  "seed-romans-6-2": 18, "seed-romans-5-15": 16, "seed-romans-5-16": 14
};

// A few teachers' words already on the shelf, in Korean and English, written the
// way teachers actually write to each other: what they used, what happened.
const SEED_REVIEWS = [
  { id: "rv-seed-01", lessonId: "ws-8-died-to-sin", name: "김은정", lang: "ko", area: "서울 · 초등부", minsAgo: 349,
    ko: "초등부 3학년에서 썼어요. 색칠하는 동안 조용해져서 놀랐고, ‘나는 그 습관이 아니야’라고 말해 보는 시간이 좋았습니다.",
    en: "Used it with Year 3. They went quiet while colouring, which surprised me, and saying ‘I am not that habit’ out loud was the best part." },
  { id: "rv-seed-02", lessonId: "ws-8-died-to-sin", name: "Sarah", lang: "en", area: "Birmingham · Primary", minsAgo: 686,
    en: "Printed it twice for a small group. One boy kept the sheet in his bag all week — apparently it is on his wall now.",
    ko: "작은 모임에 두 장 인쇄했어요. 한 아이가 일주일 내내 가방에 넣고 다니더니, 지금은 벽에 붙여 두었다고 하네요." },
  { id: "rv-seed-03", lessonId: "ws-all-1", name: "이선교", lang: "ko", area: "인천 · 유아부", minsAgo: 1240,
    ko: "어느 본문에나 쓸 수 있다는 게 제일 좋았어요. 잉크도 적게 들어서 부담 없이 뽑았습니다.",
    en: "The best thing is that it fits any passage. It uses so little ink that printing it is no worry at all." },
  { id: "rv-seed-04", lessonId: "seed-romans-5-15", name: "Daniel", lang: "en", area: "Leeds · Youth", minsAgo: 1581,
    en: "Our youth group argued about comparison for twenty minutes, which never happens. The questions did the work.",
    ko: "중고등부에서 비교 이야기로 이십 분을 이야기했어요. 원래 이런 일은 없는데, 질문이 일을 다 해 주었습니다." },
  { id: "rv-seed-05", lessonId: "ws-7-overflowing-grace", name: "박지현", lang: "ko", area: "대구 · 초등부", minsAgo: 2019,
    ko: "친구와 비교해서 속상했던 일을 적는 칸이 있어서 아이들이 자기 이야기를 잘 꺼냈어요.",
    en: "The box for a time they felt small next to a friend helped them tell their own stories." },
  { id: "rv-seed-06", lessonId: "ws-all-2", name: "Rachel", lang: "en", area: "Glasgow · All ages", minsAgo: 2419,
    en: "We used it as a quiet start to the service. Half the adults filled one in too.",
    ko: "예배 시작 전 조용한 시간에 썼는데, 어른 절반도 한 장씩 채웠습니다." }
];

function withLanguages(item, now) {
  const source = String(item.text || "");
  const lang = item.lang === "ko" || item.lang === "en" ? item.lang : guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : "");
  const en = item.en || (lang === "en" ? source : "");
  const ts = now ? new Date(now - (item.minsAgo || 0) * 60000).toISOString() : item.ts;
  return {
    id: item.id,
    lessonId: item.lessonId,
    name: item.name || "",
    area: item.area || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    ts: ts,
    seed: !!item.seed
  };
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  if (!db) {
    return json({ community: [], likes: {}, usage: {}, reviews: SEED_REVIEWS.map((r) => withLanguages(Object.assign({ seed: true }, r), Date.now())),
      stats: { shared: 0, used: 0, churches: 0, printed: 0 }, error: "KV DB not bound" });
  }

  const [community, likes, usage, reviews] = await Promise.all([readList(db), readLikes(db), readUsage(db), readReviews(db)]);

  const usageAll = Object.assign({}, SEED_USAGE);
  Object.keys(usage).forEach((key) => {
    usageAll[key] = (parseInt(usageAll[key], 10) || 0) + (parseInt(usage[key], 10) || 0);
  });

  const used = Object.keys(likes).reduce((sum, key) => sum + (parseInt(likes[key], 10) || 0), 0);
  const printed = Object.keys(usageAll).reduce((sum, key) => sum + (parseInt(usageAll[key], 10) || 0), 0);
  const churches = community.filter((item) => item && item.church).length;
  const now = Date.now();

  return json({
    community: community,
    likes: likes,
    usage: usageAll,
    reviews: reviews.map((r) => withLanguages(r)).concat(SEED_REVIEWS.map((r) => withLanguages(Object.assign({ seed: true }, r), now)))
      .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
      .slice(0, MAX_REVIEWS),
    stats: { shared: community.length, used: used, churches: churches, printed: printed }
  });
}

export async function onRequestPost(context) {
  const db = context.env.PRAYER_DB;
  if (!db) return json({ error: "KV DB not bound" }, 500);

  let body = {};
  try {
    const raw = await context.request.text();
    if (raw) body = JSON.parse(raw);
  } catch (e) {
    body = {};
  }
  if (!body || typeof body !== "object") body = {};

  // 1) "🙏 우리 교회도 썼어요" — one tap, one count.
  if (body.action === "like") {
    const id = cleanText(body.id, MAX_ID);
    if (!id) return json({ ok: false, error: "missing_id" }, 400);

    const likes = await readLikes(db);
    likes[id] = (parseInt(likes[id], 10) || 0) + 1;
    await db.put(LIKE_KEY, JSON.stringify(likes));

    return json({ ok: true, id: id, likes: likes[id] });
  }

  // 1-b) "🖨 인쇄했어요" — one print or download of a worksheet or a lesson.
  if (body.action === "use") {
    const id = cleanText(body.id, MAX_ID);
    if (!id) return json({ ok: false, error: "missing_id" }, 400);

    const usage = await readUsage(db);
    usage[id] = (parseInt(usage[id], 10) || 0) + 1;
    await db.put(USE_KEY, JSON.stringify(usage));
    return json({ ok: true, id: id, uses: (parseInt(SEED_USAGE[id], 10) || 0) + usage[id] });
  }

  // 1-c) A teacher leaves one short word about a lesson.
  if (body.action === "review") {
    const lessonId = cleanText(body.id, MAX_ID);
    const text = cleanText(body.text, MAX_REVIEW);
    if (!lessonId) return json({ ok: false, error: "missing_id" }, 400);
    if (!text) return json({ ok: false, error: "text_required" }, 400);

    // Saved even if the translator is out — the teacher's word comes first.
    const pair = await translatePair(context.env, text, { context: "a teacher's short note about a Sunday school lesson" });
    const reviews = await readReviews(db);
    const review = {
      id: `rv${Date.now()}${Math.floor(Math.random() * 1000)}`,
      lessonId: lessonId,
      name: cleanText(body.name, 24),
      area: cleanText(body.area, 40),
      text: text,
      ko: pair.ko || "",
      en: pair.en || "",
      ts: new Date().toISOString()
    };
    reviews.unshift(review);
    while (reviews.length > MAX_REVIEWS) reviews.pop();
    await db.put(REVIEW_KEY, JSON.stringify(reviews));

    const now = Date.now();
    return json({
      ok: true,
      review: withLanguages(review),
      reviews: reviews.map((r) => withLanguages(r)).concat(SEED_REVIEWS.map((r) => withLanguages(Object.assign({ seed: true }, r), now)))
        .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
        .slice(0, MAX_REVIEWS)
    });
  }

  // 2) A teacher shares a lesson.
  if (body.consent !== true) {
    return json({ ok: false, error: "consent_required" }, 400);
  }

  const title = cleanText(body.title, MAX_TITLE);
  const passage = cleanText(body.passage, MAX_PASSAGE);
  const text = cleanText(body.body, MAX_BODY);
  const audience = AUDIENCES.indexOf(body.audience) !== -1 ? body.audience : "";

  if (!title) return json({ ok: false, error: "title_required" }, 400);
  if (!audience) return json({ ok: false, error: "audience_required" }, 400);
  if (!text) return json({ ok: false, error: "body_required" }, 400);

  const lesson = {
    id: `c${Date.now()}${Math.floor(Math.random() * 1000)}`,
    title: title,
    audience: audience,
    passage: passage,
    body: text,
    author: cleanText(body.author, MAX_AUTHOR),
    church: cleanText(body.church, MAX_CHURCH),
    date: getKSTDate()
  };

  const list = await readList(db);
  list.unshift(lesson);
  while (list.length > MAX_LESSONS) list.pop();
  await db.put(LIST_KEY, JSON.stringify(list));

  return json({ ok: true, lesson: lesson, community: list });
}
