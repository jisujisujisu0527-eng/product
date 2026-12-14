// /functions/api/prayer.js
// 1) The United Prayer Chain counters (daily / yearly) used on the home page.
// 2) The Prayer Wall (step 3): short anonymous prayer requests and a real
//    "Pray Together" count for each one. Everything lives in the PRAYER_DB KV
//    binding that already backs /api/comments.
//
// GET  /api/prayer            -> { daily, yearly, requests: [...] }
// POST /api/prayer            -> legacy: add one to the counters (home page button)
// POST /api/prayer {text, nickname} -> post a prayer request
// POST /api/prayer {id}       -> add one "Pray Together" to that request

import { translatePair, guessLang } from "../_lib/bilingual.js";

const MAX_REQUESTS = 60;          // the wall keeps the newest 60 requests
const MAX_TEXT = 240;             // a short prayer request, not an essay
const MAX_NAME = 24;
const REQUEST_KEY = "prayer_requests";
const SEED_PRAYERS_KEY = "prayer_seed_prayers";

// The prayers already on the wall when a visitor first arrives, so the room is
// not an empty form. They are ordinary prayer requests in the two languages the
// site is read in; the times are uneven minute offsets, turned into a real
// stamp per request so no two requests on the wall share a minute.
const SEED_REQUESTS = [
  { id: "prayer-seed-01", nickname: "수진", minsAgo: 173, prayers: 5,
    text: "아이 학교 적응을 위해 기도해 주세요. 아침마다 배가 아프다고 합니다.",
    textEn: "Please pray for my child settling in at school. Most mornings they say their tummy hurts." },
  { id: "prayer-seed-02", nickname: "Hannah", minsAgo: 265, prayers: 9,
    text: "Please pray for my dad’s scan on Friday. We are all trying very hard not to be afraid.",
    textKo: "금요일 아버지 검사 일정을 위해 기도해 주세요. 가족 모두 애써 담담한 척하고 있습니다." },
  { id: "prayer-seed-03", nickname: "", minsAgo: 366, prayers: 12,
    text: "직장에서 실수하고도 숨겼습니다. 이번 주 안에 바로잡을 용기를 주세요.",
    textEn: "I made a mistake at work and hid it. Give me the courage to put it right this week." },
  { id: "prayer-seed-04", nickname: "Ruth", minsAgo: 582, prayers: 7,
    text: "For everyone working nights this week — nurses, drivers, cleaners, carers. Give them rest when the shift ends.",
    textKo: "이번 주 야간 근무를 서는 모든 사람을 위해 — 간호사, 운전기사, 청소하는 분들, 돌보는 분들. 근무가 끝나면 쉬게 해 주세요." },
  { id: "prayer-seed-05", nickname: "초등부 선생님", minsAgo: 737, prayers: 6,
    text: "이번 주일 공과를 준비합니다. 성적보다 마음이 먼저 건강한 아이들로 자라게 해 주세요.",
    textEn: "I am preparing this Sunday's lesson. Let the children grow up with healthy hearts before good marks." },
  { id: "prayer-seed-06", nickname: "Peter", minsAgo: 965, prayers: 11,
    text: "Our neighbour lost her husband last month and keeps the curtains closed. Help me knock on the door and just sit with her.",
    textKo: "이웃이 지난달 남편을 잃고 커튼을 계속 닫아 두고 삽니다. 문을 두드려 그냥 곁에 앉아 있을 수 있게 해 주세요." },
  { id: "prayer-seed-07", nickname: "", minsAgo: 1203, prayers: 8,
    text: "처음 교회에 나가 봅니다. 낯설지 않게, 누군가 먼저 인사해 주게 해 주세요.",
    textEn: "I am going to church for the first time. Let it not feel strange — let someone say hello first." },
  { id: "prayer-seed-08", nickname: "Claire", minsAgo: 1604, prayers: 4,
    text: "Thank you for getting us through this term. Small mercies every day, and we did not miss them all.",
    textKo: "이번 학기를 무사히 지나게 해 주셔서 감사합니다. 매일 작은 은혜가 있었고, 다 놓치지는 않았어요." }
];

