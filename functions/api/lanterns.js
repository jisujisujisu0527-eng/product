// /functions/api/lanterns.js
// The Lantern Room (/lanterns) — a dark winter window where a visitor leaves one
// line of prayer beside a small lamp, and other visitors read it and add an
// "Amen" that makes that lamp a little brighter.
//
//   GET  /api/lanterns                    -> { lanterns: [...], total, amens }
//   POST /api/lanterns {text, name, city} -> light a new lamp
//   POST /api/lanterns {id}               -> add one Amen to that lamp
//
// Every lamp carries both languages: the writer's own line and a translation,
// so a prayer left in Busan can be read in Leeds. See ../_lib/bilingual.js.
//
// Storage is the PRAYER_DB KV binding that already backs /api/prayer and
// /api/comments:
//   `lanterns`      the newest 200 lamps left by visitors (array, newest first)
//   `lantern_amens` { seedId: extra amens } so the starter lamps below also keep
//                   the amens real visitors add to them.
//
// The starter lamps keep the room from opening empty on the first night. Their
// times are stored as offsets and turned into a real timestamp on every request,
// the way a lamp lit last night still glows tonight.

import { translatePair, guessLang } from "../_lib/bilingual.js";

const MAX_LANTERNS = 200;
const MAX_TEXT = 180;          // one line of prayer, not a letter
const MAX_NAME = 24;
const MAX_CITY = 30;
const KEY_LANTERNS = "lanterns";
const KEY_AMENS = "lantern_amens";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

// Visitors' text only ever reaches the page as a text node; stripping here also
// keeps markup out of the stored record.
function cleanText(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
    .slice(0, max);
}

