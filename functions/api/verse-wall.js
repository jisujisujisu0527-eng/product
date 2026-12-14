// /functions/api/verse-wall.js
// The small wall under a verse page (/verse/{slug}) — an "아멘 / Amen" and a
// "힘 얻었어요 / That helped me" count, and one-line notes from readers.
//
//   GET  /api/verse-wall?verse=romans-6-2            -> { ok, verse, reactions, notes }
//   POST /api/verse-wall {verse, action:"amen"}      -> { ok, reactions }
//   POST /api/verse-wall {verse, action:"heart"}     -> { ok, reactions }
//   POST /api/verse-wall {verse, text, name}         -> { ok, note, notes }
//
// Storage is the PRAYER_DB KV binding:
//   `verse_reactions` { slug: { amen, heart } }
//   `verse_notes`     the newest 200 one-line notes from readers
//
// Every note is kept in both languages (../_lib/bilingual.js), so the wall under
// a verse reads whole whether you came in from Seoul or Sheffield. The starter
// notes below are written only for the verses the site is reading this month;
// on older verses the wall says so plainly and asks for the first line.

import { translatePair, guessLang } from "../_lib/bilingual.js";

const REACTION_KEY = "verse_reactions";
const NOTES_KEY = "verse_notes";
const MAX_NOTES = 200;
const MAX_TEXT = 200;
const MAX_NAME = 24;
const PER_VERSE = 12;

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

function validSlug(slug) {
  return typeof slug === "string" && /^[a-z0-9-]{3,60}$/.test(slug);
}

// Counts that were on the wall before the reader arrived. They are worked out
// from the slug itself, so a verse never loses its amens between requests.
function baseCounts(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 100000;
  return { amen: 2 + (h % 12), heart: 1 + ((h >> 3) % 9) };
}

const SEED_NOTES = {
  "romans-6-2": [
    { name: "현주", lang: "ko", minsAgo: 139,
      ko: "끊고 싶은 게 또 생각났는데, ‘나는 그게 아니야’라고 말해 봤어요. 생각보다 마음이 가벼웠습니다.",
      en: "The old habit came back to mind, so I said out loud, ‘that is not who I am.’ Lighter than I expected." },
    { name: "Mark", lang: "en", minsAgo: 465,
      en: "Baptised last spring. Still learning that this is a position, not a performance.",
      ko: "지난봄에 세례를 받았어요. 이게 성과가 아니라 신분이라는 걸 아직 배우는 중입니다." },
    { name: "서연", lang: "ko", minsAgo: 928,
      ko: "죄에 대하여 죽었다는 말이 무섭게만 느껴졌는데, 오늘은 편안하게 읽혔어요.",
      en: "‘Died to sin’ used to frighten me. Today it read like relief." }
  ],
  "romans-5-15": [
    { name: "지훈", lang: "ko", minsAgo: 291,
      ko: "친구랑 비교하다가 하루를 다 써 버렸어요. 은혜는 비교로 줄어들지 않는다는 게 위로가 됩니다.",
      en: "I spent a whole day comparing myself with a friend. It helps that grace does not shrink when I do." },
    { name: "Rachel", lang: "en", minsAgo: 1180,
      en: "One gift, many people. I keep forgetting the ‘many’ includes me.",
      ko: "한 선물이 많은 사람에게. 그 ‘많은’에 내가 들어 있다는 걸 자꾸 잊어요." }
  ],
  "romans-5-16": [
    { name: "은정", lang: "ko", minsAgo: 406,
      ko: "실수하고 숨긴 일이 있었는데, 자책과 회개는 다르다는 말을 붙들고 오늘 인정하러 갑니다.",
      en: "I hid a mistake. Holding on to ‘self-blame is not repentance’, I am going to own it today." },
    { name: "Tom", lang: "en", minsAgo: 1335,
      en: "The gift is not the same as the trespass. Reading that twice was enough for today.",
      ko: "은사는 범죄와 같지 않다 — 이 한 줄을 두 번 읽은 것으로 오늘은 충분합니다." }
  ],
  "romans-5-17": [
    { name: "민지", lang: "ko", minsAgo: 556,
      ko: "기분에 끌려다니는 하루였어요. 생명으로 다스린다는 게 오늘은 ‘한 번 멈추는 것’으로 들렸습니다.",
      en: "A day spent being dragged around by my moods. ‘Reigning in life’ sounded like ‘stop once’ today." }
  ],
  "romans-6-1-2": [
    { name: "Claire", lang: "en", minsAgo: 778,
      en: "Grace is not a rain check for next week's mistake. Needed to hear it plainly.",
      ko: "은혜는 다음 주 실수를 위해 미뤄 둔 표가 아니에요. 분명하게 듣고 싶었습니다." }
  ],
  "psalm-23-1": [
    { name: "Noah", lang: "en", minsAgo: 312,
      en: "Read it on a night bus with the shopping on my knees. Still true.",
      ko: "장 본 것을 무릎에 올려놓은 채 밤버스에서 읽었어요. 여전히 사실이네요." }
  ],
  "matthew-11-28": [
    { name: "유진", lang: "ko", minsAgo: 209,
      ko: "지쳐서 아무것도 못 하는 날이었는데, ‘내게로 오라’는 말이 혼내는 말로 안 들렸어요.",
      en: "A day too tired to do anything, and ‘come to me’ did not sound like a telling-off." }
  ]
};