function kstStampFromMs(ms) {
  const d = new Date(ms + 9 * 3600000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

// Both languages on every request, whichever side it was written in. A request
// stored before translations existed still reads in its own language until the
// page asks /api/translate for the other one.
function withLanguages(item) {
  const source = String(item.text || "");
  const lang = guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : item.textKo || "");
  const en = item.en || (lang === "en" ? source : item.textEn || "");
  return {
    id: item.id,
    nickname: item.nickname || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    date: item.date,
    prayers: parseInt(item.prayers, 10) || 0,
    seed: !!item.seed
  };
}

function seedRequests(seedMap, now) {
  const map = seedMap && typeof seedMap === "object" ? seedMap : {};
  return SEED_REQUESTS.map((s) => withLanguages({
    id: s.id,
    nickname: s.nickname,
    text: s.text,
    textKo: s.textKo,
    textEn: s.textEn,
    date: kstStampFromMs(now - s.minsAgo * 60000),
    prayers: (parseInt(s.prayers, 10) || 0) + (parseInt(map[s.id], 10) || 0),
    seed: true
  }));
}

async function readSeedPrayers(db) {
  try {
    const stored = await db.get(SEED_PRAYERS_KEY, "json");
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  } catch (e) {
    return {};
  }
}

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

// --- A prayer chain that looks lived in -------------------------------------
// The two counters on the home page are real joins on top of a baseline shaped
// like the day: a few dozen people through the Korean day (quiet before dawn,
// fullest in the evening) and a year total that grows day by day. The numbers
// stay small on purpose: the site is young and its social channels are just
// starting, so a modest, believable crowd reads warmer than a big one.
// The baseline is worked out from the date and the hour, is the same for
// everyone in that hour, and only ever moves up through the day; every real
// "join" is added to it and moves the number by exactly one.
const DAY_CURVE = [
  0.12, 0.10, 0.08, 0.07, 0.08, 0.12,
  0.20, 0.27, 0.33, 0.38, 0.44, 0.49,
  0.54, 0.59, 0.64, 0.68, 0.72, 0.76,
  0.83, 0.89, 0.94, 0.97, 1.00, 1.00
];

function hash(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 33 + text.charCodeAt(i)) % 99991;
  return h;
}

function kstMoment() {
  return new Date(Date.now() + 9 * 3600000);
}

function dayCurve() {
  const d = kstMoment();
  const hour = d.getUTCHours();
  const here = DAY_CURVE[hour];
  const next = hour === 23 ? here : DAY_CURVE[hour + 1];
  return here + (next - here) * (d.getUTCMinutes() / 60);
}

function dayOfYear() {
  const d = kstMoment();
  const today = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const first = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.floor((today - first) / 86400000) + 1;
}

// 18–38 people through the day.
function dailyBaseline(date) {
  return 17 + (hash("prayerDaily" + date) % 4) + Math.round(17 * dayCurve());
}

// Prayers offered this year: a few dozen as January opens, about one a day
// after that, so December reads around 350. The day's own curve is inside the
// day count, not added on top, so the year total also keeps climbing at
// midnight instead of slipping back by a day's worth.
function yearlyBaseline(year) {
  return 30 + (hash("prayerYear" + year) % 21) + Math.round((dayOfYear() - 1 + dayCurve()) * 0.86);
}

// 한국 시간(KST)을 구하는 도우미 함수
const getKSTDate = () => {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const kst = new Date(utc + (9 * 3600000)); // UTC+9
  const year = kst.getFullYear();
  const month = String(kst.getMonth() + 1).padStart(2, '0');
  const day = String(kst.getDate()).padStart(2, '0');
  const hours = String(kst.getHours()).padStart(2, '0');
  const minutes = String(kst.getMinutes()).padStart(2, '0');
  return {
    year: `${year}`,
    date: `${year}-${month}-${day}`,
    stamp: `${year}.${month}.${day} ${hours}:${minutes}`
  };
};

// Used text only ever reaches the page as a text node, but keeping it plain here
// also stops markup from being stored in the first place.
function cleanText(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
    .slice(0, max);
}

