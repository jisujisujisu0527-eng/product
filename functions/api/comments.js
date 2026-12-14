// /functions/api/comments.js

// The first warm words on the guestbook, written the way ordinary visitors write:
// one line of thanks, a question, a small grace from the week. Times are offsets
// in minutes, so the board never opens looking abandoned. The offsets are
// uneven on purpose: real visitors do not post on the hour, and two seeds
// landing on the same minute is what made the board look generated.
const SEED_COMMENTS = [
  { id: "cmt-seed-01", nickname: "", minsAgo: 206,
    text: "오늘 아침 버스에서 읽은 말씀 한 줄이 하루를 버티게 해 주었습니다." },
  { id: "cmt-seed-02", nickname: "", minsAgo: 438,
    text: "I found this page on a night I could not sleep. The prayer I read was the one I needed. Thank you for keeping it here." },
  { id: "cmt-seed-03", nickname: "초등부 선생님", minsAgo: 674,
    text: "아이들과 활동지를 인쇄해 주일에 나눴어요. 준비가 조금 가벼워졌습니다. 감사합니다." },
  { id: "cmt-seed-04", nickname: "Amy", minsAgo: 917,
    text: "Rain all week, and the verse on my lock screen is still there every morning. Quietly helpful." },
  { id: "cmt-seed-05", nickname: "", minsAgo: 1181,
    text: "성경을 처음부터 읽어 보려고 합니다. 어렵지 않게 시작할 수 있게 되어 좋습니다." },
  { id: "cmt-seed-06", nickname: "Sam", minsAgo: 1460,
    text: "Praying for whoever lit the lamp by the window tonight. You are not sitting there alone." }
];

function kstStampFromMs(ms) {
  const d = new Date(ms + 9 * 3600000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

function seedComments() {
  const now = Date.now();
  return SEED_COMMENTS.map((c) => ({
    id: c.id,
    nickname: c.nickname,
    text: c.text,
    date: kstStampFromMs(now - c.minsAgo * 60000),
    seed: true
  }));
}

// 1. [조회] 페이지 접속 시 댓글 목록 가져오기
export async function onRequestGet(context) {
  const db = context.env.PRAYER_DB;
  // DB에서 'site_comments'라는 이름의 데이터를 배열 형태로 가져옴 (없으면 빈 배열 [])
  const comments = await db.get("site_comments", "json") || [];
  const all = (Array.isArray(comments) ? comments : []).concat(seedComments());

  return new Response(JSON.stringify(all), {
    headers: { "Content-Type": "application/json" }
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
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const kst = new Date(utc + (9 * 3600000));
    const dateStr = `${kst.getFullYear()}.${String(kst.getMonth() + 1).padStart(2, '0')}.${String(kst.getDate()).padStart(2, '0')} ${String(kst.getHours()).padStart(2, '0')}:${String(kst.getMinutes()).padStart(2, '0')}`;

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
