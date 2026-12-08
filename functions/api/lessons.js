// /functions/api/lessons.js
// The Sunday School lesson hub — /sunday-school
//
// GET  /api/lessons                -> { community: [...], likes: {...}, stats: {...} }
// POST /api/lessons {action:"like", id}          -> add one "Our church used this"
// POST /api/lessons {title, audience, passage, body, author, church, consent}
//                                  -> a teacher adds their own free lesson
//
// Everything lives in the PRAYER_DB KV binding that already backs /api/prayer
// and /api/comments, so no new binding is needed. The three starter lessons are
// static and live in sunday-school-data.js on the page; this endpoint stores the
// lessons other churches share, plus a count of how many churches used each one
// (starter lesson or shared lesson alike).

const LIST_KEY = "lessons_list";
const LIKE_KEY = "lessons_likes";
const MAX_LESSONS = 120;          // the hub keeps the newest 120 shared lessons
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

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  if (!db) {
    return json({ community: [], likes: {}, stats: { shared: 0, used: 0, churches: 0 }, error: "KV DB not bound" });
  }

  const [community, likes] = await Promise.all([readList(db), readLikes(db)]);
  const used = Object.keys(likes).reduce((sum, key) => sum + (parseInt(likes[key], 10) || 0), 0);
  const churches = community.filter((item) => item && item.church).length;

  return json({
    community: community,
    likes: likes,
    stats: { shared: community.length, used: used, churches: churches }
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
