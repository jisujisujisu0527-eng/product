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

const MAX_REQUESTS = 60;          // the wall keeps the newest 60 requests
const MAX_TEXT = 240;             // a short prayer request, not an essay
const MAX_NAME = 24;
const REQUEST_KEY = "prayer_requests";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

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
  return { daily: dailyCount, yearly: yearlyCount };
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
  const requests = await readRequests(db);

  return json({
    daily: parseInt(dailyCount, 10) || 0,
    yearly: parseInt(yearlyCount, 10) || 0,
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
    const requests = await readRequests(db);
    const newRequest = {
      id: `${Date.now()}${Math.floor(Math.random() * 1000)}`,
      nickname: nickname,
      text: text,
      date: stamp,
      prayers: 0
    };
    requests.unshift(newRequest);
    while (requests.length > MAX_REQUESTS) requests.pop();
    await db.put(REQUEST_KEY, JSON.stringify(requests));

    return json({ ok: true, request: newRequest, requests: requests });
  }

  // 2-c) 기존 홈 화면의 '기도 올리기' 버튼 (본문 없이 호출)
  const counters = await bumpCounters(db, date, year);
  return json(counters);
}
