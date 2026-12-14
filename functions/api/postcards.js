// /functions/api/postcards.js
// The UK Word Post Office (/postcards) — a visitor picks one of the painted
// postcards, a verse, and writes one line to someone. The service stores that
// short note and hands back a small id, so the link they send is only
// https://dailybible.uk/postcards?id=abcd2345. The person who opens it sees the
// envelope come open and the postcard inside.
//
//   GET  /api/postcards?id=abcd2345                       -> { ok, postcard }
//   GET  /api/postcards?board=1                            -> { ok, board: [...] }
//   POST /api/postcards {card, ref, msg, to, from, share}  -> { ok, id, url }
//
// Storage is the PRAYER_DB KV binding that already backs /api/prayer,
// /api/comments and /api/lanterns:
//   `postcard:{id}`     one JSON record per postcard.
//   `postcards_board`   the newest 60 postcards whose sender chose to pin them
//                       to the public board on /postcards.
//
// A postcard holds nothing but what the sender typed, so it carries no account,
// no address and no email. The text is stripped of markup here as well as being
// written to the page with textContent.
//
// Every note is kept in both languages (see ../_lib/bilingual.js), so a line
// written in Seoul is read in English by the friend who opens it, and a line
// written in Leeds can be read in Korean.

import { translatePair, guessLang } from "../_lib/bilingual.js";

const MAX_MSG = 240;
const MAX_NAME = 30;
const MAX_REF = 40;
const MAX_BOARD = 60;
const KEY = (id) => `postcard:${id}`;
const BOARD_KEY = "postcards_board";

// The four cards that ship with /postcards (see postcards-data.js). Only these
// ids are stored, so a link can never point at an arbitrary picture.
const CARDS = ["london-rain", "thames-lanterns", "bench-light", "sunset-window"];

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

// Crockford-style alphabet: no 0/o/1/l/i, so a link read off a screen and typed
// by hand still works.
const ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";

function makeId() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out;
}

function validId(id) {
  return typeof id === "string" && /^[23456789abcdefghjkmnpqrstuvwxyz]{6,12}$/.test(id);
}

// The cards already on the board when the post office opens. Their times are
// offsets turned into real stamps on every request, so the board always looks
// like this week rather than a museum.
const BOARD_SEEDS = [
  { id: "board-seed-01", card: "london-rain", from: "Hannah", lang: "en", city: "London", cityKo: "런던", minsAgo: 108,
    en: "The rain stopped for ten minutes and I thought of you. Whatever today holds, this is still true.",
    ko: "비가 십 분쯤 그쳤고, 그때 네 생각이 났어. 오늘이 어떻든 이 말씀은 그대로야." },
  { id: "board-seed-02", card: "sunset-window", from: "지은", lang: "ko", city: "Seoul", cityKo: "서울", minsAgo: 214,
    ko: "오늘 하루도 버텼다. 창밖 노을이 예뻐서 네게 보내고 싶었어.",
    en: "You got through today. The sunset outside the window was lovely, and I wanted you to see it." },
  { id: "board-seed-03", card: "thames-lanterns", from: "Tom", lang: "en", city: "Manchester", cityKo: "맨체스터", minsAgo: 327,
    en: "For the week you are having: you are not being graded on it.",
    ko: "힘든 한 주를 보내는 너에게 — 이번 주는 채점받는 게 아니야." },
  { id: "board-seed-04", card: "bench-light", from: "현주", lang: "ko", city: "Busan", cityKo: "부산", minsAgo: 515,
    ko: "앉아서 잠깐 쉬어도 괜찮아요. 여기 작은 등불 하나 켜 두고 갑니다.",
    en: "It is all right to sit down and rest a while. I am leaving one small lamp lit here." },
  { id: "board-seed-05", card: "london-rain", from: "Amy", lang: "en", city: "Edinburgh", cityKo: "에든버러", minsAgo: 878,
    en: "First winter in this flat. Found a church that leaves the door open. Thought of you.",
    ko: "이 집에서 맞는 첫 겨울이에요. 문을 열어 두는 교회를 찾았어요. 네 생각이 났습니다." },
  { id: "board-seed-06", card: "sunset-window", from: "Claire", lang: "en", city: "Cardiff", cityKo: "카디프", minsAgo: 1335,
    en: "Small thanks for an ordinary day — tea, a text from Mum, nothing on fire.",
    ko: "평범한 하루에 대한 작은 감사 — 차 한 잔, 엄마의 문자, 아무 일도 일어나지 않은 것." }
];

