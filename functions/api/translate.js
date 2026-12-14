// /functions/api/translate.js
// POST /api/translate { text, context? } -> { ok, ko, en, lang }
//
// Used when a line stored before translations existed is opened with the
// "read it in the other language" button. New lines are translated as they are
// saved (see functions/_lib/bilingual.js), so this is the fallback, not the
// usual path.

import { translatePair, jsonResponse } from "../_lib/bilingual.js";

const MAX_TEXT = 1200;

export async function onRequestPost(context) {
  let body = {};
  try {
    body = await context.request.json();
  } catch (e) {
    body = {};
  }
  const text = String((body && body.text) || "").trim();
  if (!text) return jsonResponse({ ok: false, error: "text_required" }, 400);

  const pair = await translatePair(context.env, text.slice(0, MAX_TEXT), {
    context: String((body && body.context) || "").slice(0, 120)
  });

  return jsonResponse({
    ok: true,
    ko: pair.ko || "",
    en: pair.en || "",
    lang: pair.lang || "",
    translated: !!pair.translated
  });
}

export async function onRequestGet() {
  return jsonResponse({ ok: false, error: "post_only" }, 405);
}
