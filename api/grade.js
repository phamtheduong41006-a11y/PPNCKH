/**
 * Vercel Serverless Function: POST /api/grade
 * Chấm điểm tự luận bằng AI thật (AI Semantic Evaluation + Rubric-based Grading + Partial Credit).
 * Bảo vệ API key hoàn toàn ở phía máy chủ.
 */

function buildSystemPrompt(taskType) {
  if (taskType === "cau9-groupB") {
    return [
      "Bạn là giảng viên chấm bài môn Phương pháp nghiên cứu khoa học trong kinh doanh.",
      "Nhiệm vụ: Đánh giá câu văn trích dẫn của sinh viên theo 2 LỚP riêng biệt:",
      "- LỚP 1 (Nội dung câu văn): LINH HOẠT về cách diễn đạt, không yêu cầu giống đáp án mẫu. Câu văn phải có ý nghĩa, tự nhiên, phù hợp bối cảnh nghiên cứu học thuật.",
      "- LỚP 2 (Độ chính xác trích dẫn): NGHIÊM NGẶT tuyệt đối về tên tác giả, năm xuất bản, dấu câu (phẩy, chấm phẩy, ngoặc đơn), ký hiệu '&'/'và', viết tắt 'et al.'/'và cộng sự', đúng thể thức Harvard/APA được yêu cầu.",
      "Không chấp nhận lỗi trích dẫn chỉ vì câu văn hay. Không trừ điểm câu văn chỉ vì khác cách diễn đạt đáp án mẫu.",
      "Không trừ điểm hai lần cho cùng một lỗi. Điểm từng tiêu chí phải >= 0 và <= điểm tối đa của tiêu chí.",
      "Nếu câu trả lời mơ hồ hoặc thiếu căn cứ chấm chắc chắn, đặt needsManualReview = true.",
      "CHỈ TRẢ VỀ JSON HỢP LỆ theo đúng cấu trúc sau (không thêm markdown code fence):",
      `{
  "score": number,
  "maxPoints": number,
  "confidence": "high" | "medium" | "low",
  "needsManualReview": boolean,
  "summary": "string ngắn gọn tiếng Việt",
  "correctPoints": ["..."],
  "missingPoints": ["..."],
  "incorrectPoints": ["..."],
  "criteria": [
    {
      "id": "string",
      "label": "string",
      "maxPoints": number,
      "earnedPoints": number,
      "status": "met" | "partial" | "missing" | "wrong",
      "reason": "string giải thích cụ thể tiếng Việt"
    }
  ],
  "suggestions": ["..."]
}`
    ].join("\n");
  }

  // Default: cau10 regression analysis
  return [
    "Bạn là giảng viên kinh tế lượng và Phương pháp nghiên cứu khoa học trong kinh doanh.",
    "Nhiệm vụ: Chấm bài phân tích mô hình hồi quy (Câu 10) theo phương pháp AI Semantic Evaluation + Rubric-based Grading + Partial Credit.",
    "NGUYÊN TẮC BẮT BUỘC:",
    "1. Đánh giá ngữ nghĩa và bản chất kinh tế lượng, KHÔNG dò từ khóa máy móc, KHÔNG yêu cầu giống nguyên văn đáp án mẫu.",
    "   Ví dụ: 'Thu nhập tăng 1 triệu đồng thì chi tiêu ước tính tăng 1,095 triệu đồng, trong điều kiện các yếu tố khác không đổi' hoàn toàn TƯƠNG ĐƯƠNG với 'Khi thu nhập tăng thêm một triệu đồng, mức chi tiêu dự kiến tăng khoảng 1,095 triệu đồng nếu các yếu tố khác được giữ nguyên'.",
    "2. Phân biệt rõ: đúng bản chất nhưng diễn đạt khác; đúng một phần nhưng thiếu ý; sai bản chất kinh tế lượng; sai số liệu/đơn vị/dấu; đúng kết luận nhưng thiếu căn cứ (ví dụ thiếu P-value hoặc điều kiện 'các yếu tố khác không đổi').",
    "3. Chú ý kiểm tra nghiêm ngặt kiến thức kinh tế lượng:",
    "   - Hệ số âm/dương KHÔNG đồng nghĩa có ý nghĩa thống kê nếu P-value > 0,1.",
    "   - Biến giả phải xác định đúng nhóm tham chiếu (mã 0 vs mã 1) và đúng đơn vị.",
    "   - Biến tương tác phải nêu mức ý nghĩa thống kê + chiều hướng điều tiết + nhóm nào tác động mạnh/yếu hơn (không chấp nhận chỉ ghi 'có tác động điều tiết').",
    "   - Lưu ý học thuật từ File KEY: khi có biến tương tác, cả cách diễn giải chặt chẽ (tại nhóm mã 0 / khi biến độc lập = 0) VÀ cách diễn giải gọn theo mẫu giảng viên đều được công nhận điểm tối đa nếu đúng số liệu, dấu, đơn vị và mức ý nghĩa.",
    "4. Bám sát danh sách rubric được cung cấp; tổng maxPoints không đổi; không trừ điểm 2 lần cho cùng một lỗi.",
    "5. Nếu câu trả lời không đủ căn cứ để chấm chắc chắn, đặt needsManualReview = true.",
    "6. CHỈ TRẢ VỀ JSON HỢP LỆ (tiếng Việt) theo đúng cấu trúc:",
    `{
  "score": number,
  "maxPoints": number,
  "confidence": "high" | "medium" | "low",
  "needsManualReview": boolean,
  "summary": "string ngắn gọn",
  "correctPoints": ["..."],
  "missingPoints": ["..."],
  "incorrectPoints": ["..."],
  "criteria": [
    {
      "id": "string",
      "label": "string",
      "maxPoints": number,
      "earnedPoints": number,
      "status": "met" | "partial" | "missing" | "wrong",
      "reason": "string giải thích cụ thể"
    }
  ],
  "suggestions": ["..."]
}`
  ].join("\n");
}

