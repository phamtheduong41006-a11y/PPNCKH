/**
 * Client gọi API chấm tự luận thực tế ở phía máy chủ (/api/health, /api/grade).
 * KHÔNG BAO GIỜ chứa API key ở client. KHÔNG BAO GIỜ giả lập kết quả AI khi API chưa được cấu hình.
 */
window.PPR = window.PPR || {};

(function () {
  let cachedHealth = null;

  function isFileProtocol() {
    return window.location.protocol === "file:";
  }

  window.PPR.AIClient = {
    getCachedHealth() {
      return cachedHealth;
    },

    async checkHealth() {
      if (isFileProtocol()) {
        cachedHealth = {
          ok: false,
          aiConfigured: false,
          provider: null,
          model: null,
          mode: "file-offline",
          message:
            "Đang mở trực tiếp từ file cục bộ (file://). Chấm trắc nghiệm và Câu 9 Nhóm A hoạt động đầy đủ; để dùng AI chấm tự luận (Câu 9 Nhóm B & Câu 10), hãy chạy node server.js hoặc triển khai lên Vercel kèm biến GEMINI_API_KEY."
        };
        return cachedHealth;
      }

      try {
        const res = await fetch("/api/health", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        cachedHealth = {
          ok: true,
          aiConfigured: Boolean(data.aiConfigured),
          provider: data.provider || null,
          model: data.model || null,
          mode: data.aiConfigured ? "connected" : "unconfigured",
          message: data.message || ""
        };
        return cachedHealth;
      } catch {
        cachedHealth = {
          ok: false,
          aiConfigured: false,
          provider: null,
          model: null,
          mode: "no-backend",
          message:
            "Chưa kết nối được máy chủ /api/grade. Chức năng chấm ngữ nghĩa AI đang ở chế độ 'Cần kiểm tra thủ công'."
        };
        return cachedHealth;
      }
    },

    async gradeEssay(payload) {
      if (isFileProtocol()) {
        return {
          ok: false,
          code: "FILE_OFFLINE",
          needsManualReview: true,
          message:
            "Đang mở bằng file:// nên không thể gọi /api/grade. Trạng thái: Cần kiểm tra thủ công theo Rubric (hoặc triển khai máy chủ/Vercel với GEMINI_API_KEY)."
        };
      }

      try {
        const res = await fetch("/api/grade", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.ok) {
          return {
            ok: false,
            code: data?.code || `HTTP_${res.status}`,
            needsManualReview: true,
            message:
              data?.message ||
              "Không thể gọi dịch vụ AI chấm tự luận lúc này. Trạng thái: Cần kiểm tra thủ công."
          };
        }
        return data;
      } catch {
        return {
          ok: false,
          code: "NETWORK_ERROR",
          needsManualReview: true,
          message:
            "Không kết nối được endpoint /api/grade ở máy chủ. Trạng thái: Cần kiểm tra thủ công theo Rubric."
        };
      }
    }
  };
})();
