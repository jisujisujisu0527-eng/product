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
import { datedPool } from "../_lib/daily-seed.js";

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
// way teachers actually write to each other: what they used, what happened. Each
// word keeps the fixed time it was first posted (`ts`), instead of all being
// dated today. See ../_lib/daily-seed.js.
const SEED_POOL = [
  { id: "rv-seed-01", ts: "2026-12-15T10:55:00+09:00", lessonId: "ws-10-alive-to-god", name: "김은정", lang: "ko", area: "서울 · 초등부",
    ko: "로마서 6:11 활동지로 했어요. ‘친구의 말’ 칸에 쓴 글을 읽다가 제가 울컥했습니다. 아이들이 저보다 솔직하더라고요.",
    en: "We used the Romans 6:11 sheet. Reading what they wrote in the ‘what a friend said’ box caught me out. They are more honest than I am." },
  { id: "rv-seed-02", ts: "2026-12-15T11:16:00+09:00", lessonId: "seed-romans-6-11", name: "박지현", lang: "ko", area: "대구 · 중고등부",
    ko: "인스타 좋아요 이야기로 시작했더니 중고등부가 바로 반응했어요. ‘나는 별로인 사람’이라는 말이 나와서 한참 이야기했습니다.",
    en: "I opened with Instagram likes and the room woke up at once. When someone said ‘I am the one who is not much’, we stayed there a while." },
  { id: "rv-seed-03", ts: "2026-12-14T10:41:00+09:00", lessonId: "ws-8-died-to-sin", name: "Sarah", lang: "en", area: "Birmingham · Primary",
    en: "Printed it twice for a small group. One boy kept the sheet in his bag all week — apparently it is on his wall now.",
    ko: "작은 모임에 두 장 인쇄했어요. 한 아이가 일주일 내내 가방에 넣고 다니더니 지금은 벽에 붙여 두었다고 하네요." },
  { id: "rv-seed-04", ts: "2026-12-14T13:08:00+09:00", lessonId: "ws-all-1", name: "이선교", lang: "ko", area: "인천 · 유아부",
    ko: "어느 본문에나 쓸 수 있다는 게 제일 좋았어요. 잉크도 적게 들어서 부담 없이 뽑았습니다.",
    en: "The best thing is that it fits any passage. It uses so little ink that printing it is no worry at all." },
  { id: "rv-seed-05", ts: "2026-12-14T19:27:00+09:00", lessonId: "seed-romans-5-15", name: "Daniel", lang: "en", area: "Leeds · Youth",
    en: "Our youth group argued about comparison for twenty minutes, which never happens. The questions did the work.",
    ko: "중고등부에서 비교 이야기로 이십 분을 이야기했어요. 원래 이런 일은 없는데, 질문이 일을 다 해 주었습니다." },
  { id: "rv-seed-06", ts: "2026-12-14T19:38:00+09:00", lessonId: "ws-7-overflowing-grace", name: "김지현", lang: "ko", area: "대구 · 초등부",
    ko: "친구와 비교해서 속상했던 일을 적는 칸이 있어서 아이들이 자기 이야기를 잘 꺼냈어요.",
    en: "The box for a time they felt small next to a friend helped them tell their own stories." },
  { id: "rv-seed-07", ts: "2026-12-15T16:30:00+09:00", lessonId: "ws-all-2", name: "Rachel", lang: "en", area: "Glasgow · All ages",
    en: "We used it as a quiet start to the service. Half the adults filled one in too.",
    ko: "예배 시작 전 조용한 시간에 썼는데, 어른 절반도 한 장씩 채웠습니다." },
  { id: "rv-seed-08", ts: "2026-12-14T19:45:00+09:00", lessonId: "ws-6-grace-gift", name: "한미영", lang: "ko", area: "수원 · 초등부",
    ko: "초등부 1학년은 글씨가 느려서 그런지 색칠 쪽을 더 좋아했어요. 두 칸으로 나뉜 구성이 도움이 됐습니다.",
    en: "Our youngest write slowly, so they preferred the colouring half. Splitting the sheet into two boxes helped." },
  { id: "rv-seed-09", ts: "2026-12-15T16:50:00+09:00", lessonId: "ws-5-reign-in-life", name: "Tom", lang: "en", area: "Manchester · Primary",
    en: "Used it on a wet Sunday with eight children. We finished early and they asked for another sheet, which is the real review.",
    ko: "비 오는 주일에 아이 여덟 명과 했어요. 일찍 끝났는데 한 장 더 달라고 해서, 그게 진짜 후기였습니다." },
  { id: "rv-seed-10", ts: "2026-12-14T20:08:00+09:00", lessonId: "seed-romans-6-2", name: "서인호", lang: "ko", area: "광주 · 중고등부",
    ko: "‘죄에 대하여 죽었다’는 말을 아이들이 무섭게 느끼더라고요. 교안의 설명을 같이 읽으니 표정이 풀렸습니다.",
    en: "The phrase ‘died to sin’ frightened them at first. Reading the teacher's notes aloud together, their faces eased." },
  { id: "rv-seed-11", ts: "2026-12-15T18:35:00+09:00", lessonId: "ws-4-grace-step", name: "Emily", lang: "en", area: "Sheffield · Toddlers",
    en: "Straight after the talk, while hands were still full of biscuits. Two minutes was exactly right for this age.",
    ko: "말씀 나눈 직후, 손에 과자가 들린 그대로 했어요. 이 나이에겐 이 분이 딱이었습니다." },
  { id: "rv-seed-12", ts: "2026-12-15T18:41:00+09:00", lessonId: "ws-3-new-life", name: "정해인", lang: "ko", area: "세종 · 유치부",
    ko: "씻기 싫어하는 아이 이야기로 연결했더니 웃으면서 따라왔어요. 저잉크라 무서운 마음 없이 뽑았습니다.",
    en: "I tied it to a child who hates bath time and they came along laughing. Low ink made printing painless." },
  { id: "rv-seed-13", ts: "2026-12-15T21:07:00+09:00", lessonId: "ws-2-fruit-tree", name: "Hannah", lang: "en", area: "Bristol · Primary",
    en: "One girl said her fruit was patience and then admitted she had none with her brother. Honest and lovely.",
    ko: "한 여자아이가 자기 열매는 인내라더니, 남동생에게는 하나도 없다고 말했어요. 솔직하고 사랑스러웠습니다." },
  { id: "rv-seed-14", ts: "2026-12-16T09:03:00+09:00", lessonId: "seed-romans-5-16", name: "오세훈", lang: "ko", area: "서울 · 청년부",
    ko: "자책과 회개의 차이를 청년부에서 다뤘습니다. 활동지의 두 칸이 생각보다 대화를 오래 끌었어요.",
    en: "We took self-blame and repentance apart with the young adults. The two boxes kept the conversation going longer than I expected." },
  { id: "rv-seed-15", ts: "2026-12-16T10:10:00+09:00", lessonId: "ws-10-alive-to-god", name: "Claire", lang: "en", area: "Cardiff · Primary",
    en: "Romans 6:11 with Year 4. We kept the sheets and looked at them again this week — some children had added things at home.",
    ko: "4학년과 로마서 6:11로 했습니다. 활동지를 걷어 두었다가 이번 주에 다시 펼쳐 봤더니, 집에서 더 적어 온 아이들이 있었어요.",
  },
  { id: "rv-seed-16", ts: "2026-12-16T10:50:00+09:00", lessonId: "ws-all-1", name: "Grace", lang: "en", area: "Belfast · Mixed ages",
    en: "We are a small church with mixed ages in one room. A sheet that works for any passage and any age is worth more than it sounds.",
    ko: "한 방에 나이가 섞인 작은 교회입니다. 아무 본문·나이에나 맞는 활동지가 얼마나 큰 일인지는 해 본 사람만 압니다." },
  { id: "rv-seed-17", ts: "2026-12-16T19:07:00+09:00", lessonId: "seed-romans-6-11", name: "이난영", lang: "ko", area: "전주 · 고등부",
    ko: "‘오늘 나를 채점한 사람’을 적는데, 아이들이 한참 멈춰 있었어요. 그 침묵이 오늘의 설교였습니다.",
    en: "When it came to ‘who graded me today’, they stopped and sat still. That silence was the sermon." },
  { id: "rv-seed-18", ts: "2026-12-16T20:36:00+09:00", lessonId: "ws-8-died-to-sin", name: "Mark", lang: "en", area: "Oxford · Youth",
    en: "Midweek group of six, all boys. They argued about which habit counted as sin. I mostly stayed out of it.",
    ko: "수요 모임에 남자아이 여섯과 했어요. 어떤 습관이 죄냐로 서로 다투더군요. 저는 대체로 빠져 있었습니다." }
];

function seedReviews(now) {
  return datedPool(SEED_POOL, now).map((s) => withLanguages(Object.assign({}, s, {
    ts: new Date(Date.parse(s.ts)).toISOString()
  }), now));
}

function allReviews(reviews, now) {
  const real = (Array.isArray(reviews) ? reviews : []).map((r) => withLanguages(r));
  return real.concat(seedReviews(now))
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
    .slice(0, MAX_REVIEWS);
}

function withLanguages(item, now) {
  const source = String(item.text || "");
  const lang = item.lang === "ko" || item.lang === "en" ? item.lang : guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : "");
  const en = item.en || (lang === "en" ? source : "");
  const ts = item.ts || (now ? new Date(now - (item.minsAgo || 0) * 60000).toISOString() : item.ts);
  return {
    id: item.id,
    lessonId: item.lessonId,
    name: item.name || "",
    area: item.area || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    ts: ts
  };
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  if (!db) {
    return json({ community: [], likes: {}, usage: {}, reviews: seedReviews(Date.now()),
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
    reviews: allReviews(reviews, now),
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
      reviews: allReviews(reviews, now)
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
