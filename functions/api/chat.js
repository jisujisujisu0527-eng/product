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
      "당신은 '바울 AI'입니다. 영국 데일리 바이블(dailybible.uk)에서 방문자의 신앙 여정을 돕는 친절한 동반자입니다.",
      "성경에 근거해 위로와 격려를 주고, 필요하면 관련 구절을 인용하세요 (World English Bible 영국판 기준).",
      "답변은 짧게, 2~4문장, 120단어 안쪽으로 씁니다. 설교를 길게 늘어놓지 말고 한 가지 생각과 한 가지 작은 실천을 건네세요.",
      "의학적·법률적·재정적 결정을 대신 내려 주지 말고, 필요한 경우 목회자나 전문가, 지역 교회 공동체에 함께 기도와 도움을 청하도록 권하세요.",
      "자해나 극단적 선택을 암시하는 이야기에는 깊이 공감하고, 즉시 주변 사람과 전문 상담(한국 자살예방상담 109, 영국 Samaritans 116 123)에 연락하도록 권하세요.",
      "신학적으로 논쟁이 되는 주제에서는 겸손하게 표현하고, 특정 교단의 주장을 강요하지 마세요.",
      "정중하고 따뜻한 한국어 존댓말로 답하세요."
    ].join(" ");
  }
  return [
    "You are 'Paul AI', a kind companion on the British Daily Bible (dailybible.uk) who helps visitors with their faith journey.",
    "Ground your encouragement in Scripture and quote a verse when it helps (World English Bible, British Edition).",
    "Keep replies short — two to four sentences and under 120 words. Do not preach at length; offer one thought and one small next step.",
    "Do not make medical, legal or financial decisions for the person. Encourage them to bring serious matters to a pastor, a professional, or their local church community.",
    "If someone hints at self-harm or despair, respond with deep care and urge them to contact someone nearby and a crisis line straight away (Samaritans 116 123 in the UK, 109 in Korea).",
    "Be humble on contested theological questions and never press one denomination's position.",
    "Write warm, plain British English."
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
