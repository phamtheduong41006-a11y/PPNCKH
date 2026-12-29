/**
 * Mục 1: Trắc nghiệm (100 câu, 5 bộ đề × 20 câu)
 * Hỗ trợ: từng bộ đề, ngẫu nhiên, lọc câu sai, chế độ Luyện tập & Thi thử, xem lại toàn bộ.
 */
window.PPR = window.PPR || {};
window.PPR.Views = window.PPR.Views || {};

(function () {
  const local = {
    filter: "set-1", // 'set-1'..'set-5' | 'random' | 'wrong' | 'all'
    randomCount: 20,
    questions: [],
    currentIndex: 0,
    // Trạng thái phiên làm hiện tại: questionId -> { selected, checked }
    sessionAnswers: {},
    submittedExam: false,
    showReview: false,
    lastMode: "practice"
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuestionPool(filter) {
    const bank = window.PPR.MCQ_BANK || [];
    if (filter.startsWith("set-")) {
      const setId = parseInt(filter.replace("set-", ""), 10);
      return bank.filter((q) => q.setId === setId);
    }
    if (filter === "wrong") {
      const wrongIds = window.PPR.Storage.getWrongMcqIds();
      return bank.filter((q) => wrongIds.includes(q.id));
    }
    if (filter === "random") {
      return shuffle(bank).slice(0, Math.min(local.randomCount, bank.length));
    }
    return bank.slice();
  }

  function startSession(filter, resetAnswers = true) {
    local.filter = filter;
    local.questions = buildQuestionPool(filter);
    local.currentIndex = 0;
    local.submittedExam = false;
    local.showReview = false;
    if (resetAnswers) {
      local.sessionAnswers = {};
    }
  }

  function getSessionStats() {
    const total = local.questions.length;
    let answered = 0;
    let checked = 0;
    let correct = 0;
    for (const q of local.questions) {
      const st = local.sessionAnswers[q.id];
      if (st?.selected) answered++;
      if (st?.checked) {
        checked++;
        if (st.selected === q.answer) correct++;
      }
    }
    return { total, answered, checked, correct };
  }

  function getFilterLabel() {
    if (local.filter.startsWith("set-")) {
      const id = local.filter.replace("set-", "");
      return `Đề ${id}`;
    }
    if (local.filter === "wrong") return "Câu đã trả lời sai";
    if (local.filter === "random") return `Ngẫu nhiên (${local.questions.length} câu)`;
    return "Toàn bộ 100 câu";
  }

  window.PPR.Views.mcq = {
    render(container, appMode) {
      const ui = window.PPR.UI;
      if (local.lastMode !== appMode) {
        local.lastMode = appMode;
        local.submittedExam = false;
        local.showReview = false;
        local.sessionAnswers = {};
      }
      if (!local.questions.length && local.filter !== "wrong") {
        startSession(local.filter, false);
      }

      const wrongCount = window.PPR.Storage.getWrongMcqIds().length;
      const stats = getSessionStats();
      const isExam = appMode === "exam";
      const progressPct = stats.total
        ? Math.round(((isExam && !local.submittedExam ? stats.answered : stats.checked) / stats.total) * 100)
        : 0;

      const setTabs = [
        ...window.PPR.MCQ_SETS.map((s) => ({ id: `set-${s.id}`, label: s.title })),
        { id: "all", label: "Tất cả (100 câu)" },
        { id: "random", label: "Ngẫu nhiên" },
        { id: "wrong", label: `Câu đã sai (${wrongCount})` }
      ];

      let html = `
        <div class="page-header">
          <div>
            <h1>Trắc nghiệm PPNCKH</h1>
            <p>${isExam ? "Chế độ <strong>Thi thử</strong>: Làm hết các câu rồi bấm Nộp bài để xem kết quả và giải thích." : "Chế độ <strong>Luyện tập</strong>: Chọn phương án và bấm Kiểm tra đáp án để xem kết quả ngay."}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <span class="badge ${isExam ? "badge-amber" : "badge-blue"}">${isExam ? "Chế độ Thi thử" : "Chế độ Luyện tập"}</span>
            <span class="badge badge-teal">Điểm: ${stats.checked ? `${stats.correct}/${stats.total} (${Math.round((stats.correct / stats.total) * 100) / 10} / 10)` : `0/${stats.total}`}</span>
          </div>
        </div>

        <div class="toolbar">
          ${setTabs
            .map(
              (t) => `<button class="chip ${local.filter === t.id ? "active" : ""}" data-filter="${t.id}" type="button">${ui.esc(t.label)}</button>`
            )
            .join("")}
          ${
            local.filter === "random"
              ? `<select class="select-input" id="mcq-random-count" aria-label="Số câu ngẫu nhiên">
                  ${[10, 20, 40, 60, 100]
                    .map((n) => `<option value="${n}" ${local.randomCount === n ? "selected" : ""}>${n} câu</option>`)
                    .join("")}
                </select>
                <button class="btn btn-outline btn-sm" id="mcq-reshuffle" type="button">Đổi bộ ngẫu nhiên</button>`
              : ""
          }
        </div>
      `;

      // Thông báo nếu lọc đề 5
      if (local.filter === "set-5") {
        html += `<div class="alert alert-info" style="margin-top:0">
          <strong>Ghi chú tài liệu nguồn:</strong> Đề 5 tổng hợp các câu hỏi thuộc phần kiến thức chưa được hỏi trong các đề mẫu.
        </div>`;
      }

      if (local.questions.length === 0) {
        html += `<div class="card" style="text-align:center;padding:42px 20px">
          <h3 style="margin:0 0 8px;color:var(--navy)">Chưa có câu hỏi nào trong danh sách này</h3>
          <p class="muted">Tuyệt vời! Hiện bạn không có câu trắc nghiệm nào đang trả lời sai.</p>
          <button class="btn btn-primary mt-2" id="mcq-back-set1" type="button">Làm Đề 1</button>
        </div>`;
        container.innerHTML = html;
        this.bindToolbar(container, appMode);
        container.querySelector("#mcq-back-set1")?.addEventListener("click", () => {
          startSession("set-1", true);
          this.render(container, appMode);
        });
        return;
      }

      // Thanh tiến trình
      html += `
        <div class="card mb-3" style="padding:12px 16px">
          <div class="progress-meta">
            <span>${ui.esc(getFilterLabel())} · ${isExam && !local.submittedExam ? `Đã chọn ${stats.answered}/${stats.total} câu` : `Đã kiểm tra ${stats.checked}/${stats.total} câu`}</span>
            <span>${progressPct}%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
        </div>
      `;

      if (local.showReview) {
        html += this.renderReviewScreen(stats, ui);
        container.innerHTML = html;
        this.bindToolbar(container, appMode);
        this.bindReviewActions(container, appMode);
        return;
      }

      const q = local.questions[local.currentIndex];
      const ans = local.sessionAnswers[q.id] || { selected: null, checked: false };
      const reveal = ans.checked || local.submittedExam;
      const isCorrect = ans.selected === q.answer;

      html += `
        <div class="mcq-layout">
          <div class="card">
            <div class="q-meta">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <span class="badge badge-slate">Đề ${q.setId} – Câu ${q.num}</span>
                <span class="small muted">Câu ${local.currentIndex + 1} / ${local.questions.length}</span>
              </div>
              ${reveal ? (isCorrect ? `<span class="badge badge-green">Chính xác</span>` : `<span class="badge badge-red">Chưa đúng</span>`) : ""}
            </div>

            <p class="q-text">${ui.esc(q.question)}</p>

            ${
              q.diagramId
                ? `<div class="diagram-box">
                    ${window.PPR.Diagrams.render(q.diagramId)}
                    <div class="diagram-caption">${ui.esc(q.diagramCaption || "")}</div>
                  </div>`
                : ""
            }

            <div class="options-list">
              ${["A", "B", "C", "D"]
                .map((letter) => {
                  const cls = ["option-item"];
                  if (reveal) {
                    cls.push("locked");
                    if (letter === q.answer) cls.push("correct");
                    else if (letter === ans.selected && letter !== q.answer) cls.push("wrong");
                  } else if (letter === ans.selected) {
                    cls.push("selected");
                  }
                  return `<button class="${cls.join(" ")}" data-opt="${letter}" type="button" ${reveal ? "disabled" : ""}>
                    <span class="option-letter">${letter}</span>
                    <span>${ui.esc(q.options[letter])}</span>
                  </button>`;
                })
                .join("")}
            </div>

            ${
              !isExam && !reveal
                ? `<div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button class="btn btn-primary" id="mcq-check-btn" type="button" ${!ans.selected ? "disabled" : ""}>Kiểm tra đáp án</button>
                  </div>`
                : ""
            }

            ${
              reveal
                ? `<div class="alert ${isCorrect ? "alert-success" : "alert-danger"}">
                    <strong>${isCorrect ? "✓ Chính xác!" : `✕ Chưa đúng. Đáp án chính xác là ${q.answer}.`}</strong>
                    <div class="small mt-2">
                      ${
                        q.explanation
                          ? `<strong>Giải thích ngắn (từ File KEY):</strong> ${ui.esc(q.explanation)}`
                          : `File KEY không ghi chú giải thích thêm cho câu này. Đáp án chuẩn: <strong>${q.answer}. ${ui.esc(q.options[q.answer])}</strong>.`
                      }
                    </div>
                  </div>`
                : ""
            }

            <div class="nav-footer">
              <div style="display:flex;gap:8px">
                <button class="btn btn-outline btn-sm" id="mcq-prev" type="button" ${local.currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
                <button class="btn btn-outline btn-sm" id="mcq-next" type="button" ${local.currentIndex >= local.questions.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${
                  isExam && !local.submittedExam
                    ? `<button class="btn btn-navy btn-sm" id="mcq-submit-exam" type="button">Nộp bài thi (${stats.answered}/${stats.total})</button>`
                    : `<button class="btn btn-outline btn-sm" id="mcq-open-review" type="button">Xem lại toàn bộ &amp; kết quả</button>`
                }
                <button class="btn btn-outline btn-sm" id="mcq-retry-session" type="button">Làm lại bộ này</button>
              </div>
            </div>
          </div>

          <aside class="card" style="padding:14px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:13.5px;color:var(--navy)">Danh sách câu</strong>
              <span class="small muted">${stats.answered}/${stats.total}</span>
            </div>
            <div class="palette-grid">
              ${local.questions
                .map((item, idx) => {
                  const s = local.sessionAnswers[item.id];
                  const pCls = ["pal-btn"];
                  if (idx === local.currentIndex) pCls.push("current");
                  if (s?.checked || local.submittedExam) {
                    if (s?.selected === item.answer) pCls.push("ok");
                    else if (s?.selected) pCls.push("err");
                  } else if (s?.selected) {
                    pCls.push("answered");
                  }
                  return `<button class="${pCls.join(" ")}" data-goto="${idx}" type="button">${idx + 1}</button>`;
                })
                .join("")}
            </div>
            <div class="small muted mt-3" style="display:flex;flex-wrap:wrap;gap:8px">
              <span><strong style="color:var(--success)">■</strong> Đúng</span>
              <span><strong style="color:var(--danger)">■</strong> Sai</span>
              <span><strong style="color:var(--primary)">■</strong> Đã chọn</span>
            </div>
          </aside>
        </div>
      `;

      container.innerHTML = html;
      this.bindToolbar(container, appMode);
      this.bindQuestionActions(container, appMode, q);
    },

    renderReviewScreen(stats, ui) {
      const score10 = stats.total ? Math.round((stats.correct / stats.total) * 100) / 10 : 0;
      const wrongInSession = local.questions.filter((q) => {
        const a = local.sessionAnswers[q.id];
        return a?.selected && a.selected !== q.answer;
      });
      const unanswered = local.questions.filter((q) => !local.sessionAnswers[q.id]?.selected);

      return `
        <div class="card mb-3">
          <div class="score-banner" style="border-bottom:none;padding-bottom:0;margin-bottom:0">
            <div>
              <div class="score-big">Kết quả: ${stats.correct} / ${stats.total} câu đúng (${score10} / 10 điểm)</div>
              <div class="small muted">Đúng: ${stats.correct} · Sai: ${wrongInSession.length} · Bỏ trống: ${unanswered.length}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${
                wrongInSession.length
                  ? `<button class="btn btn-danger-outline btn-sm" id="rev-retry-wrong" type="button">Làm lại ${wrongInSession.length} câu sai</button>`
                  : ""
              }
              <button class="btn btn-outline btn-sm" id="rev-back" type="button">Quay lại giao diện câu hỏi</button>
              <button class="btn btn-primary btn-sm" id="rev-restart" type="button">Làm lại từ đầu</button>
            </div>
          </div>
        </div>

        ${local.questions
          .map((q, idx) => {
            const a = local.sessionAnswers[q.id] || {};
            const ok = a.selected === q.answer;
            return `<div class="review-item ${ok ? "ok" : "err"}">
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                <strong>Câu ${idx + 1} (Đề ${q.setId} – C${q.num})</strong>
                <span class="badge ${ok ? "badge-green" : "badge-red"}">${ok ? "Đúng" : a.selected ? "Sai" : "Chưa trả lời"}</span>
              </div>
              <div style="margin-bottom:8px;font-weight:500">${ui.esc(q.question)}</div>
              <div class="small">
                Bạn chọn: <strong>${a.selected ? `${a.selected}. ${ui.esc(q.options[a.selected])}` : "Chưa chọn"}</strong><br/>
                Đáp án đúng: <strong style="color:var(--success)">${q.answer}. ${ui.esc(q.options[q.answer])}</strong>
                ${q.explanation ? `<br/><span class="muted">Ghi chú KEY: ${ui.esc(q.explanation)}</span>` : ""}
              </div>
            </div>`;
          })
          .join("")}
      `;
    },

    bindToolbar(container, appMode) {
      container.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          startSession(btn.getAttribute("data-filter"), true);
          this.render(container, appMode);
        });
      });
      container.querySelector("#mcq-random-count")?.addEventListener("change", (e) => {
        local.randomCount = parseInt(e.target.value, 10) || 20;
        startSession("random", true);
        this.render(container, appMode);
      });
      container.querySelector("#mcq-reshuffle")?.addEventListener("click", () => {
        startSession("random", true);
        this.render(container, appMode);
      });
    },

    bindQuestionActions(container, appMode, q) {
      const isExam = appMode === "exam";
      const ui = window.PPR.UI;

      container.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const opt = btn.getAttribute("data-opt");
          local.sessionAnswers[q.id] = { selected: opt, checked: false };
          this.render(container, appMode);
        });
      });

      container.querySelector("#mcq-check-btn")?.addEventListener("click", () => {
        const st = local.sessionAnswers[q.id];
        if (!st?.selected) return;
        st.checked = true;
        window.PPR.Storage.recordMcqAnswer(q.id, st.selected, st.selected === q.answer);
        this.render(container, appMode);
      });

      container.querySelector("#mcq-prev")?.addEventListener("click", () => {
        if (local.currentIndex > 0) {
          local.currentIndex--;
          this.render(container, appMode);
        }
      });

      container.querySelector("#mcq-next")?.addEventListener("click", () => {
        if (local.currentIndex < local.questions.length - 1) {
          local.currentIndex++;
          this.render(container, appMode);
        }
      });

      container.querySelectorAll("[data-goto]").forEach((btn) => {
        btn.addEventListener("click", () => {
          local.currentIndex = parseInt(btn.getAttribute("data-goto"), 10);
          this.render(container, appMode);
        });
      });

      container.querySelector("#mcq-submit-exam")?.addEventListener("click", () => {
        const stats = getSessionStats();
        if (stats.answered < stats.total && !confirm(`Bạn còn ${stats.total - stats.answered} câu chưa chọn. Vẫn nộp bài?`)) {
          return;
        }
        let correct = 0;
        for (const item of local.questions) {
          const st = local.sessionAnswers[item.id] || { selected: null };
          st.checked = true;
          local.sessionAnswers[item.id] = st;
          if (st.selected) {
            const ok = st.selected === item.answer;
            if (ok) correct++;
            window.PPR.Storage.recordMcqAnswer(item.id, st.selected, ok);
          }
        }
        local.submittedExam = true;
        local.showReview = true;
        const score10 = stats.total ? Math.round((correct / stats.total) * 100) / 10 : 0;
        window.PPR.Storage.addExamHistory({
          section: "Trắc nghiệm",
          label: getFilterLabel(),
          resultText: `${correct}/${stats.total} (${score10}/10)`
        });
        ui.showToast(`Đã nộp bài! Điểm: ${score10}/10.`);
        this.render(container, appMode);
      });

      container.querySelector("#mcq-open-review")?.addEventListener("click", () => {
        local.showReview = true;
        this.render(container, appMode);
      });

      container.querySelector("#mcq-retry-session")?.addEventListener("click", () => {
        local.sessionAnswers = {};
        local.submittedExam = false;
        local.showReview = false;
        local.currentIndex = 0;
        this.render(container, appMode);
      });
    },

    bindReviewActions(container, appMode) {
      container.querySelector("#rev-back")?.addEventListener("click", () => {
        local.showReview = false;
        this.render(container, appMode);
      });
      container.querySelector("#rev-restart")?.addEventListener("click", () => {
        local.sessionAnswers = {};
        local.submittedExam = false;
        local.showReview = false;
        local.currentIndex = 0;
        this.render(container, appMode);
      });
      container.querySelector("#rev-retry-wrong")?.addEventListener("click", () => {
        const wrong = local.questions.filter((q) => {
          const a = local.sessionAnswers[q.id];
          return a?.selected && a.selected !== q.answer;
        });
        local.questions = wrong;
        local.sessionAnswers = {};
        local.submittedExam = false;
        local.showReview = false;
        local.currentIndex = 0;
        this.render(container, appMode);
      });
    }
  };
})();
