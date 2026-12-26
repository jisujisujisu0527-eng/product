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
//
// Each starter note carries the fixed time it was first posted (`ts`), so a
// note written on the 21st keeps that date while the daily update adds one or
// two new notes dated today. See ../_lib/daily-seed.js.

import { translatePair, guessLang } from "../_lib/bilingual.js";
import { datedPool } from "../_lib/daily-seed.js";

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

const SEED_POOLS = {
  "romans-6-11": [
    { name: "현주", ts: "2026-12-15T10:39:00+09:00", lang: "ko",
      ko: "끊고 싶은 게 또 생각났는데, ‘나는 그게 아니야’라고 말해 봤어요. 생각보다 마음이 가벼웠습니다.",
      en: "The old thing came to mind again, so I said out loud, ‘that is not who I am.’ Lighter than I expected." },
    { name: "Mark", ts: "2026-12-15T11:16:00+09:00", lang: "en",
      en: "Baptised last spring. Still learning that this is a position, not a performance.",
      ko: "지난봄에 세례를 받았어요. 이게 성과가 아니라 신분이라는 걸 아직 배우는 중입니다." },
    { name: "서연", ts: "2026-12-15T18:31:00+09:00", lang: "ko",
      ko: "죄에 대하여 죽었다는 말이 무섭게만 느껴졌는데, 오늘은 편안하게 읽혔어요.",
      en: "‘Died to sin’ used to frighten me. Today it read like relief." },
    { name: "Daniel", ts: "2026-12-15T21:29:00+09:00", lang: "en",
      en: "Read it before the school run. ‘Count yourselves’ — like a sum I am actually allowed to do.",
      ko: "아이 학교 보내기 전에 읽었어요. ‘여길지어다’ — 제가 해도 되는 셈 같았습니다." },
    { name: "유진", ts: "2026-12-16T09:47:00+09:00", lang: "ko",
      ko: "성적표를 접어 넣고 이 말씀을 읽었습니다. 오늘의 제 이름은 그 종이에 없어요.",
      en: "I folded the report away and read this. My name for today is not written on that sheet." },
    { name: "Emily", ts: "2026-12-16T13:32:00+09:00", lang: "en",
      en: "I keep scoring myself on things nobody is marking. Dead to that, alive to God — I want to live there.",
      ko: "아무도 채점하지 않는 일에 혼자 점수를 매기고 있었어요. 그건 죽은 것, 하나님께 살아 있는 것 — 그쪽에 살고 싶습니다." },
    { name: "지훈", ts: "2026-12-16T16:15:00+09:00", lang: "ko",
      ko: "누가 뭐라 했든 오늘 하루는 하나님 앞에서 살아 있는 사람으로 지나가려고요.",
      en: "Whatever anyone said, I want to go through today as someone alive before God." },
    { name: "Rachel", ts: "2026-12-16T20:03:00+09:00", lang: "en",
      en: "‘Alive to God’ sounded like a job until this morning. Now it sounds like a place to stand.",
      ko: "‘하나님께 대하여 살아 있는 자’가 오늘 아침까지는 숙제처럼 들렸는데, 이제는 서 있을 자리처럼 들립니다." }
  ],
  "romans-8-38-39": [
    { name: "Noah", ts: "2026-12-14T21:10:00+09:00", lang: "en",
      en: "Read it on the night bus with the shopping on my knees. Nothing can separate — still true.",
      ko: "장 본 것을 무릎에 올려놓은 채 밤버스에서 읽었어요. 끊을 수 없다니, 여전히 사실이네요." },
    { name: "은정", ts: "2026-12-14T17:49:00+09:00", lang: "ko",
      ko: "아이가 아파서 밤을 새웠습니다. 끊을 수 없다는 한 줄로 버텼습니다.",
      en: "The child was ill and I did not sleep. One line about nothing separating us carried me." },
    { name: "Claire", ts: "2026-12-15T22:11:00+09:00", lang: "en",
      en: "Death, life, angels, rulers — the list is longer than my worries. Good.",
      ko: "사망, 생명, 천사, 권세 — 제 걱정보다 목록이 깁니다. 그게 좋습니다." },
    { name: "민지", ts: "2026-12-15T22:44:00+09:00", lang: "ko",
      ko: "멀리 떨어진 곳이 없다는 말이, 오늘은 제가 멀리 있다고 느끼는 마음에 닿았습니다.",
      en: "‘Nothing can separate’ reached the part of me that felt far away today." },
    { name: "Peter", ts: "2026-12-16T07:41:00+09:00", lang: "en",
      en: "I prayed for my neighbour and got it wrong. Apparently loved anyway.",
      ko: "이웃을 위해 기도하고도 틀린 말을 했어요. 그래도 사랑받고 있다니 이상한 일입니다." },
    { name: "수진", ts: "2026-12-16T19:44:00+09:00", lang: "ko",
      ko: "아이 재우고 혼자 읽었습니다. 아무것도 끊을 수 없다니, 그 ‘아무것도’에 제 밤도 들어 있네요.",
      en: "I read it alone once the children were down. ‘Nothing’ can separate us — my night is inside that ‘nothing’." }
  ],
  "romans-6-2": [
    { name: "현주", ts: "2026-12-13T13:11:00+09:00", lang: "ko",
      ko: "끊고 싶은 게 또 생각났는데, ‘나는 그게 아니야’라고 말해 봤어요. 생각보다 마음이 가벼웠습니다.",
      en: "The old habit came back to mind, so I said out loud, ‘that is not who I am.’ Lighter than I expected." },
    { name: "Mark", ts: "2026-12-13T14:20:00+09:00", lang: "en",
      en: "Baptised last spring. Still learning that this is a position, not a performance.",
      ko: "지난봄에 세례를 받았어요. 이게 성과가 아니라 신분이라는 걸 아직 배우는 중입니다." },
    { name: "서연", ts: "2026-12-14T12:53:00+09:00", lang: "ko",
      ko: "죄에 대하여 죽었다는 말이 무섭게만 느껴졌는데, 오늘은 편안하게 읽혔어요.",
      en: "‘Died to sin’ used to frighten me. Today it read like relief." },
    { name: "Hannah", ts: "2026-12-14T17:02:00+09:00", lang: "en",
      en: "‘How can we still live in it?’ Paul sounds almost impatient. I needed the push.",
      ko: "‘어찌 그 가운데서 더 살리요’ — 바울이 조금 답답해하는 것 같아요. 오늘은 그 밀어붙임이 필요했습니다." },
    { name: "태윤", ts: "2026-12-15T10:54:00+09:00", lang: "ko",
      ko: "세례 받은 날이 떠오릅니다. 그때처럼 오늘도 ‘나는 이제 다른 사람’이라고 여기고 싶어요.",
      en: "I keep thinking of my baptism day. Today I want to count myself as someone different, the way I did then." },
    { name: "Martha", ts: "2026-12-15T18:30:00+09:00", lang: "en",
      en: "‘Dead to sin’ does not mean I never slip. It means the slip is not the address I live at.",
      ko: "‘죄에 대하여 죽었다’는 미끄러지지 않는다는 뜻이 아니라, 그 미끄러짐이 제가 사는 주소가 아니라는 뜻이네요." }
  ],
  "romans-5-15": [
    { name: "지훈", ts: "2026-12-12T10:53:00+09:00", lang: "ko",
      ko: "친구랑 비교하다가 하루를 다 써 버렸어요. 은혜는 비교로 줄어들지 않는다는 게 위로가 됩니다.",
      en: "I spent a whole day comparing myself with a friend. It helps that grace does not shrink when I do." },
    { name: "Rachel", ts: "2026-12-12T11:55:00+09:00", lang: "en",
      en: "One gift, many people. I keep forgetting the ‘many’ includes me.",
      ko: "한 선물이 많은 사람에게. 그 ‘많은’에 내가 들어 있다는 걸 자꾸 잊어요." },
    { name: "이선교", ts: "2026-12-13T13:17:00+09:00", lang: "ko",
      ko: "오늘 아무것도 이룬 게 없는데 사랑받았습니다. 이 셈이 아직 익숙하지 않아요.",
      en: "I achieved nothing today and was loved anyway. Still getting used to that arithmetic." },
    { name: "Kate", ts: "2026-12-13T17:31:00+09:00", lang: "en",
      en: "Someone else’s obedience made room for me. I do not understand it, and I am grateful.",
      ko: "다른 누군가의 순종이 제 자리를 만들어 주었습니다. 이해는 안 되지만 감사합니다." },
    { name: "미영", ts: "2026-12-14T17:45:00+09:00", lang: "ko",
      ko: "선물은 받는 것인데 자꾸 제가 벌려고 합니다. 오늘은 그냥 받아 보려고요.",
      en: "A gift is meant to be received, and I keep trying to earn it. Today I am going to just take it." },
    { name: "Isaac", ts: "2026-12-14T19:05:00+09:00", lang: "en",
      en: "One man's failure reached us all; one gift reached further. I do not understand the maths and I am not sorry.",
      ko: "한 사람의 실패가 우리 모두에게 닿았고, 한 분의 선물은 더 멀리 닿았습니다. 이 셈은 이해가 안 되지만 좋습니다." }
  ],
  "romans-5-16": [
    { name: "은정", ts: "2026-12-11T10:05:00+09:00", lang: "ko",
      ko: "실수하고 숨긴 일이 있었는데, 자책과 회개는 다르다는 말을 붙들고 오늘 인정하러 갑니다.",
      en: "I hid a mistake. Holding on to ‘self-blame is not repentance’, I am going to own it today." },
    { name: "Tom", ts: "2026-12-11T17:02:00+09:00", lang: "en",
      en: "The gift is not the same as the trespass. Reading that twice was enough for today.",
      ko: "은사는 범죄와 같지 않다 — 이 한 줄을 두 번 읽은 것으로 오늘은 충분합니다." },
    { name: "태윤", ts: "2026-12-12T07:44:00+09:00", lang: "ko",
      ko: "실수한 뒤에 일주일을 숨겨 두었습니다. 오늘 아침 먼저 말해 버렸어요. 생각보다 가볍습니다.",
      en: "I sat on a mistake for a week. This morning I said it first. Lighter than I feared." },
    { name: "Ruth", ts: "2026-12-12T22:47:00+09:00", lang: "en",
      en: "I put the pen down after reading this. Not everything needs a verdict.",
      ko: "이 말씀을 읽고 펜을 내려놓았습니다. 모든 일에 판결이 필요한 건 아니네요." },
    { name: "하늘", ts: "2026-12-13T14:43:00+09:00", lang: "ko",
      ko: "숨기고 있던 일을 남편에게 말했습니다. 심판이 아니라 이야기를 들었습니다.",
      en: "I told my husband what I had been hiding. He heard a story, not a verdict." },
    { name: "Emily", ts: "2026-12-13T21:56:00+09:00", lang: "en",
      en: "One trespass, one gift — and the gift gets the last word. I need that order kept straight.",
      ko: "한 범죄와 한 은사 — 마지막 말은 은사 쪽입니다. 그 순서가 자꾸 뒤집혀서 붙들고 있습니다." }
  ],
  "romans-5-17": [
    { name: "민지", ts: "2026-12-10T11:30:00+09:00", lang: "ko",
      ko: "기분에 끌려다니는 하루였어요. 생명으로 다스린다는 게 오늘은 ‘한 번 멈추는 것’으로 들렸습니다.",
      en: "A day spent being dragged around by my moods. ‘Reigning in life’ sounded like ‘stop once’ today." },
    { name: "Daniel", ts: "2026-12-10T19:11:00+09:00", lang: "en",
      en: "Moods pulled me round all day. ‘Reigning in life’ sounded like ‘stop once’ — so I stopped once.",
      ko: "하루 종일 기분이 저를 끌고 다녔어요. ‘생명으로 다스린다’가 ‘한 번 멈추기’로 들려서, 한 번 멈췄습니다." },
    { name: "서연", ts: "2026-12-11T14:30:00+09:00", lang: "ko",
      ko: "큰 결심은 못 했고 저녁에 한 번 멈췄을 뿐인데, 집에 가는 길이 달랐습니다.",
      en: "I made no big decision, only stopped once in the evening, and the walk home felt different." },
    { name: "Grace", ts: "2026-12-11T20:22:00+09:00", lang: "en",
      en: "Grace does not just cover the mess; it hands back a life. I want to live in that.",
      ko: "은혜는 엉망이 된 것을 덮는 데서 끝나지 않고 삶을 돌려줍니다. 그 안에 살고 싶습니다." },
    { name: "Noah", ts: "2026-12-12T11:58:00+09:00", lang: "en",
      en: "Reigning sounds too big for a Tuesday. So I took the small bit: one hour not led by my mood.",
      ko: "‘다스린다’는 말이 화요일 같은 날엔 너무 큽니다. 그래서 작은 것만: 기분에 끌려가지 않은 한 시간." },
    { name: "지안", ts: "2026-12-12T18:33:00+09:00", lang: "ko",
      ko: "아이 재우고 하루를 돌아봤더니, 제가 다스린 게 아니라 버틴 날이었어요. 그래도 은혜였습니다.",
      en: "Looking back after bedtime, I did not reign over today; I got through it. Still grace." }
  ],
  "romans-6-1-2": [
    { name: "Claire", ts: "2026-12-09T09:04:00+09:00", lang: "en",
      en: "Grace is not a rain check for next week's mistake. Needed to hear it plainly.",
      ko: "은혜는 다음 주 실수를 위해 미뤄 둔 표가 아니에요. 분명하게 듣고 싶었습니다." },
    { name: "민수", ts: "2026-12-09T20:36:00+09:00", lang: "ko",
      ko: "은혜가 넉넉하다는 말을 핑계로 쓰지 않게 해 주세요. 오늘 그렇게 쓰고 싶었거든요.",
      en: "Keep me from using ‘grace abounds’ as an excuse. I wanted to this morning." },
    { name: "Emily", ts: "2026-12-10T14:16:00+09:00", lang: "en",
      en: "‘Grace abounding’ is not permission, it is rescue. I keep mixing the two.",
      ko: "‘은혜가 더하리라’는 허락이 아니라 구원이에요. 자꾸 둘을 섞습니다." },
    { name: "세영", ts: "2026-12-10T19:24:00+09:00", lang: "ko",
      ko: "나쁜 습관 하나를 두고 ‘이 정도는 괜찮겠지’ 했습니다. 이 말씀이 그 문을 닫아 주었어요.",
      en: "I told myself one bad habit was fine. This verse closed that door for me." },
    { name: "Tom", ts: "2026-12-11T16:17:00+09:00", lang: "en",
      en: "The question is not what I can get away with, but who I am now. I forget that when I am tired.",
      ko: "문제는 어디까지 괜찮으냐가 아니라, 이제 내가 누구냐는 것이네요. 지칠 때 그걸 잊습니다." },
    { name: "유나", ts: "2026-12-11T21:42:00+09:00", lang: "ko",
      ko: "‘은혜가 더하리라’를 핑계로 미뤄 둔 일이 있습니다. 오늘은 손대 보려고요.",
      en: "I put something off behind ‘grace abounds’. Today I will touch it." }
  ],
  "psalm-23-1": [
    { name: "Noah", ts: "2026-12-09T21:30:00+09:00", lang: "en",
      en: "Read it on a night bus with the shopping on my knees. Still true.",
      ko: "장 본 것을 무릎에 올려놓은 채 밤버스에서 읽었어요. 여전히 사실이네요." },
    { name: "수아", ts: "2026-12-09T18:44:00+09:00", lang: "ko",
      ko: "부족함이 없다는 말이 물질 이야기로만 들렸는데, 오늘은 시간 이야기로 들렸습니다. 시간이 없었거든요.",
      en: "‘I shall lack nothing’ always sounded like money. Today it sounded like time, which I had none of." },
    { name: "Tom", ts: "2026-12-10T15:01:00+09:00", lang: "en",
      en: "Not much in the account this week. The shepherd is not a bank, and still I lacked nothing.",
      ko: "이번 주 통장에 넉넉한 게 없었습니다. 목자는 은행이 아닌데도 부족하지 않았어요." },
    { name: "미영", ts: "2026-12-10T22:53:00+09:00", lang: "ko",
      ko: "아이 셋 먹이고 나서 읽었습니다. 제 몫은 없어도 부족하지는 않았어요.",
      en: "I read it after feeding three children. My own plate was thin and I was not in want." },
    { name: "Daniel", ts: "2026-12-11T08:12:00+09:00", lang: "en",
      en: "I do not have what I thought I needed, and I am not in want. Two different things, apparently.",
      ko: "필요하다고 생각한 것을 다 가진 건 아닌데 부족하지는 않습니다. 이 둘은 다른 말이네요." },
    { name: "혜원", ts: "2026-12-11T12:01:00+09:00", lang: "ko",
      ko: "양을 그늘로 눕히신다는 대목이 좋아요. 쉬는 것도 목자가 주시는 일이라는 뜻이라서요.",
      en: "I like that he makes me lie down. Even rest is something the shepherd gives, not something I earn." }
  ],
  "matthew-11-28": [
    { name: "유진", ts: "2026-12-09T14:04:00+09:00", lang: "ko",
      ko: "지쳐서 아무것도 못 하는 날이었는데, ‘내게로 오라’는 말이 혼내는 말로 안 들렸어요.",
      en: "A day too tired to do anything, and ‘come to me’ did not sound like a telling-off." },
    { name: "Liam", ts: "2026-12-09T22:53:00+09:00", lang: "en",
      en: "‘Come to me, all you who labour.’ I have been labouring and not coming. Today I came.",
      ko: "‘수고하고 무거운 짐 진 자들아’ — 수고만 하고 오지는 않았습니다. 오늘은 왔어요." },
    { name: "은서", ts: "2026-12-10T11:54:00+09:00", lang: "ko",
      ko: "무거운 걸 내려놓으라고 하시니, 오늘은 짐 목록부터 종이에 적어 봤습니다. 다섯 개였습니다.",
      en: "He said to put the heavy thing down, so I wrote my list on paper. Five things." },
    { name: "Hannah", ts: "2026-12-10T14:48:00+09:00", lang: "en",
      en: "I came tired and was not told to try harder. That is the whole verse to me.",
      ko: "지친 채로 갔는데 더 애쓰라는 말을 듣지 않았습니다. 제게는 그게 이 말씀 전부입니다." },
    { name: "세영", ts: "2026-12-11T09:50:00+09:00", lang: "ko",
      ko: "무거운 것 목록을 적고 하나씩 내려놓았습니다. 다 내려놓지는 못했지만 오늘 다섯 개는 놓았어요.",
      en: "I wrote the heavy things down and put them aside one at a time. Not all of them, but five today." },
    { name: "Amy", ts: "2026-12-11T13:58:00+09:00", lang: "en",
      en: "‘I will give you rest’ — not a promise to fix me first. Oddly, that made the fixing matter less.",
      ko: "‘내가 너희를 쉬게 하리라’ — 먼저 고쳐 주겠다는 말이 아니었네요. 그래서 고치는 일이 덜 중요해졌습니다." }
  ],
  "1-corinthians-4-1-2": [
    { name: "지훈", ts: "2026-12-17T22:10:00+09:00", lang: "ko",
      ko: "야근하고 아무도 못 본 마무리 작업을 했습니다. 오늘은 그 시간이 아깝지 않았어요.",
      en: "I finished the tidy-up nobody would see after a late shift. Tonight that time did not feel wasted." },
    { name: "Ruth", ts: "2026-12-17T21:50:00+09:00", lang: "en",
      en: "‘It is required of stewards that they be found faithful.’ Not successful. Faithful. I can do that today.",
      ko: "‘맡은 자들에게 구할 것은 충성이니라.’ 성공이 아니라 충성이라니, 오늘은 그걸 할 수 있겠습니다." }
  ],
  "romans-6-3": [
    { name: "민서", ts: "2026-12-19T10:17:00+09:00", lang: "ko",
      ko: "단톡방에서 한참 고민하다 보낸 말에 답이 없었어요. 그래도 오늘은 ‘나는 이미 주님과 이어져 있다’고 적어 두었습니다.",
      en: "I agonised over a message in the group chat and got no reply. Still, today I wrote down: ‘I am already joined to the Lord.’" },
    { name: "Thomas", ts: "2026-12-19T15:05:00+09:00", lang: "en",
      en: "New city, new church, still nobody to sit with at lunch. Romans 6:3 quietly says I was baptised into Christ Jesus — that is a place to stand.",
      ko: "새 도시, 새 교회, 점심때 같이 앉을 사람은 아직 없습니다. 로마서 6:3이 조용히 ‘너는 그리스도 예수와 합하여 세례 받았다’고 말해 줍니다. 설 자리가 생겼습니다." }
  ],
  "romans-6-5": [
    { name: "지수", ts: "2026-12-20T22:20:00+09:00", lang: "ko",
      ko: "연말에 지쳐서 일기장도 한참 비었어요. 오늘은 ‘나는 부활에 연합한 사람’이라고 한 줄 적고 잤습니다.",
      en: "I have been too tired to write much in my diary this December. Tonight I wrote one line and went to bed: ‘I am joined to his resurrection.’" },
    { name: "Megan", ts: "2026-12-20T19:13:00+09:00", lang: "en",
      en: "Term is over, my room is a mess, and so do I feel. Romans 6:5 says we will also be part of his resurrection — I will try again tomorrow.",
      ko: "학기가 끝나고 방도 마음도 어질러져 있습니다. 로마서 6:5는 우리가 그의 부활에 연합한 자가 되리라고 합니다. 내일은 다시 해 보겠습니다." }
  ],
  "romans-6-6": [
    { name: "서진", ts: "2026-12-21T21:40:00+09:00", lang: "ko",
      ko: "또 같은 실수를 하고 밤새 자책했어요. 로마서 6:6을 읽고 ‘나는 더 이상 죄의 종이 아니야’라고 적어 두었습니다.",
      en: "I made the same mistake again and blamed myself all night. Reading Romans 6:6, I wrote down: ‘I am no longer a slave to sin.’" },
    { name: "Liam", ts: "2026-12-21T17:02:00+09:00", lang: "en",
      en: "Read Romans 6:6 on the bus home. Old habits still knock, but they no longer hold the key. That is enough for today.",
      ko: "버스에서 로마서 6:6을 읽었습니다. 옛 습관이 아직 문을 두드리지만, 이제 열쇠를 쥔 건 그들이 아닙니다. 오늘은 그것만으로 충분합니다." }
  ],
  "romans-6-7": [
    { name: "다은", ts: "2026-12-22T09:29:00+09:00", lang: "ko",
      ko: "지난 실수가 자꾸 떠올라 나를 다시 법정에 세우고 있었어요. 로마서 6:7을 읽고 ‘그 재판은 이미 끝났다’고 일기장에 적었습니다.",
      en: "A past mistake kept coming back and putting me on trial. Reading Romans 6:7, I wrote in my diary: ‘That trial is already over.’" },
    { name: "Sophie", ts: "2026-12-22T22:30:00+09:00", lang: "en",
      en: "Read Romans 6:7 over a cuppa tonight. I have been freed from sin and called righteous — so I can stop replaying the old trial in my head.",
      ko: "오늘 밤 차 한 잔과 함께 로마서 6:7을 읽었습니다. 나는 죄에서 벗어나 의롭다 하심을 얻은 사람이니, 머릿속에서 옛 재판을 다시 틀지 않아도 되겠습니다." },
    { name: "지민", ts: "2026-12-23T06:50:00+09:00", lang: "ko",
      ko: "어제 읽은 로마서 6:7을 오늘 아침에 다시 펼쳤어요. 어제 실수한 일이 또 떠올라서 ‘그 재판은 이미 끝났다’고 한 줄 더 적었습니다.",
      en: "I opened Romans 6:7 again this morning. Yesterday's mistake came back to mind, so I wrote one more line: that trial is already over." },
    { name: "James", ts: "2026-12-23T07:28:00+09:00", lang: "en",
      en: "Two days to Christmas, and I am still carrying last week's mistake. Romans 6:7 says I have been freed from sin. I am leaving it at the door today.",
      ko: "크리스마스가 이틀 앞인데 지난주 실수를 아직도 들고 다니고 있었습니다. 로마서 6:7은 내가 죄에서 벗어났다고 합니다. 오늘은 그걸 문 앞에 내려놓습니다." }
  ],
  "romans-6-8": [
    { name: "서하", ts: "2026-12-23T14:36:00+09:00", lang: "ko",
      ko: "로마서 6:8을 읽었어요. 올해는 별로 한 게 없는 것 같아 마음이 가라앉았는데, 함께 죽은 사람은 함께 산다는 말씀이 내년을 조금 기대하게 합니다.",
      en: "I read Romans 6:8. I felt down thinking I had not done much this year, but the words that we died with him and will live with him make me look forward to next year a little." },
    { name: "Rachel", ts: "2026-12-23T15:26:00+09:00", lang: "en",
      en: "Romans 6:8 on my tea break. I was counting the year's failures again. If we died with Christ, we will also live with him — that is the sum I am taking into 2027.",
      ko: "차 마시는 시간에 로마서 6:8을 읽었어요. 또 올해의 실수만 세고 있었거든요. 그리스도와 함께 죽었으면 함께 살 것이라는 말씀, 그게 제가 2027년으로 들고 가는 셈입니다." }
  ],
  "romans-6-9": [
    { name: "예린", ts: "2026-12-24T09:36:00+09:00", lang: "ko",
      ko: "로마서 6:9를 읽었어요. ‘다시 죽지 아니하시고’라는 말씀이 오늘 아침 오래 남습니다. 또 무너질까 봐 걱정했는데, 다시 일어나게 하시는 분은 예수님이시라는 생각이 들었어요.",
      en: "I read Romans 6:9. ‘Dies no more’ stayed with me all morning. I had been worried about falling back again, and it struck me that the one who raises me up is Jesus." },
    { name: "Ella", ts: "2026-12-24T13:58:00+09:00", lang: "en",
      en: "Romans 6:9 on Christmas Eve. Death no longer has dominion over him — so an old habit or a bad week does not get the last word over me either.",
      ko: "성탄 이브에 읽은 로마서 6:9. 사망이 다시 그를 주장하지 못합니다. 그렇다면 옛 습관이나 힘든 한 주도 제 결말을 정하지 못하겠지요." }
  ],
  "romans-6-10": [
    { name: "세아", ts: "2026-12-25T14:36:00+09:00", lang: "ko",
      ko: "로마서 6:10을 읽었어요. ‘죄에 대하여 단번에 죽으심이요’라는 말씀이 오늘 아침 오래 남습니다. 자꾸 지난 실수를 다시 꺼내던 마음을 잠시 내려놓았어요.",
      en: "I read Romans 6:10 today. ‘He died to sin one time’ stayed with me all morning. I put down the habit of pulling up old mistakes again." },
    { name: "Ella", ts: "2026-12-25T15:26:00+09:00", lang: "en",
      en: "Romans 6:10 on Christmas Day. He died to sin once, and lives to God — so the old regret does not get to reopen what he has finished. Today feels like a new page.",
      ko: "크리스마스 날 읽은 로마서 6:10. 죄에 대하여 단번에 죽으시고 하나님께 대하여 살아 계십니다. 그러니 옛 미련이 주님이 끝내신 일을 다시 열 수는 없겠지요. 오늘은 새 쪽을 넘기는 기분입니다." }
  ],
  "romans-6-12": [
    { name: "다온", ts: "2026-12-26T14:32:00+09:00", lang: "ko",
      ko: "로마서 6:12를 읽었어요. ‘죄로 너희 죽을 몸에 왕노릇하지 못하게 하여’ — 주말 아침에 이불 속에서 손이 먼저 휴대폰으로 가던 제 모습이 떠올랐습니다. 오늘은 작은 좋은 일 하나로 몸을 주님께 드려 보려고요.",
      en: "I read Romans 6:12. ‘Don’t let sin reign in your mortal body’ — I saw myself on a Saturday morning, hand reaching for my phone before anything else. Today I want to give my body to the Lord with one small good thing." },
    { name: "Grace", ts: "2026-12-26T15:30:00+09:00", lang: "en",
      en: "Romans 6:12 on a quiet Saturday. Sin would love to reign in my mortal body by way of the duvet and the phone. Today I handed the wheel to Jesus and made a cuppa instead — the day feels lighter already.",
      ko: "조용한 토요일에 읽은 로마서 6:12. 죄는 이불과 휴대폰을 통해 제 몸에 왕노릇하려 합니다. 오늘 그 운전대를 예수님께 드리고 대신 차를 한 잔 우려 마셨습니다. 벌써 하루가 조금 가볍네요." }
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
    ts: ts
  };
}

// The starter notes on that verse whose time has come, newest first; each keeps
// the date it was first posted.
function seedNotes(slug, now) {
  const pool = SEED_POOLS[slug] || [];
  if (!pool.length) return [];
  return datedPool(pool, now).map((s) => withLanguages({
    id: `vn-seed-${slug}-${pool.indexOf(s) + 1}`,
    verse: slug,
    name: s.name,
    lang: s.lang,
    ko: s.ko,
    en: s.en,
    ts: new Date(Date.parse(s.ts)).toISOString()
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

function wallNotes(notes, slug, now) {
  const mine = (Array.isArray(notes) ? notes : [])
    .filter((n) => n && n.verse === slug)
    .map((n) => withLanguages(n));
  return mine.concat(seedNotes(slug, now))
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
    .slice(0, PER_VERSE);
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
  return json({ ok: true, verse: slug, reactions: reactionsFor(slug, map), notes: wallNotes(notes, slug, now) });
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

  return json({ ok: true, verse: slug, note: withLanguages(note), notes: wallNotes(notes, slug, Date.now()) });
}
