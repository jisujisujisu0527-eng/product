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
import { datedPool } from "../_lib/daily-seed.js";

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

// The cards already on the board when the post office opens, a pool of starter
// postcards. Each one keeps the fixed time it was pinned (`ts`), so the board
// reads like this month rather than a museum; the daily update adds one or two
// new cards dated that day. See ../_lib/daily-seed.js.

const BOARD_POOL = [
  { id: "board-seed-01", ts: "2026-12-14T08:19:00+09:00", card: "london-rain", from: "Hannah", lang: "en", city: "London", cityKo: "런던",
    en: "The rain stopped for ten minutes and I thought of you. Whatever today holds, this is still true.",
    ko: "비가 십 분쯤 그쳤고, 그때 네 생각이 났어. 오늘이 어떻든 이 말씀은 그대로야." },
  { id: "board-seed-02", ts: "2026-12-14T10:12:00+09:00", card: "sunset-window", from: "지은", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "오늘 하루도 버텼다. 창밖 노을이 예뻐서 네게 보내고 싶었어.",
    en: "You got through today. The sunset outside the window was lovely, and I wanted you to see it." },
  { id: "board-seed-03", ts: "2026-12-14T18:35:00+09:00", card: "thames-lanterns", from: "Tom", lang: "en", city: "Manchester", cityKo: "맨체스터",
    en: "For the week you are having: you are not being graded on it.",
    ko: "힘든 한 주를 보내는 너에게 — 이번 주는 채점받는 게 아니야." },
  { id: "board-seed-04", ts: "2026-12-14T18:53:00+09:00", card: "bench-light", from: "현주", lang: "ko", city: "Busan", cityKo: "부산",
    ko: "앉아서 잠깐 쉬어도 괜찮아요. 여기 작은 등불 하나 켜 두고 갑니다.",
    en: "It is all right to sit down and rest a while. I am leaving one small lamp lit here." },
  { id: "board-seed-05", ts: "2026-12-14T22:02:00+09:00", card: "london-rain", from: "Amy", lang: "en", city: "Edinburgh", cityKo: "에든버러",
    en: "First winter in this flat. Found a church that leaves the door open. Thought of you.",
    ko: "이 집에서 맞는 첫 겨울이에요. 문을 열어 두는 교회를 찾았어요. 네 생각이 났습니다." },
  { id: "board-seed-06", ts: "2026-12-14T22:21:00+09:00", card: "sunset-window", from: "Claire", lang: "en", city: "Cardiff", cityKo: "카디프",
    en: "Small thanks for an ordinary day — tea, a text from Mum, nothing on fire.",
    ko: "평범한 하루에 대한 작은 감사 — 차 한 잔, 엄마의 문자, 아무 일도 일어나지 않은 것." },
  { id: "board-seed-07", ts: "2026-12-15T08:28:00+09:00", card: "thames-lanterns", from: "민서", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "비 오는 날엔 우산보다 말씀 한 줄이 낫더라고요. 오늘 그랬습니다.",
    en: "On a wet day one line of scripture does more than an umbrella. That was today." },
  { id: "board-seed-08", ts: "2026-12-15T09:48:00+09:00", card: "bench-light", from: "Daniel", lang: "en", city: "Leeds", cityKo: "리즈",
    en: "Romans 6:11 made me laugh in a good way today. ‘Count yourselves’ — arithmetic I can actually do.",
    ko: "오늘 로마서 6:11을 읽고 좀 웃었어요. ‘여길지어다’ — 이건 제가 할 수 있는 셈이네요." },
  { id: "board-seed-09", ts: "2026-12-16T08:08:00+09:00", card: "london-rain", from: "수진", lang: "ko", city: "Incheon", cityKo: "인천",
    ko: "아이 재우고 겨우 앉아서 몇 자 적습니다. 오늘도 무사해서 다행이에요.",
    en: "Just sat down after getting the little one to sleep. Glad today went by without trouble." },
  { id: "board-seed-10", ts: "2026-12-16T09:38:00+09:00", card: "sunset-window", from: "Ruth", lang: "en", city: "Bristol", cityKo: "브리스틀",
    en: "You will get through today the way you got through yesterday. Not beautifully, maybe. Through.",
    ko: "오늘도 어제처럼 지나갈 거예요. 아름답게는 아닐지 몰라도, 지나가기는 해요." },
  { id: "board-seed-11", ts: "2026-12-17T12:53:00+09:00", card: "thames-lanterns", from: "지훈", lang: "ko", city: "Busan", cityKo: "부산",
    ko: "아버지 수술이 잘 끝났습니다. 이 기쁨을 누군가에게 나누고 싶었어요.",
    en: "My father's operation went well. I wanted to give this gladness to somebody." },
  { id: "board-seed-12", ts: "2026-12-17T21:44:00+09:00", card: "bench-light", from: "Grace", lang: "en", city: "Glasgow", cityKo: "글래스고",
    en: "Nothing to say and no need to say it. Just wanted you to know someone is sitting here too.",
    ko: "할 말도 없고, 굳이 해야 할 말도 없어요. 누군가 여기 같이 앉아 있다는 것만 알려 드립니다." },
  { id: "board-seed-13", ts: "2026-12-18T09:12:00+09:00", card: "london-rain", from: "민지", lang: "ko", city: "Daegu", cityKo: "대구",
    ko: "친구와 다퉜지만 내일 먼저 연락해 보려고요. 네게도 그런 사람이 있으면 먼저 해 보세요.",
    en: "We fell out, but I am going to message first tomorrow. If you have someone like that, go first." },
  { id: "board-seed-14", ts: "2026-12-18T17:14:00+09:00", card: "sunset-window", from: "Peter", lang: "en", city: "London", cityKo: "런던",
    en: "Knocked on the neighbour's door. She made tea. It was not hard, only late.",
    ko: "이웃집 문을 두드렸어요. 차를 내주셨습니다. 어려운 일이 아니라 그냥 늦었던 일이었네요." },
  { id: "board-seed-15", ts: "2026-12-19T11:37:00+09:00", card: "thames-lanterns", from: "유나", lang: "ko", city: "Suwon", cityKo: "수원",
    ko: "오늘 성적표를 받았는데, 하나님 앞에서의 제 이름은 그 종이에 없더라고요.",
    en: "My results came today. My name before God is not written on that sheet." },
  { id: "board-seed-16", ts: "2026-12-16T22:15:00+09:00", card: "bench-light", from: "Noah", lang: "en", city: "Edinburgh", cityKo: "에든버러",
    en: "Read Romans 8:38-39 on the night bus. Nothing can separate — I checked the word ‘nothing’ twice.",
    ko: "밤버스에서 로마서 8:38-39를 읽었어요. 끊을 수 없다니 — ‘아무것도’라는 말을 두 번 확인했습니다." },
  { id: "board-seed-17", ts: "2026-12-20T08:25:00+09:00", card: "london-rain", from: "서연", lang: "ko", city: "Daejeon", cityKo: "대전",
    ko: "오늘은 아무 일도 없었지만 이 엽서는 남겨 두고 싶었어요.",
    en: "Nothing happened today, and still I wanted to leave this card here." },
  { id: "board-seed-18", ts: "2026-12-21T14:44:00+09:00", card: "sunset-window", from: "Sam", lang: "en", city: "Birmingham", cityKo: "버밍엄",
    en: "Wrote three awkward emails and one kind one. The kind one took the longest.",
    ko: "어색한 메일 세 통과 다정한 메일 한 통을 썼어요. 다정한 쪽이 제일 오래 걸렸습니다." },
  { id: "board-seed-19", ts: "2026-12-21T17:25:00+09:00", card: "thames-lanterns", from: "혜원", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "주일 공과 준비하다가 아이들 얼굴이 떠올라서 적습니다. 이번 주도 함께해요.",
    en: "Preparing Sunday's lesson and the children's faces came to mind. Here with you again this week." },
  { id: "board-seed-20", ts: "2026-12-22T17:37:00+09:00", card: "bench-light", from: "Claire", lang: "en", city: "Cardiff", cityKo: "카디프",
    en: "The little one slept till six. Six! Sending this before I get too hopeful.",
    ko: "아이가 여섯 시까지 잤어요. 여섯 시! 너무 기대하기 전에 이 엽서부터 보냅니다." },
  { id: "board-seed-21", ts: "2026-12-23T07:12:00+09:00", card: "thames-lanterns", from: "유나", lang: "ko", city: "Suwon", cityKo: "수원",
    ko: "오늘 실수한 일을 자꾸 떠올리지 않아도 돼요. 네 재판은 이미 끝났다는 말씀을 담아 보내.",
    en: "You do not have to keep replaying what went wrong today. This verse is to remind you: your trial is already over." },
  { id: "board-seed-22", ts: "2026-12-23T07:34:00+09:00", card: "sunset-window", from: "Claire", lang: "en", city: "Cardiff", cityKo: "카디프",
    en: "Two sleeps till Christmas. Whatever today took out of you, it does not get to sentence you.",
    ko: "크리스마스가 이틀 앞이에요. 오늘 당신을 지치게 한 것이 무엇이든, 그건 당신에게 판결을 내릴 수 없어요." },
  { id: "board-seed-23", ts: "2026-12-23T15:05:00+09:00", card: "london-rain", from: "수빈", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "올해를 뒤돌아보면 아쉬운 것만 남는데, ‘함께 죽었으면 함께 살 거’라는 말씀이 올해를 끝이 아니게 해 줍니다.",
    en: "Looking back, only the regrets seem to remain — but ‘if we died with him, we will also live with him’ turns this year into something that does not end." },
  { id: "board-seed-24", ts: "2026-12-23T15:52:00+09:00", card: "sunset-window", from: "Megan", lang: "en", city: "Bristol", cityKo: "브리스톨",
    en: "The sun set before I finished my list again. Romans 6:8 on the desk: we will also live with him. Tomorrow can wait.",
    ko: "오늘도 할 일을 다 끝내지 못한 채 해가 졌어요. 책상 위의 로마서 6:8: 우리는 또한 그와 함께 살 것입니다. 내일은 내일 기다리면 돼요." },
  { id: "board-seed-25", ts: "2026-12-24T11:20:00+09:00", card: "sunset-window", from: "은채", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "성탄 이브에 ‘또 무너질까 봐’ 걱정되는 마음이 있어요. 그래도 다시 죽지 아니하시는 예수님이 계셔서, 오늘 밤은 이 엽서를 띄워요.",
    en: "On Christmas Eve I am a little afraid of falling back again. Still, the one who dies no more is here — that is why I am sending this postcard tonight." },
  { id: "board-seed-26", ts: "2026-12-24T15:16:00+09:00", card: "thames-lanterns", from: "Hannah", lang: "en", city: "York", cityKo: "요크",
    en: "Wrapped the last presents by the window. Romans 6:9 tonight: death no longer has dominion over him. Merry Christmas Eve from a quiet house.",
    ko: "창가에서 마지막 선물을 포장했어요. 오늘 밤의 로마서 6:9: 사망이 다시 그를 주장하지 못합니다. 조용한 집에서 성탄 이브 인사 드려요." },
  { id: "board-seed-27", ts: "2026-12-25T15:02:00+09:00", card: "bench-light", from: "하준", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "크리스마스 잘 보내고 있어? 올해 지난 실수가 자꾸 생각나도, 예수님이 단번에 끝내 주셨어. 오늘은 새로 시작하는 날이야.",
    en: "Are you having a good Christmas? Even if old mistakes from this year keep coming back, Jesus finished it once for all. Today is a day to start fresh." },
  { id: "board-seed-28", ts: "2026-12-25T15:52:00+09:00", card: "thames-lanterns", from: "Hannah", lang: "en", city: "London", cityKo: "런던",
    en: "Christmas evening by the Thames. Romans 6:10: he died to sin one time, and lives to God. Leave the old regret closed, and start today fresh.",
    ko: "템스강가의 크리스마스 저녁. 로마서 6:10: 죄에 대하여 단번에 죽으시고 하나님께 대하여 살아 계십니다. 지난 미련은 닫아 두고 오늘을 새로 시작해요." },
  { id: "board-seed-29", ts: "2026-12-26T14:50:00+09:00", card: "bench-light", from: "도윤", lang: "ko", city: "Seoul", cityKo: "서울",
    ko: "토요일인데 이불 속에서 휴대폰만 보다가 오후가 됐어. 그래도 이제 일어나서 물 한 잔 마시고 창문 활짝 열었어. 오늘 내 몸의 운전대는 내가 잡는 게 아니라 예수님께 드리는 거래.",
    en: "Saturday, and I spent the afternoon under the duvet on my phone. Still — I got up, drank a glass of water and opened the window wide. Today the wheel of my body is not mine to grip; I am handing it to Jesus." },
  { id: "board-seed-30", ts: "2026-12-26T15:56:00+09:00", card: "london-rain", from: "Grace", lang: "en", city: "Glasgow", cityKo: "글래스고",
    en: "A wet grey Saturday in Glasgow. Romans 6:12 today: don’t let sin reign in your mortal body. One small good thing before the day slips away — the kettle first, then the list.",
    ko: "글래스고의 비 내리는 회색 토요일. 오늘의 로마서 6:12: 죄로 너희 죽을 몸에 왕노릇하지 못하게 하여. 날이 다 가기 전에 작은 좋은 일 하나 — 주전자부터 올리고 할 일 목록을 봅니다." }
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
    ts: ts
  };
}

function seedBoard(now) {
  return datedPool(BOARD_POOL, now).map((s) => withLanguages(Object.assign({}, s, {
    ts: new Date(Date.parse(s.ts)).toISOString()
  }), now));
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
