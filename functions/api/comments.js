// /functions/api/comments.js
// 은혜나누기 — the guestbook on /community.
//
// The words already on the board when a visitor arrives are a pool of starter
// comments. Each one carries the fixed time it was first posted (`ts`) and
// keeps that date for good; the daily update adds one or two new comments dated
// that day instead of moving the old ones. See ../_lib/daily-seed.js.
//
// One line of thanks, a question, a small grace from the week — written the way
// ordinary visitors write, half in Korean and half in English, because that is
// who reads this page.

import { datedPool, kstStamp } from "../_lib/daily-seed.js";

const SEED_POOL = [
  { id: "cmt-seed-01", ts: "2026-12-15T08:28:00+09:00", nickname: "",
    text: "오늘 아침 로마서 6:11을 읽었어요. 세상 점수표에서 제 이름을 잠깐 내려놓고 하루를 시작합니다." },
  { id: "cmt-seed-02", ts: "2026-12-15T11:16:00+09:00", nickname: "Daniel",
    text: "Romans 6:11 at the kitchen table before the school run. Alive to God — not to the marks I did not get." },
  { id: "cmt-seed-03", ts: "2026-12-16T07:14:00+09:00", nickname: "지훈",
    text: "출근길 지하철에서 읽었습니다. 오늘은 평가받는 사람이 아니라 살아 있는 사람으로 지내 보려고요." },
  { id: "cmt-seed-04", ts: "2026-12-16T08:42:00+09:00", nickname: "Amy",
    text: "Came here on a night I could not sleep. The line about being alive to God was the one I needed." },
  { id: "cmt-seed-05", ts: "2026-12-11T15:25:00+09:00", nickname: "",
    text: "아이 등원시키고 돌아와 겨우 앉았어요. 이 한 줄 읽으려고 앉은 게 오늘 처음 쉰 시간입니다." },
  { id: "cmt-seed-06", ts: "2026-12-11T16:01:00+09:00", nickname: "Tom",
    text: "Second winter in Leeds. Short days, long shifts, and the verse each morning is the steady part." },
  { id: "cmt-seed-07", ts: "2026-12-11T16:12:00+09:00", nickname: "초등부 선생님",
    text: "주일 공과 준비하다 들어왔어요. 아이들에게 점수보다 마음을 먼저 말해 주려고 합니다." },
  { id: "cmt-seed-08", ts: "2026-12-12T07:18:00+09:00", nickname: "Hannah",
    text: "Read the prayer wall before bed. Someone else was awake at the same hour. That helped more than I expected." },
  { id: "cmt-seed-09", ts: "2026-12-12T11:28:00+09:00", nickname: "",
    text: "성경을 처음부터 읽어 보는 중인데, 하루 한 줄로 시작하니 부담이 없네요." },
  { id: "cmt-seed-10", ts: "2026-12-12T22:23:00+09:00", nickname: "Sam",
    text: "Came for the one-minute puzzle, stayed for the verse. Small habit, but it is holding the week together." },
  { id: "cmt-seed-11", ts: "2026-12-13T15:36:00+09:00", nickname: "수진",
    text: "아이 둘 재우고 나서야 폰을 열었습니다. 오늘은 여기까지 한 것으로 충분한 날이었어요." },
  { id: "cmt-seed-12", ts: "2026-12-13T20:12:00+09:00", nickname: "",
    text: "A friend sent me one of your postcards. A week later I am still reading the verse every morning." },
  { id: "cmt-seed-13", ts: "2026-12-13T20:27:00+09:00", nickname: "민수",
    text: "실수하고 숨긴 일이 있는데, 은혜는 자책을 요구하지 않는다는 말이 마음에 남습니다." },
  { id: "cmt-seed-14", ts: "2026-12-14T07:37:00+09:00", nickname: "Rachel",
    text: "Rain since Tuesday. The verse on my lock screen fixed nothing, but it kept me company." },
  { id: "cmt-seed-15", ts: "2026-12-14T11:43:00+09:00", nickname: "",
    text: "잠이 안 와서 들어왔는데, 기도 벽에 저와 비슷한 글이 있어서 조금 놀랐습니다." },
  { id: "cmt-seed-16", ts: "2026-12-14T13:00:00+09:00", nickname: "Peter",
    text: "Our neighbour's curtains are still closed. Going to knock this week — writing it here so I actually do." },
  { id: "cmt-seed-17", ts: "2026-12-14T15:25:00+09:00", nickname: "유진",
    text: "성적표를 봤어요. 오늘은 제 점수가 아니라 제가 살아 있는 쪽에 마음을 두려고 합니다." },
  { id: "cmt-seed-18", ts: "2026-12-15T11:18:00+09:00", nickname: "Grace",
    text: "Thank you for the free worksheets. We are a small church plant and the budget for materials is nothing." },
  { id: "cmt-seed-19", ts: "2026-12-15T13:36:00+09:00", nickname: "",
    text: "새벽 배송 마치고 집에 와서 읽었습니다. 오늘도 조용히 지나갔지만 여기 남겨 봅니다." },
  { id: "cmt-seed-20", ts: "2026-12-15T20:35:00+09:00", nickname: "Claire",
    text: "The little one slept through for the first time. I had tea, read three verses, and nobody needed anything." },
  { id: "cmt-seed-21", ts: "2026-12-15T23:07:00+09:00", nickname: "현우",
    text: "면접 결과를 기다리는 중인데, 무슨 일이 있어도 하루는 계속 가더라고요. 그게 위로입니다." },
  { id: "cmt-seed-22", ts: "2026-12-16T22:40:00+09:00", nickname: "",
    text: "Not an easy week. I do not have much to say tonight. Leaving one line and going to bed." },
  { id: "cmt-seed-23", ts: "2026-12-16T11:09:00+09:00", nickname: "Noah",
    text: "Bus was late, walked home in the dark, and the verse on the lock screen was the right one." },
  { id: "cmt-seed-24", ts: "2026-12-16T12:38:00+09:00", nickname: "은정",
    text: "아이랑 퍼즐 같이 했어요. 순서 맞히고 웃다가 마지막엔 같이 기도했네요." },
  { id: "cmt-seed-25", ts: "2026-12-16T07:18:00+09:00", nickname: "",
    text: "Read Romans 8:38-39 this morning. Nothing can separate us — I read it twice and went to work lighter." },
  { id: "cmt-seed-26", ts: "2026-12-16T22:14:00+09:00", nickname: "서연",
    text: "로마서 8:38-39를 읽었어요. 주님의 사랑이 닿지 못할 만큼 멀리 떨어질 곳은 없다는 말이 오늘은 제게 필요했습니다." },
  { id: "cmt-seed-27", ts: "2026-12-16T22:25:00+09:00", nickname: "",
    text: "오늘은 아무 일도 없었습니다. 그런 날에도 말씀을 읽을 수 있어서 다행이에요." },
  { id: "cmt-seed-28", ts: "2026-12-17T07:33:00+09:00", nickname: "Julia",
    text: "Read 1 Corinthians 4:1-2 before work. Most of what I do today nobody will see, and that is all right." },
  { id: "cmt-seed-29", ts: "2026-12-17T12:04:00+09:00", nickname: "",
    text: "고린도전서 4:1~2를 읽었어요. 아무도 안 볼 때 대충 넘기던 일 하나를 오늘은 제대로 해 보려고 합니다." },
  { id: "cmt-seed-30", ts: "2026-12-19T13:33:00+09:00", nickname: "다은",
    text: "로마서 6:3을 읽었어요. 점심때 어디에 끼어야 할지 고민하던 마음이 조금 가벼워졌습니다." },
  { id: "cmt-seed-31", ts: "2026-12-19T08:12:00+09:00", nickname: "Sophie",
    text: "Romans 6:3 this morning. Felt like nobody was on my side, and was reminded I am already joined to Christ Jesus." },
  { id: "cmt-seed-32", ts: "2026-12-20T20:22:00+09:00", nickname: "서윤",
    text: "로마서 6:5를 읽었어요. 연말이라 자꾸 못 한 것만 세게 되는데, 부활에 연합한 자라고 하니 마음이 조금 놓입니다." },
  { id: "cmt-seed-33", ts: "2026-12-20T21:53:00+09:00", nickname: "Daniel",
    text: "Romans 6:5 tonight. I was ready to call this year a write-off, and read that I am already part of his resurrection." },
  { id: "cmt-seed-34", ts: "2026-12-21T17:08:00+09:00", nickname: "유나",
    text: "로마서 6:6을 읽었어요. 또 옛 습관에 끌려가고 나서 자책했는데, 옛 사람이 예수님과 함께 십자가에 못 박혔다는 말씀에 마음이 놓입니다." },
  { id: "cmt-seed-35", ts: "2026-12-21T22:54:00+09:00", nickname: "Olivia",
    text: "Romans 6:6 tonight. I slipped back into an old habit and started blaming myself, then read that my old self was crucified with him and I am no longer bound to sin." },
  { id: "cmt-seed-36", ts: "2026-12-22T07:13:00+09:00", nickname: "민서",
    text: "로마서 6:7을 읽었어요. 어제 실수한 일을 다시 떠올리며 나를 탓하던 마음을 잠깐 내려놓았습니다. 죄에서 벗어나 의롭다 하심을 얻었다는 말씀이 오늘의 저를 붙들어 줍니다." },
  { id: "cmt-seed-37", ts: "2026-12-22T21:35:00+09:00", nickname: "Sophie",
    text: "Romans 6:7 this evening. I kept replaying a mistake from last week, then read that I have been freed from sin and called righteous. The evening feels a little lighter." },
  { id: "cmt-seed-38", ts: "2026-12-23T06:42:00+09:00", nickname: "지민",
    text: "크리스마스가 이틀 앞이라 마음이 바쁜 아침입니다. 로마서 6:7 한 줄 읽고 잠깐 멈췄어요. 재판은 이미 끝났으니 오늘도 나를 탓하지 않고 시작해 봅니다." },
  { id: "cmt-seed-39", ts: "2026-12-23T07:21:00+09:00", nickname: "Ella",
    text: "Two days to Christmas and the to-do list is already winning. Read Romans 6:7 on the train — the trial is already over — and the morning felt a little lighter." },
  { id: "cmt-seed-40", ts: "2026-12-23T14:26:00+09:00", nickname: "현지",
    text: "로마서 6:8을 읽었어요. 올해를 돌아보며 못 한 것만 세고 있었는데, ‘그리스도와 함께 죽었으면 함께 살 것’이라는 말씀이 내년을 조금 가볍게 열어 줍니다." },
  { id: "cmt-seed-41", ts: "2026-12-23T15:18:00+09:00", nickname: "Tom",
    text: "Romans 6:8 on a wet afternoon. I keep adding up what I did not manage this year; the verse says we will also live with him — that is enough to carry into next year." },
  { id: "cmt-seed-42", ts: "2026-12-24T09:18:00+09:00", nickname: "수연",
    text: "크리스마스 이브 아침입니다. 로마서 6:9를 읽었어요. ‘다시 죽지 아니하시고’라는 말씀이 마음에 오래 남습니다. 올해 또 무너진 것 같아도 오늘은 다시 일어날 수 있을 것 같아요." },
  { id: "cmt-seed-43", ts: "2026-12-24T13:44:00+09:00", nickname: "Megan",
    text: "Romans 6:9 on Christmas Eve. I was afraid of slipping back into the same old thing next year, then read that death no longer has dominion over him. That settled me." },
  { id: "cmt-seed-44", ts: "2026-12-25T14:26:00+09:00", nickname: "지우",
    text: "크리스마스 오후, 선물 뜯고 남은 포장지를 치우다 앉았어요. 로마서 6:10을 읽었습니다. ‘죄에 대하여 단번에 죽으심’이라는 말에, 올해 실수를 다시 꺼내지 않아도 된다는 마음이 들었어요." },
  { id: "cmt-seed-45", ts: "2026-12-25T15:18:00+09:00", nickname: "Amelia",
    text: "Christmas afternoon with the leftovers cleared away. Read Romans 6:10 — he died to sin one time. I keep replaying an old mistake; this says it is finished once, not every time I remember it." },
  { id: "cmt-seed-46", ts: "2026-12-26T13:42:00+09:00", nickname: "가온",
    text: "토요일 오후, 침대에서 겨우 몸을 일으켰어요. 로마서 6:12를 읽었습니다. ‘죄로 너희 죽을 몸에 왕노릇하지 못하게 하여’ — 오늘 내 몸의 운전대를 누구에게 드리고 있는지 돌아보게 되었어요. 우선 휴대폰을 거실 탁자에 놓고 왔습니다." },
  { id: "cmt-seed-47", ts: "2026-12-26T15:26:00+09:00", nickname: "Claire",
    text: "Saturday afternoon, I finally got out of bed after scrolling. Read Romans 6:12 — don’t let sin reign in your mortal body. I left my phone on the kitchen table, put the kettle on, and made a cuppa. One small choice at a time." }
];

