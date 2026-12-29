/**
 * Tiện ích DOM / formatting / hiển thị an toàn.
 */
window.PPR = window.PPR || {};

window.PPR.UI = {
  esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  /** Chuyển cú pháp *in nghiêng* thành <em> để hiển thị đáp án mẫu chuẩn đẹp */
  formatItalicsHtml(str) {
    return this.esc(str).replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  },

  fmtPt(num) {
    if (typeof num !== "number" || Number.isNaN(num)) return "—";
    return num.toFixed(2).replace(/\.?0+$/, "").replace(".", ",");
  },

  showToast(message, duration = 2600) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add("hidden"), duration);
  },

  openModal(title, htmlBody) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = htmlBody;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  },

  closeModal() {
    document.getElementById("modal-backdrop").classList.add("hidden");
  },

  statusBadge(status) {
    if (status === "met") return `<span class="badge badge-green">Đạt</span>`;
    if (status === "partial") return `<span class="badge badge-amber">Đạt một phần</span>`;
    if (status === "wrong") return `<span class="badge badge-red">Sai</span>`;
    return `<span class="badge badge-slate">Thiếu</span>`;
  },

  renderRubricResultHtml(res, sampleAnswer, extraNote) {
    const hasScore = typeof res.score === "number";
    const pct = hasScore && res.maxPoints ? Math.round((res.score / res.maxPoints) * 100) : 0;
    const scoreBadgeClass =
      res.needsManualReview
        ? "badge-amber"
        : pct >= 85
          ? "badge-green"
          : pct >= 50
            ? "badge-amber"
            : "badge-red";

    let html = `<div class="feedback-panel">`;

    if (res.needsManualReview) {
      html += `<div class="alert alert-warning" style="margin-top:0">
        <strong>Cần kiểm tra thủ công:</strong> ${this.esc(res.message || res.summary || "Không đủ căn cứ để AI chấm chắc chắn.")}
      </div>`;
    }

    html += `<div class="score-banner">
      <div>
        <div class="score-big">${hasScore ? `${this.fmtPt(res.score)} / ${this.fmtPt(res.maxPoints)} điểm` : `Điểm tối đa: ${this.fmtPt(res.maxPoints)} điểm (chưa chấm tự động)`}</div>
        <div class="small muted">${this.esc(res.summary || "")}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${res.provider ? `<span class="badge badge-blue">AI: ${this.esc(res.provider)}</span>` : ""}
        ${res.mode === "deterministic" ? `<span class="badge badge-teal">Chấm kỹ thuật nghiêm ngặt</span>` : ""}
        <span class="badge ${scoreBadgeClass}">${res.needsManualReview ? "Cần kiểm tra thủ công" : `${pct}%`}</span>
      </div>
    </div>`;

    if (Array.isArray(res.correctPoints) && res.correctPoints.length) {
      html += `<div class="mb-2"><strong style="color:var(--success)">✓ Nội dung đã làm đúng:</strong>
        <ul class="feedback-list">${res.correctPoints.map((x) => `<li>${this.esc(x)}</li>`).join("")}</ul>
      </div>`;
    }
    if (Array.isArray(res.missingPoints) && res.missingPoints.length) {
      html += `<div class="mb-2"><strong style="color:var(--warning)">! Nội dung còn thiếu:</strong>
        <ul class="feedback-list">${res.missingPoints.map((x) => `<li>${this.esc(x)}</li>`).join("")}</ul>
      </div>`;
    }
    if (Array.isArray(res.incorrectPoints) && res.incorrectPoints.length) {
      html += `<div class="mb-2"><strong style="color:var(--danger)">✕ Lỗi cụ thể / lý do trừ điểm:</strong>
        <ul class="feedback-list">${res.incorrectPoints.map((x) => `<li>${this.esc(x)}</li>`).join("")}</ul>
      </div>`;
    }

    if (Array.isArray(res.criteria) && res.criteria.length) {
      html += `<table class="rubric-table">
        <thead><tr><th>Tiêu chí Rubric</th><th>Trạng thái</th><th>Điểm</th><th>Nhận xét</th></tr></thead>
        <tbody>
          ${res.criteria
            .map(
              (c) => `<tr>
                <td>${this.esc(c.label)}</td>
                <td>${this.statusBadge(c.status)}</td>
                <td class="mono">${this.fmtPt(c.earnedPoints)} / ${this.fmtPt(c.maxPoints)}</td>
                <td>${this.esc(c.reason || "")}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>`;
    }

    if (Array.isArray(res.italicDetected)) {
      html += `<div class="small muted mt-2">
        <strong>Đoạn in nghiêng hệ thống ghi nhận:</strong>
        ${res.italicDetected.length ? res.italicDetected.map((s) => `<em>${this.esc(s)}</em>`).join(" · ") : "Chưa ghi nhận đoạn in nghiêng nào."}
      </div>`;
    }

    if (Array.isArray(res.suggestions) && res.suggestions.length) {
      html += `<div class="alert alert-info mt-3" style="margin-bottom:8px">
        <strong>Gợi ý cải thiện:</strong>
        <ul class="feedback-list" style="margin-bottom:0">${res.suggestions.map((x) => `<li>${this.esc(x)}</li>`).join("")}</ul>
      </div>`;
    }

    if (sampleAnswer) {
      html += `<div class="sample-answer-box">
        <strong>Đáp án mẫu của giảng viên:</strong>\n${this.formatItalicsHtml(sampleAnswer)}
      </div>`;
    }

    if (extraNote) {
      html += `<div class="small muted mt-2"><strong>Ghi chú Rubric:</strong> ${this.esc(extraNote)}</div>`;
    }

    html += `</div>`;
    return html;
  }
};
