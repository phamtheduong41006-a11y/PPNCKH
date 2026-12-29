/**
 * Lưu trữ tiến độ, kết quả luyện tập và lịch sử thi thử trên localStorage.
 */
window.PPR = window.PPR || {};

(function () {
  const STORAGE_KEY = "ppr_research_methods_practice_v1";

  function defaultState() {
    return {
      mcq: {
        // questionId -> { selected, isCorrect, checkedAt, attempts, everWrong }
        answers: {},
        // Last session config
        lastSet: "all"
      },
      cau9: {
        // partId -> { rawText, htmlContent, lastResult, bestScore, maxPoints, updatedAt }
        parts: {}
      },
      cau10: {
        // partId -> { rawText, lastResult, bestScore, maxPoints, selfChecks, updatedAt }
        parts: {}
      },
      examHistory: []
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        mcq: { answers: {}, lastSet: "all", ...(parsed.mcq || {}) },
        cau9: { parts: {}, ...(parsed.cau9 || {}) },
        cau10: { parts: {}, ...(parsed.cau10 || {}) },
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private mode
    }
  }

  window.PPR.Storage = {
    getState() {
      return state;
    },
    recordMcqAnswer(questionId, selected, isCorrect) {
      const prev = state.mcq.answers[questionId] || { attempts: 0, everWrong: false };
      state.mcq.answers[questionId] = {
        selected,
        isCorrect,
        checkedAt: Date.now(),
        attempts: prev.attempts + 1,
        everWrong: prev.everWrong || !isCorrect
      };
      save();
    },
    saveCau9Part(partId, data) {
      const prev = state.cau9.parts[partId] || {};
      const nextBest =
        typeof data.score === "number"
          ? Math.max(typeof prev.bestScore === "number" ? prev.bestScore : 0, data.score)
          : prev.bestScore;
      state.cau9.parts[partId] = {
        ...prev,
        ...data,
        bestScore: nextBest,
        updatedAt: Date.now()
      };
      save();
    },
    saveCau10Part(partId, data) {
      const prev = state.cau10.parts[partId] || {};
      const nextBest =
        typeof data.score === "number"
          ? Math.max(typeof prev.bestScore === "number" ? prev.bestScore : 0, data.score)
          : prev.bestScore;
      state.cau10.parts[partId] = {
        ...prev,
        ...data,
        bestScore: nextBest,
        updatedAt: Date.now()
      };
      save();
    },
    addExamHistory(entry) {
      state.examHistory.unshift({ ...entry, timestamp: Date.now() });
      state.examHistory = state.examHistory.slice(0, 30);
      save();
    },
    getWrongMcqIds() {
      return Object.entries(state.mcq.answers)
        .filter(([, v]) => !v.isCorrect)
        .map(([k]) => k);
    },
    getSummaryStats() {
      const mcqTotal = (window.PPR.MCQ_BANK || []).length;
      const mcqEntries = Object.values(state.mcq.answers);
      const mcqDone = mcqEntries.length;
      const mcqCorrect = mcqEntries.filter((x) => x.isCorrect).length;

      const cau9PartsAll = (window.PPR.CAU9_SETS || []).flatMap((s) => s.parts);
      const cau9Done = cau9PartsAll.filter((p) => state.cau9.parts[p.id]?.lastResult).length;
      const cau9Score = cau9PartsAll.reduce(
        (sum, p) => sum + (typeof state.cau9.parts[p.id]?.bestScore === "number" ? state.cau9.parts[p.id].bestScore : 0),
        0
      );
      const cau9Max = cau9PartsAll.reduce((sum, p) => sum + p.maxPoints, 0);

      const cau10PartsAll = (window.PPR.CAU10_SETS || []).flatMap((s) => s.parts);
      const cau10Done = cau10PartsAll.filter((p) => state.cau10.parts[p.id]?.lastResult).length;
      const cau10Score = cau10PartsAll.reduce(
        (sum, p) => sum + (typeof state.cau10.parts[p.id]?.bestScore === "number" ? state.cau10.parts[p.id].bestScore : 0),
        0
      );
      const cau10Max = cau10PartsAll.reduce((sum, p) => sum + p.maxPoints, 0);

      return {
        mcqTotal,
        mcqDone,
        mcqCorrect,
        mcqWrong: mcqDone - mcqCorrect,
        cau9TotalParts: cau9PartsAll.length,
        cau9TotalSets: (window.PPR.CAU9_SETS || []).length,
        cau9Done,
        cau9Score: Math.round(cau9Score * 100) / 100,
        cau9Max,
        cau10TotalParts: cau10PartsAll.length,
        cau10TotalSets: (window.PPR.CAU10_SETS || []).length,
        cau10Done,
        cau10Score: Math.round(cau10Score * 100) / 100,
        cau10Max
      };
    },
    resetAll() {
      state = defaultState();
      save();
    },
    resetSection(section) {
      if (section === "mcq") state.mcq.answers = {};
      if (section === "cau9") state.cau9.parts = {};
      if (section === "cau10") state.cau10.parts = {};
      save();
    }
  };
})();
