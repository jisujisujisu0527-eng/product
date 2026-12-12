// /functions/api/postcards.js
// The UK Word Post Office (/postcards) — a visitor picks one of the painted
// postcards, a verse, and writes one line to someone. The service stores that
// short note and hands back a small id, so the link they send is only
// https://dailybible.uk/postcards?id=abcd2345. The person who opens it sees the
// envelope come open and the postcard inside.
//
//   GET  /api/postcards?id=abcd2345                       -> { ok, postcard }
//   POST /api/postcards {card, ref, msg, to, from}        -> { ok, id, url }
//
// Storage is the PRAYER_DB KV binding that already backs /api/prayer,
// /api/comments and /api/lanterns:
//   `postcard:{id}`  one JSON record per postcard.
//
// A postcard holds nothing but what the sender typed, so it carries no account,
// no address and no email. The text is stripped of markup here as well as being
// written to the page with textContent.

const MAX_MSG = 240;
const MAX_NAME = 30;
const MAX_REF = 40;
const KEY = (id) => `postcard:${id}`;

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

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const id = new URL(context.request.url).searchParams.get("id") || "";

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

  return json({
    ok: true,
    postcard: {
      id: id,
      card: record.card,
      ref: record.ref,
      msg: record.msg,
      to: record.to || "",
      from: record.from || "",
      ts: record.ts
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

  if (CARDS.indexOf(card) === -1) {
    return json({ error: "card_required" }, 400);
  }
  if (!msg) {
    return json({ error: "msg_required" }, 400);
  }

  const record = {
    card: card,
    ref: ref,
    msg: msg,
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
    return json({ ok: true, id: id, url: `https://dailybible.uk/postcards?id=${id}` });
  }

  return json({ error: "id_failed" }, 500);
}