// Every starter comment keeps its own posted time, newest first.
function seedComments(now) {
  return datedPool(SEED_POOL, now).map((c) => ({
    id: c.id,
    nickname: c.nickname,
    text: c.text,
    date: kstStamp(Date.parse(c.ts))
  }));
}

// 1. [조회] 페이지 접속 시 댓글 목록 가져오기
export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  // DB에서 'site_comments'라는 이름의 데이터를 배열 형태로 가져옴 (없으면 빈 배열 [])
  const comments = await db.get("site_comments", "json") || [];
  const all = (Array.isArray(comments) ? comments : []).concat(seedComments(Date.now()));

  return new Response(JSON.stringify(all), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

// 2. [저장] 댓글 등록 버튼 누를 때 실행
export async function onRequestPost(context) {
  try {
    const db = context.env.PRAYER_DB;
    const { nickname, text } = await context.request.json();
    const body = typeof text === "string" ? text.trim().slice(0, 600) : "";

    if (!body) {
      return new Response(JSON.stringify({ error: "text_required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // 한국 시간(KST) 구하기
    const now = new Date();
    const dateStr = kstStamp(now.getTime());

    // 새 댓글 객체 생성
    const newComment = {
      id: Date.now().toString(),
      nickname: String(nickname || "").trim().slice(0, 40), // empty means anonymous; the page fills in its own word
      text: body,
      date: dateStr
    };

    // 기존 댓글 목록 가져와서 맨 위에 새 댓글 추가 (최신순)
    const existingComments = await db.get("site_comments", "json") || [];
    existingComments.unshift(newComment);

    // 💡 안전장치: 데이터베이스 용량이 터지지 않도록 최신 댓글 100개만 유지
    if (existingComments.length > 100) {
      existingComments.pop(); // 가장 오래된 댓글 삭제
    }

    // DB에 덮어쓰기
    await db.put("site_comments", JSON.stringify(existingComments));

    return new Response(JSON.stringify({ success: true }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("comments post failed:", error && error.message ? error.message : error);
    return new Response(JSON.stringify({ error: "save_failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
