/**
 * Trang chủ: PPR – RESEARCH METHODS PRACTICE
 */
window.PPR = window.PPR || {};
window.PPR.Views = window.PPR.Views || {};

window.PPR.Views.home = {
  render(container) {
    const meta = window.PPR.META;
    const st = window.PPR.Storage.getSummaryStats();
    const history = window.PPR.Storage.getState().examHistory || [];
    const ui = window.PPR.UI;

    const mcqPct = st.mcqTotal ? Math.round((st.mcqDone / st.mcqTotal) * 100) : 0;
    const c9Pct = st.cau9TotalParts ? Math.round((st.cau9Done / st.cau9TotalParts) * 100) : 0;
    const c10Pct = st.cau10TotalParts ? Math.round((st.cau10Done / st.cau10TotalParts) * 100) : 0;
    const mcqAcc = st.mcqDone ? Math.round((st.mcqCorrect / st.mcqDone) * 100) : 0;

    container.innerHTML = `
      <section class="hero">
        <div class="hero-tag">Ôn thi tương tác · Bám sát tài liệu nguồn ${ui.esc(meta.sourceDate)}</div>
        <h1>${ui.esc(meta.siteName)}</h1>
        <p>${ui.esc(meta.siteSubtitle)} Chọn từng mục bên dưới để luyện tập độc lập hoặc chuyển sang chế độ <strong>Thi thử</strong> ở thanh trên cùng.</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">${st.mcqDone}/${st.mcqTotal}</div>
            <div class="hero-stat-lbl">Câu trắc nghiệm đã làm (${mcqAcc}% đúng)</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${st.mcqWrong}</div>
            <div class="hero-stat-lbl">Câu trắc nghiệm cần làm lại</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${st.cau9Done}/${st.cau9TotalParts}</div>
            <div class="hero-stat-lbl">Ý Câu 9 đã luyện (${ui.fmtPt(st.cau9Score)}/${ui.fmtPt(st.cau9Max)}đ)</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${st.cau10Done}/${st.cau10TotalParts}</div>
            <div class="hero-stat-lbl">Ý Câu 10 đã luyện (${ui.fmtPt(st.cau10Score)}/${ui.fmtPt(st.cau10Max)}đ)</div>
          </div>
        </div>
      </section>

      <section class="section-grid-3">
        <article class="card section-card" data-nav="mcq">
          <div>
            <div class="section-icon icon-blue">1</div>
            <h2>Trắc nghiệm</h2>
            <p>Toàn bộ 100 câu hỏi (5 bộ đề × 20 câu), giữ nguyên thuật ngữ và sơ đồ SVG gốc. Lọc theo bộ đề, làm ngẫu nhiên hoặc ôn lại câu sai.</p>
          </div>
          <div>
            <div class="progress-wrap">
              <div class="progress-meta"><span>Tiến độ</span><span>${st.mcqDone}/${st.mcqTotal} câu (${mcqPct}%)</span></div>
              <div class="progress-bar"><div class="progress-fill" style="width:${mcqPct}%"></div></div>
            </div>
            <button class="btn btn-primary" style="width:100%" type="button">Vào mục Trắc nghiệm →</button>
          </div>
        </article>

        <article class="card section-card" data-nav="cau9">
          <div>
            <div class="section-icon icon-teal">9</div>
            <h2>Câu 9 – Trích dẫn tài liệu tham khảo</h2>
            <p>5 bộ đề Harvard &amp; APA 7 (3đ/đề). Tách bạch chấm nghiêm ngặt Nhóm A (References, Alphabet, điền trích dẫn, in nghiêng) và Nhóm B (đặt câu 2 lớp).</p>
          </div>
          <div>
            <div class="progress-wrap">
              <div class="progress-meta"><span>Tiến độ</span><span>${st.cau9Done}/${st.cau9TotalParts} ý (${c9Pct}%)</span></div>
              <div class="progress-bar"><div class="progress-fill teal" style="width:${c9Pct}%"></div></div>
            </div>
            <button class="btn btn-navy" style="width:100%" type="button">Vào mục Câu 9 →</button>
          </div>
        </article>

        <article class="card section-card" data-nav="cau10">
          <div>
            <div class="section-icon icon-indigo">10</div>
            <h2>Câu 10 – Phân tích mô hình hồi quy</h2>
            <p>5 bộ đề hồi quy định lượng (3đ/đề), chia 4 ý a, b, c, d. Chấm ngữ nghĩa AI theo Rubric (hoặc tự đối chiếu Rubric chi tiết nếu chưa bật AI API).</p>
          </div>
          <div>
            <div class="progress-wrap">
              <div class="progress-meta"><span>Tiến độ</span><span>${st.cau10Done}/${st.cau10TotalParts} ý (${c10Pct}%)</span></div>
              <div class="progress-bar"><div class="progress-fill indigo" style="width:${c10Pct}%"></div></div>
            </div>
            <button class="btn btn-primary" style="width:100%;background:#4338ca" type="button">Vào mục Câu 10 →</button>
          </div>
        </article>
      </section>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;margin-bottom:20px">
        <section class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <h3 style="margin:0;color:var(--navy)">Ghi chú học thuật từ tài liệu nguồn</h3>
            <button class="btn btn-outline btn-sm" id="home-reset-btn" type="button">Xóa tiến độ</button>
          </div>
          ${meta.lecturerNotes
            .map(
              (n) => `<div class="alert ${n.type === "warning" ? "alert-warning" : "alert-info"}" style="margin:8px 0">
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:3px">
                  <strong>${ui.esc(n.title)}</strong>
                  <span class="badge badge-slate">${ui.esc(n.section)}</span>
                </div>
                <div class="small">${ui.esc(n.content)}</div>
              </div>`
            )
            .join("")}
        </section>

        <section class="card">
          <h3 style="margin:0 0 10px;color:var(--navy)">Phạm vi kiến thức (theo File Đề)</h3>
          <div class="table-scroll" style="margin:0">
            <table class="data-table">
              <thead>
                <tr><th>Chủ đề / File</th><th>Mức ưu tiên</th><th>Nội dung đã hỏi</th></tr>
              </thead>
              <tbody>
                ${meta.mcqTopicTable
                  .map(
                    (row) => `<tr>
                      <td><strong>${ui.esc(row.file)}</strong></td>
                      <td><span class="badge ${
                        row.priority === "Rất cao"
                          ? "badge-red"
                          : row.priority === "Cao"
                            ? "badge-amber"
                            : "badge-slate"
                      }">${ui.esc(row.priority)}</span></td>
                      <td class="small">${ui.esc(row.asked)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      ${
        history.length
          ? `<section class="card">
              <h3 style="margin:0 0 10px;color:var(--navy)">Lịch sử thi thử gần đây</h3>
              <div class="table-scroll" style="margin:0">
                <table class="data-table">
                  <thead><tr><th>Thời gian</th><th>Mục</th><th>Nội dung</th><th>Kết quả</th></tr></thead>
                  <tbody>
                    ${history
                      .slice(0, 8)
                      .map(
                        (h) => `<tr>
                          <td class="small muted">${new Date(h.timestamp).toLocaleString("vi-VN")}</td>
                          <td><span class="badge badge-blue">${ui.esc(h.section)}</span></td>
                          <td>${ui.esc(h.label)}</td>
                          <td class="mono"><strong>${ui.esc(h.resultText)}</strong></td>
                        </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </section>`
          : ""
      }
    `;

    container.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => {
        window.PPR.App.navigate(el.getAttribute("data-nav"));
      });
    });

    const resetBtn = container.querySelector("#home-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ luyện tập đã lưu trên trình duyệt này?")) {
          window.PPR.Storage.resetAll();
          ui.showToast("Đã xóa toàn bộ tiến độ.");
          this.render(container);
        }
      });
    }
  }
};
