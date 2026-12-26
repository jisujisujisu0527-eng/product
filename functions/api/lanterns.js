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
// The starter lamps keep the room from opening empty on the first night. Each
// lamp carries the fixed time it was lit (`ts`), so a lamp lit on the 21st still
// shows the 21st tonight; the daily update adds one or two new lamps dated that
// day. See ../_lib/daily-seed.js.

import { translatePair, guessLang } from "../_lib/bilingual.js";
import { datedPool } from "../_lib/daily-seed.js";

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
// 한국어로 보기" button has something true to show. Each lamp keeps the fixed
// time it was lit (`ts`); the daily update adds one or two new lamps dated that
// day. See ../_lib/daily-seed.js.
const SEED_POOL = [
  { id: "seed-01", ts: "2026-12-11T17:53:00+09:00", name: "Hannah", city: "London", cityKo: "런던", amens: 11,
    text: "A long day on the Northern line, and a friend who texted first. Thank you for small mercies.",
    textKo: "노던선에서 길었던 하루였는데, 먼저 연락해 준 친구가 있었어요. 작은 은혜를 주셔서 감사합니다." },
  { id: "seed-02", ts: "2026-12-11T19:12:00+09:00", name: "은수", city: "Seoul", cityKo: "서울", amens: 17,
    text: "오늘 면접에서 떨어졌어요. 그래도 내일 아침은 다시 와 주겠죠. 그 아침까지 견디게 해 주세요.",
    textEn: "I did not get the job I interviewed for today. Tomorrow morning will still come, though. Help me hold on until it does." },
  { id: "seed-03", ts: "2026-12-11T19:24:00+09:00", name: "Tom", city: "Manchester", cityKo: "맨체스터", amens: 6,
    text: "Rain all day and two shifts to go. Give me strength for the quiet ones, and for the people I serve.",
    textKo: "하루 종일 비가 내리고 교대가 두 번 남았어요. 말없이 견디는 사람들과 제가 돌보는 사람들에게 힘을 주세요." },
  { id: "seed-04", ts: "2026-12-11T19:42:00+09:00", name: "지훈", city: "Busan", cityKo: "부산", amens: 23,
    text: "아버지 수술이 내일 아침입니다. 의사 선생님 손을 붙드시고, 아버지 마음을 평안히 하소서.",
    textEn: "My father's operation is tomorrow morning. Steady the surgeon's hands, and give my father a quiet heart." },
  { id: "seed-05", ts: "2026-12-11T20:36:00+09:00", name: "Amy", city: "Edinburgh", cityKo: "에든버러", amens: 27,
    text: "First Christmas without Mum. The flat is very quiet tonight. Sit with me a while.",
    textKo: "엄마 없이 맞는 첫 크리스마스예요. 오늘 밤 집이 아주 조용합니다. 잠시만 곁에 앉아 주세요." },
  { id: "seed-06", ts: "2026-12-11T23:00:00+09:00", name: "수진", city: "Incheon", cityKo: "인천", amens: 9,
    text: "아이 둘 재우고 나서야 겨우 앉았습니다. 이 한 줄이 오늘의 기도예요. 남은 하루도 지켜 주세요.",
    textEn: "I have only just sat down after getting the two of them to sleep. This one line is today's prayer. Watch over the rest of the day." },
  { id: "seed-07", ts: "2026-12-12T20:35:00+09:00", name: "Daniel", city: "Leeds", cityKo: "리즈", amens: 13,
    text: "Exam on Monday. I am not asking for an easy paper — just a steady heart and a clear head.",
    textKo: "월요일에 시험이 있어요. 쉬운 문제를 달라는 게 아니라, 흔들리지 않는 마음과 맑은 머리를 달라는 기도입니다." },
  { id: "seed-08", ts: "2026-12-12T20:38:00+09:00", name: "민지", city: "Daegu", cityKo: "대구", amens: 15,
    text: "친구와 다툰 뒤에 아무 말도 못 했어요. 내일 먼저 다가갈 용기와, 부드러운 말 한마디를 주세요.",
    textEn: "I could not say a word after falling out with a friend. Give me the courage to go to her first tomorrow, and one gentle sentence." },
  { id: "seed-09", ts: "2026-12-12T21:45:00+09:00", name: "Ruth", city: "Bristol", cityKo: "브리스틀", amens: 19,
    text: "Night shift on the ward. For everyone lying awake in it tonight, and for the staff beside them.",
    textKo: "병동 야간 근무 중입니다. 오늘 밤 잠 못 이루고 있는 모든 사람과, 그 곁을 지키는 사람들을 위해 기도합니다." },
  { id: "seed-10", ts: "2026-12-12T22:29:00+09:00", name: "Sam", city: "Birmingham", cityKo: "버밍엄", amens: 12,
    text: "I stretched the truth at work and it has been sitting on my chest all week. Make me brave enough to put it right.",
    textKo: "직장에서 사실을 조금 꾸며 댔는데, 일주일 내내 마음에 걸립니다. 바로잡을 만큼 용기 있게 해 주세요." },
  { id: "seed-11", ts: "2026-12-12T23:05:00+09:00", name: "현우", city: "Gwangju", cityKo: "광주", amens: 8,
    text: "취업 준비가 길어지네요. 조급한 마음을 내려놓고, 오늘 할 수 있는 한 가지에 집중하게 해 주세요.",
    textEn: "The job search is taking longer than I thought. Help me put down the hurry and give today's one thing my full attention." },
  { id: "seed-12", ts: "2026-12-12T23:38:00+09:00", name: "Claire", city: "Cardiff", cityKo: "카디프", amens: 21,
    text: "Our little one finally slept through. Thank you for this ordinary, good day — help me not to miss it.",
    textKo: "우리 아이가 드디어 밤새 잤어요. 이 평범하고 좋은 하루를 주셔서 감사합니다. 놓치지 않게 해 주세요." },
  { id: "seed-13", ts: "2026-12-13T18:08:00+09:00", name: "Grace", city: "Glasgow", cityKo: "글래스고", amens: 25,
    text: "I do not have the words tonight. You know the room I am sitting in, and you know why. That is enough.",
    textKo: "오늘은 할 말이 없어요. 제가 어느 방에 앉아 있는지, 왜인지도 아시죠. 그걸로 충분합니다." },
  { id: "seed-14", ts: "2026-12-13T19:30:00+09:00", name: "서연", city: "Suwon", cityKo: "수원", amens: 16,
    text: "오늘은 아무 일도 없었는데 마음이 텅 비었습니다. 점심에 읽은 말씀 한 줄 붙들고 자러 갑니다.",
    textEn: "Nothing happened today, and yet my heart felt hollow. I am going to bed holding one line of the reading at lunchtime." },
  { id: "seed-15", ts: "2026-12-13T20:22:00+09:00", name: "Peter", city: "London", cityKo: "런던", amens: 10,
    text: "For my neighbour who lives alone and keeps the curtains closed. Give me the nerve to knock on the door this week.",
    textKo: "혼자 살면서 커튼을 늘 닫아 두는 이웃이 있어요. 이번 주에 용기를 내어 문을 두드릴 수 있게 해 주세요." },
  { id: "seed-16", ts: "2026-12-13T20:57:00+09:00", name: "유진", city: "Daejeon", cityKo: "대전", amens: 14,
    text: "성적표를 봤어요. 실수한 저를 미워하지 않게, 다시 일어날 힘을 주세요. 은혜가 더 크다는 걸 믿고 싶어요.",
    textEn: "I saw my marks. Help me not to hate myself for the mistakes, and give me strength to get up again. I want to believe grace is bigger." },
  { id: "seed-17", ts: "2026-12-13T21:34:00+09:00", name: "Nadia", city: "Manchester", cityKo: "맨체스터", amens: 18,
    text: "New city, no friends yet, and the dark comes at half four. One honest conversation would be enough.",
    textKo: "새 도시에 왔는데 아직 친구가 없고, 네 시 반이면 벌써 어두워집니다. 진심이 오가는 대화 한 번이면 충분할 텐데요." },
  { id: "seed-18", ts: "2026-12-13T22:18:00+09:00", name: "Noah", city: "Edinburgh", cityKo: "에든버러", amens: 7,
    text: "Walked home in the dark after the bus was late, and the verse on my lock screen was the right one. Thank you.",
    textKo: "버스가 늦어 어둠 속을 걸어 집에 왔는데, 잠금 화면에 있던 말씀이 딱 맞았어요. 감사합니다." },
  { id: "seed-19", ts: "2026-12-15T05:42:00+09:00", name: "미래", city: "Jeonju", cityKo: "전주", amens: 12,
    text: "로마서 6:11을 오늘 새벽에 읽었어요. 점수표를 내려놓고 살아 있는 자로 여기는 일이 아직 서툽니다.",
    textEn: "I read Romans 6:11 before dawn today. Putting the score sheet down and counting myself alive is still new to me." },
  { id: "seed-20", ts: "2026-12-15T17:57:00+09:00", name: "Emily", city: "Sheffield", cityKo: "셰필드", amens: 9,
    text: "Romans 6:11 on the bus this morning. I keep scoring myself on things nobody is marking. Letting that go tonight.",
    textKo: "오늘 아침 버스에서 로마서 6:11을 읽었어요. 아무도 채점하지 않는 일에 혼자 점수를 매기고 있었네요. 오늘 밤은 그걸 내려놓습니다." },
  { id: "seed-21", ts: "2026-12-13T23:10:00+09:00", name: "John", city: "Belfast", cityKo: "벨파스트", amens: 20,
    text: "Praying for my son who has stopped coming to church. Keep the door open and my mouth gentle.",
    textKo: "교회에 나오지 않는 아들을 위해 기도합니다. 문은 열어 두고, 제 입은 부드럽게 해 주세요." },
  { id: "seed-22", ts: "2026-12-14T17:57:00+09:00", name: "하늘", city: "Changwon", cityKo: "창원", amens: 11,
    text: "남편과 오늘 크게 다퉜습니다. 잠들기 전에 먼저 사과할 수 있게 해 주세요.",
    textEn: "My husband and I had a bad row today. Let me be the one who says sorry before we sleep." },
  { id: "seed-23", ts: "2026-12-14T19:11:00+09:00", name: "Sophie", city: "Nottingham", cityKo: "노팅엄", amens: 8,
    text: "Three loads of washing, a poorly child, a late meeting. Nothing holy about today, and yet here I am, thankful.",
    textKo: "빨래 세 번, 아픈 아이, 늦은 회의. 거룩한 구석이라곤 없는 하루인데, 그래도 여기서 감사하고 있습니다." },
  { id: "seed-24", ts: "2026-12-14T20:30:00+09:00", name: "정민", city: "Ulsan", cityKo: "울산", amens: 7,
    text: "야근하고 돌아온 버스에서 이 방을 열었어요. 누군가 같은 시간에 기도하고 있다는 게 위로입니다.",
    textEn: "I opened this room on the bus home from a late shift. Someone else praying at the same hour is a comfort." },
  { id: "seed-25", ts: "2026-12-14T22:45:00+09:00", name: "Liam", city: "Liverpool", cityKo: "리버풀", amens: 14,
    text: "I prayed for the first time in months last night. It was one sentence. It counted.",
    textKo: "어젯밤 몇 달 만에 처음 기도했습니다. 한 문장이었지만, 그것도 기도였습니다." },
  { id: "seed-26", ts: "2026-12-14T22:53:00+09:00", name: "혜원", city: "Seoul", cityKo: "서울", amens: 10,
    text: "시험을 망쳤다는 아이 말에 아무 말도 못 했습니다. 내일은 먼저 안아 주게 해 주세요.",
    textEn: "My child told me they ruined an exam and I said nothing. Let me be the one who hugs first tomorrow." },
  { id: "seed-27", ts: "2026-12-14T23:36:00+09:00", name: "Martha", city: "Oxford", cityKo: "옥스퍼드", amens: 21,
    text: "Waiting for a biopsy result. The waiting is its own kind of night.",
    textKo: "조직검사 결과를 기다리고 있습니다. 기다린다는 것도 나름의 밤이네요." },
  { id: "seed-28", ts: "2026-12-15T18:42:00+09:00", name: "태윤", city: "Jeju", cityKo: "제주", amens: 6,
    text: "바다 일 마치고 들어와 이 등불을 켭니다. 오늘도 무사히 지나갔습니다.",
    textEn: "In from a day on the water, lighting this lamp. The day went by safely again." },
  { id: "seed-29", ts: "2026-12-15T20:17:00+09:00", name: "Chloe", city: "Brighton", cityKo: "브라이턴", amens: 9,
    text: "Our hall is cold and the boiler has given up. Help us keep the door open anyway.",
    textKo: "모임 장소 난방이 고장 나서 안이 춥습니다. 그래도 문은 열어 두게 해 주세요." },
  { id: "seed-30", ts: "2026-12-15T21:19:00+09:00", name: "승우", city: "Bucheon", cityKo: "부천", amens: 8,
    text: "어머니와 통화하고 나면 마음이 무겁습니다. 짧은 말 한마디를 잘 건네게 해 주세요.",
    textEn: "Every call with my mother leaves me heavy. Teach me to say one short, kind thing." },
  { id: "seed-31", ts: "2026-12-15T22:05:00+09:00", name: "Isaac", city: "Cambridge", cityKo: "케임브리지", amens: 12,
    text: "Finished term. Tired in a way sleep does not fix. Rest that you give, not the kind I earn.",
    textKo: "학기를 마쳤습니다. 잠으로 풀리지 않는 피로입니다. 제가 버는 쉼이 아니라 주시는 쉼을 주세요." },
  { id: "seed-32", ts: "2026-12-15T22:20:00+09:00", name: "다은", city: "Daegu", cityKo: "대구", amens: 13,
    text: "다이어트도, 공부도, 신앙도 다 점수가 됐어요. 오늘은 채점을 잠시 멈추고 싶습니다.",
    textEn: "Diet, study, even faith — all of it turned into marks. Tonight I want to stop marking myself." },
  { id: "seed-33", ts: "2026-12-16T17:23:00+09:00", name: "Eve", city: "Durham", cityKo: "더럼", amens: 11,
    text: "A friend is grieving and I keep saying the wrong thing. Give me fewer words and more sitting still.",
    textKo: "상심한 친구에게 자꾸 틀린 말을 합니다. 말은 줄이고 곁에 더 오래 앉아 있게 해 주세요." },
  { id: "seed-34", ts: "2026-12-16T19:26:00+09:00", name: "준호", city: "Goyang", cityKo: "고양", amens: 15,
    text: "오늘 첫 출근한 날이었습니다. 서툰 저를 오늘 하루만 봐주세요.",
    textEn: "First day at a new job today. Be gentle with how clumsy I was." },
  { id: "seed-35", ts: "2026-12-16T19:56:00+09:00", name: "Rebecca", city: "Swansea", cityKo: "스완지", amens: 19,
    text: "Mine is on for my grandmother tonight, who is ninety-one and forgets my name.",
    textKo: "오늘 밤은 할머니를 위해 등불을 켭니다. 아흔한 살이고, 제 이름을 자꾸 잊으세요." },
  { id: "seed-36", ts: "2026-12-16T21:54:00+09:00", name: "은서", city: "Chuncheon", cityKo: "춘천", amens: 7,
    text: "이사 온 지 일주일, 아직 상자를 다 못 풀었습니다. 이 집이 집이 되게 해 주세요.",
    textEn: "A week in the new flat and half the boxes are still shut. Let this place become home." },
  { id: "seed-37", ts: "2026-12-16T22:09:00+09:00", name: "Aaron", city: "Aberdeen", cityKo: "애버딘", amens: 10,
    text: "Winter here is dark by three. I light this and go to bed early again. Keep my heart soft through the dark months.",
    textKo: "여기 겨울은 세 시면 어둡습니다. 등불을 켜고 또 일찍 잡니다. 어두운 계절 동안 마음이 굳지 않게 해 주세요." },
  { id: "seed-38", ts: "2026-12-16T22:25:00+09:00", name: "지안", city: "Sejong", cityKo: "세종", amens: 12,
    text: "아이가 열이 나서 밤새 못 잤습니다. 먼저 아이를 낫게 해 주세요, 제 피로는 그다음입니다.",
    textEn: "The child has a fever and I have not slept. Heal them first; my tiredness can wait." },
  { id: "seed-39", ts: "2026-12-16T22:55:00+09:00", name: "Kate", city: "York", cityKo: "요크", amens: 8,
    text: "I said yes to too many things again. Teach me to say no without feeling guilty.",
    textKo: "이번 주에도 너무 많은 일에 '네'라고 했습니다. 미안해하지 않고 거절하는 법을 가르쳐 주세요." },
  { id: "seed-40", ts: "2026-12-16T23:23:00+09:00", name: "성민", city: "Pohang", cityKo: "포항", amens: 16,
    text: "고등학교 동창이 세상을 떠났다는 소식을 들었습니다. 남은 사람들을 붙들어 주세요.",
    textEn: "I heard a school friend has died. Hold the people he left behind." },
  { id: "seed-41", ts: "2026-12-17T19:28:00+09:00", name: "Luke", city: "Nottingham", cityKo: "노팅엄", amens: 9,
    text: "Working alone in the shop tonight. Nobody will count how well I close up. Let me do it properly anyway.",
    textKo: "오늘 밤 가게에서 혼자 일합니다. 제가 얼마나 잘 정리했는지 아무도 세지 않겠지요. 그래도 제대로 하게 해 주세요." },
  { id: "seed-42", ts: "2026-12-17T20:27:00+09:00", name: "지우", city: "Daejeon", cityKo: "대전", amens: 11,
    text: "고린도전서 4:1~2 — 맡은 자에게 구할 것은 충성이라니, 오늘 제 몫을 조용히 다 해 보겠습니다.",
    textEn: "1 Corinthians 4:1-2 — what is required of stewards is faithfulness. I will quietly finish my part today." },
  { id: "seed-43", ts: "2026-12-19T18:30:00+09:00", name: "Grace", city: "Leeds", cityKo: "리즈", amens: 14,
    text: "오늘 밤 버스에서 로마서 6:3을 읽었습니다. 옆에 아무도 내 이름을 모르지만, 저는 그리스도 예수와 이어져 있습니다.",
    textEn: "Read Romans 6:3 on the bus tonight. Nobody around me knows my name, but I am joined to Christ Jesus." },
  { id: "seed-44", ts: "2026-12-19T19:44:00+09:00", name: "태윤", city: "Busan", cityKo: "부산", amens: 9,
    text: "모임에서 혼자 겉도는 기분이었는데, 로마서 6:3은 이미 그리스도 예수와 합하여 세례 받은 우리라고 합니다. 그 말씀 붙들고 하루를 마칩니다.",
    textEn: "I felt on the edge of the group tonight. Romans 6:3 says we were baptised into Christ Jesus — I will end the day holding on to that." },
  { id: "seed-45", ts: "2026-12-20T18:13:00+09:00", name: "하람", city: "Manchester", cityKo: "맨체스터", amens: 12,
    text: "연말이라 한 해가 허무하게 느껴지는 밤입니다. 그래도 로마서 6:5는 부활에 연합한 자가 되리라고 합니다. 그 말씀 붙들고 다시 일어나겠습니다.",
    textEn: "A year-end night when the whole year feels empty. Still, Romans 6:5 says we will be part of his resurrection. I will get up again holding on to that." },
  { id: "seed-46", ts: "2026-12-20T20:15:00+09:00", name: "Ella", city: "Bristol", cityKo: "브리스틀", amens: 10,
    text: "겨울 지친 마음으로 로마서 6:5를 읽었습니다. 땅속 뿌리처럼, 제 안에도 부활의 생명이 살아 있음을 믿습니다.",
    textEn: "Read Romans 6:5 with a tired winter heart. I believe that, like a root under the soil, resurrection life is alive in me too." },
  { id: "seed-47", ts: "2026-12-21T20:31:00+09:00", name: "은서", city: "Seoul", cityKo: "서울", amens: 11,
    text: "또 같은 실수를 하고 자책하던 밤에 로마서 6:6을 읽었습니다. 옛 사람은 이미 십자가에 못 박혔으니, 저는 더 이상 죄의 종이 아니라고 붙들어 봅니다.",
    textEn: "On a night I made the same mistake again and blamed myself, I read Romans 6:6. Our old man was crucified with him, so I am holding on to this: I am no longer a slave to sin." },
  { id: "seed-48", ts: "2026-12-21T21:37:00+09:00", name: "Liam", city: "Leeds", cityKo: "리즈", amens: 8,
    text: "오늘 일을 미루고 나서 스스로에게 화가 났습니다. 그래도 로마서 6:6은 다시는 죄에게 종노릇 하지 아니하려 함이라고 합니다. 내일은 작은 한 걸음만 떼 보겠습니다.",
    textEn: "I put things off today and got angry with myself. Still, Romans 6:6 says we would no longer be in bondage to sin. I will take just one small step tomorrow." },
  { id: "seed-49", ts: "2026-12-22T22:15:00+09:00", name: "하윤", city: "Seoul", cityKo: "서울", amens: 10,
    text: "밤에 지난 실수가 자꾸 떠올라 나를 탓하고 있었습니다. 로마서 6:7을 읽고, 그 재판은 이미 끝났다고 생각하니 마음이 조금 놓입니다.",
    textEn: "At night my past mistakes kept coming back and I was blaming myself. Reading Romans 6:7, thinking that this trial is already over, my heart is a little lighter." },
  { id: "seed-50", ts: "2026-12-22T23:26:00+09:00", name: "Ethan", city: "Bristol", cityKo: "브리스틀", amens: 7,
    text: "비 오는 저녁 길에서 오늘의 말씀을 읽었습니다. 죄에서 벗어나 의롭다 하심을 얻은 사람이라는 말씀이 계속 제 안에 머물러 있습니다.",
    textEn: "I read today’s verse walking home on a wet evening. The words that I have been freed from sin and called righteous are staying with me." },
  { id: "seed-51", ts: "2026-12-23T00:52:00+09:00", name: "미영", city: "Daejeon", cityKo: "대전", amens: 6,
    text: "크리스마스 준비로 분주한 밤, 잠시 이 등불을 켜고 숨을 고릅니다. 오늘 하루도 무사히 지나갔습니다. 감사합니다.",
    textEn: "A busy night getting ready for Christmas. I light this lamp for a moment and take a breath. Today went by safely. Thank you." },
  { id: "seed-52", ts: "2026-12-23T06:25:00+09:00", name: "Abigail", city: "York", cityKo: "요크", amens: 8,
    text: "Two sleeps till Christmas and the house is loud and warm. Thank you for this ordinary, busy, good morning.",
    textKo: "크리스마스가 이틀 앞이고 집 안이 시끄럽고 따뜻합니다. 평범하고 바쁘고 좋은 이 아침을 주셔서 감사합니다." },
  { id: "seed-53", ts: "2026-12-23T14:12:00+09:00", name: "소윤", city: "Suwon", cityKo: "수원", amens: 5,
    text: "올해를 정리하다 마음이 가라앉았는데, 창가에 이 등불을 켜고 로마서 6:8을 읽었습니다. 함께 죽었으면 함께 살 거라는 말씀이 내일을 기다리게 합니다.",
    textEn: "Sorting out the year left me a little down. I lit this lamp by the window and read Romans 6:8 — if we died with him, we will also live with him. It makes me want to wait for tomorrow." },
  { id: "seed-54", ts: "2026-12-23T15:44:00+09:00", name: "Oliver", city: "Leeds", cityKo: "리즈", amens: 6,
    text: "A grey afternoon in Leeds, and the Christmas lights are already on. Romans 6:8 keeps me steady: we will also live with him.",
    textKo: "리즈의 흐린 오후, 크리스마스 불빛이 벌써 켜졌어요. 로마서 6:8이 마음을 붙들어 줍니다. 우리는 또한 그와 함께 살 것입니다." },
  { id: "seed-55", ts: "2026-12-24T10:06:00+09:00", name: "지안", city: "Incheon", cityKo: "인천", amens: 5,
    text: "성탄 이브 오전, 창가에 등불을 켜고 로마서 6:9를 읽습니다. 다시 죽지 아니하시는 주님을 생각하니 올해의 넘어짐이 결말처럼 느껴지지 않습니다.",
    textEn: "Christmas Eve morning. I lit this lamp by the window and read Romans 6:9. Thinking of the Lord who dies no more, this year’s falls no longer feel like the ending." },
  { id: "seed-56", ts: "2026-12-24T14:52:00+09:00", name: "Sophie", city: "Oxford", cityKo: "옥스퍼드", amens: 6,
    text: "Christmas Eve in Oxford, mince pies in the oven and rain on the glass. Romans 6:9: death no longer has dominion over him. A quiet, steady hope for tonight.",
    textKo: "옥스퍼드의 성탄 이브, 오븐에는 민스 파이, 창에는 비가 내립니다. 로마서 6:9: 사망이 다시 그를 주장하지 못합니다. 오늘 밤 조용하고 단단한 소망입니다." },
  { id: "seed-57", ts: "2026-12-25T14:14:00+09:00", name: "민지", city: "Seoul", cityKo: "서울", amens: 5,
    text: "크리스마스 오후, 창밖에 눈이 그치고 집이 조용해졌어요. 올해 지난 실수가 자꾸 떠올랐는데, 로마서 6:10 ‘죄에 대하여 단번에 죽으심’이 마음을 가만히 눌러 주었습니다.",
    textEn: "Christmas afternoon, the snow has stopped and the house has gone quiet. Old mistakes from this year kept coming back, and ‘he died to sin one time’ from Romans 6:10 settled my heart." },
  { id: "seed-58", ts: "2026-12-25T15:46:00+09:00", name: "Oliver", city: "Bristol", cityKo: "브리스톨", amens: 4,
    text: "Christmas Day in Bristol. The roast is done and the washing-up can wait. Romans 6:10: he died to sin once, and lives to God. A quiet, finished peace tonight.",
    textKo: "브리스톨의 크리스마스 날. 로스트 요리는 끝났고 설거지는 기다려도 되겠지요. 로마서 6:10: 죄에 대하여 단번에 죽으시고 하나님께 대하여 사시는 주님. 오늘 밤 조용히, 이미 끝난 평화입니다." },
  { id: "seed-59", ts: "2026-12-26T13:50:00+09:00", name: "하늘", city: "Seoul", cityKo: "서울", amens: 5,
    text: "토요일 오후, 창가에 등불을 켜고 로마서 6:12를 읽습니다. ‘죄로 너희 죽을 몸에 왕노릇하지 못하게 하여.’ 오늘 하루 내 몸의 운전대를 예수님께 드려 봅니다. 작은 좋은 일 하나부터요.",
    textEn: "Saturday afternoon, I lit this lamp by the window and read Romans 6:12 — don’t let sin reign in your mortal body. Today I am handing the wheel of my body to Jesus, starting with one small good thing." },
  { id: "seed-60", ts: "2026-12-26T15:44:00+09:00", name: "Sophie", city: "Oxford", cityKo: "옥스퍼드", amens: 4,
    text: "A cold grey Saturday in Oxford. The phone is on the far table and the kettle is on. Romans 6:12: don’t let sin reign in your mortal body. A cuppa and one small good choice — that is enough for today.",
    textKo: "옥스퍼드의 춥고 흐린 토요일. 휴대폰은 먼 테이블에 두고 주전자를 올렸어요. 로마서 6:12: 죄로 너희 죽을 몸에 왕노릇하지 못하게 하여. 따뜻한 차 한 잔과 작은 좋은 선택 하나면 오늘은 충분합니다." }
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
    amens: parseInt(item.amens, 10) || 0
  };
}

function seeds(amenMap, now) {
  return datedPool(SEED_POOL, now).map((s) => withLanguages({
    id: s.id,
    name: s.name,
    city: s.city,
    cityKo: s.cityKo,
    text: s.text,
    textKo: s.textKo,
    textEn: s.textEn,
    ts: new Date(Date.parse(s.ts)).toISOString(),
    amens: (parseInt(s.amens, 10) || 0) + (parseInt(amenMap[s.id], 10) || 0)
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
      const known = SEED_POOL.some((s) => s.id === id);
      if (!known) return json({ error: "lantern_not_found" }, 404);
      const amenMap = await readAmenMap(db);
      amenMap[id] = (parseInt(amenMap[id], 10) || 0) + 1;
      await db.put(KEY_AMENS, JSON.stringify(amenMap));
      const seed = SEED_POOL.filter((s) => s.id === id)[0];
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

  return json({ ok: true, lantern: withLanguages(lamp), total: stored.length + datedPool(SEED_POOL, Date.now()).length });
}
