/**
 * Mục 2: Câu 9 – Trích dẫn tài liệu tham khảo (5 bộ đề × 3đ)
 * Phân loại rõ Nhóm A (chấm kỹ thuật nghiêm ngặt) & Nhóm B (2 lớp: nội dung + kỹ thuật trích dẫn).
 */
window.PPR = window.PPR || {};
window.PPR.Views = window.PPR.Views || {};

(function () {
  const local = {
    viewMode: "by-set", // 'by-set' | 'by-cat'
    selectedSetId: 1,
    selectedCategory: "all",
    // drafts[partId] = { html, text }
    drafts: {},
    // results[partId] = resultObj
    results: {},
    loading: {},
    examSubmitted: {},
    lastMode: "practice"
  };

  function getDraft(partId) {
    if (local.drafts[partId]) return local.drafts[partId];
    const saved = window.PPR.Storage.getState().cau9.parts[partId];
    if (saved) {
      local.drafts[partId] = { html: saved.htmlContent || "", text: saved.rawText || "" };
      if (saved.lastResult && !local.results[partId]) {
        local.results[partId] = saved.lastResult;
      }
      return local.drafts[partId];
    }
    return { html: "", text: "" };
  }

  function renderPartEditor(part, draft, disabled, ui) {
    const useRich = Boolean(part.supportsItalics);
    if (useRich) {
      return `
        <div class="editor-shell">
          <div class="editor-toolbar">
            <button class="tb-btn" type="button" data-cmd="italic" data-target="ed-${part.id}" title="In nghiêng (Ctrl+I)"><em>I</em> In nghiêng</button>
            <button class="tb-btn" type="button" data-insert="‘’" data-target="ed-${part.id}" title="Chèn dấu nháy đơn cong">‘ ’</button>
            <button class="tb-btn" type="button" data-insert="–" data-target="ed-${part.id}" title="Chèn dấu nối trang en-dash">–</button>
            <button class="tb-btn" type="button" data-insert="&" data-target="ed-${part.id}">&amp;</button>
            <span class="small muted">Bôi đen tên tạp chí/sách rồi bấm <strong>In nghiêng</strong> (Ctrl+I) hoặc gõ <code>*tên*</code>.</span>
          </div>
          <div
            id="ed-${part.id}"
            class="rich-editor"
            contenteditable="${disabled ? "false" : "true"}"
            data-part-editor="${part.id}"
            data-rich="true"
            data-placeholder="${ui.esc(part.placeholder || "")}"
          >${draft.html || ui.esc(draft.text || "")}</div>
        </div>
      `;
    }
    return `
      <textarea
        id="ed-${part.id}"
        class="plain-textarea"
        data-part-editor="${part.id}"
        data-rich="false"
        placeholder="${ui.esc(part.placeholder || "")}"
        ${disabled ? "disabled" : ""}
      >${ui.esc(draft.text || "")}</textarea>
    `;
  }

  function renderGroupBLayer2Html(layer2, ui) {
    if (!layer2) return "";
    const renderCheckBlock = (title, blk) => {
      if (!blk) return "";
      const cls = blk.allStrictPass ? "alert-success" : "alert-danger";
      return `<div class="alert ${cls}" style="margin:8px 0">
        <strong>Lớp 2 – Kiểm tra kỹ thuật trích dẫn (${ui.esc(title)}): ${blk.foundCount}/${blk.totalRequired} tài liệu đúng thể thức</strong>
        ${blk.found.length ? `<div class="small mt-2">✓ Đúng thể thức: ${ui.esc(blk.found.join(" · "))}</div>` : ""}
        ${blk.warnings?.length ? `<ul class="feedback-list">${blk.warnings.map((w) => `<li>⚠ ${ui.esc(w)}</li>`).join("")}</ul>` : ""}
        ${blk.errors?.length ? `<ul class="feedback-list">${blk.errors.map((e) => `<li>✕ ${ui.esc(e)}</li>`).join("")}</ul>` : ""}
      </div>`;
    };

    if (layer2.type === "sentence-both") {
      return renderCheckBlock("Câu trong ngoặc", layer2.paren) + renderCheckBlock("Câu là bộ phận của câu", layer2.narrative);
    }
    return renderCheckBlock("Câu là bộ phận của câu", layer2.narrative);
  }

  function renderPartResult(part, res, ui) {
    if (!res) return "";
    let extra = "";
    if (res.layer2) {
      extra = renderGroupBLayer2Html(res.layer2, ui);
    }
    return extra + ui.renderRubricResultHtml(res, part.sampleAnswer, part.rubricNote);
  }

  function renderPartCard(part, parentSet, isExam, submitted, ui) {
    const draft = getDraft(part.id);
    const res = (!isExam || submitted) ? local.results[part.id] : null;
    const isLoading = Boolean(local.loading[part.id]);

    const groupBadge =
      part.group === "A"
        ? `<span class="badge badge-teal" title="Chấm nghiêm ngặt kỹ thuật trích dẫn">Nhóm A · Nghiêm ngặt</span>`
        : `<span class="badge badge-amber" title="Kết hợp 2 lớp: nội dung câu văn + kỹ thuật trích dẫn">Nhóm B · 2 lớp (AI + Kỹ thuật)</span>`;

    return `
      <div class="part-card" data-part-card="${part.id}">
        <div class="part-head">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <strong style="font-size:15.5px;color:var(--navy)">
              ${local.viewMode === "by-cat" ? `${ui.esc(parentSet.title)} – ` : ""}Ý ${ui.esc(part.label)})
            </strong>
            <span class="badge badge-blue">${ui.esc(part.style)}</span>
            ${groupBadge}
            <span class="badge badge-slate">${ui.fmtPt(part.maxPoints)} điểm</span>
          </div>
          ${res && typeof res.score === "number" ? `<span class="badge badge-green">Gần nhất: ${ui.fmtPt(res.score)}/${ui.fmtPt(part.maxPoints)}đ</span>` : ""}
        </div>

        ${
          local.viewMode === "by-cat"
            ? `<div class="source-list small">
                <strong>Nguồn (${ui.esc(parentSet.title)}):</strong>
                <ol>${parentSet.sources.map((s) => `<li>${ui.esc(s.text)}</li>`).join("")}</ol>
              </div>`
            : ""
        }

        <p class="part-prompt">${ui.esc(part.prompt)}</p>

        ${renderPartEditor(part, draft, isExam && submitted, ui)}

        ${
          !isExam
            ? `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px">
                <button class="btn btn-primary btn-sm" data-grade-part="${part.id}" type="button" ${isLoading ? "disabled" : ""}>
                  ${isLoading ? "Đang chấm..." : "Nộp câu trả lời"}
                </button>
                <button class="btn btn-outline btn-sm" data-toggle-rubric="${part.id}" type="button">Xem Rubric (${ui.fmtPt(part.maxPoints)}đ)</button>
                <span class="small muted">${part.group === "A" ? "Tự động chấm kỹ thuật chính xác (không cần API)." : "Kiểm tra kỹ thuật tự động + AI đánh giá ngữ nghĩa câu văn."}</span>
              </div>
              <div class="hidden mt-2" id="rubric-preview-${part.id}">
                <table class="rubric-table">
                  <thead><tr><th>Tiêu chí</th><th>Điểm</th></tr></thead>
                  <tbody>${part.rubric.map((r) => `<tr><td>${ui.esc(r.label)}</td><td class="mono">${ui.fmtPt(r.points)}đ</td></tr>`).join("")}</tbody>
                </table>
                <div class="small muted">${ui.esc(part.rubricNote || "")}</div>
              </div>`
            : ""
        }

        ${renderPartResult(part, res, ui)}
      </div>
    `;
  }

  async function gradeSinglePart(part, parentSet) {
    const draft = getDraft(part.id);
    const text = (draft.text || "").trim();
    const html = draft.html || "";

    if (!text) {
      window.PPR.UI.showToast("Vui lòng nhập câu trả lời trước khi nộp.");
      return null;
    }

    if (part.group === "A") {
      const result = window.PPR.Cau9Grader.gradeGroupA(part, html, text);
      local.results[part.id] = result;
      window.PPR.Storage.saveCau9Part(part.id, {
        rawText: text,
        htmlContent: html,
        lastResult: result,
        score: result.score,
        maxPoints: part.maxPoints
      });
      return result;
    }

    // Group B: Always run strict Layer 2 deterministically + call server AI for Layer 1
    const { parsed, layer2 } = window.PPR.Cau9Grader.checkGroupBLayer2(part, html, text);
    const aiResp = await window.PPR.AIClient.gradeEssay({
      taskType: "cau9-groupB",
      questionId: part.id,
      context: `Danh mục tài liệu nguồn:\n${parentSet.sources.map((s) => `(${s.num}) ${s.text}`).join("\n")}`,
      prompt: part.prompt,
      maxPoints: part.maxPoints,
      rubric: part.rubric,
      sampleAnswer: part.sampleAnswer,
      extraNotes: part.rubricNote,
      studentAnswer: parsed.plain,
      deterministicCheck: layer2
    });

    const combined = aiResp.ok
      ? { ...aiResp, group: "B", layer2 }
      : {
          mode: "hybrid-manual",
          group: "B",
          needsManualReview: true,
          score: null,
          maxPoints: part.maxPoints,
          layer2,
          message: aiResp.message || "Chưa kết nối AI API để đánh giá Lớp 1 (nội dung & độ tự nhiên câu văn). Đã chấm tự động Lớp 2 (kỹ thuật trích dẫn) ở trên.",
          summary: layer2.citationOk
            ? "Lớp 2 (kỹ thuật trích dẫn) ĐẠT hoàn toàn. Lớp 1 (nội dung câu văn) cần kiểm tra thủ công hoặc bật AI API."
            : "Lớp 2 phát hiện lỗi kỹ thuật trích dẫn. Lớp 1 cần kiểm tra thủ công hoặc bật AI API.",
          suggestions: [part.rubricNote]
        };

    local.results[part.id] = combined;
    window.PPR.Storage.saveCau9Part(part.id, {
      rawText: text,
      htmlContent: html,
      lastResult: combined,
      score: typeof combined.score === "number" ? combined.score : undefined,
      maxPoints: part.maxPoints
    });
    return combined;
  }

  window.PPR.Views.cau9 = {
    render(container, appMode) {
      const ui = window.PPR.UI;
      if (local.lastMode !== appMode) {
        local.lastMode = appMode;
        local.examSubmitted = {};
      }
      const isExam = appMode === "exam";
      const sets = window.PPR.CAU9_SETS;
      const cats = window.PPR.CAU9_CATEGORIES;
      const currentSet = sets.find((s) => s.id === local.selectedSetId) || sets[0];
      const submitted = Boolean(local.examSubmitted[currentSet.id]);

      let html = `
        <div class="page-header">
          <div>
            <h1>Câu 9 – Trích dẫn tài liệu tham khảo</h1>
            <p>${isExam ? "Chế độ <strong>Thi thử</strong>: Hoàn thành cả 3 ý của đề rồi bấm Nộp bài để xem chấm điểm và đáp án mẫu." : "Chế độ <strong>Luyện tập</strong>: Luyện từng bộ đề hoặc lọc theo dạng bài. Nhóm A chấm kỹ thuật nghiêm ngặt; Nhóm B chấm 2 lớp."}</p>
          </div>
          <span class="badge ${isExam ? "badge-amber" : "badge-blue"}">${isExam ? "Chế độ Thi thử" : "Chế độ Luyện tập"}</span>
        </div>

        <div class="alert alert-warning" style="margin-top:0">
          <strong>Lưu ý về tiêu chí In nghiêng &amp; File KEY PDF:</strong>
          Bản PDF gốc hiển thị từ Word không thể hiện rõ nét in nghiêng ở tên tạp chí/sách. Hệ thống vẫn chấm tiêu chí in nghiêng theo chuẩn Harvard/APA 7 (dùng <strong>Ctrl+I</strong> hoặc <code>*tên*</code>) và tách rõ từng dòng trừ điểm để bạn dễ đối chiếu với giảng viên.
        </div>

        <div class="toolbar">
          <button class="chip ${local.viewMode === "by-set" ? "active" : ""}" data-vmode="by-set" type="button">Theo bộ đề (Đề 1–5)</button>
          ${!isExam ? `<button class="chip ${local.viewMode === "by-cat" ? "active" : ""}" data-vmode="by-cat" type="button">Lọc theo dạng bài</button>` : ""}
        </div>
      `;

      if (local.viewMode === "by-set" || isExam) {
        local.viewMode = "by-set";
        html += `<div class="toolbar">
          ${sets
            .map(
              (s) => `<button class="chip ${s.id === currentSet.id ? "active" : ""}" data-set="${s.id}" type="button">${ui.esc(s.title)} · ${ui.esc(s.style)}</button>`
            )
            .join("")}
        </div>`;

        html += `
          <div class="card mb-3">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
              <div>
                <h2 style="margin:0 0 4px;color:var(--navy)">${ui.esc(currentSet.title)}: ${ui.esc(currentSet.subtitle)}</h2>
                <div class="small muted">Phong cách: <strong>${ui.esc(currentSet.style)}</strong> · Tổng điểm: <strong>${ui.fmtPt(currentSet.maxPoints)} điểm</strong></div>
              </div>
              <span class="badge badge-blue">Đề ${currentSet.id} / ${sets.length}</span>
            </div>
            <div class="source-list">
              <strong>${ui.esc(currentSet.contextIntro)}</strong>
              <ol>${currentSet.sources.map((s) => `<li>${ui.esc(s.text)}</li>`).join("")}</ol>
            </div>
          </div>
        `;

        html += currentSet.parts.map((p) => renderPartCard(p, currentSet, isExam, submitted, ui)).join("");

        if (isExam) {
          if (!submitted) {
            html += `<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
              <div class="small muted">Kiểm tra kỹ tất cả các ý trước khi nộp. Nhóm A sẽ được chấm tự động nghiêm ngặt; Nhóm B gọi AI API (nếu có).</div>
              <button class="btn btn-navy" id="c9-submit-exam" type="button">Nộp toàn bộ ${ui.esc(currentSet.title)} (${ui.fmtPt(currentSet.maxPoints)}đ)</button>
            </div>`;
          } else {
            const totalScored = currentSet.parts.reduce((sum, p) => sum + (typeof local.results[p.id]?.score === "number" ? local.results[p.id].score : 0), 0);
            const hasManual = currentSet.parts.some((p) => local.results[p.id]?.needsManualReview);
            html += `<div class="card">
              <div class="score-banner" style="border-bottom:none;margin-bottom:0;padding-bottom:0">
                <div>
                  <div class="score-big">Tổng điểm tự động: ${ui.fmtPt(Math.round(totalScored * 100) / 100)} / ${ui.fmtPt(currentSet.maxPoints)} điểm</div>
                  <div class="small muted">${hasManual ? "Lưu ý: Có ý Nhóm B chưa nối AI API → xem nhận xét Lớp 2 và tự kiểm tra Lớp 1." : "Tất cả các ý đã được chấm đầy đủ."}</div>
                </div>
                <button class="btn btn-outline btn-sm" id="c9-retry-exam" type="button">Làm lại ${ui.esc(currentSet.title)}</button>
              </div>
            </div>`;
          }
        }
      } else {
        html += `<div class="toolbar">
          ${cats
            .map(
              (c) => `<button class="chip ${local.selectedCategory === c.id ? "active" : ""}" data-cat="${c.id}" type="button">${ui.esc(c.label)}</button>`
            )
            .join("")}
        </div>`;
        const matches = [];
        sets.forEach((s) => {
          s.parts.forEach((p) => {
            if (local.selectedCategory === "all" || (p.categories || []).includes(local.selectedCategory)) {
              matches.push({ set: s, part: p });
            }
          });
        });
        html += `<div class="small muted mb-2">Tìm thấy <strong>${matches.length}</strong> ý bài tập phù hợp.</div>`;
        html += matches.map((m) => renderPartCard(m.part, m.set, false, false, ui)).join("");
      }

      container.innerHTML = html;
      this.bindEvents(container, appMode, currentSet);
    },

    bindEvents(container, appMode, currentSet) {
      const ui = window.PPR.UI;

      container.querySelectorAll("[data-vmode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          local.viewMode = btn.getAttribute("data-vmode");
          this.render(container, appMode);
        });
      });

      container.querySelectorAll("[data-set]").forEach((btn) => {
        btn.addEventListener("click", () => {
          local.selectedSetId = parseInt(btn.getAttribute("data-set"), 10);
          this.render(container, appMode);
        });
      });

      container.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          local.selectedCategory = btn.getAttribute("data-cat");
          this.render(container, appMode);
        });
      });

      // Editor input listeners (save draft live without re-rendering)
      container.querySelectorAll("[data-part-editor]").forEach((el) => {
        const partId = el.getAttribute("data-part-editor");
        const isRich = el.getAttribute("data-rich") === "true";
        const sync = () => {
          local.drafts[partId] = {
            html: isRich ? el.innerHTML : "",
            text: isRich ? el.innerText : el.value
          };
        };
        el.addEventListener("input", sync);
        el.addEventListener("blur", sync);
      });

      // Rich-text toolbar buttons
      container.querySelectorAll("[data-cmd]").forEach((btn) => {
        btn.addEventListener("mousedown", (e) => {
          e.preventDefault();
          const targetId = btn.getAttribute("data-target");
          const ed = container.querySelector(`#${targetId}`);
          if (ed) {
            ed.focus();
            document.execCommand(btn.getAttribute("data-cmd"), false, null);
            ed.dispatchEvent(new Event("input"));
          }
        });
      });

      container.querySelectorAll("[data-insert]").forEach((btn) => {
        btn.addEventListener("mousedown", (e) => {
          e.preventDefault();
          const targetId = btn.getAttribute("data-target");
          const ed = container.querySelector(`#${targetId}`);
          if (ed) {
            ed.focus();
            document.execCommand("insertText", false, btn.getAttribute("data-insert"));
            ed.dispatchEvent(new Event("input"));
          }
        });
      });

      container.querySelectorAll("[data-toggle-rubric]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-toggle-rubric");
          container.querySelector(`#rubric-preview-${id}`)?.classList.toggle("hidden");
        });
      });

      container.querySelectorAll("[data-grade-part]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const partId = btn.getAttribute("data-grade-part");
          let targetSet = null;
          let targetPart = null;
          for (const s of window.PPR.CAU9_SETS) {
            const p = s.parts.find((x) => x.id === partId);
            if (p) {
              targetSet = s;
              targetPart = p;
              break;
            }
          }
          if (!targetPart) return;
          local.loading[partId] = true;
          this.render(container, appMode);
          await gradeSinglePart(targetPart, targetSet);
          local.loading[partId] = false;
          this.render(container, appMode);
        });
      });

      container.querySelector("#c9-submit-exam")?.addEventListener("click", async () => {
        ui.showToast("Đang chấm toàn bộ bài thi Câu 9...");
        for (const p of currentSet.parts) {
          const draft = getDraft(p.id);
          if ((draft.text || "").trim()) {
            await gradeSinglePart(p, currentSet);
          } else {
            local.results[p.id] = {
              mode: "deterministic",
              score: 0,
              maxPoints: p.maxPoints,
              summary: "Chưa nhập câu trả lời.",
              missingPoints: ["Bỏ trống ý này."]
            };
          }
        }
        local.examSubmitted[currentSet.id] = true;
        const total = Math.round(
          currentSet.parts.reduce((s, p) => s + (typeof local.results[p.id]?.score === "number" ? local.results[p.id].score : 0), 0) * 100
        ) / 100;
        const hasManual = currentSet.parts.some((p) => local.results[p.id]?.needsManualReview);
        window.PPR.Storage.addExamHistory({
          section: "Câu 9",
          label: `${currentSet.title} (${currentSet.style})`,
          resultText: hasManual ? `${ui.fmtPt(total)}/${ui.fmtPt(currentSet.maxPoints)}đ + cần KT thủ công` : `${ui.fmtPt(total)}/${ui.fmtPt(currentSet.maxPoints)}đ`
        });
        this.render(container, appMode);
      });

      container.querySelector("#c9-retry-exam")?.addEventListener("click", () => {
        currentSet.parts.forEach((p) => {
          delete local.results[p.id];
          local.drafts[p.id] = { html: "", text: "" };
        });
        local.examSubmitted[currentSet.id] = false;
        this.render(container, appMode);
      });
    }
  };
})();