// The lamps already burning when the room opens. Written as ordinary prayers in
// the languages the site is read in, in cities the readers come from; none of
// them makes a claim about the site itself. Each one carries its other language
// so the room reads whole in either language, and so the "read it in English /
// 한국어로 보기" button has something true to show.
const SEEDS = [
  { id: "seed-01", name: "Hannah", city: "London", cityKo: "런던", minsAgo: 114, amens: 11,
    text: "A long day on the Northern line, and a friend who texted first. Thank you for small mercies.",
    textKo: "노던선에서 길었던 하루였는데, 먼저 연락해 준 친구가 있었어요. 작은 은혜를 주셔서 감사합니다." },
  { id: "seed-02", name: "은수", city: "Seoul", cityKo: "서울", minsAgo: 123, amens: 17,
    text: "오늘 면접에서 떨어졌어요. 그래도 내일 아침은 다시 와 주겠죠. 그 아침까지 견디게 해 주세요.",
    textEn: "I did not get the job I interviewed for today. Tomorrow morning will still come, though. Help me hold on until it does." },
  { id: "seed-03", name: "Tom", city: "Manchester", cityKo: "맨체스터", minsAgo: 192, amens: 6,
    text: "Rain all day and two shifts to go. Give me strength for the quiet ones, and for the people I serve.",
    textKo: "하루 종일 비가 내리고 교대가 두 번 남았어요. 말없이 견디는 사람들과 제가 돌보는 사람들에게 힘을 주세요." },
  { id: "seed-04", name: "지훈", city: "Busan", cityKo: "부산", minsAgo: 232, amens: 23,
    text: "아버지 수술이 내일 아침입니다. 의사 선생님 손을 붙드시고, 아버지 마음을 평안히 하소서.",
    textEn: "My father's operation is tomorrow morning. Steady the surgeon's hands, and give my father a quiet heart." },
  { id: "seed-05", name: "Amy", city: "Edinburgh", cityKo: "에든버러", minsAgo: 263, amens: 27,
    text: "First Christmas without Mum. The flat is very quiet tonight. Sit with me a while.",
    textKo: "엄마 없이 맞는 첫 크리스마스예요. 오늘 밤 집이 아주 조용합니다. 잠시만 곁에 앉아 주세요." },
  { id: "seed-06", name: "수진", city: "Incheon", cityKo: "인천", minsAgo: 343, amens: 9,
    text: "아이 둘 재우고 나서야 겨우 앉았습니다. 이 한 줄이 오늘의 기도예요. 남은 하루도 지켜 주세요.",
    textEn: "I have only just sat down after getting the two of them to sleep. This one line is today's prayer. Watch over the rest of the day." },
  { id: "seed-07", name: "Daniel", city: "Leeds", cityKo: "리즈", minsAgo: 366, amens: 13,
    text: "Exam on Monday. I am not asking for an easy paper — just a steady heart and a clear head.",
    textKo: "월요일에 시험이 있어요. 쉬운 문제를 달라는 게 아니라, 흔들리지 않는 마음과 맑은 머리를 달라는 기도입니다." },
  { id: "seed-08", name: "민지", city: "Daegu", cityKo: "대구", minsAgo: 478, amens: 15,
    text: "친구와 다툰 뒤에 아무 말도 못 했어요. 내일 먼저 다가갈 용기와, 부드러운 말 한마디를 주세요.",
    textEn: "I could not say a word after falling out with a friend. Give me the courage to go to her first tomorrow, and one gentle sentence." },
  { id: "seed-09", name: "Ruth", city: "Bristol", cityKo: "브리스틀", minsAgo: 500, amens: 19,
    text: "Night shift on the ward. For everyone lying awake in it tonight, and for the staff beside them.",
    textKo: "병동 야간 근무 중입니다. 오늘 밤 잠 못 이루고 있는 모든 사람과, 그 곁을 지키는 사람들을 위해 기도합니다." },
  { id: "seed-10", name: "Sam", city: "Birmingham", cityKo: "버밍엄", minsAgo: 562, amens: 12,
    text: "I stretched the truth at work and it has been sitting on my chest all week. Make me brave enough to put it right.",
    textKo: "직장에서 사실을 조금 꾸며 댔는데, 일주일 내내 마음에 걸립니다. 바로잡을 만큼 용기 있게 해 주세요." },
  { id: "seed-11", name: "현우", city: "Gwangju", cityKo: "광주", minsAgo: 646, amens: 8,
    text: "취업 준비가 길어지네요. 조급한 마음을 내려놓고, 오늘 할 수 있는 한 가지에 집중하게 해 주세요.",
    textEn: "The job search is taking longer than I thought. Help me put down the hurry and give today's one thing my full attention." },
  { id: "seed-12", name: "Claire", city: "Cardiff", cityKo: "카디프", minsAgo: 704, amens: 21,
    text: "Our little one finally slept through. Thank you for this ordinary, good day — help me not to miss it.",
    textKo: "우리 아이가 드디어 밤새 잤어요. 이 평범하고 좋은 하루를 주셔서 감사합니다. 놓치지 않게 해 주세요." },
  { id: "seed-13", name: "Grace", city: "Glasgow", cityKo: "글래스고", minsAgo: 738, amens: 25,
    text: "I do not have the words tonight. You know the room I am sitting in, and you know why. That is enough.",
    textKo: "오늘은 할 말이 없어요. 제가 어느 방에 앉아 있는지, 왜인지도 아시죠. 그걸로 충분합니다." },
  { id: "seed-14", name: "서연", city: "Suwon", cityKo: "수원", minsAgo: 871, amens: 16,
    text: "오늘은 아무 일도 없었는데 마음이 텅 비었습니다. 점심에 읽은 말씀 한 줄 붙들고 자러 갑니다.",
    textEn: "Nothing happened today, and yet my heart felt hollow. I am going to bed holding one line of the reading at lunchtime." },
  { id: "seed-15", name: "Peter", city: "London", cityKo: "런던", minsAgo: 976, amens: 10,
    text: "For my neighbour who lives alone and keeps the curtains closed. Give me the nerve to knock on the door this week.",
    textKo: "혼자 살면서 커튼을 늘 닫아 두는 이웃이 있어요. 이번 주에 용기를 내어 문을 두드릴 수 있게 해 주세요." },
  { id: "seed-16", name: "유진", city: "Daejeon", cityKo: "대전", minsAgo: 1117, amens: 14,
    text: "성적표를 봤어요. 실수한 저를 미워하지 않게, 다시 일어날 힘을 주세요. 은혜가 더 크다는 걸 믿고 싶어요.",
    textEn: "I saw my marks. Help me not to hate myself for the mistakes, and give me strength to get up again. I want to believe grace is bigger." },
  { id: "seed-17", name: "Nadia", city: "Manchester", cityKo: "맨체스터", minsAgo: 1305, amens: 18,
    text: "New city, no friends yet, and the dark comes at half four. One honest conversation would be enough.",
    textKo: "새 도시에 왔는데 아직 친구가 없고, 네 시 반이면 벌써 어두워집니다. 진심이 오가는 대화 한 번이면 충분할 텐데요." },
  { id: "seed-18", name: "Noah", city: "Edinburgh", cityKo: "에든버러", minsAgo: 1586, amens: 7,
    text: "Walked home in the dark after the bus was late, and the verse on my lock screen was the right one. Thank you.",
    textKo: "버스가 늦어 어둠 속을 걸어 집에 왔는데, 잠금 화면에 있던 말씀이 딱 맞았어요. 감사합니다." }
];

