// /functions/api/lanterns.js
// The Lantern Room (/lanterns) — a dark winter window where a visitor leaves one
// line of prayer beside a small lamp, and other visitors read it and add an
// "Amen" that makes that lamp a little brighter.
//
//   GET  /api/lanterns                    -> { lanterns: [...], total, amens }
//   POST /api/lanterns {text, name, city} -> light a new lamp
//   POST /api/lanterns {id}               -> add one Amen to that lamp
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
// them makes a claim about the site itself.
const SEEDS = [
  { id: "seed-01", name: "Hannah", city: "London", cityKo: "런던", hoursAgo: 1, amens: 11,
    text: "A long day on the Northern line, and a friend who texted first. Thank you for small mercies." },
  { id: "seed-02", name: "은수", city: "Seoul", cityKo: "서울", hoursAgo: 2, amens: 17,
    text: "오늘 면접에서 떨어졌어요. 그래도 내일 아침은 다시 와 주겠죠. 그 아침까지 견디게 해 주세요." },
  { id: "seed-03", name: "Tom", city: "Manchester", cityKo: "맨체스터", hoursAgo: 3, amens: 6,
    text: "Rain all day and two shifts to go. Give me strength for the quiet ones, and for the people I serve." },
  { id: "seed-04", name: "지훈", city: "Busan", cityKo: "부산", hoursAgo: 3, amens: 23,
    text: "아버지 수술이 내일 아침입니다. 의사 선생님 손을 붙드시고, 아버지 마음을 평안히 하소서." },
  { id: "seed-05", name: "Amy", city: "Edinburgh", cityKo: "에든버러", hoursAgo: 4, amens: 27,
    text: "First Christmas without Mum. The flat is very quiet tonight. Sit with me a while." },
  { id: "seed-06", name: "수진", city: "Incheon", cityKo: "인천", hoursAgo: 5, amens: 9,
    text: "아이 둘 재우고 나서야 겨우 앉았습니다. 이 한 줄이 오늘의 기도예요. 남은 하루도 지켜 주세요." },
  { id: "seed-07", name: "Daniel", city: "Leeds", cityKo: "리즈", hoursAgo: 6, amens: 13,
    text: "Exam on Monday. I am not asking for an easy paper — just a steady heart and a clear head." },
  { id: "seed-08", name: "민지", city: "Daegu", cityKo: "대구", hoursAgo: 7, amens: 15,
    text: "친구와 다툰 뒤에 아무 말도 못 했어요. 내일 먼저 다가갈 용기와, 부드러운 말 한마디를 주세요." },
  { id: "seed-09", name: "Ruth", city: "Bristol", cityKo: "브리스틀", hoursAgo: 8, amens: 19,
    text: "Night shift on the ward. For everyone lying awake in it tonight, and for the staff beside them." },
  { id: "seed-10", name: "Sam", city: "Birmingham", cityKo: "버밍엄", hoursAgo: 9, amens: 12,
    text: "I stretched the truth at work and it has been sitting on my chest all week. Make me brave enough to put it right." },
  { id: "seed-11", name: "현우", city: "Gwangju", cityKo: "광주", hoursAgo: 10, amens: 8,
    text: "취업 준비가 길어지네요. 조급한 마음을 내려놓고, 오늘 할 수 있는 한 가지에 집중하게 해 주세요." },
  { id: "seed-12", name: "Claire", city: "Cardiff", cityKo: "카디프", hoursAgo: 11, amens: 21,
    text: "Our little one finally slept through. Thank you for this ordinary, good day — help me not to miss it." },
  { id: "seed-13", name: "Grace", city: "Glasgow", cityKo: "글래스고", hoursAgo: 12, amens: 25,
    text: "I do not have the words tonight. You know the room I am sitting in, and you know why. That is enough." },
  { id: "seed-14", name: "서연", city: "Suwon", cityKo: "수원", hoursAgo: 14, amens: 16,
    text: "오늘은 아무 일도 없었는데 마음이 텅 비었습니다. 점심에 읽은 말씀 한 줄 붙들고 자러 갑니다." },
  { id: "seed-15", name: "Peter", city: "London", cityKo: "런던", hoursAgo: 16, amens: 10,
    text: "For my neighbour who lives alone and keeps the curtains closed. Give me the nerve to knock on the door this week." },
  { id: "seed-16", name: "유진", city: "Daejeon", cityKo: "대전", hoursAgo: 18, amens: 14,
    text: "성적표를 봤어요. 실수한 저를 미워하지 않게, 다시 일어날 힘을 주세요. 은혜가 더 크다는 걸 믿고 싶어요." },
  { id: "seed-17", name: "Nadia", city: "Manchester", cityKo: "맨체스터", hoursAgo: 21, amens: 18,
    text: "New city, no friends yet, and the dark comes at half four. One honest conversation would be enough." },
  { id: "seed-18", name: "Noah", city: "Edinburgh", cityKo: "에든버러", hoursAgo: 26, amens: 7,
    text: "Walked home in the dark after the bus was late, and the verse on my lock screen was the right one. Thank you." }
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

function seeds(amenMap, now) {
  return SEEDS.map((s) => ({
    id: s.id,
    name: s.name,
    city: s.city,
    cityKo: s.cityKo,
    text: s.text,
    ts: new Date(now - s.hoursAgo * 3600000).toISOString(),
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
  const all = stored.concat(seeds(amenMap, now)).sort((a, b) => String(b.ts).localeCompare(String(a.ts)));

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

  const lamp = {
    id: `${Date.now()}${Math.floor(Math.random() * 1000)}`,
    name: cleanText(body.name, MAX_NAME),
    city: cleanText(body.city, MAX_CITY),
    text: text,
    ts: new Date().toISOString(),
    amens: 1
  };

  const stored = await readLanterns(db);
  stored.unshift(lamp);
  while (stored.length > MAX_LANTERNS) stored.pop();
  await db.put(KEY_LANTERNS, JSON.stringify(stored));

  return json({ ok: true, lantern: lamp, total: stored.length + SEEDS.length });
}