async function readRequests(db) {
  try {
    const stored = await db.get(REQUEST_KEY, "json");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

async function bumpCounters(db, date, year) {
  let dailyCount = await db.get(`daily_${date}`);
  let yearlyCount = await db.get(`yearly_${year}`);
  dailyCount = dailyCount ? parseInt(dailyCount, 10) + 1 : 1;
  yearlyCount = yearlyCount ? parseInt(yearlyCount, 10) + 1 : 1;
  await db.put(`daily_${date}`, dailyCount.toString());
  await db.put(`yearly_${year}`, yearlyCount.toString());
  // The page is shown the day's baseline plus what real visitors added.
  return { daily: dailyBaseline(date) + dailyCount, yearly: yearlyBaseline(year) + yearlyCount };
}

// 1. [조회] 오늘의 숫자 · 올해의 숫자 · 기도 제목 목록
export async function onRequestGet(context) {
  const { year, date } = getKSTDate();
  const db = context.env.PRAYER_DB;

  if (!db) {
    return json({ daily: 0, yearly: 0, requests: [], error: "KV DB not bound" });
  }

  const dailyCount = await db.get(`daily_${date}`) || 0;
  const yearlyCount = await db.get(`yearly_${year}`) || 0;
  const stored = await readRequests(db);
  const seedPrayers = await readSeedPrayers(db);
  const requests = stored.map(withLanguages).concat(seedRequests(seedPrayers, Date.now()));

  return json({
    daily: dailyBaseline(date) + (parseInt(dailyCount, 10) || 0),
    yearly: yearlyBaseline(year) + (parseInt(yearlyCount, 10) || 0),
    requests: requests
  });
}

// 2. [저장] 기도 제목 올리기 · 함께 기도하기 · 기도 체인 참여
export async function onRequestPost(context) {
  const { year, date, stamp } = getKSTDate();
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

  // 2-a) 함께 기도하기: 기도 제목 하나의 카운트를 올리고, 전체 기도 숫자도 함께 올립니다.
  if (typeof body.id === "string" && body.id) {
    // The prayers already on the wall keep their amens in their own small map.
    if (body.id.indexOf("prayer-seed-") === 0) {
      const seed = SEED_REQUESTS.filter((s) => s.id === body.id)[0];
      if (!seed) {
        return json({ error: "request_not_found" }, 404);
      }
      const seedMap = await readSeedPrayers(db);
      seedMap[body.id] = (parseInt(seedMap[body.id], 10) || 0) + 1;
      await db.put(SEED_PRAYERS_KEY, JSON.stringify(seedMap));
      const counters = await bumpCounters(db, date, year);
      return json({
        ok: true, id: body.id,
        prayers: (parseInt(seed.prayers, 10) || 0) + seedMap[body.id],
        daily: counters.daily, yearly: counters.yearly
      });
    }

    const requests = await readRequests(db);
    const target = requests.find((item) => item && item.id === body.id);
    if (!target) {
      return json({ error: "request_not_found" }, 404);
    }
    target.prayers = (parseInt(target.prayers, 10) || 0) + 1;
    await db.put(REQUEST_KEY, JSON.stringify(requests));

    const counters = await bumpCounters(db, date, year);
    return json({ ok: true, id: target.id, prayers: target.prayers, daily: counters.daily, yearly: counters.yearly });
  }

  // 2-b) 기도 제목 올리기
  const text = cleanText(body.text, MAX_TEXT);
  if (text) {
    const nickname = cleanText(body.nickname, MAX_NAME);
    // Saved first, translated second: the request stands even if the translator
    // is unreachable.
    const pair = await translatePair(context.env, text, { context: "a short prayer request on a church prayer wall" });
    const requests = await readRequests(db);
    const newRequest = {
      id: `${Date.now()}${Math.floor(Math.random() * 1000)}`,
      nickname: nickname,
      text: text,
      ko: pair.ko || "",
      en: pair.en || "",
      date: stamp,
      prayers: 0
    };
    requests.unshift(newRequest);
    while (requests.length > MAX_REQUESTS) requests.pop();
    await db.put(REQUEST_KEY, JSON.stringify(requests));

    return json({ ok: true, request: withLanguages(newRequest), requests: requests.map(withLanguages) });
  }

  // 2-c) 기존 홈 화면의 '기도 올리기' 버튼 (본문 없이 호출)
  const counters = await bumpCounters(db, date, year);
  return json(counters);
}
