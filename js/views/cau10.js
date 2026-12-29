/**
 * Mục 3: Câu 10 – Phân tích mô hình hồi quy (5 bộ đề × 3đ)
 * Sử dụng AI Semantic Evaluation + Rubric-based Grading + Partial Credit qua /api/grade.
 * Khi AI API chưa cấu hình: thông báo trung thực "Cần kiểm tra thủ công" và cung cấp bảng tự đối chiếu Rubric + đáp án mẫu.
 */
window.PPR = window.PPR || {};
window.PPR.Views = window.PPR.Views || {};

(function () {
  const local = {
    selectedSetId: 1,
    drafts: {},
    results: {},
    selfChecks: {},
    loading: {},
    examSubmitted: {},
    lastMode: "practice"
  };

  function getDraftText(partId) {
    if (local.drafts[partId] !== undefined) return local.drafts[partId];
    const saved = window.PPR.Storage.getState().cau10.parts[partId];
    if (saved) {
      local.drafts[partId] = saved.rawText || "";
      if (saved.lastResult && !local.results[partId]) {
        local.results[partId] = saved.lastResult;
      }
      if (saved.selfChecks && !local.selfChecks[partId]) {
        local.selfChecks[partId] = saved.selfChecks;
      }
      return local.drafts[partId];
    }
    return "";
  }

  function renderSelfCheckRubric(part, ui) {
    const checks = local.selfChecks[part.id] || {};
    const selfScore = Math.round(
      part.rubric.reduce((s, r) => s + (checks[r.id] ? r.points : 0), 0) * 100
    ) / 100;

    return `
      <div class="mt-3">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <strong style="color:var(--navy)">Tự đối chiếu Rubric (khi chưa bật AI API):</strong>
          <span class="badge badge-teal">Tự chấm: ${ui.fmtPt(selfScore)} / ${ui.fmtPt(part.maxPoints)} điểm</span>
        </div>
        ${part.rubric
          .map(
            (r) => `<div class="self-check-row">
              <label>
                <input type="checkbox" data-self-check="${part.id}" data-crit="${r.id}" ${checks[r.id] ? "checked" : ""} />
                <span>${ui.esc(r.label)}</span>
              </label>
              <span class="mono small"><strong>${ui.fmtPt(r.points)}đ</strong></span>
            </div>`
          )
          .join("")}
      </div>
    `;
  }

  function buildContextText(set) {
    const vars = set.variables.map((v) => `${v.symbol}: ${v.desc}`).join("; ");
    const rows = set.table.map((r) => `${r.varName} | β=${r.beta} | SE=${r.se} | P-value=${r.pValue}`).join("\n");
    return `${set.title}\n${set.context}\nMô hình: ${set.equation}\nBiến: ${vars}\nBảng hồi quy:\n${rows}\nR-square=${set.stats.rSquare}; F-stat=${set.stats.fStat}; Prob(F-stat)=${set.stats.probF}`;
  }

  async function gradePartWithAI(set, part) {
    const answer = getDraftText(part.id).trim();
    if (!answer) {
      window.PPR.UI.showToast("Vui lòng nhập câu trả lời trước khi nộp.");
      return null;
    }

    const aiResp = await window.PPR.AIClient.gradeEssay({
      taskType: "cau10",
      questionId: part.id,
      context: buildContextText(set),
      prompt: part.prompt,
      maxPoints: part.maxPoints,
      rubric: part.rubric,
      sampleAnswer: part.sampleAnswer,
      extraNotes: window.PPR.CAU10_KEY_NOTE,
      studentAnswer: answer
    });

    const result = aiResp.ok
      ? aiResp
      : {
          mode: "manual",
          needsManualReview: true,
          score: null,
          maxPoints: part.maxPoints,
          message:
            aiResp.message ||
            "Chưa kết nối AI API chấm tự luận. Vui lòng tự đối chiếu Rubric chi tiết bên dưới hoặc cấu hình GEMINI_API_KEY trên máy chủ.",
          summary: "Cần kiểm tra thủ công theo Rubric kinh tế lượng."
        };

    local.results[part.id] = result;
    window.PPR.Storage.saveCau10Part(part.id, {
      rawText: answer,
      lastResult: result,
      score: typeof result.score === "number" ? result.score : undefined,
      maxPoints: part.maxPoints
    });
    return result;
  }

  window.PPR.Views.cau10 = {
    render(container, appMode) {
      const ui = window.PPR.UI;
      if (local.lastMode !== appMode) {
        local.lastMode = appMode;
        local.examSubmitted = {};
      }
      const isExam = appMode === "exam";
      const sets = window.PPR.CAU10_SETS;
      const currentSet = sets.find((s) => s.id === local.selectedSetId) || sets[0];
      const submitted = Boolean(local.examSubmitted[currentSet.id]);
      const aiHealth = window.PPR.AIClient.getCachedHealth();

      let html = `
        <div class="page-header">
          <div>
            <h1>Câu 10 – Phân tích mô hình hồi quy</h1>
            <p>${isExam ? "Chế độ <strong>Thi thử</strong>: Làm cả 4 ý a, b, c, d rồi bấm Nộp bài để AI chấm theo Rubric." : "Chế độ <strong>Luyện tập</strong>: Chấm ngữ nghĩa bằng AI + Rubric + điểm thành phần (chấp nhận cách diễn đạt tương đương)."}</p>
          </div>
          <span class="badge ${isExam ? "badge-amber" : "badge-blue"}">${isExam ? "Chế độ Thi thử" : "Chế độ Luyện tập"}</span>
        </div>

        ${
          !aiHealth?.aiConfigured
            ? `<div class="alert alert-warning" style="margin-top:0">
                <strong>Thông báo AI API:</strong> Chưa phát hiện dịch vụ AI chấm tự luận (<code class="inline">/api/grade</code> kèm <code class="inline">GEMINI_API_KEY</code> hoặc <code class="inline">OPENAI_API_KEY</code> trên máy chủ). Hệ thống <strong>không giả lập điểm AI</strong> — khi nộp bài sẽ hiển thị trạng thái <strong>"Cần kiểm tra thủ công"</strong> kèm Rubric tự chấm và đáp án mẫu giảng viên.
                <button class="btn btn-outline btn-sm" id="c10-open-ai-help" type="button" style="margin-left:8px">Hướng dẫn bật AI</button>
              </div>`
            : `<div class="alert alert-success" style="margin-top:0">
                <strong>✓ AI chấm tự luận đã sẵn sàng</strong> (${ui.esc(aiHealth.provider)}: <code class="inline">${ui.esc(aiHealth.model)}</code>). Câu trả lời của bạn sẽ được đánh giá ngữ nghĩa theo đúng Rubric giảng viên.
              </div>`
        }

        <div class="toolbar">
          ${sets
            .map(
              (s) => `<button class="chip ${s.id === currentSet.id ? "active" : ""}" data-set="${s.id}" type="button">Đề ${s.id}</button>`
            )
            .join("")}
        </div>

        <section class="card mb-3">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
            <div>
              <h2 style="margin:0 0 6px;color:var(--navy)">${ui.esc(currentSet.title)}</h2>
              <p style="margin:0;color:var(--text-secondary)">${ui.esc(currentSet.context)}</p>
            </div>
            <span class="badge badge-blue">${ui.fmtPt(currentSet.maxPoints)} điểm</span>
          </div>

          <div class="equation-box">${ui.esc(currentSet.equation)}</div>

          <div class="small"><strong>Trong đó:</strong></div>
          <div class="var-grid">
            ${currentSet.variables
              .map((v) => `<div class="var-item"><code>${ui.esc(v.symbol)}</code>${ui.esc(v.desc)}</div>`)
              .join("")}
          </div>

          <div class="small mt-2">Sau khi chạy mô hình định lượng (biến phụ thuộc: <strong>${ui.esc(currentSet.dependentLabel)}</strong>), kết quả thu được như sau:</div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Biến</th>
                  <th class="num">Hệ số β</th>
                  <th class="num">Sai số chuẩn</th>
                  <th class="num">P-value (Sig.)</th>
                </tr>
              </thead>
              <tbody>
                ${currentSet.table
                  .map(
                    (row) => `<tr>
                      <td><strong>${ui.esc(row.varName)}</strong></td>
                      <td class="num">${ui.esc(row.beta)}</td>
                      <td class="num">${ui.esc(row.se)}</td>
                      <td class="num">${ui.esc(row.pValue)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="stats-strip">
            <span class="stat-pill">R-square = ${ui.esc(currentSet.stats.rSquare)}</span>
            <span class="stat-pill">F-stat = ${ui.esc(currentSet.stats.fStat)}</span>
            <span class="stat-pill">Prob (F-stat) = ${ui.esc(currentSet.stats.probF)}</span>
          </div>

          <div class="alert alert-info mt-3" style="margin-bottom:0">
            <span class="small">${ui.esc(window.PPR.CAU10_KEY_NOTE)}</span>
          </div>
        </section>
      `;

      // 4 phần a, b, c, d
      html += currentSet.parts
        .map((part) => {
          const text = getDraftText(part.id);
          const res = (!isExam || submitted) ? local.results[part.id] : null;
          const isLoading = Boolean(local.loading[part.id]);

          const partLabel =
            part.label === "a"
              ? "Xác định các loại biến"
              : part.label === "b"
                ? "Giải thích R-square và Prob (F-stat)"
                : part.label === "c"
                  ? "Giải thích hệ số hồi quy"
                  : "Giải thích biến tương tác & điều tiết";

          return `
            <div class="part-card">
              <div class="part-head">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <strong style="font-size:15.5px;color:var(--navy)">Ý ${part.label}) ${partLabel}</strong>
                  <span class="badge badge-slate">${ui.fmtPt(part.maxPoints)} điểm</span>
                </div>
                ${res && typeof res.score === "number" ? `<span class="badge badge-green">Điểm AI: ${ui.fmtPt(res.score)}/${ui.fmtPt(part.maxPoints)}đ</span>` : ""}
              </div>

              <p class="part-prompt">${ui.esc(part.prompt)}</p>

              <textarea
                class="plain-textarea"
                data-c10-input="${part.id}"
                placeholder="Trình bày câu trả lời bằng ngôn ngữ của bạn (AI đánh giá bản chất kinh tế lượng, không bắt buộc giống nguyên văn đáp án mẫu)..."
                style="min-height:${part.label === "c" ? "150px" : "100px"}"
                ${isExam && submitted ? "disabled" : ""}
              >${ui.esc(text)}</textarea>

              ${
                !isExam
                  ? `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px">
                      <button class="btn btn-primary btn-sm" data-c10-grade="${part.id}" type="button" ${isLoading ? "disabled" : ""}>
                        ${isLoading ? "Đang chấm bằng AI..." : "Nộp câu trả lời"}
                      </button>
                      <button class="btn btn-outline btn-sm" data-c10-rubric="${part.id}" type="button">Xem Rubric (${ui.fmtPt(part.maxPoints)}đ)</button>
                    </div>
                    <div class="hidden mt-2" id="c10-rubric-box-${part.id}">
                      <table class="rubric-table">
                        <thead><tr><th>Tiêu chí Rubric</th><th>Điểm</th></tr></thead>
                        <tbody>${part.rubric.map((r) => `<tr><td>${ui.esc(r.label)}</td><td class="mono">${ui.fmtPt(r.points)}đ</td></tr>`).join("")}</tbody>
                      </table>
                    </div>`
                  : ""
              }

              ${
                res
                  ? ui.renderRubricResultHtml(res, part.sampleAnswer) +
                    (res.needsManualReview ? renderSelfCheckRubric(part, ui) : "")
                  : ""
              }
            </div>
          `;
        })
        .join("");

      if (isExam) {
        if (!submitted) {
          html += `<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div class="small muted">Sau khi nộp bài, cả 4 ý sẽ được gửi chấm (AI nếu đã cấu hình, hoặc tự đối chiếu Rubric chi tiết).</div>
            <button class="btn btn-navy" id="c10-submit-exam" type="button">Nộp toàn bộ Đề ${currentSet.id} (${ui.fmtPt(currentSet.maxPoints)}đ)</button>
          </div>`;
        } else {
          const anyAI = currentSet.parts.some((p) => typeof local.results[p.id]?.score === "number");
          const sumAI = Math.round(
            currentSet.parts.reduce((s, p) => s + (typeof local.results[p.id]?.score === "number" ? local.results[p.id].score : 0), 0) * 100
          ) / 100;
          const sumSelf = Math.round(
            currentSet.parts.reduce((s, p) => {
              const ch = local.selfChecks[p.id] || {};
              return s + p.rubric.reduce((acc, r) => acc + (ch[r.id] ? r.points : 0), 0);
            }, 0) * 100
          ) / 100;
          html += `<div class="card">
            <div class="score-banner" style="border-bottom:none;margin-bottom:0;padding-bottom:0">
              <div>
                <div class="score-big">${anyAI ? `Tổng điểm AI: ${ui.fmtPt(sumAI)} / ${ui.fmtPt(currentSet.maxPoints)} điểm` : `Tổng điểm tự chấm Rubric: ${ui.fmtPt(sumSelf)} / ${ui.fmtPt(currentSet.maxPoints)} điểm`}</div>
                <div class="small muted">${anyAI ? "Chấm bằng AI Semantic Evaluation theo Rubric." : "Tích chọn các tiêu chí đạt được ở từng ý phía trên để tự tính điểm thành phần."}</div>
              </div>
              <button class="btn btn-outline btn-sm" id="c10-retry-exam" type="button">Làm lại Đề ${currentSet.id}</button>
            </div>
          </div>`;
        }
      }

      container.innerHTML = html;
      this.bindEvents(container, appMode, currentSet);
    },

    bindEvents(container, appMode, currentSet) {
      const ui = window.PPR.UI;

      container.querySelector("#c10-open-ai-help")?.addEventListener("click", () => {
        window.PPR.App.openAIStatusModal();
      });

      container.querySelectorAll("[data-set]").forEach((btn) => {
        btn.addEventListener("click", () => {
          local.selectedSetId = parseInt(btn.getAttribute("data-set"), 10);
          this.render(container, appMode);
        });
      });

      container.querySelectorAll("[data-c10-input]").forEach((el) => {
        const partId = el.getAttribute("data-c10-input");
        el.addEventListener("input", () => {
          local.drafts[partId] = el.value;
        });
      });

      container.querySelectorAll("[data-c10-rubric]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-c10-rubric");
          container.querySelector(`#c10-rubric-box-${id}`)?.classList.toggle("hidden");
        });
      });

      container.querySelectorAll("[data-c10-grade]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const partId = btn.getAttribute("data-c10-grade");
          const part = currentSet.parts.find((p) => p.id === partId);
          if (!part) return;
          local.loading[partId] = true;
          this.render(container, appMode);
          await gradePartWithAI(currentSet, part);
          local.loading[partId] = false;
          this.render(container, appMode);
        });
      });

      container.querySelectorAll("[data-self-check]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const partId = cb.getAttribute("data-self-check");
          const critId = cb.getAttribute("data-crit");
          local.selfChecks[partId] = local.selfChecks[partId] || {};
          local.selfChecks[partId][critId] = cb.checked;
          const part = currentSet.parts.find((p) => p.id === partId);
          const selfScore = part
            ? Math.round(part.rubric.reduce((s, r) => s + (local.selfChecks[partId][r.id] ? r.points : 0), 0) * 100) / 100
            : 0;
          window.PPR.Storage.saveCau10Part(partId, {
            selfChecks: local.selfChecks[partId],
            score: selfScore,
            maxPoints: part?.maxPoints || 0
          });
          this.render(container, appMode);
        });
      });

      container.querySelector("#c10-submit-exam")?.addEventListener("click", async () => {
        ui.showToast("Đang gửi bài thi Câu 10...");
        for (const p of currentSet.parts) {
          if (getDraftText(p.id).trim()) {
            await gradePartWithAI(currentSet, p);
          } else {
            local.results[p.id] = {
              mode: "manual",
              needsManualReview: true,
              score: 0,
              maxPoints: p.maxPoints,
              summary: "Chưa nhập câu trả lời."
            };
          }
        }
        local.examSubmitted[currentSet.id] = true;
        const anyAI = currentSet.parts.some((p) => typeof local.results[p.id]?.score === "number");
        const sumAI = Math.round(
          currentSet.parts.reduce((s, p) => s + (typeof local.results[p.id]?.score === "number" ? local.results[p.id].score : 0), 0) * 100
        ) / 100;
        window.PPR.Storage.addExamHistory({
          section: "Câu 10",
          label: currentSet.title,
          resultText: anyAI ? `${ui.fmtPt(sumAI)}/${ui.fmtPt(currentSet.maxPoints)}đ` : "Cần kiểm tra thủ công / tự chấm Rubric"
        });
        this.render(container, appMode);
      });

      container.querySelector("#c10-retry-exam")?.addEventListener("click", () => {
        currentSet.parts.forEach((p) => {
          delete local.results[p.id];
          local.drafts[p.id] = "";
          local.selfChecks[p.id] = {};
        });
        local.examSubmitted[currentSet.id] = false;
        this.render(container, appMode);
      });
    }
  };
})();