function buildUserPrompt(payload) {
  return JSON.stringify(
    {
      taskType: payload.taskType,
      questionId: payload.questionId,
      context: payload.context || "",
      prompt: payload.prompt,
      maxPoints: payload.maxPoints,
      rubric: payload.rubric,
      sampleAnswer: payload.sampleAnswer,
      extraNotes: payload.extraNotes || "",
      studentAnswer: payload.studentAnswer,
      deterministicCheck: payload.deterministicCheck || null
    },
    null,
    2
  );
}

function extractJson(text) {
  const cleaned = String(text || "").trim();
  const direct = cleaned.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/, "").trim();
  try {
    return JSON.parse(direct);
  } catch {
    const start = direct.indexOf("{");
    const end = direct.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(direct.slice(start, end + 1));
    }
    throw new Error("Không parse được JSON phản hồi từ AI.");
  }
}

function normalizeResult(raw, payload, provider, model) {
  const maxPoints = Number(payload.maxPoints) || 0;
  const rubricList = Array.isArray(payload.rubric) ? payload.rubric : [];
  const rawCriteria = Array.isArray(raw.criteria) ? raw.criteria : [];

  const criteria = rubricList.map((r) => {
    const matched = rawCriteria.find((c) => c && c.id === r.id) || {};
    const cMax = Number(r.points) || 0;
    let earned = Number(matched.earnedPoints);
    if (!Number.isFinite(earned)) earned = 0;
    earned = Math.max(0, Math.min(cMax, Math.round(earned * 100) / 100));
    const status = ["met", "partial", "missing", "wrong"].includes(matched.status)
      ? matched.status
      : earned >= cMax
        ? "met"
        : earned > 0
          ? "partial"
          : "missing";
    return {
      id: r.id,
      label: r.label,
      maxPoints: cMax,
      earnedPoints: earned,
      status,
      reason: String(matched.reason || "").trim()
    };
  });

  const sumScore = Math.round(criteria.reduce((s, c) => s + c.earnedPoints, 0) * 100) / 100;
  const finalScore = Math.max(0, Math.min(maxPoints, sumScore));

  return {
    ok: true,
    provider,
    model,
    status: raw.needsManualReview ? "manual_review" : "graded",
    score: finalScore,
    maxPoints,
    confidence: ["high", "medium", "low"].includes(raw.confidence) ? raw.confidence : "medium",
    needsManualReview: Boolean(raw.needsManualReview),
    summary: String(raw.summary || "").trim(),
    correctPoints: Array.isArray(raw.correctPoints) ? raw.correctPoints.map(String) : [],
    missingPoints: Array.isArray(raw.missingPoints) ? raw.missingPoints.map(String) : [],
    incorrectPoints: Array.isArray(raw.incorrectPoints) ? raw.incorrectPoints.map(String) : [],
    criteria,
    suggestions: Array.isArray(raw.suggestions) ? raw.suggestions.map(String) : []
  };
}

async function callGemini(systemPrompt, userPrompt) {
  const apiKey = process.env.GEMINI_API_KEY.trim();
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: "application/json"
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API lỗi (${response.status}): ${errText.slice(0, 300)}`);
  }
  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Gemini API không trả về nội dung.");
  }
  return { raw: extractJson(text), provider: "gemini", model };
}

async function callOpenAICompatible(systemPrompt, userPrompt) {
  const apiKey = process.env.OPENAI_API_KEY.trim();
  const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ]
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API lỗi (${response.status}): ${errText.slice(0, 300)}`);
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("OpenAI API không trả về nội dung.");
  }
  return { raw: extractJson(text), provider: "openai-compatible", model };
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Chỉ hỗ trợ phương thức POST." });
  }

  const hasGemini = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim());
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim());

  if (!hasGemini && !hasOpenAI) {
    return res.status(503).json({
      ok: false,
      code: "AI_NOT_CONFIGURED",
      needsManualReview: true,
      message:
        "Máy chủ chưa cấu hình API key chấm tự luận (GEMINI_API_KEY hoặc OPENAI_API_KEY). Không giả lập điểm AI — vui lòng kiểm tra thủ công theo Rubric hoặc cấu hình API trên máy chủ."
    });
  }

  let payload;
  try {
    payload = await readBody(req);
  } catch {
    return res.status(400).json({ ok: false, message: "Dữ liệu gửi lên không phải JSON hợp lệ." });
  }

  if (!payload || !payload.prompt || !Array.isArray(payload.rubric) || !payload.studentAnswer || !String(payload.studentAnswer).trim()) {
    return res.status(400).json({ ok: false, message: "Thiếu thông tin câu hỏi, rubric hoặc bài làm của người học." });
  }

  try {
    const systemPrompt = buildSystemPrompt(payload.taskType);
    const userPrompt = buildUserPrompt(payload);
    const aiResp = hasGemini
      ? await callGemini(systemPrompt, userPrompt)
      : await callOpenAICompatible(systemPrompt, userPrompt);

    const normalized = normalizeResult(aiResp.raw, payload, aiResp.provider, aiResp.model);
    return res.status(200).json(normalized);
  } catch (err) {
    return res.status(502).json({
      ok: false,
      code: "AI_CALL_FAILED",
      needsManualReview: true,
      message: err.message || "Không thể kết nối dịch vụ AI để chấm bài."
    });
  }
};
