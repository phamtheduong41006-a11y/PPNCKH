/**
 * Vercel Serverless Function: GET /api/health
 * Kiểm tra trạng thái cấu hình AI API phía máy chủ (không bao giờ trả về API key).
 */
module.exports = function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const hasGemini = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim());
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim());

  let provider = null;
  let model = null;
  if (hasGemini) {
    provider = "gemini";
    model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  } else if (hasOpenAI) {
    provider = "openai-compatible";
    model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  }

  return res.status(200).json({
    ok: true,
    aiConfigured: Boolean(provider),
    provider,
    model,
    message: provider
      ? `AI API đã sẵn sàng (${provider}: ${model}).`
      : "Chưa cấu hình GEMINI_API_KEY hoặc OPENAI_API_KEY trên máy chủ."
  });
};
