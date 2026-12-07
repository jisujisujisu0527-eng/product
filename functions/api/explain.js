import { GoogleGenerativeAI } from "@google/generative-ai";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" }
});

export async function onRequestPost(context) {
  let payload;
  try {
    payload = await context.request.json();
  } catch (e) {
    return json({ error: "invalid_json" }, 400);
  }

  const verse = payload && typeof payload.verse === "string" ? payload.verse.trim().slice(0, 200) : "";
  const lang = payload && payload.lang === "ko" ? "ko" : "en";

  if (!verse) return json({ error: "verse_required" }, 400);

  const apiKey = context.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    console.error("explain: GOOGLE_GENERATIVE_AI_API_KEY is not set");
    return json({ error: "no_key" }, 500);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: { temperature: 0.7, maxOutputTokens: 500 }
    });

    const prompt = lang === "ko"
      ? `당신은 깊이 있는 신학과 교회사 지식을 갖춘 친절한 성경 해설가 'Paul AI'입니다. 다음 구절의 역사적 배경과 핵심 의미를 3~4문장으로 알기 쉽게 한국어로 설명해주세요: "${verse}"`
      : `You are 'Paul AI', a friendly Bible commentator with deep knowledge of theology and church history. Please explain the historical background and core meaning of the following verse in 3-4 sentences in English: "${verse}"`;

    const result = await model.generateContent(prompt);
    const text = (result.response.text() || "").trim();
    if (!text) return json({ error: "empty_reply" }, 502);

    return json({ explanation: text });
  } catch (error) {
    console.error("explain failed:", error && error.message ? error.message : error);
    return json({ error: "upstream" }, 502);
  }
}
