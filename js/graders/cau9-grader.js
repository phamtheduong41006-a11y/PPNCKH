/**
 * Bộ chấm kỹ thuật NGHIÊM NGẶT (Deterministic Rule-based Grader) cho Câu 9.
 * - Nhóm A: Chấm đầy đủ các tiêu chí (tác giả, năm, cấu trúc, dấu câu, viết tắt, in nghiêng, thứ tự, thông tin XB, Alphabet).
 * - Nhóm B: Chấm NGHIÊM NGẶT Lớp 2 (độ chính xác trích dẫn trong câu văn); Lớp 1 gửi sang AI API hoặc đánh dấu kiểm tra thủ công.
 */
window.PPR = window.PPR || {};

(function () {
  function round2(n) {
    return Math.round(Number(n) * 100) / 100;
  }

  function normSpaces(s) {
    return String(s || "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normQuotesAndDashes(s) {
    return normSpaces(s)
      .replace(/[‘’‛`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, "-")
      .replace(/\s*([,;:.])\s*/g, "$1 ")
      .trim();
  }

  function parseHtmlAndMarkdownItalics(rawHtml, rawText) {
    // Trích xuất cả đoạn văn bản thuần và danh sách các đoạn được đánh dấu in nghiêng
    // từ <i>/<em> (rich-text editor) HOẶC *...* / _..._ (markdown).
    const italicSegments = [];
    let plain = "";

    if (rawHtml && (/<(i|em)\b/i.test(rawHtml) || /font-style\s*:\s*italic/i.test(rawHtml))) {
      const container = document.createElement("div");
      // Replace line breaks before parsing text
      const prepared = rawHtml
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n");
      container.innerHTML = prepared;
      container.querySelectorAll('i, em, [style*="italic"]').forEach((el) => {
        const t = normSpaces(el.textContent);
        if (t) italicSegments.push(t);
      });
      plain = container.textContent || "";
    } else {
      plain = rawText || "";
    }

    // Cũng hỗ trợ cú pháp *chữ nghiêng* (chỉ khi người dùng gõ *)
    const mdRegex = /\*([^*\n]+)\*/g;
    let m;
    while ((m = mdRegex.exec(plain)) !== null) {
      const seg = normSpaces(m[1]);
      if (seg) italicSegments.push(seg);
    }
    plain = plain.replace(/\*([^*\n]+)\*/g, "$1");

    return {
      plain: plain.replace(/\u00a0/g, " ").trim(),
      italicSegments: Array.from(new Set(italicSegments.map((s) => normQuotesAndDashes(s).toLowerCase())))
    };
  }

  function extractNumbers(str) {
    const matches = String(str || "").match(/\d+/g);
    return matches ? matches.map((x) => parseInt(x, 10)) : [];
  }

  function sameArray(a, b) {
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  function lcsLength(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    return dp[m][n];
  }

  function gradeAlphabetSimple(part, input) {
    const text = normSpaces(input.plain);
    const nums = extractNumbers(text);
    const expected = part.expectedOrder;
    const maxPts = part.maxPoints;

    const correctPoints = [];
    const missingPoints = [];
    const incorrectPoints = [];
    let score = 0;

    if (nums.length === 0) {
      return {
        mode: "deterministic",
        group: "A",
        score: 0,
        maxPoints: maxPts,
        summary: "Chưa nhập dãy số sắp xếp.",
        correctPoints: [],
        missingPoints: [`Cần nhập thứ tự các số: ${expected.join("-")}`],
        incorrectPoints: [],
        criteria: [{ id: "order", label: part.rubric[0].label, maxPoints: maxPts, earnedPoints: 0, status: "missing", reason: "Chưa có dữ liệu trả lời." }],
        suggestions: [part.rubricNote]
      };
    }

    if (sameArray(nums, expected)) {
      score = maxPts;
      correctPoints.push(`Thứ tự chính xác hoàn toàn: ${expected.join("-")}.`);
    } else {
      const missing = expected.filter((x) => !nums.includes(x));
      const extra = nums.filter((x) => !expected.includes(x));
      const lcs = lcsLength(nums, expected);
      // Partial credit based on exact LCS match ratio minus wrong positions
      if (missing.length > 0) missingPoints.push(`Thiếu tài liệu số: ${missing.join(", ")}.`);
      if (extra.length > 0) incorrectPoints.push(`Số không hợp lệ/thừa: ${extra.join(", ")}.`);

      const wrongPositions = [];
      for (let i = 0; i < Math.min(nums.length, expected.length); i++) {
        if (nums[i] !== expected[i]) {
          wrongPositions.push(`Vị trí ${i + 1}: bạn ghi (${nums[i]}), đúng là (${expected[i]})`);
        }
      }
      if (wrongPositions.length) {
        incorrectPoints.push(`Sai thứ tự: ${wrongPositions.join("; ")}.`);
      }

      const ratio = Math.max(0, (lcs - extra.length * 0.5) / expected.length);
      score = ratio >= 0.99 ? maxPts : round2(Math.max(0, Math.min(maxPts * 0.75, maxPts * ratio)));
    }

    return {
      mode: "deterministic",
      group: "A",
      score,
      maxPoints: maxPts,
      summary: score === maxPts ? "Đúng hoàn toàn thứ tự Alphabet!" : `Đạt ${score}/${maxPts} điểm (sai hoặc thiếu thứ tự Alphabet).`,
      correctPoints,
      missingPoints,
      incorrectPoints,
      criteria: [
        {
          id: "order",
          label: part.rubric[0].label,
          maxPoints: maxPts,
          earnedPoints: score,
          status: score === maxPts ? "met" : score > 0 ? "partial" : "wrong",
          reason: score === maxPts ? `Khớp chính xác ${expected.join("-")}.` : `Bạn nhập: ${nums.join("-")} | Đáp án đúng: ${expected.join("-")}.`
        }
      ],
      suggestions: score === maxPts ? [] : [part.rubricNote]
    };
  }

  function gradeAlphabetGrouped(part, input) {
    const raw = String(input.plain || "").replace(/\r/g, "\n");
    const viExp = part.expectedOrder.vi;
    const enExp = part.expectedOrder.en;
    const viMax = part.rubric[0].points;
    const enMax = part.rubric[1].points;
    const splitMax = part.rubric[2].points;

    const viMatch = raw.match(/(?:tiếng\s*việt|vietnamese|nhóm\s*1|vi)\s*[:\-]?\s*([0-9,\s\-;–.]+)/i);
    const enMatch = raw.match(/(?:tiếng\s*nước\s*ngoài|nước\s*ngoài|english|foreign|nhóm\s*2|en)\s*[:\-]?\s*([0-9,\s\-;–.]+)/i);

    const hasLabels = Boolean(viMatch && enMatch);
    let viNums = viMatch ? extractNumbers(viMatch[1]) : [];
    let enNums = enMatch ? extractNumbers(enMatch[1]) : [];

    // Fallback: 2 lines without labels
    if (!hasLabels) {
      const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
      if (lines.length >= 2) {
        if (!viMatch) viNums = extractNumbers(lines[0]);
        if (!enMatch) enNums = extractNumbers(lines[1]);
      }
    }

    const correctPoints = [];
    const missingPoints = [];
    const incorrectPoints = [];

    function scoreGroup(got, exp, maxP, label) {
      if (got.length === 0) {
        missingPoints.push(`Chưa nhập nhóm ${label}.`);
        return { pts: 0, status: "missing", reason: `Chưa có dữ liệu nhóm ${label}.` };
      }
      if (sameArray(got, exp)) {
        correctPoints.push(`Nhóm ${label} đúng hoàn toàn: ${exp.join("-")}.`);
        return { pts: maxP, status: "met", reason: `Chính xác: ${exp.join("-")}.` };
      }
      const lcs = lcsLength(got, exp);
      const miss = exp.filter((x) => !got.includes(x));
      if (miss.length) missingPoints.push(`Nhóm ${label} thiếu số: ${miss.join(", ")}.`);
      incorrectPoints.push(`Nhóm ${label} bạn nhập (${got.join("-")}), đúng là (${exp.join("-")}).`);
      const pts = round2(Math.max(0, Math.min(maxP * 0.75, maxP * (lcs / exp.length))));
      return { pts, status: pts > 0 ? "partial" : "wrong", reason: `Bạn nhập ${got.join("-")}, đúng là ${exp.join("-")}.` };
    }

    const viRes = scoreGroup(viNums, viExp, viMax, "Tiếng Việt");
    const enRes = scoreGroup(enNums, enExp, enMax, "Tiếng nước ngoài");
    let splitPts = 0;
    if (hasLabels) {
      splitPts = splitMax;
      correctPoints.push("Đã chia rõ nhãn 2 nhóm Tiếng Việt và Tiếng nước ngoài.");
    } else {
      incorrectPoints.push("Chưa ghi rõ nhãn chia 2 nhóm 'Tiếng Việt:' và 'Tiếng nước ngoài:'.");
    }

    const total = round2(viRes.pts + enRes.pts + splitPts);
    return {
      mode: "deterministic",
      group: "A",
      score: total,
      maxPoints: part.maxPoints,
      summary: total === part.maxPoints ? "Đúng hoàn toàn cả hai nhóm Alphabet!" : `Đạt ${total}/${part.maxPoints} điểm.`,
      correctPoints,
      missingPoints,
      incorrectPoints,
      criteria: [
        { id: part.rubric[0].id, label: part.rubric[0].label, maxPoints: viMax, earnedPoints: viRes.pts, status: viRes.status, reason: viRes.reason },
        { id: part.rubric[1].id, label: part.rubric[1].label, maxPoints: enMax, earnedPoints: enRes.pts, status: enRes.status, reason: enRes.reason },
        { id: part.rubric[2].id, label: part.rubric[2].label, maxPoints: splitMax, earnedPoints: splitPts, status: hasLabels ? "met" : "missing", reason: hasLabels ? "Đầy đủ nhãn nhóm." : "Thiếu nhãn phân nhóm Tiếng Việt / Tiếng nước ngoài." }
      ],
      suggestions: total === part.maxPoints ? [] : [part.rubricNote]
    };
  }

  function gradeFillBlanks(part, input) {
    const raw = normSpaces(input.plain);
    const blanks = part.blanks || [];
    const correctPoints = [];
    const missingPoints = [];
    const incorrectPoints = [];
    const criteria = [];

    // Phân tách 2 chỗ trống nếu có >= 2
    const segments = [];
    if (blanks.length === 2) {
      const m1 = raw.match(/(?:^|\s)(?:chỗ\s*(?:trống)?\s*1\s*[:.\-]?|1\s*[:\)])\s*(.+?)(?=(?:\s+chỗ\s*(?:trống)?\s*2\s*[:.\-]?|\s+2\s*[:\)]))/i);
      const m2 = raw.match(/(?:^|\s)(?:chỗ\s*(?:trống)?\s*2\s*[:.\-]?|2\s*[:\)])\s*(.+)$/i);
      if (m1 && m2) {
        segments.push(m1[1].trim(), m2[1].trim());
      } else {
        const lines = String(input.plain || "").split(/\n+/).map((l) => l.trim()).filter(Boolean);
        if (lines.length >= 2) {
          segments.push(lines[0], lines[1]);
        } else {
          const groups = raw.match(/\(([^)]+)\)/g);
          if (groups && groups.length >= 2) {
            segments.push(groups[0], groups[1]);
          } else {
            segments.push(raw, "");
          }
        }
      }
    } else {
      segments.push(raw);
    }

    let totalScore = 0;

    blanks.forEach((blank, idx) => {
      const segRaw = (segments[idx] || "").trim();
      const segClean = segRaw.replace(/^\(|\)\.?$/g, "").replace(/\.$/, "").trim();
      const contentMax = blanks.length === 2 ? part.rubric[idx * 2].points : part.rubric[0].points;
      const formatMax = blanks.length === 2 ? part.rubric[idx * 2 + 1].points : part.rubric[1].points;

      if (!segClean) {
        missingPoints.push(`${blank.label}: chưa nhập câu trả lời.`);
        criteria.push(
          { id: `${blank.id}-c`, label: blanks.length === 2 ? part.rubric[idx * 2].label : part.rubric[0].label, maxPoints: contentMax, earnedPoints: 0, status: "missing", reason: "Bỏ trống." },
          { id: `${blank.id}-f`, label: blanks.length === 2 ? part.rubric[idx * 2 + 1].label : part.rubric[1].label, maxPoints: formatMax, earnedPoints: 0, status: "missing", reason: "Bỏ trống." }
        );
        return;
      }

      const items = segClean.split(";").map((x) => normSpaces(x));
      const matchedPositions = [];
      let contentEarned = 0;
      const perEntry = contentMax / blank.entries.length;
      const entryErrors = [];

      blank.entries.forEach((entry) => {
        const pos = items.findIndex((it) => {
          const lower = it.toLowerCase();
          return entry.authorTokens.every((t) => lower.includes(t.toLowerCase())) && lower.includes(entry.year);
        });
        if (pos === -1) {
          missingPoints.push(`${blank.label} thiếu hoặc sai tác giả/năm: ${entry.label}.`);
          entryErrors.push(`Thiếu ${entry.label}`);
          return;
        }
        matchedPositions.push({ key: entry.key, pos });
        const itemText = items[pos];
        let localDeduction = 0;

        // Check et al.
        if (entry.requiresEtAl && !/\bet\s+al\./i.test(itemText)) {
          localDeduction += perEntry * 0.45;
          const err = `${entry.label}: thiếu hoặc sai viết tắt "et al." (cần có dấu chấm sau al).`;
          incorrectPoints.push(err);
          entryErrors.push(err);
        } else if (entry.requiresEtAl && /\bet\s+al(?!\.)/i.test(itemText)) {
          localDeduction += perEntry * 0.3;
          incorrectPoints.push(`${entry.label}: "et al" thiếu dấu chấm sau "al".`);
        }

        // Check &
        if (entry.requiresAmpersand && !itemText.includes("&")) {
          localDeduction += perEntry * 0.35;
          const err = `${entry.label}: trích dẫn trong ngoặc ${part.style} phải dùng "&" thay vì "và"/"and".`;
          incorrectPoints.push(err);
          entryErrors.push(err);
        }

        // Check comma before year
        const commaYearRegex = new RegExp(`,\\s*${entry.year}\\b`);
        if (!commaYearRegex.test(itemText)) {
          localDeduction += perEntry * 0.25;
          const err = `${entry.label}: thiếu dấu phẩy "," trước năm ${entry.year}.`;
          incorrectPoints.push(err);
          entryErrors.push(err);
        }

        contentEarned += Math.max(0, perEntry - localDeduction);
      });

      contentEarned = round2(Math.min(contentMax, contentEarned));

      // Format & order check
      let formatEarned = formatMax;
      const fmtErrors = [];

      // Check semicolon separator count
      const expectedSemicolons = blank.entries.length - 1;
      const actualSemicolons = (segClean.match(/;/g) || []).length;
      if (actualSemicolons < expectedSemicolons) {
        formatEarned -= formatMax * 0.5;
        const msg = `${blank.label}: cần dùng dấu chấm phẩy ";" để ngăn cách các tài liệu.`;
        incorrectPoints.push(msg);
        fmtErrors.push(msg);
      }

      // Check Alphabet order
      const foundKeys = matchedPositions.sort((a, b) => a.pos - b.pos).map((x) => x.key);
      const expectedFound = blank.expectedOrderKeys.filter((k) => foundKeys.includes(k));
      if (!sameArray(foundKeys, expectedFound)) {
        formatEarned -= formatMax * 0.5;
        const msg = `${blank.label}: chưa đúng thứ tự Alphabet trong ngoặc (đúng: ${blank.expectedText}).`;
        incorrectPoints.push(msg);
        fmtErrors.push(msg);
      }

      // Check extra comma/no trailing punctuation inside single-blank parenthetical
      if (blanks.length === 1 && !/^\(.*\)\.?$/.test(raw)) {
        formatEarned -= formatMax * 0.15;
        incorrectPoints.push(`${blank.label}: nhớ đặt cụm trích dẫn trong dấu ngoặc đơn (...).`);
        fmtErrors.push("Thiếu dấu ngoặc đơn bao quanh.");
      }

      formatEarned = round2(Math.max(0, formatEarned));
      totalScore += contentEarned + formatEarned;

      if (contentEarned === contentMax && formatEarned === formatMax) {
        correctPoints.push(`${blank.label} chính xác hoàn toàn: (${blank.expectedText}).`);
      }

      criteria.push(
        {
          id: `${blank.id}-c`,
          label: blanks.length === 2 ? part.rubric[idx * 2].label : part.rubric[0].label,
          maxPoints: contentMax,
          earnedPoints: contentEarned,
          status: contentEarned === contentMax ? "met" : contentEarned > 0 ? "partial" : "wrong",
          reason: entryErrors.length ? entryErrors.join(" ") : "Đúng tác giả, năm và viết tắt."
        },
        {
          id: `${blank.id}-f`,
          label: blanks.length === 2 ? part.rubric[idx * 2 + 1].label : part.rubric[1].label,
          maxPoints: formatMax,
          earnedPoints: formatEarned,
          status: formatEarned === formatMax ? "met" : formatEarned > 0 ? "partial" : "wrong",
          reason: fmtErrors.length ? fmtErrors.join(" ") : "Đúng dấu câu và thứ tự Alphabet."
        }
      );
    });

    totalScore = round2(Math.min(part.maxPoints, totalScore));
    return {
      mode: "deterministic",
      group: "A",
      score: totalScore,
      maxPoints: part.maxPoints,
      summary:
        totalScore === part.maxPoints
          ? "Trích dẫn chính xác hoàn toàn theo quy tắc kỹ thuật!"
          : `Đạt ${totalScore}/${part.maxPoints} điểm. Xem chi tiết lỗi dấu câu/viết tắt/thứ tự bên dưới.`,
      correctPoints,
      missingPoints,
      incorrectPoints,
      criteria,
      suggestions: totalScore === part.maxPoints ? [] : [part.rubricNote]
    };
  }

  function gradeReferences(part, input) {
    const lines = String(input.plain || "")
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    const italicSegs = input.italicSegments || [];
    const refs = part.references || [];
    const isAPA = part.style === "APA 7";

    const correctPoints = [];
    const missingPoints = [];
    const incorrectPoints = [];
    const criteria = [];
    let totalScore = 0;

    refs.forEach((ref, idx) => {
      const refMax = ref.points;
      // Tìm dòng tương ứng nhất dựa trên năm và họ tác giả đầu
      const leadAuthor = ref.authors.split(/[,&]/)[0].trim().toLowerCase();
      const yearDigits = ref.year.replace(/\D/g, "");
      const candidateLine =
        lines.find((l) => l.toLowerCase().includes(leadAuthor) && l.includes(yearDigits)) ||
        lines[idx] ||
        "";

      if (!candidateLine) {
        missingPoints.push(`Tài liệu (${ref.num}): chưa nhập.`);
        criteria.push({
          id: `r${ref.num}`,
          label: `Tài liệu (${ref.num}) – ${ref.authors} (${yearDigits})`,
          maxPoints: refMax,
          earnedPoints: 0,
          status: "missing",
          reason: "Không tìm thấy dòng tài liệu tương ứng."
        });
        return;
      }

      const normLine = normQuotesAndDashes(candidateLine);
      const normLineLower = normLine.toLowerCase();
      const errors = [];
      let earned = refMax;

      // 1. Kiểm tra cụm tác giả (0.10)
      const normAuthors = normQuotesAndDashes(ref.authors);
      const authorsIdx = normLine.indexOf(normAuthors);
      if (authorsIdx === -1) {
        const lowerHasLead = normLineLower.includes(leadAuthor);
        if (!lowerHasLead) {
          earned -= 0.12;
          errors.push(`Sai/thiếu tên tác giả (đúng: "${ref.authors}").`);
        } else {
          earned -= 0.06;
          errors.push(`Sai định dạng tác giả/chữ viết tắt/dấu phẩy hoặc '&' (đúng: "${ref.authors}").`);
        }
      }

      // 2. Kiểm tra năm xuất bản (0.06)
      const normYear = normQuotesAndDashes(ref.year);
      if (!normLine.includes(normYear)) {
        if (normLine.includes(yearDigits)) {
          earned -= 0.03;
          errors.push(`Sai định dạng năm (đúng: ${ref.year}${isAPA ? " — APA 7 cần ngoặc đơn quanh năm" : ""}).`);
        } else {
          earned -= 0.06;
          errors.push(`Thiếu/sai năm xuất bản (đúng: ${yearDigits}).`);
        }
      }

      // 3. Kiểm tra tiêu đề + ngoặc nháy (Harvard bài báo/web) hoặc sentence case (APA 7) (0.08)
      const titleLower = normQuotesAndDashes(ref.articleTitle).toLowerCase();
      if (!normLineLower.includes(titleLower)) {
        earned -= 0.07;
        errors.push(`Thiếu hoặc sai tiêu đề: "${ref.articleTitle}".`);
      } else {
        if (!isAPA && !ref.isBook) {
          // Harvard bài báo/website dùng dấu nháy đơn ‘...’
          const singleQuoteRe = new RegExp(`['‘’]${escapeRegex(ref.articleTitle.trim())}\\s*['‘’]`, "i");
          if (!singleQuoteRe.test(candidateLine)) {
            earned -= 0.04;
            errors.push(`Harvard bài báo/website yêu cầu đặt tiêu đề trong dấu nháy đơn ‘...’.`);
          }
        }
        if (isAPA && ref.sentenceCaseStrict) {
          // Check exact casing of title (must match sentence case)
          if (!candidateLine.includes(ref.articleTitle)) {
            earned -= 0.04;
            errors.push(`APA 7 yêu cầu tiêu đề ở dạng sentence case: "${ref.articleTitle}".`);
          }
          const quotedRe = new RegExp(`['‘’"]${escapeRegex(ref.articleTitle)}`, "i");
          if (quotedRe.test(candidateLine)) {
            earned -= 0.03;
            errors.push("APA 7 không đặt tiêu đề bài báo trong dấu ngoặc kép/nháy đơn.");
          }
        }
      }

      // 4. Kiểm tra thông tin xuất bản (Vol., No., pp., p., Tập, Số, tr., Article, edn, NXB, URL, accessed) (0.08)
      const missingPubTokens = [];
      (ref.pubTokens || []).forEach((tok) => {
        const tNorm = normQuotesAndDashes(tok).toLowerCase();
        if (!normLineLower.includes(tNorm)) {
          missingPubTokens.push(tok);
        }
      });
      if (missingPubTokens.length > 0) {
        const ded = Math.min(0.1, missingPubTokens.length * 0.035);
        earned -= ded;
        errors.push(`Thiếu/sai thông tin xuất bản hoặc ký hiệu viết tắt: ${missingPubTokens.join(", ")}.`);
      }

      // 5. Dấu chấm cuối câu (0.02)
      if (!candidateLine.trim().endsWith(".")) {
        earned -= 0.02;
        errors.push("Thiếu dấu chấm '.' kết thúc mục Reference.");
      }

      // 6. Kiểm tra in nghiêng (0.06 tối đa nếu tài liệu có yêu cầu in nghiêng)
      const targets = ref.italicTargets || [];
      if (targets.length > 0) {
        const missingItalics = targets.filter((tgt) => {
          const tLower = normQuotesAndDashes(tgt).toLowerCase();
          if (/^\d+$/.test(tLower)) {
            const numRe = new RegExp(`\\b${escapeRegex(tLower)}\\b`);
            return !italicSegs.some((seg) => numRe.test(seg));
          }
          return !italicSegs.some((seg) => seg.includes(tLower));
        });
        if (missingItalics.length > 0) {
          earned -= 0.04;
          errors.push(
            `Chưa đánh dấu in nghiêng cho: ${missingItalics.join(", ")} (dùng nút In nghiêng / Ctrl+I hoặc *...*).`
          );
        }
      }

      // 7. Thứ tự thành phần cơ bản (Tác giả trước Năm trước Tiêu đề)
      const yIdx = normLine.indexOf(yearDigits);
      const tIdx = normLineLower.indexOf(titleLower);
      if (authorsIdx >= 0 && yIdx >= 0 && tIdx >= 0 && !(authorsIdx < yIdx && yIdx < tIdx)) {
        earned -= 0.06;
        errors.push("Sai thứ tự trình bày thành phần (phải là Tác giả → Năm → Tiêu đề → Nguồn/Thông tin XB).");
      }

      earned = round2(Math.max(0, Math.min(refMax, earned)));
      totalScore += earned;

      if (errors.length === 0) {
        correctPoints.push(`Tài liệu (${ref.num}) chính xác đầy đủ cả nội dung, dấu câu, viết tắt và định dạng in nghiêng.`);
      } else {
        incorrectPoints.push(`Tài liệu (${ref.num}): ${errors.join(" ")}`);
      }

      criteria.push({
        id: `r${ref.num}`,
        label: `Tài liệu (${ref.num}) – ${ref.authors} (${yearDigits})`,
        maxPoints: refMax,
        earnedPoints: earned,
        status: earned === refMax ? "met" : earned > 0 ? "partial" : "wrong",
        reason: errors.length ? errors.join(" ") : "Đạt đầy đủ các tiêu chí kỹ thuật."
      });
    });

    totalScore = round2(Math.min(part.maxPoints, totalScore));
    return {
      mode: "deterministic",
      group: "A",
      score: totalScore,
      maxPoints: part.maxPoints,
      italicDetected: italicSegs,
      summary:
        totalScore === part.maxPoints
          ? "Chính xác toàn bộ danh mục References!"
          : `Đạt ${totalScore}/${part.maxPoints} điểm. Đã kiểm tra nghiêm ngặt tác giả, năm, cấu trúc, dấu câu, viết tắt, in nghiêng và thông tin xuất bản.`,
      correctPoints,
      missingPoints,
      incorrectPoints,
      criteria,
      suggestions:
        totalScore === part.maxPoints
          ? []
          : [
              part.rubricNote,
              "Mẹo: Dùng nút 'In nghiêng (Ctrl+I)' trên thanh công cụ hoặc bao quanh tên tạp chí/tên sách bằng dấu *...*."
            ]
    };
  }

  function checkCitationLayerForSentence(text, requiredCitations, mode) {
    // mode: 'paren' | 'narrative'
    const clean = normSpaces(text);
    const found = [];
    const errors = [];
    const warnings = [];

    // Nếu là trong ngoặc, tách nội dung trong ngoặc đơn có chứa năm 4 chữ số
    const parenBlocks = clean.match(/\([^)]*\d{4}[^)]*\)/g) || [];
    const parenText = parenBlocks.join(" ; ");

    requiredCitations.forEach((cit) => {
      const forms = mode === "paren" ? cit.parenForms : cit.narrativeForms;
      const hay = mode === "paren" ? parenText : clean;
      const exactHit = (forms || []).find((f) => hay.includes(f));

      if (exactHit) {
        found.push(cit.label);
        if (mode === "paren" && cit.num === 1 && exactHit.includes(" và ")) {
          warnings.push(`(1) Trong ngoặc Harvard ưu tiên dùng '&' thay 'và' (ví dụ: Lê Minh Khoa & Trần Thu Hà, 2019).`);
        }
        return;
      }

      // Check loose presence to give specific technical error
      const leadSurname = cit.label.split(/[\s&,]+/)[0].toLowerCase();
      if (clean.toLowerCase().includes(leadSurname) && clean.includes(cit.year)) {
        errors.push(
          `${cit.label}: có nhắc đến tác giả và năm ${cit.year} nhưng sai thể thức ${
            mode === "paren" ? "trong ngoặc" : "bộ phận của câu"
          } (mẫu đúng: "${(forms || [])[0]}").`
        );
      } else {
        errors.push(`Thiếu trích dẫn ${cit.label} (mẫu đúng: "${(forms || [])[0]}").`);
      }
    });

    if (mode === "paren") {
      if (parenBlocks.length === 0) {
        errors.push("Chưa có cụm trích dẫn trong ngoặc đơn (...).");
      } else {
        const expectedSemi = Math.max(0, requiredCitations.length - 1);
        const actualSemi = (parenText.match(/;/g) || []).length;
        if (found.length >= 2 && actualSemi < expectedSemi) {
          errors.push(`Trong ngoặc trích dẫn đồng thời nhiều tài liệu phải ngăn cách bằng dấu chấm phẩy ";".`);
        }
      }
    }

    return {
      foundCount: found.length,
      totalRequired: requiredCitations.length,
      found,
      errors,
      warnings,
      allStrictPass: errors.length === 0 && warnings.length === 0 && found.length === requiredCitations.length
    };
  }

  function gradeGroupBLayer2(part, input) {
    const raw = String(input.plain || "").trim();
    if (part.graderType === "sentence-both") {
      const mParen = raw.match(/(?:trong\s*ngoặc|1\s*[\):.]?)\s*[:\-]?\s*([^\n]+)/i);
      const mNarr = raw.match(/(?:bộ\s*phận\s*(?:của)?\s*câu|2\s*[\):.]?)\s*[:\-]?\s*([^\n]+)/i);
      let parenSentence = mParen ? mParen[1].trim() : "";
      let narrSentence = mNarr ? mNarr[1].trim() : "";
      if (!parenSentence || !narrSentence) {
        const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
        if (!parenSentence && lines[0]) parenSentence = lines[0];
        if (!narrSentence && lines[1]) narrSentence = lines[1];
      }
      const pCheck = checkCitationLayerForSentence(parenSentence, part.requiredCitations, "paren");
      const nCheck = checkCitationLayerForSentence(narrSentence, part.requiredCitations, "narrative");
      return {
        type: "sentence-both",
        parenSentence,
        narrSentence,
        paren: pCheck,
        narrative: nCheck,
        citationOk: pCheck.allStrictPass && nCheck.allStrictPass
      };
    }

    const nCheck = checkCitationLayerForSentence(raw, part.requiredCitations, "narrative");
    return {
      type: "sentence-narrative",
      sentence: raw,
      narrative: nCheck,
      citationOk: nCheck.allStrictPass
    };
  }

  function escapeRegex(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  window.PPR.Cau9Grader = {
    parseInput: parseHtmlAndMarkdownItalics,
    gradeGroupA(part, rawHtml, rawText) {
      const parsed = parseHtmlAndMarkdownItalics(rawHtml, rawText);
      if (part.graderType === "alphabet-simple") return gradeAlphabetSimple(part, parsed);
      if (part.graderType === "alphabet-grouped") return gradeAlphabetGrouped(part, parsed);
      if (part.graderType === "fill-blanks") return gradeFillBlanks(part, parsed);
      if (part.graderType === "references") return gradeReferences(part, parsed);
      return {
        mode: "manual",
        needsManualReview: true,
        score: null,
        maxPoints: part.maxPoints,
        summary: "Dạng bài này cần kiểm tra thủ công."
      };
    },
    checkGroupBLayer2(part, rawHtml, rawText) {
      const parsed = parseHtmlAndMarkdownItalics(rawHtml, rawText);
      return {
        parsed,
        layer2: gradeGroupBLayer2(part, parsed)
      };
    }
  };
})();