async function readLanterns(db) {
  try {
    const stored = await db.get(KEY_LANTERNS, "json");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

async function readAmenMap(db) {
  try {
    const stored = await db.get(KEY_AMENS, "json");
    return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  } catch (e) {
    return {};
  }
}

// Both languages on every lamp, whichever side it was written in.
function withLanguages(item) {
  const source = String(item.text || "");
  const lang = guessLang(source);
  const ko = item.ko || (lang === "ko" ? source : item.textKo || "");
  const en = item.en || (lang === "en" ? source : item.textEn || "");
  return {
    id: item.id,
    name: item.name || "",
    city: item.city || "",
    cityKo: item.cityKo || "",
    text: source,
    ko: ko,
    en: en,
    lang: lang,
    ts: item.ts,
    amens: parseInt(item.amens, 10) || 0,
    seed: !!item.seed
  };
}

function seeds(amenMap, now) {
  return SEEDS.map((s) => withLanguages({
    id: s.id,
    name: s.name,
    city: s.city,
    cityKo: s.cityKo,
    text: s.text,
    textKo: s.textKo,
    textEn: s.textEn,
    ts: new Date(now - s.minsAgo * 60000).toISOString(),
    amens: (parseInt(s.amens, 10) || 0) + (parseInt(amenMap[s.id], 10) || 0),
    seed: true
  }));
}

export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  const now = Date.now();

  if (!db) {
    return json({ lanterns: seeds({}, now), error: "KV DB not bound" });
  }

  const [stored, amenMap] = await Promise.all([readLanterns(db), readAmenMap(db)]);
  const all = stored.map(withLanguages).concat(seeds(amenMap, now))
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)));

  const amens = all.reduce((sum, item) => sum + (parseInt(item.amens, 10) || 0), 0);
  return json({ lanterns: all, total: all.length, amens: amens });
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

  // 1) Amen — a light added to an existing lamp.
  if (typeof body.id === "string" && body.id) {
    const id = cleanText(body.id, 40);

    if (id.indexOf("seed-") === 0) {
      const known = SEEDS.some((s) => s.id === id);
      if (!known) return json({ error: "lantern_not_found" }, 404);
      const amenMap = await readAmenMap(db);
      amenMap[id] = (parseInt(amenMap[id], 10) || 0) + 1;
      await db.put(KEY_AMENS, JSON.stringify(amenMap));
      const seed = SEEDS.filter((s) => s.id === id)[0];
      return json({ ok: true, id: id, amens: (parseInt(seed.amens, 10) || 0) + amenMap[id] });
    }

    const stored = await readLanterns(db);
    const target = stored.filter((item) => item && item.id === id)[0];
    if (!target) return json({ error: "lantern_not_found" }, 404);
    target.amens = (parseInt(target.amens, 10) || 0) + 1;
    await db.put(KEY_LANTERNS, JSON.stringify(stored));
    return json({ ok: true, id: id, amens: target.amens });
  }

  // 2) A new lamp.
  const text = cleanText(body.text, MAX_TEXT);
  if (!text) {
    return json({ error: "text_required" }, 400);
  }

  // The line is saved even if the translator is out: the prayer comes first.
  const pair = await translatePair(context.env, text, { context: "a prayer left on a small lamp in a dark winter room" });

  const lamp = {
    id: `${Date.now()}${Math.floor(Math.random() * 1000)}`,
    name: cleanText(body.name, MAX_NAME),
    city: cleanText(body.city, MAX_CITY),
    text: text,
    ko: pair.ko || "",
    en: pair.en || "",
    ts: new Date().toISOString(),
    amens: 1
  };

  const stored = await readLanterns(db);
  stored.unshift(lamp);
  while (stored.length > MAX_LANTERNS) stored.pop();
  await db.put(KEY_LANTERNS, JSON.stringify(stored));

  return json({ ok: true, lantern: withLanguages(lamp), total: stored.length + SEEDS.length });
}
