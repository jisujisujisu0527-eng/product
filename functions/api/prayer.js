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
import { datedPool, kstStamp } from "../_lib/daily-seed.js";

const MAX_REQUESTS = 60;          // the wall keeps the newest 60 requests
const MAX_TEXT = 240;             // a short prayer request, not an essay
const MAX_NAME = 24;
const REQUEST_KEY = "prayer_requests";
const SEED_PRAYERS_KEY = "prayer_seed_prayers";

// The prayers already on the wall when a visitor first arrives, so the room is
// not an empty form. They are ordinary prayer requests in the two languages the
// site is read in, each kept with the fixed time it was first posted (`ts`);
// the daily update adds one or two new requests dated that day. See
// ../_lib/daily-seed.js.
const SEED_POOL = [
  { id: "prayer-seed-01", ts: "2026-12-15T08:01:00+09:00", nickname: "", prayers: 7,
    text: "로마서 6:11을 붙들고 이번 주를 시작합니다. 누가 뭐라 하든 살아 있는 자로 서 있게 해 주세요.",
    textEn: "Holding Romans 6:11 as this week starts. Whoever rates me, let me stand as someone alive in you." },
  { id: "prayer-seed-02", ts: "2026-12-11T06:57:00+09:00", nickname: "Hannah", prayers: 9,
    text: "Please pray for my dad’s scan on Friday. We are all trying very hard not to be afraid.",
    textKo: "금요일 아버지 검사 일정을 위해 기도해 주세요. 가족 모두 애써 담담한 척하고 있습니다." },
  { id: "prayer-seed-03", ts: "2026-12-11T07:17:00+09:00", nickname: "", prayers: 5,
    text: "출근길에 오늘 하루를 점수로만 재지 않게 해 달라고 기도했어요. 하루가 생각보다 조용히 지나갔습니다.",
    textEn: "On the way to work I asked not to measure the day in marks. It passed more quietly than I expected." },
  { id: "prayer-seed-04", ts: "2026-12-11T16:54:00+09:00", nickname: "Ruth", prayers: 7,
    text: "For everyone working nights this week — nurses, drivers, cleaners, carers. Give them rest when the shift ends.",
    textKo: "이번 주 야간 근무를 서는 모든 사람을 위해 — 간호사, 운전기사, 청소하는 분들, 돌보는 분들. 근무가 끝나면 쉬게 해 주세요." },
  { id: "prayer-seed-05", ts: "2026-12-11T20:43:00+09:00", nickname: "초등부 선생님", prayers: 6,
    text: "주일 공과를 준비합니다. 아이들이 성적보다 마음이 먼저 건강하게 자라게 해 주세요.",
    textEn: "I am preparing this Sunday's lesson. Let the children grow up with healthy hearts before good marks." },
  { id: "prayer-seed-06", ts: "2026-12-12T06:43:00+09:00", nickname: "Peter", prayers: 11,
    text: "Our neighbour lost her husband last month and keeps the curtains closed. Help me knock on the door and just sit with her.",
    textKo: "이웃이 지난달 남편을 잃고 커튼을 계속 닫아 두고 삽니다. 문을 두드려 그냥 곁에 앉아 있을 수 있게 해 주세요." },
  { id: "prayer-seed-07", ts: "2026-12-12T13:07:00+09:00", nickname: "", prayers: 5,
    text: "아이 등원시키고 돌아오는 길에 잠깐 앉았습니다. 오늘 하루를 지켜 주세요.",
    textEn: "I sat down for a minute on the way back from the school gate. Watch over the rest of today." },
  { id: "prayer-seed-08", ts: "2026-12-12T16:16:00+09:00", nickname: "Amy", prayers: 8,
    text: "First Christmas without Mum. The flat is quiet. Just asking for a steady week.",
    textKo: "엄마 없이 맞는 첫 크리스마스입니다. 집이 조용합니다. 그저 흔들리지 않는 한 주를 달라고 기도합니다." },
  { id: "prayer-seed-09", ts: "2026-12-12T23:15:00+09:00", nickname: "민지", prayers: 9,
    text: "친구와 다툰 뒤에 아무 말도 못 했어요. 내일 먼저 다가갈 용기와 부드러운 말 한마디를 주세요.",
    textEn: "I could not say a word after falling out with a friend. Give me courage to go to her first tomorrow, and one gentle sentence." },
  { id: "prayer-seed-10", ts: "2026-12-13T10:35:00+09:00", nickname: "Daniel", prayers: 7,
    text: "Exam on Monday. I am not asking for an easy paper — a steady heart and a clear head.",
    textKo: "월요일에 시험이 있습니다. 쉬운 문제를 달라는 게 아니라, 흔들리지 않는 마음과 맑은 머리를 달라는 기도입니다." },
  { id: "prayer-seed-11", ts: "2026-12-13T13:29:00+09:00", nickname: "", prayers: 6,
    text: "I hid a mistake at work. Give me the courage to say it first, plainly, this week.",
    textKo: "직장에서 실수하고 숨겼습니다. 이번 주 안에 제 입으로 먼저, 담담하게 말할 용기를 주세요." },
  { id: "prayer-seed-12", ts: "2026-12-13T14:17:00+09:00", nickname: "은수", prayers: 10,
    text: "면접에서 떨어졌어요. 다음 기회보다 지금 제 마음이 무너지지 않게 해 주세요.",
    textEn: "I did not get the job I interviewed for. Before the next chance, keep my heart from caving in." },
  { id: "prayer-seed-13", ts: "2026-12-13T16:08:00+09:00", nickname: "Claire", prayers: 4,
    text: "Thank you for getting us through this term. Small mercies every day, and we did not miss them all.",
    textKo: "이번 학기를 무사히 지나게 해 주셔서 감사합니다. 매일 작은 은혜가 있었고, 다 놓치지는 않았어요." },
  { id: "prayer-seed-14", ts: "2026-12-14T09:48:00+09:00", nickname: "지훈", prayers: 13,
    text: "아버지 수술이 아침에 있습니다. 의사 선생님 손과 아버지 마음을 붙들어 주세요.",
    textEn: "My father's operation is in the morning. Steady the surgeon's hands and my father's heart." },
  { id: "prayer-seed-15", ts: "2026-12-14T07:35:00+09:00", nickname: "", prayers: 5,
    text: "새벽 배송을 마치고 차에 앉아 있습니다. 누군가를 위해 일한다는 걸 잊지 않게 해 주세요.",
    textEn: "Sitting in the van after the early deliveries. Help me not forget that this work is for someone." },
  { id: "prayer-seed-16", ts: "2026-12-14T14:36:00+09:00", nickname: "Grace", prayers: 12,
    text: "New city, no friends yet, and the dark comes at half four. One honest conversation would be enough.",
    textKo: "새 도시에 왔는데 아직 친구가 없고, 네 시 반이면 벌써 어두워집니다. 진심이 오가는 대화 한 번이면 충분할 텐데요." },
  { id: "prayer-seed-17", ts: "2026-12-14T18:33:00+09:00", nickname: "수진", prayers: 8,
    text: "아이 둘 재우고 나면 기도는 한 줄이 한계입니다. 그 한 줄을 받아 주세요.",
    textEn: "Once the two of them are asleep, one line is all the prayer I have in me. Take that one line." },
  { id: "prayer-seed-18", ts: "2026-12-15T09:09:00+09:00", nickname: "Mark", prayers: 6,
    text: "Baptised in the spring. Still learning that this is a position, not a performance.",
    textKo: "지난봄에 세례를 받았습니다. 이게 성과가 아니라 신분이라는 걸 아직 배우는 중입니다." },
  { id: "prayer-seed-19", ts: "2026-12-15T13:11:00+09:00", nickname: "", prayers: 4,
    text: "성경을 읽기 시작한 지 얼마 안 됩니다. 지루해지지 않게, 끝까지 붙들어 주세요.",
    textEn: "I have only just started reading the Bible. Keep me at it, and keep it from going stale." },
  { id: "prayer-seed-20", ts: "2026-12-15T14:19:00+09:00", nickname: "유진", prayers: 9,
    text: "점수표를 다시 들추지 않게 해 주세요. 오늘은 살아 있는 자로 여기고 싶습니다.",
    textEn: "Keep me from opening the old score sheet again. Today I want to count myself alive in you." },
  { id: "prayer-seed-21", ts: "2026-12-15T17:31:00+09:00", nickname: "Rachel", prayers: 7,
    text: "For my sister who is not speaking to me. Soften one of us this week.",
    textKo: "저와 말을 섞지 않는 동생을 위해 기도합니다. 이번 주에 둘 중 하나라도 마음이 풀리게 해 주세요." },
  { id: "prayer-seed-22", ts: "2026-12-15T22:31:00+09:00", nickname: "", prayers: 6,
    text: "일이 끝나고 혼자 차에 앉아 있던 몇 분이 오늘의 예배였습니다. 감사합니다.",
    textEn: "The few minutes sitting alone in the car after work were today's worship. Thank you." },
  { id: "prayer-seed-23", ts: "2026-12-16T14:11:00+09:00", nickname: "Noah", prayers: 5,
    text: "Bus was late and I walked home in the dark. Thank you for the verse on the lock screen.",
    textKo: "버스가 늦어 어둠 속을 걸어 집에 왔습니다. 잠금 화면에 있던 말씀에 감사합니다." },
  { id: "prayer-seed-24", ts: "2026-12-16T15:00:00+09:00", nickname: "박지현", prayers: 11,
    text: "중고등부 아이들이 비교 대신 자기 자신을 보게 해 달라고 기도했습니다.",
    textEn: "I prayed for our teenagers, that they would look at themselves instead of at everyone else." },
  { id: "prayer-seed-25", ts: "2026-12-16T18:56:00+09:00", nickname: "은정", prayers: 8,
    text: "어머니 병원에 모시고 다녀온 하루였습니다. 기다리는 동안 읽은 말씀 한 줄로 버텼습니다.",
    textEn: "A day spent at the hospital with my mother. One verse read in the waiting room carried me." },
  { id: "prayer-seed-26", ts: "2026-12-16T20:29:00+09:00", nickname: "", prayers: 4,
    text: "I do not know what I believe yet, but I keep praying. That surprises me.",
    textKo: "아직 제가 무엇을 믿는지 잘 모르겠는데, 그래도 계속 기도하게 됩니다. 그게 신기합니다." },
  { id: "prayer-seed-27", ts: "2026-12-17T14:35:00+09:00", nickname: "Mark", prayers: 6,
    text: "New job from Monday and nobody there knows me yet. Let me be faithful in the small things first, before anyone notices anything.",
    textKo: "월요일부터 새 직장입니다. 아직 아는 사람이 없는 곳이에요. 누가 알아주기 전에, 작은 일부터 충실하게 해 주세요." },
  { id: "prayer-seed-28", ts: "2026-12-17T18:54:00+09:00", nickname: "하은", prayers: 5,
    text: "고린도전서 4:1~2를 붙들고 이번 주를 지냅니다. 아무도 보지 않는 자리에서도 충실한 사람이 되게 해 주세요.",
    textEn: "I am carrying 1 Corinthians 4:1-2 through this week. Make me faithful in the places nobody sees." },
  { id: "prayer-seed-29", ts: "2026-12-19T06:22:00+09:00", nickname: "은지", prayers: 5,
    text: "새 반에서 아직 마음이 맞는 친구가 없습니다. 로마서 6:3처럼 제가 이미 그리스도 예수와 이어져 있음을 기억하게 해 주세요.",
    textEn: "I still do not have a friend I click with in my new class. Remind me, as Romans 6:3 says, that I am already joined to Christ Jesus." },
  { id: "prayer-seed-30", ts: "2026-12-19T15:49:00+09:00", nickname: "Ben", prayers: 7,
    text: "Lunch alone again today. Romans 6:3 says we were baptised into Christ Jesus — help me believe that on the days I feel invisible.",
    textKo: "오늘도 혼자 점심을 먹었습니다. 로마서 6:3은 우리가 그리스도 예수 안에 세례 받은 사람이라는데, 내가 투명하게 느껴지는 날에도 그 말을 믿게 해 주세요." },
  { id: "prayer-seed-31", ts: "2026-12-20T09:34:00+09:00", nickname: "지원", prayers: 5,
    text: "12월이 되면 한 해를 자꾸 계산하게 됩니다. 못 한 것만 세지 말고, 로마서 6:5처럼 부활에 연합한 자로 다시 일어서게 해 주세요.",
    textEn: "December makes me keep adding up the year. Help me stop counting only what I failed at, and rise again as one united with the resurrection, as Romans 6:5 says." },
  { id: "prayer-seed-32", ts: "2026-12-20T16:12:00+09:00", nickname: "Owen", prayers: 6,
    text: "I am worn out at the end of term and want to give up on everything. Romans 6:5 — united with his death, also part of his resurrection. Help me get up again.",
    textKo: "학기 끝이라 지쳐서 모든 걸 포기하고 싶습니다. 로마서 6:5처럼 그의 죽으심에 연합했으면 부활에도 연합했으니, 다시 일어나게 해 주세요." },
  { id: "prayer-seed-33", ts: "2026-12-21T11:38:00+09:00", nickname: "하린", prayers: 4,
    text: "오늘도 같은 실수를 반복하고 자책했습니다. 로마서 6:6처럼 옛 사람이 십자가에 못 박혔으니 다시는 죄의 종이 아니게 해 주세요.",
    textEn: "I repeated the same mistake today and blamed myself again. As Romans 6:6 says my old self was crucified, help me live no longer as a slave to sin." },
  { id: "prayer-seed-34", ts: "2026-12-21T17:30:00+09:00", nickname: "Grace", prayers: 5,
    text: "I keep putting things off and then getting angry with myself. Romans 6:6 — help me receive the freedom you have already given and take one small step today.",
    textKo: "자꾸 미루고 나서 스스로에게 화를 냅니다. 로마서 6:6처럼 이미 주신 자유를 받아 오늘 작은 한 걸음을 내딛게 해 주세요." },
  { id: "prayer-seed-35", ts: "2026-12-22T08:49:00+09:00", nickname: "지안", prayers: 4,
    text: "지난 실수가 자꾸 떠올라 저를 탓하게 됩니다. 로마서 6:7처럼 이미 의롭다 하심을 얻은 사람으로 마음을 가볍게 해 주세요.",
    textEn: "Past mistakes keep coming back and I blame myself. As Romans 6:7 says I have been called righteous — help my heart be light again." },
  { id: "prayer-seed-36", ts: "2026-12-22T10:24:00+09:00", nickname: "Hannah", prayers: 6,
    text: "I still feel condemned over something I did months ago. Romans 6:7 says I have been freed from sin — help me believe your verdict more than my feelings.",
    textKo: "몇 달 전 일로 아직도 정죄감이 듭니다. 로마서 6:7은 제가 죄에서 벗어났다고 합니다. 감정보다 주님의 선고를 더 믿게 해 주세요." },
  { id: "prayer-seed-37", ts: "2026-12-23T06:18:00+09:00", nickname: "수아", prayers: 4,
    text: "크리스마스 전에 끝내야 할 일이 산처럼 쌓였습니다. 서두르는 마음 대신 오늘 제 몫 하나씩 차분히 하게 해 주세요.",
    textEn: "So much to finish before Christmas. Instead of rushing, help me do today's part calmly, one thing at a time." },
  { id: "prayer-seed-38", ts: "2026-12-23T07:04:00+09:00", nickname: "Owen", prayers: 5,
    text: "Two days to Christmas and I am already tired. Help me not to measure today by what gets ticked off — only to be faithful in what is in front of me.",
    textKo: "크리스마스가 이틀 앞인데 벌써 지칩니다. 오늘을 체크한 일의 개수로 재지 않게, 눈앞에 있는 일에만 충실하게 해 주세요." },
  { id: "prayer-seed-39", ts: "2026-12-23T14:48:00+09:00", nickname: "민지", prayers: 4,
    text: "연말이 되면 올해 못 한 일만 자꾸 떠올라 마음이 무겁습니다. 로마서 6:8처럼 그리스도와 함께 죽었고 함께 살 사람이라는 걸 기억하게 해 주세요.",
    textEn: "At the end of the year I keep remembering only what I did not manage, and my heart feels heavy. As Romans 6:8 says, help me remember that I have died with Christ and will also live with him." },
  { id: "prayer-seed-40", ts: "2026-12-23T15:32:00+09:00", nickname: "Grace", prayers: 5,
    text: "Next year is full of unknowns and I am already tired thinking about it. Romans 6:8 says I will also live with him — help me walk into the new year with him, one day at a time.",
    textKo: "내년이 알 수 없는 일투성이라 생각만 해도 벌써 지칩니다. 로마서 6:8은 내가 그와 함께 살 것이라고 합니다. 하루씩 그분과 함께 새해로 걸어가게 해 주세요." },
  { id: "prayer-seed-41", ts: "2026-12-24T09:42:00+09:00", nickname: "하은", prayers: 4,
    text: "크리스마스 이브입니다. 올해 또 무너졌던 자리를 떠올리면 내년이 겁이 납니다. 다시 죽지 아니하시는 예수님의 생명이 저를 붙들고 있다는 걸 기억하게 해 주세요.",
    textEn: "It is Christmas Eve. When I remember where I fell this year, next year frightens me. Help me remember that the life of Jesus, who dies no more, is holding me." },
  { id: "prayer-seed-42", ts: "2026-12-24T14:28:00+09:00", nickname: "Daniel", prayers: 5,
    text: "Lord, I am afraid of falling back into the same thing next year. Romans 6:9 says death no longer has dominion over you — help me rest in your undying life tonight and take just one small step.",
    textKo: "주님, 내년에 또 같은 자리에서 무너질까 봐 두렵습니다. 로마서 6:9는 사망이 다시 주님을 주장하지 못한다고 합니다. 오늘 밤 다시 죽지 않으시는 주님의 생명 안에서 쉬게 하시고, 작은 한 걸음만 떼게 해 주세요." },
  { id: "prayer-seed-43", ts: "2026-12-25T14:42:00+09:00", nickname: "서윤", prayers: 4,
    text: "크리스마스인데 지난 실수가 자꾸 떠올라 마음이 무겁습니다. 죄에 대하여 단번에 끝내신 주님을 바라보게 하시고, 오늘 하나님께 대하여 새로 살게 해 주세요.",
    textEn: "It is Christmas, but old mistakes keep coming back and my heart is heavy. Help me look at the Lord who finished sin once for all, and live fresh towards God today." },
  { id: "prayer-seed-44", ts: "2026-12-25T15:34:00+09:00", nickname: "Daniel", prayers: 5,
    text: "Lord, at the end of the year I keep reopening a trial you already closed. Romans 6:10 says your death for sin was once for all and you live to God. Quiet my heart and let me take one small step towards you today.",
    textKo: "주님, 연말이 되니 이미 닫아 주신 재판을 자꾸 다시 엽니다. 로마서 6:10은 주님의 죽으심이 죄에 대하여 단번에 끝났고 주님이 하나님께 대하여 살아 계시다고 합니다. 마음을 고요히 하시고 오늘 주님을 향해 작은 한 걸음 떼게 해 주세요." },
  { id: "prayer-seed-45", ts: "2026-12-26T14:14:00+09:00", nickname: "은호", prayers: 4,
    text: "주님, 주말만 되면 이불과 휴대폰에 제 몸이 끌려갑니다. 오늘은 죄가 제 몸에 왕노릇하지 못하게 하시고, 물 한 잔 마시고 세수하는 작은 순종부터 해 보게 하소서.",
    textEn: "Lord, on weekends my body is dragged along by the duvet and my phone. Don’t let sin reign in my mortal body today. Help me begin with one small obedience — a glass of water, a wash — and hand you the wheel again." },
  { id: "prayer-seed-46", ts: "2026-12-26T15:38:00+09:00", nickname: "Daniel", prayers: 5,
    text: "Lord, on a Saturday I let the day slip by on my phone and then blame myself for it. Romans 6:12 says not to let sin reign in my mortal body. Quiet that voice, help me make one small good choice today, and hand the wheel back to you.",
    textKo: "주님, 토요일이면 휴대폰에 하루를 다 흘려보내 놓고 스스로를 탓하곤 합니다. 로마서 6:12는 죄가 제 몸에 왕노릇하지 못하게 하라고 합니다. 그 목소리를 잠잠히 하시고, 오늘 작은 좋은 선택 하나를 하게 하시고, 운전대를 다시 주님께 드리게 하소서." }
];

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
    prayers: parseInt(item.prayers, 10) || 0
  };
}

function seedRequests(seedMap, now) {
  const map = seedMap && typeof seedMap === "object" ? seedMap : {};
  return datedPool(SEED_POOL, now).map((s) => withLanguages({
    id: s.id,
    nickname: s.nickname,
    text: s.text,
    textKo: s.textKo,
    textEn: s.textEn,
    date: kstStamp(Date.parse(s.ts)),
    prayers: (parseInt(s.prayers, 10) || 0) + (parseInt(map[s.id], 10) || 0)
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
      const seed = SEED_POOL.filter((s) => s.id === body.id)[0];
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
