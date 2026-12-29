/**
 * Bộ điều phối chính: điều hướng 3 mục + trang chủ, chuyển đổi chế độ Luyện tập / Thi thử,
 * kiểm tra kết nối AI API phía máy chủ.
 */
window.PPR = window.PPR || {};

window.PPR.App = {
  route: "home",
  mode: "practice",

  async init() {
    this.bindChrome();
    this.renderCurrent();
    await this.refreshAIStatus();
  },

  bindChrome() {
    document.getElementById("brand-btn")?.addEventListener("click", () => this.navigate("home"));

    document.querySelectorAll("[data-route]").forEach((btn) => {
      btn.addEventListener("click", () => this.navigate(btn.getAttribute("data-route")));
    });

    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-mode");
        if (nextMode === this.mode) return;
        this.mode = nextMode;
        document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-mode") === nextMode));
        window.PPR.UI.showToast(
          nextMode === "exam"
            ? "Đã chuyển sang Chế độ Thi thử (ẩn đáp án đến khi nộp bài)."
            : "Đã chuyển sang Chế độ Luyện tập (kiểm tra từng câu ngay)."
        );
        this.renderCurrent();
      });
    });

    document.getElementById("ai-status-btn")?.addEventListener("click", () => this.openAIStatusModal());
    document.getElementById("modal-close")?.addEventListener("click", () => window.PPR.UI.closeModal());
    document.getElementById("modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") window.PPR.UI.closeModal();
    });
  },

  navigate(route) {
    this.route = route;
    document.querySelectorAll("[data-route]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-route") === route);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.renderCurrent();
  },

  renderCurrent() {
    const main = document.getElementById("app-main");
    const view = window.PPR.Views[this.route];
    if (main && view) {
      view.render(main, this.mode);
    }
  },

  async refreshAIStatus() {
    const status = await window.PPR.AIClient.checkHealth();
    const btn = document.getElementById("ai-status-btn");
    if (!btn) return;
    const dot = btn.querySelector(".status-dot");
    const lbl = btn.querySelector(".status-label");
    dot.classList.remove("dot-connected", "dot-unconfigured", "dot-pending");
    if (status.aiConfigured) {
      dot.classList.add("dot-connected");
      lbl.textContent = "AI sẵn sàng";
    } else {
      dot.classList.add("dot-unconfigured");
      lbl.textContent = "AI chưa bật";
    }
  },

  openAIStatusModal() {
    const ui = window.PPR.UI;
    const h = window.PPR.AIClient.getCachedHealth() || {};
    const html = `
      <div class="alert ${h.aiConfigured ? "alert-success" : "alert-warning"}" style="margin-top:0">
        <strong>Trạng thái hiện tại: ${h.aiConfigured ? "Đã kết nối AI API" : "Chưa kết nối AI API"}</strong>
        <div class="small mt-2">${ui.esc(h.message || "")}</div>
      </div>

      <h4 style="margin:14px 0 6px;color:var(--navy)">Chức năng nào hoạt động KHÔNG cần API?</h4>
      <ul class="feedback-list">
        <li><strong>Trắc nghiệm (100 câu):</strong> Tự động chấm, giải thích ngắn theo KEY, lọc câu sai, chế độ Thi thử.</li>
        <li><strong>Câu 9 – Nhóm A:</strong> Chấm kỹ thuật nghiêm ngặt (References, Alphabet, điền trích dẫn, dấu câu, viết tắt, in nghiêng).</li>
        <li><strong>Câu 9 – Nhóm B (Lớp 2):</strong> Kiểm tra nghiêm ngặt độ chính xác trích dẫn trong câu văn.</li>
      </ul>

      <h4 style="margin:14px 0 6px;color:var(--navy)">Chức năng nào CẦN AI API ở máy chủ?</h4>
      <ul class="feedback-list">
        <li><strong>Câu 9 – Nhóm B (Lớp 1):</strong> Đánh giá độ tự nhiên &amp; ý nghĩa học thuật của câu văn tự đặt.</li>
        <li><strong>Câu 10:</strong> Chấm ngữ nghĩa kinh tế lượng theo Rubric &amp; điểm thành phần (chấp nhận diễn đạt khác đáp án mẫu).</li>
      </ul>

      <h4 style="margin:14px 0 6px;color:var(--navy)">Cách bật AI API an toàn (API key nằm ở máy chủ)</h4>
      <p class="small"><strong>Cách 1 – Chạy cục bộ (Node.js ≥ 18, không cần cài thư viện):</strong></p>
      <pre class="code-block">cp .env.example .env
# Điền GEMINI_API_KEY=... vào file .env
node server.js
# Mở http://localhost:3000</pre>
      <p class="small"><strong>Cách 2 – Triển khai miễn phí lên Vercel để chia sẻ link cho bạn bè:</strong></p>
      <ol class="feedback-list small">
        <li>Đẩy thư mục dự án lên GitHub và Import vào Vercel.</li>
        <li>Vào <em>Settings → Environment Variables</em>, thêm <code class="inline">GEMINI_API_KEY</code> (hoặc <code class="inline">OPENAI_API_KEY</code>).</li>
        <li>Redeploy — endpoint <code class="inline">/api/grade</code> sẽ tự hoạt động mà KHÔNG lộ key phía trình duyệt!</li>
      </ol>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">
        <button class="btn btn-outline btn-sm" id="modal-recheck-ai" type="button">Kiểm tra lại kết nối</button>
        <button class="btn btn-primary btn-sm" id="modal-done-btn" type="button">Đóng</button>
      </div>
    `;
    ui.openModal("Trạng thái AI chấm tự luận & Triển khai", html);

    document.getElementById("modal-recheck-ai")?.addEventListener("click", async () => {
      await this.refreshAIStatus();
      this.openAIStatusModal();
      this.renderCurrent();
    });
    document.getElementById("modal-done-btn")?.addEventListener("click", () => ui.closeModal());
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.PPR.App.init();
});
