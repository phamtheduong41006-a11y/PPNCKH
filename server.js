/**
 * Server Node.js thuần (0 dependency) để chạy cục bộ kèm AI grading backend.
 * Chạy: node server.js
 * Đọc biến môi trường từ .env (nếu có) — KHÔNG bao giờ gửi API key xuống trình duyệt.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const gradeHandler = require("./api/grade");
const healthHandler = require("./api/health");

const ROOT = __dirname;

// Load .env đơn giản nếu tồn tại
const envPath = path.join(ROOT, ".env");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    val = val.replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8"
};

function wrapRes(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (obj) => {
    if (!res.getHeader("Content-Type")) {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
    }
    res.end(JSON.stringify(obj));
    return res;
  };
  return res;
}

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  wrapRes(res);

  if (urlPath === "/api/health") {
    return healthHandler(req, res);
  }
  if (urlPath === "/api/grade") {
    return gradeHandler(req, res);
  }

  let filePath = path.join(ROOT, urlPath === "/" ? "index.html" : decodeURIComponent(urlPath));
  if (!filePath.startsWith(ROOT)) {
    return res.status(403).end("Forbidden");
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    filePath = path.join(ROOT, "index.html");
  }

  const ext = path.extname(filePath).toLowerCase();
  res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  const aiStatus = process.env.GEMINI_API_KEY
    ? `Gemini (${process.env.GEMINI_MODEL || "gemini-2.5-flash"})`
    : process.env.OPENAI_API_KEY
      ? `OpenAI-compatible (${process.env.OPENAI_MODEL || "gpt-4o-mini"})`
      : "CHƯA CẤU HÌNH (chế độ Kiểm tra thủ công cho tự luận AI)";
  console.log(`\nPPR – RESEARCH METHODS PRACTICE đang chạy tại http://localhost:${PORT}`);
  console.log(`Trạng thái AI API: ${aiStatus}\n`);
});