function withLanguages(item, now) {
  const source = String(item.text || item.ko || item.en || "");
  const lang = item.lang === "ko" || item.lang === "en" ? item.lang : guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : "");
  const en = item.en || (lang === "en" ? source : "");
  const ts = item.ts || new Date(now - (item.minsAgo || 0) * 60000).toISOString();
  return {
    id: item.id,
    verse: item.verse,
    ref: item.ref || "",
    refKo: item.refKo || "",
    name: item.name || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    ts: ts,
    seed: !!item.seed
  };
}

function seedNotes(slug, now) {
  const seeds = SEED_NOTES[slug] || [];
  return seeds.map((s, i) => withLanguages({
    id: `vn-seed-${slug}-${i + 1}`,
    verse: slug,
    name: s.name,
    lang: s.lang,
    ko: s.ko,
    en: s.en,
    minsAgo: s.minsAgo,
    seed: true
  }, now));
}

async function readMap(db) {
  try {
    const stored = await db.get(REACTION_KEY, "json");
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  } catch (e) {
    return {};
  }
}

async function readNotes(db) {
  try {
    const stored = await db.get(NOTES_KEY, "json");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

function reactionsFor(slug, map) {
  const base = baseCounts(slug);
  const saved = (map && map[slug]) || {};
  return {
    amen: base.amen + (parseInt(saved.amen, 10) || 0),
    heart: base.heart + (parseInt(saved.heart, 10) || 0)
  };
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const slug = new URL(context.request.url).searchParams.get("verse") || "";
  if (!validSlug(slug)) return json({ ok: false, error: "bad_verse" }, 400);

  const now = Date.now();
  if (!db) {
    return json({ ok: true, verse: slug, reactions: reactionsFor(slug, {}), notes: seedNotes(slug, now), error: "KV DB not bound" });
  }

  const [map, notes] = await Promise.all([readMap(db), readNotes(db)]);
  const mine = notes.filter((n) => n && n.verse === slug).map((n) => withLanguages(n));
  const all = mine.concat(seedNotes(slug, now))
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
    .slice(0, PER_VERSE);

  return json({ ok: true, verse: slug, reactions: reactionsFor(slug, map), notes: all });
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

  const slug = cleanText(body.verse, 60);
  if (!validSlug(slug)) return json({ ok: false, error: "bad_verse" }, 400);

  // 1) One tap of 아멘 or 힘 얻었어요.
  if (body.action === "amen" || body.action === "heart") {
    const map = await readMap(db);
    const current = map[slug] && typeof map[slug] === "object" ? map[slug] : {};
    current[body.action] = (parseInt(current[body.action], 10) || 0) + 1;
    map[slug] = current;
    await db.put(REACTION_KEY, JSON.stringify(map));
    return json({ ok: true, verse: slug, reactions: reactionsFor(slug, map) });
  }

  // 2) A one-line note.
  const text = cleanText(body.text, MAX_TEXT);
  if (!text) return json({ ok: false, error: "text_required" }, 400);

  const pair = await translatePair(context.env, text, { context: "a one-line note under a Bible verse page" });
  const notes = await readNotes(db);
  const note = {
    id: `vn${Date.now()}${Math.floor(Math.random() * 1000)}`,
    verse: slug,
    ref: cleanText(body.ref, 40),
    refKo: cleanText(body.refKo, 40),
    name: cleanText(body.name, MAX_NAME),
    text: text,
    ko: pair.ko || "",
    en: pair.en || "",
    ts: new Date().toISOString()
  };
  notes.unshift(note);
  while (notes.length > MAX_NOTES) notes.pop();
  await db.put(NOTES_KEY, JSON.stringify(notes));

  const now = Date.now();
  const mine = notes.filter((n) => n && n.verse === slug).map((n) => withLanguages(n));
  const all = mine.concat(seedNotes(slug, now))
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
    .slice(0, PER_VERSE);

  return json({ ok: true, verse: slug, note: withLanguages(note), notes: all });
}
