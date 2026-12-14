// /functions/_lib/bilingual.js
// One small translator for everything a visitor writes on dailybible.uk.
//
// Every line a person leaves here — a lantern, a prayer, a postcard, a note
// under a verse, a teacher's word about a lesson — is meant to be read by
// someone on the other side of the language line: a Korean reader finding an
// English prayer, a reader in Leeds finding a line written in Busan. So each
// record keeps two fields, `ko` and `en`.
//
// The author's own words are never rewritten. The field in the language they
// wrote in holds their text exactly; only the other side is translated, by the
// same Gemini key that already answers as Paul AI on /chat.
//
// Everything here fails soft: if the key is missing, the call is slow or the
// model answers with something that is not JSON, the caller still gets the
// original text back and the record is saved. A prayer is never lost because a
// translation was not.

import { GoogleGenerativeAI } from "@google/generative-ai";

const MAX_CHARS = 1200;      // a lesson body is longer, but it is stored un-translated
const TIMEOUT_MS = 9000;

export function hasHangul(text) {
  return /[\uAC00-\uD7A3\u1100-\u11FF\u3130-\u318F]/.test(String(text || ""));
}

// Which language did the person write in? Hangul anywhere means Korean; a line
// with a Korean name inside an English sentence is still English.
export function guessLang(text) {
  const s = String(text || "");
  const hangul = (s.match(/[\uAC00-\uD7A3]/g) || []).length;
  const latin = (s.match(/[A-Za-z]/g) || []).length;
  return hangul > 0 && hangul * 2 >= latin ? "ko" : "en";
}

// The two-language record every endpoint stores and returns.
export function pairFrom(text, given) {
  const source = String(text == null ? "" : text).trim();
  const lang = guessLang(source);
  const ko = (given && given.ko) || (lang === "ko" ? source : "");
  const en = (given && given.en) || (lang === "en" ? source : "");
  return { ko: ko, en: en, lang: lang };
}

const PROMPT = [
  "You translate short messages between Korean and English for a quiet Christian website read in Britain and Korea.",
  "You will be given one message. Return JSON only, with exactly two string fields: \"ko\" (natural Korean) and \"en\" (British English).",
  "Rules:",
  "- Translate faithfully and plainly. Do not add advice, greetings, scripture references or explanations that are not in the message.",
  "- Keep the writer's own voice: if it is short and plain, keep it short and plain. Do not make it more emotional or more polished.",
  "- Keep the register: a prayer stays a prayer, a one-line note stays one line.",
  "- Use British spelling in English (realise, colour, neighbour) and natural 해요체 in Korean when the original is informal.",
  "- Keep any emoji that is in the message, and do not add new ones.",
  "- Never invent a name, a place, a number or a promise.",
  "- If the message is already in the other language, copy it into both fields unchanged.",
  "- Output JSON only. No markdown, no commentary."
].join("\n");

function stripFence(text) {
  return String(text || "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
}

// Returns { ko, en, translated: boolean }. Both fields are always present; the
// one in the writer's language is their own text, untouched.
export async function translatePair(env, text, opts) {
  const source = String(text == null ? "" : text).trim().slice(0, MAX_CHARS);
  const base = pairFrom(source);
  const options = opts || {};

  if (!source) return Object.assign({ translated: false }, base);
  if (base.ko && base.en) return Object.assign({ translated: false }, base);

  const apiKey = env && env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) return Object.assign({ translated: false }, base);

  // One message can carry a short context line ("a prayer left in the lantern
  // room") so the translation keeps the right shape.
  const payload = options.context
    ? "Context: " + options.context + "\nMessage:\n" + source
    : "Message:\n" + source;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: { temperature: 0.15, maxOutputTokens: 700, responseMimeType: "application/json" }
    });

    const timeout = new Promise((resolve) => setTimeout(() => resolve(null), TIMEOUT_MS));
    const call = model.generateContent(PROMPT + "\n\n" + payload).then((r) => r.response.text());
    const raw = await Promise.race([call, timeout]);
    if (!raw) return Object.assign({ translated: false }, base);

    let parsed = null;
    try {
      parsed = JSON.parse(stripFence(raw));
    } catch (e) {
      parsed = null;
    }
    if (!parsed || typeof parsed !== "object") return Object.assign({ translated: false }, base);

    const out = {
      ko: base.lang === "ko" ? source : String(parsed.ko || "").trim(),
      en: base.lang === "en" ? source : String(parsed.en || "").trim(),
      lang: base.lang,
      translated: true
    };
    // A translation that came back empty or as the same text adds no second
    // language, so it is treated as no translation at all.
    if (!out.ko || !out.en) return Object.assign({ translated: false }, base);
    if (out.ko === out.en) return Object.assign({ translated: false }, base);
    return out;
  } catch (error) {
    console.error("translate failed:", error && error.message ? error.message : error);
    return Object.assign({ translated: false }, base);
  }
}

export const jsonResponse = (body, status) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});
