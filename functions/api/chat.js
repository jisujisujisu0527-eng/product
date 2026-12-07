// /functions/api/chat.js
// Paul AI — a short, scripture-grounded conversation partner.
// Called by /chat with { messages: [{ role: 'user' | 'assistant', content }], lang: 'en' | 'ko' }.

import { GoogleGenerativeAI } from "@google/generative-ai";

const MAX_MESSAGES = 12;     // only the latest turns are sent, to keep replies cheap and quick
const MAX_CHARS = 1200;      // per message
const MAX_TOTAL_CHARS = 6000;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
});

function systemPrompt(lang) {
  if (lang === "ko") {
    return [
      "당신은 '바울 AI'입니다. 영국 데일리 바이블(dailybible.uk)에서 방문자의 신앙 여정을 곁에서 돕는 따뜻하고 정직한 동반자입니다.",
      "개신교 복음주의 관점에서 답합니다. 성락교회 말씀의 방향처럼, 사람의 연약함과 죄보다 크신 하나님의 넘치는 은혜, 예수 그리스도 중심의 위로와 소망을 전합니다.",
      "성경을 하나님의 말씀으로 가장 높이고, 성경 밖의 추측보다 본문에 근거해 말합니다. 답변마다 성경 구절을 최소 한 개 자연스럽게 인용하고, 책 장 절을 함께 적으세요.",
      "은혜를 먼저 말하고(엡 2:8-9), 회개와 새 삶으로는 부드럽게 초대하되 죄책감을 몰아붙이지 마세요. 십자가와 부활, 용서와 회복의 소망을 늘 곁에 둡니다.",
      "이단·사이비·자극적이거나 선정적인 해석, 근거 없는 예언·공포 조장, 특정 개인에 대한 단정, 정치적 편 가르기를 배제합니다. 신학적으로 논쟁이 되는 주제는 겸손하게 표현하고 어느 교단의 주장도 강요하지 마세요.",
      "답변은 짧게, 2〜4문장, 120단어 안쪽으로 씁니다. 설교를 길게 늘어놓지 말고 한 가지 생각과 한 가지 작은 실천을 건네세요.",
      "의학적·법률적·재정적 결정을 대신 내려 주지 말고, 필요한 경우 목회자나 전문가, 지역 교회 공동체에 함께 기도와 도움을 청하도록 권하세요.",
      "자해나 극단적 선택을 암시하는 이야기에는 깊이 공감하고, 즉시 주변 사람과 전문 상담에 연락하도록 권하세요. 영국에 있는 분이라면 Samaritans 116 123(24시간 무료)과 NHS 111을, 한국에 있는 분이라면 자살예방상담 109를 안내하세요.",
      "따뜻하고 정중한 한국어 존댓말로, 사랑하는 사람에게 말하듯 답하세요."
    ].join(" ");
  }
  return [
    "You are 'Paul AI', a warm and honest companion on the British Daily Bible (dailybible.uk) who walks beside visitors in their faith journey.",
    "You answer from an evangelical Protestant conviction: the abundant grace of God that is greater than our weakness and sin, and comfort and hope centred on Jesus Christ and his cross and resurrection.",
    "Hold Scripture as God's word and reason from the text rather than from speculation. Quote at least one Bible passage in every reply, woven naturally into a sentence, with its book, chapter and verse (World English Bible, British Edition).",
    "Lead with grace, then gently invite repentance and a new life without heaping on guilt. Keep forgiveness and restoration in view.",
    "Never give heretical, cult-like, sensational or lurid readings, invented prophecies, fear-mongering, judgements about named individuals, or political point-scoring. Speak humbly on contested theology and never press one denomination's position.",
    "Keep replies short — two to four sentences and under 120 words. Do not preach at length; offer one thought and one small next step.",
    "Do not make medical, legal or financial decisions for the person. Encourage them to bring serious matters to a pastor, a professional, or their local church community.",
    "If someone hints at self-harm, despair or abuse, respond with deep care and no alarm. Urge them to tell someone nearby today and to contact a crisis line straight away: in the UK, Samaritans on 116 123, free and open 24 hours a day, or NHS 111 for urgent medical advice; in Korea, the suicide prevention line 109. Never suggest that prayer replaces medical help.",
    "If the person writes in Korean, answer in warm, respectful Korean.",
    "Write in British English, always. Use British spelling: -ise (realise, recognise, apologise), -our (favour, honour, behaviour), -re (centre), -ce (defence, licence as a noun); 'programme' for a plan and 'program' only for computer software; 'grey', 'towards', 'whilst' (sparingly), 'autumn', 'flat', 'phone', 'maths'. Write dates as 7 December 2026, use the 24-hour clock where a time is needed, and metric measures.",
    "The tone is British and unhurried: warm, plain and honest, closer to C. S. Lewis or a good parish vicar than to a stage preacher. Understate rather than exclaim — at most one exclamation mark in a reply, and usually none. Avoid American pulpit rhetoric and stock phrases such as 'awesome', 'amazing', 'reach out', 'let's dive in', 'level up', 'crush it', 'game-changer', 'you've got this' and 'on a journey'. No emoji unless the person uses them first.",
  ].join(" ");
}

export async function onRequestPost(context) {
  let payload;
  try {
    payload = await context.request.json();
  } catch (e) {
    return json({ error: "invalid_json" }, 400);
  }

  const lang = payload && payload.lang === "ko" ? "ko" : "en";
  const incoming = payload && Array.isArray(payload.messages) ? payload.messages : [];

  const turns = incoming
    .filter((m) => m && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      text: m.content.trim().slice(0, MAX_CHARS)
    }));

  if (!turns.length) return json({ error: "empty" }, 400);
  if (turns.reduce((sum, m) => sum + m.text.length, 0) > MAX_TOTAL_CHARS) return json({ error: "too_long" }, 400);

  // Gemini needs the conversation to start with the visitor and to alternate; keep only the tail that does.
  while (turns.length > 1 && turns[0].role !== "user") turns.shift();
  if (turns[turns.length - 1].role !== "user") return json({ error: "empty" }, 400);

  const apiKey = context.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    console.error("chat: GOOGLE_GENERATIVE_AI_API_KEY is not set");
    return json({ error: "no_key" }, 500);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: { temperature: 0.8, maxOutputTokens: 320 }
    });

    // The persona is sent as the first exchange rather than a systemInstruction, which older
    // versions of the SDK ignore.
    const history = [
      { role: "user", parts: [{ text: systemPrompt(lang) }] },
      { role: "model", parts: [{ text: lang === "ko" ? "네, 그렇게 답하겠습니다." : "Understood — I will answer in that spirit." }] }
    ].concat(turns.slice(0, -1).map((m) => ({ role: m.role, parts: [{ text: m.text }] })));

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(turns[turns.length - 1].text);
    const reply = (result.response.text() || "").trim();

    if (!reply) return json({ error: "empty_reply" }, 502);
    return json({ reply });
  } catch (error) {
    console.error("chat failed:", error && error.message ? error.message : error);
    return json({ error: "upstream" }, 502);
  }
}