function withLanguages(item, now) {
  const source = String(item.msg || item.text || "");
  const lang = item.lang === "ko" || item.lang === "en" ? item.lang : guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : "");
  const en = item.en || (lang === "en" ? source : "");
  const ts = item.ts || (now ? new Date(now - (item.minsAgo || 0) * 60000).toISOString() : new Date().toISOString());
  return {
    id: item.id,
    card: item.card,
    ref: item.ref || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    from: item.from || "",
    to: item.to || "",
    city: item.city || "",
    cityKo: item.cityKo || "",
    ts: ts,
    seed: !!item.seed
  };
}

function seedBoard(now) {
  return BOARD_SEEDS.map((s) => withLanguages(Object.assign({ seed: true }, s), now));
}

async function readBoard(db) {
  try {
    const saved = await db.get(BOARD_KEY, "json");
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const params = new URL(context.request.url).searchParams;
  const now = Date.now();

  // The public board of encouraging cards.
  if (params.get("board")) {
    if (!db) return json({ ok: true, board: seedBoard(now), error: "KV DB not bound" });
    const saved = await readBoard(db);
    const all = saved.map((item) => withLanguages(item)).concat(seedBoard(now))
      .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
      .slice(0, MAX_BOARD);
    return json({ ok: true, board: all, total: all.length });
  }

  const id = params.get("id") || "";
  if (!validId(id)) {
    return json({ error: "bad_id" }, 400);
  }
  if (!db) {
    return json({ error: "KV DB not bound" }, 500);
  }

  let record = null;
  try {
    record = await db.get(KEY(id), "json");
  } catch (e) {
    record = null;
  }
  if (!record) {
    return json({ error: "not_found" }, 404);
  }

  const postcard = withLanguages(Object.assign({ id: id }, record));
  return json({
    ok: true,
    postcard: {
      id: postcard.id,
      card: postcard.card,
      ref: postcard.ref,
      msg: postcard.text,
      ko: postcard.ko,
      en: postcard.en,
      lang: postcard.lang,
      to: postcard.to,
      from: postcard.from,
      ts: postcard.ts
    }
  });
}

export async function onRequestPost(context) {
  const db = context.env.PRAYER_DB;

  if (!db) {
    return json({ error: "KV DB not bound" }, 500);
  }

  let body = {};
  try {
    const raw = await context.request.text();
    if (raw) body = JSON.parse(raw);
  } catch (e) {
    body = {};
  }
  if (!body || typeof body !== "object") body = {};

  const card = cleanText(body.card, 24);
  const ref = cleanText(body.ref, MAX_REF);
  const msg = cleanText(body.msg, MAX_MSG);
  const to = cleanText(body.to, MAX_NAME);
  const from = cleanText(body.from, MAX_NAME);
  const share = body.share === true;

  if (CARDS.indexOf(card) === -1) {
    return json({ error: "card_required" }, 400);
  }
  if (!msg) {
    return json({ error: "msg_required" }, 400);
  }

  // The card is addressed first; the translation follows and never blocks it.
  const pair = await translatePair(context.env, msg, { context: "one line written on a verse postcard to a friend" });

  const record = {
    card: card,
    ref: ref,
    msg: msg,
    ko: pair.ko || "",
    en: pair.en || "",
    to: to,
    from: from,
    ts: new Date().toISOString()
  };

  // A collision is vanishingly unlikely, but a taken id would overwrite someone
  // else's postcard, so try a few before giving up.
  for (let attempt = 0; attempt < 5; attempt++) {
    const id = makeId();
    const taken = await db.get(KEY(id));
    if (taken) continue;
    await db.put(KEY(id), JSON.stringify(record));

    if (share) {
      const board = await readBoard(db);
      board.unshift({
        id: id,
        card: card,
        msg: msg,
        ko: pair.ko || "",
        en: pair.en || "",
        from: from,
        ts: record.ts
      });
      while (board.length > MAX_BOARD) board.pop();
      await db.put(BOARD_KEY, JSON.stringify(board));
    }

    return json({ ok: true, id: id, url: `https://dailybible.uk/postcards?id=${id}`, shared: share });
  }

  return json({ error: "id_failed" }, 500);
}
