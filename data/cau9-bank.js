/**
 * Ngân hàng 5 đề luyện tập Câu 9 – Trích dẫn tài liệu tham khảo
 * Trích xuất nguyên văn từ File Đề (trang 5–6) và File KEY (trang 5–6).
 * Phân loại rõ Nhóm A (chấm kỹ thuật nghiêm ngặt) và Nhóm B (2 lớp: nội dung + kỹ thuật trích dẫn).
 */
window.PPR = window.PPR || {};

window.PPR.CAU9_CATEGORIES = [
  { id: "all", label: "Tất cả dạng bài" },
  { id: "references", label: "Chuyển sang References" },
  { id: "alphabet", label: "Sắp xếp Alphabet" },
  { id: "fill-multi", label: "Trích dẫn đồng thời / Điền chỗ trống" },
  { id: "parenthetical", label: "Trích dẫn trong ngoặc" },
  { id: "narrative", label: "Trích dẫn là bộ phận của câu" }
];

window.PPR.CAU9_SETS = [
  // ===================== ĐỀ 1 =====================
  {
    id: 1,
    title: "Đề 1",
    subtitle: "Harvard: Sắp xếp Alphabet, điền chỗ trống và đặt câu trích dẫn",
    style: "Harvard",
    maxPoints: 3.0,
    contextIntro: "Cho danh mục References của một bài nghiên cứu:",
    sources: [
      { num: 1, text: "Lê Minh Khoa & Trần Thu Hà, 2019" },
      { num: 2, text: "Brown, T.R., Clark, J. & Evans, P., 2020" },
      { num: 3, text: "Nguyễn Quốc Bảo, 2021" },
      { num: 4, text: "Miller, A.J., 2018" },
      { num: 5, text: "Trần Hải An, Đỗ Văn Nam & Vũ Thị Lan, 2022" },
      { num: 6, text: "World Bank, 2020" },
      { num: 7, text: "Phạm Thu An & Lý Văn Tú, 2017" },
      { num: 8, text: "Miller, A.J., Davis, K. & Wilson, R., 2016" },
      { num: 9, text: "Đỗ Thị Bình, Hoàng Minh Đức & Ngô Lan, 2023" },
      { num: 10, text: "Chen, L. & Zhang, Y., 2021" },
      { num: 11, text: "Miller, A.J., 2015" },
      { num: 12, text: "OECD (Organisation for Economic Co-operation and Development), 2019" }
    ],
    parts: [
      {
        id: "c9-1-a",
        label: "a",
        group: "A",
        graderType: "alphabet-grouped",
        categories: ["alphabet"],
        style: "Harvard",
        maxPoints: 1.0,
        prompt: "Sắp xếp theo Alphabet, chia 2 nhóm tiếng Việt và tiếng nước ngoài (chỉ ghi số). (1đ)",
        placeholder: "Ví dụ:\nTiếng Việt: 7-5-3-9-1\nTiếng nước ngoài: 2-10-11-4-8-12-6",
        sampleAnswer: "Tiếng Việt: 7-5-3-9-1. Tiếng nước ngoài: 2-10-11-4-8-12-6.",
        expectedOrder: {
          vi: [7, 5, 3, 9, 1],
          en: [2, 10, 11, 4, 8, 12, 6]
        },
        rubricNote: "Quy tắc tài liệu giảng viên: tiếng Việt xếp theo tên (An: Phạm trước Trần; Bảo; Bình; Khoa); tiếng nước ngoài xếp theo họ (Brown; Chen; Miller 1 tác giả năm 2015 trước 2018 rồi đến nhiều tác giả năm 2016; OECD; World Bank).",
        rubric: [
          { id: "vi-group", label: "Nhóm tiếng Việt đúng thứ tự (7-5-3-9-1)", points: 0.45 },
          { id: "en-group", label: "Nhóm tiếng nước ngoài đúng thứ tự (2-10-11-4-8-12-6)", points: 0.45 },
          { id: "split-label", label: "Chia rõ 2 nhóm tiếng Việt và tiếng nước ngoài", points: 0.1 }
        ]
      },
      {
        id: "c9-1-b",
        label: "b",
        group: "A",
        graderType: "fill-blanks",
        categories: ["fill-multi", "parenthetical"],
        style: "Harvard",
        maxPoints: 1.0,
        prompt: "Dùng nhóm {(2), (4), (8)} và nhóm {(6), (10), (12)} điền lần lượt vào hai chỗ trống theo Harvard. (1đ)\n“Nhiều nghiên cứu đã đánh giá tác động của số hóa trên phương diện doanh nghiệp (ví dụ: ……) hoặc phương diện người tiêu dùng (ví dụ: ……).”",
        placeholder: "Chỗ 1: Brown et al., 2020; Miller, 2018; Miller et al., 2016\nChỗ 2: Chen & Zhang, 2021; OECD, 2019; World Bank, 2020",
        sampleAnswer: "Chỗ 1: Brown et al., 2020; Miller, 2018; Miller et al., 2016. Chỗ 2: Chen & Zhang, 2021; OECD, 2019; World Bank, 2020.",
        rubricNote: "Mỗi chỗ trống phải đúng tên tác giả, viết tắt 'et al.' (3+ tác giả), ký hiệu '&' (2 tác giả), năm xuất bản, dấu phẩy trước năm, dấu chấm phẩy ';' ngăn cách các tài liệu, và xếp theo Alphabet trong ngoặc.",
        blanks: [
          {
            id: "blank1",
            label: "Chỗ trống 1 {(2), (4), (8)}",
            expectedText: "Brown et al., 2020; Miller, 2018; Miller et al., 2016",
            maxPoints: 0.5,
            entries: [
              { key: "brown", label: "(2) Brown et al., 2020", patterns: ["Brown et al., 2020"], authorTokens: ["Brown"], year: "2020", requiresEtAl: true },
              { key: "miller2018", label: "(4) Miller, 2018", patterns: ["Miller, 2018"], authorTokens: ["Miller"], year: "2018" },
              { key: "miller2016", label: "(8) Miller et al., 2016", patterns: ["Miller et al., 2016"], authorTokens: ["Miller"], year: "2016", requiresEtAl: true }
            ],
            expectedOrderKeys: ["brown", "miller2018", "miller2016"]
          },
          {
            id: "blank2",
            label: "Chỗ trống 2 {(6), (10), (12)}",
            expectedText: "Chen & Zhang, 2021; OECD, 2019; World Bank, 2020",
            maxPoints: 0.5,
            entries: [
              { key: "chen", label: "(10) Chen & Zhang, 2021", patterns: ["Chen & Zhang, 2021"], authorTokens: ["Chen", "Zhang"], year: "2021", requiresAmpersand: true },
              { key: "oecd", label: "(12) OECD, 2019", patterns: ["OECD, 2019"], authorTokens: ["OECD"], year: "2019" },
              { key: "wb", label: "(6) World Bank, 2020", patterns: ["World Bank, 2020"], authorTokens: ["World Bank"], year: "2020" }
            ],
            expectedOrderKeys: ["chen", "oecd", "wb"]
          }
        ],
        rubric: [
          { id: "b1-content", label: "Chỗ 1: Đúng tác giả, năm và 'et al.' cho (2), (4), (8)", points: 0.3 },
          { id: "b1-format", label: "Chỗ 1: Đúng dấu câu (',', ';') và thứ tự Alphabet", points: 0.2 },
          { id: "b2-content", label: "Chỗ 2: Đúng tác giả, '&', năm cho (6), (10), (12)", points: 0.3 },
          { id: "b2-format", label: "Chỗ 2: Đúng dấu câu (',', ';') và thứ tự Alphabet", points: 0.2 }
        ]
      },
      {
        id: "c9-1-c",
        label: "c",
        group: "B",
        graderType: "sentence-both",
        categories: ["parenthetical", "narrative", "fill-multi"],
        style: "Harvard",
        maxPoints: 1.0,
        prompt: "Đặt 2 câu theo hai thể thức Harvard (trong ngoặc và là bộ phận của câu) để trích dẫn đồng thời (1), (3), (5), (6), (10). (1đ)",
        placeholder: "Trong ngoặc: ...\nLà bộ phận của câu: ...",
        sampleAnswer: "Trong ngoặc: Chuyển đổi số đang được quan tâm (Trần Hải An và cộng sự, 2022; Nguyễn Quốc Bảo, 2021; Lê Minh Khoa & Trần Thu Hà, 2019; Chen & Zhang, 2021; World Bank, 2020).\nLà bộ phận của câu: Chủ đề này đã được Trần Hải An và cộng sự (2022), Nguyễn Quốc Bảo (2021), Lê Minh Khoa và Trần Thu Hà (2019), Chen và Zhang (2021), và World Bank (2020) đề cập.",
        rubricNote: "Có thể dùng 'et al.' thay 'cộng sự' trong Harvard (theo ghi chú File KEY). Câu văn chấp nhận nhiều cách diễn đạt tự nhiên, miễn sử dụng đủ 5 tài liệu (1), (3), (5), (6), (10) và đúng quy tắc trích dẫn Harvard cho từng thể thức.",
        requiredCitations: [
          {
            num: 1,
            label: "Lê Minh Khoa & Trần Thu Hà (2019)",
            year: "2019",
            parenForms: ["Lê Minh Khoa & Trần Thu Hà, 2019", "Lê Minh Khoa và Trần Thu Hà, 2019"],
            narrativeForms: ["Lê Minh Khoa và Trần Thu Hà (2019)", "Lê Minh Khoa & Trần Thu Hà (2019)"],
            strictNote: "Trong ngoặc Harvard dùng '&'; trong câu văn nên dùng 'và'."
          },
          {
            num: 3,
            label: "Nguyễn Quốc Bảo (2021)",
            year: "2021",
            parenForms: ["Nguyễn Quốc Bảo, 2021"],
            narrativeForms: ["Nguyễn Quốc Bảo (2021)"]
          },
          {
            num: 5,
            label: "Trần Hải An và cộng sự (2022)",
            year: "2022",
            parenForms: ["Trần Hải An và cộng sự, 2022", "Trần Hải An et al., 2022"],
            narrativeForms: ["Trần Hải An và cộng sự (2022)", "Trần Hải An et al. (2022)"]
          },
          {
            num: 6,
            label: "World Bank (2020)",
            year: "2020",
            parenForms: ["World Bank, 2020"],
            narrativeForms: ["World Bank (2020)"]
          },
          {
            num: 10,
            label: "Chen & Zhang (2021)",
            year: "2021",
            parenForms: ["Chen & Zhang, 2021"],
            narrativeForms: ["Chen và Zhang (2021)", "Chen & Zhang (2021)"]
          }
        ],
        rubric: [
          { id: "c1-meaning", label: "Câu trong ngoặc: ý nghĩa, tự nhiên, phù hợp nghiên cứu", points: 0.15 },
          { id: "c1-cite", label: "Câu trong ngoặc: đủ 5 tài liệu, đúng cấu trúc Harvard, dấu câu (',', ';', '&'), viết tắt", points: 0.35 },
          { id: "c2-meaning", label: "Câu là bộ phận của câu: ý nghĩa, tự nhiên, phù hợp nghiên cứu", points: 0.15 },
          { id: "c2-cite", label: "Câu là bộ phận của câu: đủ 5 tài liệu, đúng dạng Tác giả (Năm), dấu phẩy, viết tắt", points: 0.35 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 2 =====================
  {
    id: 2,
    title: "Đề 2",
    subtitle: "Harvard: Chuyển đổi References bài báo tạp chí nước ngoài",
    style: "Harvard",
    maxPoints: 3.0,
    contextIntro: "Cho thông tin 5 bài báo tạp chí (chưa đúng chuẩn Harvard):",
    sources: [
      { num: 1, text: "Walker J. M., Reed S. T., Hall, K. L. (2021). Digital payment habits of young consumers. Journal of Consumer Studies, 45(3), 210–225." },
      { num: 2, text: "Adams, P. (2018). Trust and loyalty in online banking. International Journal of Bank Services, 36, 88–101." },
      { num: 3, text: "Garcia, Maria, Luis Ortega, & Ana Ruiz. “Social media advertising and purchase intention.” Journal of Retail Research 58 (2020): 102310." },
      { num: 4, text: "Kim S, Park H, Lee D, Choi M. Green branding and customer engagement. Journal of Marketing Insight. 2022 May 1; 27: 101955." },
      { num: 5, text: "Tran Duc Long, David Moore, Le Thu Trang & Pham Gia Huy. Financial literacy and saving behaviour: Evidence from Vietnamese students. Journal of Asian Economic Studies. 2019; 14(2): 55–72." }
    ],
    parts: [
      {
        id: "c9-2-a",
        label: "a",
        group: "A",
        graderType: "references",
        categories: ["references"],
        style: "Harvard",
        supportsItalics: true,
        maxPoints: 2.0,
        prompt: "Chuyển các tài liệu trên về đúng cấu trúc References theo Harvard. (2đ)",
        placeholder: "Nhập 5 dòng References (dùng Ctrl+I hoặc *tên tạp chí* để in nghiêng)...",
        sampleAnswer: [
          "Walker, J.M., Reed, S.T. & Hall, K.L., 2021, ‘Digital payment habits of young consumers’, *Journal of Consumer Studies*, Vol. 45 No. 3, pp. 210–225.",
          "Adams, P., 2018, ‘Trust and loyalty in online banking’, *International Journal of Bank Services*, Vol. 36, pp. 88–101.",
          "Garcia, M., Ortega, L. & Ruiz, A., 2020, ‘Social media advertising and purchase intention’, *Journal of Retail Research*, Vol. 58, p. 102310.",
          "Kim, S., Park, H., Lee, D. & Choi, M., 2022, ‘Green branding and customer engagement’, *Journal of Marketing Insight*, Vol. 27, p. 101955.",
          "Tran, D.L., Moore, D., Le, T.T. & Pham, G.H., 2019, ‘Financial literacy and saving behaviour: Evidence from Vietnamese students’, *Journal of Asian Economic Studies*, Vol. 14 No. 2, pp. 55–72."
        ].join("\n"),
        rubricNote: "Chuẩn Harvard của giảng viên: Họ, Tên viết tắt (không khoảng trắng giữa chữ viết tắt, có dấu phẩy và '&' trước tác giả cuối), Năm, ‘Tiêu đề bài báo’ (nháy đơn), Tên tạp chí (in nghiêng theo chuẩn Harvard — xem lưu ý PDF gốc), Vol. X No. Y, pp. a–b (hoặc p. mã bài), kết thúc bằng dấu chấm.",
        references: [
          {
            num: 1,
            expectedPlain: "Walker, J.M., Reed, S.T. & Hall, K.L., 2021, ‘Digital payment habits of young consumers’, Journal of Consumer Studies, Vol. 45 No. 3, pp. 210–225.",
            authors: "Walker, J.M., Reed, S.T. & Hall, K.L.",
            year: "2021",
            articleTitle: "Digital payment habits of young consumers",
            italicTargets: ["Journal of Consumer Studies"],
            pubInfo: "Vol. 45 No. 3, pp. 210–225",
            pubTokens: ["Vol. 45", "No. 3", "pp. 210–225"],
            points: 0.4
          },
          {
            num: 2,
            expectedPlain: "Adams, P., 2018, ‘Trust and loyalty in online banking’, International Journal of Bank Services, Vol. 36, pp. 88–101.",
            authors: "Adams, P.",
            year: "2018",
            articleTitle: "Trust and loyalty in online banking",
            italicTargets: ["International Journal of Bank Services"],
            pubInfo: "Vol. 36, pp. 88–101",
            pubTokens: ["Vol. 36", "pp. 88–101"],
            points: 0.4
          },
          {
            num: 3,
            expectedPlain: "Garcia, M., Ortega, L. & Ruiz, A., 2020, ‘Social media advertising and purchase intention’, Journal of Retail Research, Vol. 58, p. 102310.",
            authors: "Garcia, M., Ortega, L. & Ruiz, A.",
            year: "2020",
            articleTitle: "Social media advertising and purchase intention",
            italicTargets: ["Journal of Retail Research"],
            pubInfo: "Vol. 58, p. 102310",
            pubTokens: ["Vol. 58", "p. 102310"],
            points: 0.4
          },
          {
            num: 4,
            expectedPlain: "Kim, S., Park, H., Lee, D. & Choi, M., 2022, ‘Green branding and customer engagement’, Journal of Marketing Insight, Vol. 27, p. 101955.",
            authors: "Kim, S., Park, H., Lee, D. & Choi, M.",
            year: "2022",
            articleTitle: "Green branding and customer engagement",
            italicTargets: ["Journal of Marketing Insight"],
            pubInfo: "Vol. 27, p. 101955",
            pubTokens: ["Vol. 27", "p. 101955"],
            points: 0.4
          },
          {
            num: 5,
            expectedPlain: "Tran, D.L., Moore, D., Le, T.T. & Pham, G.H., 2019, ‘Financial literacy and saving behaviour: Evidence from Vietnamese students’, Journal of Asian Economic Studies, Vol. 14 No. 2, pp. 55–72.",
            authors: "Tran, D.L., Moore, D., Le, T.T. & Pham, G.H.",
            year: "2019",
            articleTitle: "Financial literacy and saving behaviour: Evidence from Vietnamese students",
            italicTargets: ["Journal of Asian Economic Studies"],
            pubInfo: "Vol. 14 No. 2, pp. 55–72",
            pubTokens: ["Vol. 14", "No. 2", "pp. 55–72"],
            points: 0.4
          }
        ],
        rubric: [
          { id: "r1", label: "Tài liệu (1) – Walker et al. (2021)", points: 0.4 },
          { id: "r2", label: "Tài liệu (2) – Adams (2018)", points: 0.4 },
          { id: "r3", label: "Tài liệu (3) – Garcia et al. (2020)", points: 0.4 },
          { id: "r4", label: "Tài liệu (4) – Kim et al. (2022)", points: 0.4 },
          { id: "r5", label: "Tài liệu (5) – Tran et al. (2019)", points: 0.4 }
        ]
      },
      {
        id: "c9-2-b",
        label: "b",
        group: "A",
        graderType: "fill-blanks",
        categories: ["fill-multi", "parenthetical"],
        style: "Harvard",
        maxPoints: 0.5,
        prompt: "Trích đồng thời (1), (3), (4) vào câu: “Marketing số là bối cảnh nghiên cứu được quan tâm gần đây (ví dụ: ……).” (0,5đ)",
        placeholder: "(Garcia et al., 2020; Kim et al., 2022; Walker et al., 2021).",
        sampleAnswer: "(Garcia et al., 2020; Kim et al., 2022; Walker et al., 2021).",
        rubricNote: "Kiểm tra đầy đủ (3) Garcia, (4) Kim, (1) Walker; dùng 'et al.'; dấu phẩy trước năm; dấu ';' ngăn cách; sắp xếp theo Alphabet.",
        blanks: [
          {
            id: "blank1",
            label: "Cụm trích dẫn (1), (3), (4)",
            expectedText: "Garcia et al., 2020; Kim et al., 2022; Walker et al., 2021",
            maxPoints: 0.5,
            entries: [
              { key: "garcia", label: "(3) Garcia et al., 2020", patterns: ["Garcia et al., 2020"], authorTokens: ["Garcia"], year: "2020", requiresEtAl: true },
              { key: "kim", label: "(4) Kim et al., 2022", patterns: ["Kim et al., 2022"], authorTokens: ["Kim"], year: "2022", requiresEtAl: true },
              { key: "walker", label: "(1) Walker et al., 2021", patterns: ["Walker et al., 2021"], authorTokens: ["Walker"], year: "2021", requiresEtAl: true }
            ],
            expectedOrderKeys: ["garcia", "kim", "walker"]
          }
        ],
        rubric: [
          { id: "authors-years", label: "Đúng tác giả, năm và 'et al.' cho (1), (3), (4)", points: 0.3 },
          { id: "format-order", label: "Đúng dấu ngoặc, dấu câu (',', ';') và thứ tự Alphabet", points: 0.2 }
        ]
      },
      {
        id: "c9-2-c",
        label: "c",
        group: "A",
        graderType: "alphabet-simple",
        categories: ["alphabet"],
        style: "Harvard",
        maxPoints: 0.5,
        prompt: "Sắp xếp 5 tài liệu theo Alphabet (ghi số). (0,5đ)",
        placeholder: "2-3-4-5-1",
        sampleAnswer: "2-3-4-5-1.",
        expectedOrder: [2, 3, 4, 5, 1],
        rubricNote: "Thứ tự theo họ tác giả đầu: (2) Adams, (3) Garcia, (4) Kim, (5) Tran, (1) Walker.",
        rubric: [
          { id: "order", label: "Sắp xếp đúng thứ tự 2-3-4-5-1", points: 0.5 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 3 =====================
  {
    id: 3,
    title: "Đề 3",
    subtitle: "Harvard: Bài báo tiếng Anh & tiếng Việt kết hợp",
    style: "Harvard",
    maxPoints: 3.0,
    contextIntro: "Cho thông tin 5 tài liệu (3 bài tiếng Anh, 2 bài tiếng Việt):",
    sources: [
      { num: 1, text: "Credit risk and bank profitability in developing economies (2022). Daniel Novak, Emma Fischer, Omar Haddad. Journal of Banking Practice 12(4): 30–47." },
      { num: 2, text: "Rossi F, Bianchi G. Microfinance and rural income in Kenya. Review of African Development. 2020 Jun 15; 8(2): 77–95." },
      { num: 3, text: "Le M, Vo T T. How does inflation uncertainty affect household saving? Economics Letters Review. 2023 Feb 3; 51: 44–58." },
      { num: 4, text: "Đòn bẩy tài chính và giá trị doanh nghiệp niêm yết tại Việt Nam. Tạp chí Tài chính Doanh nghiệp, 9(1): 5–16. Đặng Thị Cúc, Lưu Văn Phát, Hồ Ngọc Yến (Tháng 1/2014)." },
      { num: 5, text: "Vũ Đức Thành, Nguyễn Mai Anh, Bùi Quang Huy (2020). Ảnh hưởng của chuyển đổi số tới hiệu quả ngân hàng thương mại. Tạp chí Ngân hàng Số. 22(5): 18–29." }
    ],
    parts: [
      {
        id: "c9-3-a",
        label: "a",
        group: "A",
        graderType: "references",
        categories: ["references"],
        style: "Harvard",
        supportsItalics: true,
        maxPoints: 2.0,
        prompt: "Chuyển về đúng cấu trúc References theo Harvard. (2đ)",
        placeholder: "Nhập 5 dòng References (dùng Ctrl+I hoặc *tên tạp chí* để in nghiêng)...",
        sampleAnswer: [
          "Novak, D., Fischer, E. & Haddad, O., 2022, ‘Credit risk and bank profitability in developing economies’, *Journal of Banking Practice*, Vol. 12 No. 4, pp. 30–47.",
          "Rossi, F. & Bianchi, G., 2020, ‘Microfinance and rural income in Kenya’, *Review of African Development*, Vol. 8 No. 2, pp. 77–95.",
          "Le, M. & Vo, T.T., 2023, ‘How does inflation uncertainty affect household saving?’, *Economics Letters Review*, Vol. 51, pp. 44–58.",
          "Đặng Thị Cúc, Lưu Văn Phát & Hồ Ngọc Yến, 2014, ‘Đòn bẩy tài chính và giá trị doanh nghiệp niêm yết tại Việt Nam’, *Tạp chí Tài chính Doanh nghiệp*, Tập 9 Số 1, tr. 5–16.",
          "Vũ Đức Thành, Nguyễn Mai Anh & Bùi Quang Huy, 2020, ‘Ảnh hưởng của chuyển đổi số tới hiệu quả ngân hàng thương mại’, *Tạp chí Ngân hàng Số*, Tập 22 Số 5, tr. 18–29."
        ].join("\n"),
        rubricNote: "Lưu ý khác biệt ngôn ngữ theo File KEY: tài liệu tiếng Anh dùng Vol./No./pp., tài liệu tiếng Việt viết đầy đủ Họ Tên không viết tắt và dùng Tập/Số/tr. (bỏ tháng xuất bản).",
        references: [
          {
            num: 1,
            expectedPlain: "Novak, D., Fischer, E. & Haddad, O., 2022, ‘Credit risk and bank profitability in developing economies’, Journal of Banking Practice, Vol. 12 No. 4, pp. 30–47.",
            authors: "Novak, D., Fischer, E. & Haddad, O.",
            year: "2022",
            articleTitle: "Credit risk and bank profitability in developing economies",
            italicTargets: ["Journal of Banking Practice"],
            pubInfo: "Vol. 12 No. 4, pp. 30–47",
            pubTokens: ["Vol. 12", "No. 4", "pp. 30–47"],
            points: 0.4
          },
          {
            num: 2,
            expectedPlain: "Rossi, F. & Bianchi, G., 2020, ‘Microfinance and rural income in Kenya’, Review of African Development, Vol. 8 No. 2, pp. 77–95.",
            authors: "Rossi, F. & Bianchi, G.",
            year: "2020",
            articleTitle: "Microfinance and rural income in Kenya",
            italicTargets: ["Review of African Development"],
            pubInfo: "Vol. 8 No. 2, pp. 77–95",
            pubTokens: ["Vol. 8", "No. 2", "pp. 77–95"],
            points: 0.4
          },
          {
            num: 3,
            expectedPlain: "Le, M. & Vo, T.T., 2023, ‘How does inflation uncertainty affect household saving?’, Economics Letters Review, Vol. 51, pp. 44–58.",
            authors: "Le, M. & Vo, T.T.",
            year: "2023",
            articleTitle: "How does inflation uncertainty affect household saving?",
            italicTargets: ["Economics Letters Review"],
            pubInfo: "Vol. 51, pp. 44–58",
            pubTokens: ["Vol. 51", "pp. 44–58"],
            points: 0.4
          },
          {
            num: 4,
            expectedPlain: "Đặng Thị Cúc, Lưu Văn Phát & Hồ Ngọc Yến, 2014, ‘Đòn bẩy tài chính và giá trị doanh nghiệp niêm yết tại Việt Nam’, Tạp chí Tài chính Doanh nghiệp, Tập 9 Số 1, tr. 5–16.",
            authors: "Đặng Thị Cúc, Lưu Văn Phát & Hồ Ngọc Yến",
            year: "2014",
            articleTitle: "Đòn bẩy tài chính và giá trị doanh nghiệp niêm yết tại Việt Nam",
            italicTargets: ["Tạp chí Tài chính Doanh nghiệp"],
            pubInfo: "Tập 9 Số 1, tr. 5–16",
            pubTokens: ["Tập 9", "Số 1", "tr. 5–16"],
            points: 0.4
          },
          {
            num: 5,
            expectedPlain: "Vũ Đức Thành, Nguyễn Mai Anh & Bùi Quang Huy, 2020, ‘Ảnh hưởng của chuyển đổi số tới hiệu quả ngân hàng thương mại’, Tạp chí Ngân hàng Số, Tập 22 Số 5, tr. 18–29.",
            authors: "Vũ Đức Thành, Nguyễn Mai Anh & Bùi Quang Huy",
            year: "2020",
            articleTitle: "Ảnh hưởng của chuyển đổi số tới hiệu quả ngân hàng thương mại",
            italicTargets: ["Tạp chí Ngân hàng Số"],
            pubInfo: "Tập 22 Số 5, tr. 18–29",
            pubTokens: ["Tập 22", "Số 5", "tr. 18–29"],
            points: 0.4
          }
        ],
        rubric: [
          { id: "r1", label: "Tài liệu (1) – Novak et al. (2022)", points: 0.4 },
          { id: "r2", label: "Tài liệu (2) – Rossi & Bianchi (2020)", points: 0.4 },
          { id: "r3", label: "Tài liệu (3) – Le & Vo (2023)", points: 0.4 },
          { id: "r4", label: "Tài liệu (4) – Đặng Thị Cúc et al. (2014)", points: 0.4 },
          { id: "r5", label: "Tài liệu (5) – Vũ Đức Thành et al. (2020)", points: 0.4 }
        ]
      },
      {
        id: "c9-3-b",
        label: "b",
        group: "A",
        graderType: "alphabet-simple",
        categories: ["alphabet"],
        style: "Harvard",
        maxPoints: 0.5,
        prompt: "Sắp xếp theo Alphabet, tiếng Việt trước (ghi số). (0,5đ)",
        placeholder: "4-5-3-1-2",
        sampleAnswer: "4-5-3-1-2.",
        expectedOrder: [4, 5, 3, 1, 2],
        rubricNote: "Tiếng Việt trước: (4) Cúc, (5) Thành; Tiếng nước ngoài sau: (3) Le, (1) Novak, (2) Rossi.",
        rubric: [
          { id: "order", label: "Sắp xếp đúng thứ tự 4-5-3-1-2", points: 0.5 }
        ]
      },
      {
        id: "c9-3-c",
        label: "c",
        group: "B",
        graderType: "sentence-narrative",
        categories: ["narrative", "fill-multi"],
        style: "Harvard",
        maxPoints: 0.5,
        prompt: "Đặt 1 câu có trích dẫn là bộ phận của câu theo Harvard cho (1), (2), (4), (5). (0,5đ)",
        placeholder: "Nhập 1 câu văn có trích dẫn đóng vai trò là bộ phận của câu...",
        sampleAnswer: "Hiệu quả tài chính đã được phân tích bởi Đặng Thị Cúc và cộng sự (2014), Vũ Đức Thành và cộng sự (2020), Novak và cộng sự (2022), và Rossi và Bianchi (2020).",
        rubricNote: "Chấp nhận dùng 'et al.' thay 'cộng sự'. Đánh giá 2 lớp: câu văn tự nhiên có nghĩa + trích dẫn chính xác dạng bộ phận của câu (Tác giả (Năm)) cho đủ 4 tài liệu.",
        requiredCitations: [
          {
            num: 1,
            label: "Novak và cộng sự (2022)",
            year: "2022",
            narrativeForms: ["Novak và cộng sự (2022)", "Novak et al. (2022)"]
          },
          {
            num: 2,
            label: "Rossi và Bianchi (2020)",
            year: "2020",
            narrativeForms: ["Rossi và Bianchi (2020)", "Rossi & Bianchi (2020)"]
          },
          {
            num: 4,
            label: "Đặng Thị Cúc và cộng sự (2014)",
            year: "2014",
            narrativeForms: ["Đặng Thị Cúc và cộng sự (2014)", "Đặng Thị Cúc et al. (2014)"]
          },
          {
            num: 5,
            label: "Vũ Đức Thành và cộng sự (2020)",
            year: "2020",
            narrativeForms: ["Vũ Đức Thành và cộng sự (2020)", "Vũ Đức Thành et al. (2020)"]
          }
        ],
        rubric: [
          { id: "meaning", label: "Nội dung câu văn có ý nghĩa, tự nhiên, phù hợp nghiên cứu", points: 0.15 },
          { id: "cite", label: "Đủ 4 tài liệu (1), (2), (4), (5), đúng thể thức bộ phận của câu Harvard, dấu câu & viết tắt", points: 0.35 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 4 =====================
  {
    id: 4,
    title: "Đề 4",
    subtitle: "Chuyển từ Harvard sang APA 7",
    style: "APA 7",
    maxPoints: 3.0,
    contextIntro: "Cho 5 tài liệu viết theo phong cách Harvard:",
    sources: [
      { num: 1, text: "Nguyen, T.H. & Scott, B., 2021, ‘Mobile Banking Adoption: The Role of Perceived Risk’, Journal of Financial Behaviour, Vol. 15 No. 2, pp. 101–118." },
      { num: 2, text: "Young, C.R., 2019, ‘Why People Save: A Review of Behavioural Evidence’, Economic Psychology Review, Vol. 33, pp. 12–29." },
      { num: 3, text: "Baker, L.M., Turner, J. & Cooper, A.B., 2022, ‘Influencer Marketing and Impulse Buying’, Journal of Digital Commerce, Vol. 41, p. 103012." },
      { num: 4, text: "Phan, Q.A., Ho, N.T., Bell, R. & Do, M.K., 2020, ‘Service Quality and Loyalty in Vietnamese E-commerce’, Asian Business Journal, Vol. 7 No. 4, pp. 66–84." },
      { num: 5, text: "Evans, D. & Price, H., 2018, ‘Green Finance and Firm Value: Evidence From Europe’, Finance and Sustainability, Vol. 10 No. 1, pp. 1–20." }
    ],
    parts: [
      {
        id: "c9-4-a",
        label: "a",
        group: "A",
        graderType: "references",
        categories: ["references"],
        style: "APA 7",
        supportsItalics: true,
        maxPoints: 2.0,
        prompt: "Chuyển các tài liệu trên sang References theo APA 7. (2đ)",
        placeholder: "Nhập 5 dòng References theo chuẩn APA 7 (dùng Ctrl+I hoặc *...* để in nghiêng tên tạp chí và số tập)...",
        sampleAnswer: [
          "Nguyen, T. H., & Scott, B. (2021). Mobile banking adoption: The role of perceived risk. *Journal of Financial Behaviour*, *15*(2), 101–118.",
          "Young, C. R. (2019). Why people save: A review of behavioural evidence. *Economic Psychology Review*, *33*, 12–29.",
          "Baker, L. M., Turner, J., & Cooper, A. B. (2022). Influencer marketing and impulse buying. *Journal of Digital Commerce*, *41*, Article 103012.",
          "Phan, Q. A., Ho, N. T., Bell, R., & Do, M. K. (2020). Service quality and loyalty in Vietnamese e-commerce. *Asian Business Journal*, *7*(4), 66–84.",
          "Evans, D., & Price, H. (2018). Green finance and firm value: Evidence from Europe. *Finance and Sustainability*, *10*(1), 1–20."
        ].join("\n"),
        rubricNote: "Chuẩn APA 7: Có khoảng trắng giữa các chữ viết tắt (T. H.); dấu phẩy trước '&'; (Năm). ; tiêu đề bài viết sentence case (chỉ viết hoa chữ đầu câu, sau dấu hai chấm, và danh từ riêng), không ngoặc đơn; Tên tạp chí và số tập in nghiêng; (số) không nghiêng; bỏ Vol., No., pp.; mã bài dùng 'Article 103012'.",
        references: [
          {
            num: 1,
            expectedPlain: "Nguyen, T. H., & Scott, B. (2021). Mobile banking adoption: The role of perceived risk. Journal of Financial Behaviour, 15(2), 101–118.",
            authors: "Nguyen, T. H., & Scott, B.",
            year: "(2021)",
            articleTitle: "Mobile banking adoption: The role of perceived risk",
            sentenceCaseStrict: true,
            italicTargets: ["Journal of Financial Behaviour", "15"],
            pubInfo: "15(2), 101–118",
            pubTokens: ["15(2)", "101–118"],
            points: 0.4
          },
          {
            num: 2,
            expectedPlain: "Young, C. R. (2019). Why people save: A review of behavioural evidence. Economic Psychology Review, 33, 12–29.",
            authors: "Young, C. R.",
            year: "(2019)",
            articleTitle: "Why people save: A review of behavioural evidence",
            sentenceCaseStrict: true,
            italicTargets: ["Economic Psychology Review", "33"],
            pubInfo: "33, 12–29",
            pubTokens: ["33,", "12–29"],
            points: 0.4
          },
          {
            num: 3,
            expectedPlain: "Baker, L. M., Turner, J., & Cooper, A. B. (2022). Influencer marketing and impulse buying. Journal of Digital Commerce, 41, Article 103012.",
            authors: "Baker, L. M., Turner, J., & Cooper, A. B.",
            year: "(2022)",
            articleTitle: "Influencer marketing and impulse buying",
            sentenceCaseStrict: true,
            italicTargets: ["Journal of Digital Commerce", "41"],
            pubInfo: "41, Article 103012",
            pubTokens: ["41,", "Article 103012"],
            points: 0.4
          },
          {
            num: 4,
            expectedPlain: "Phan, Q. A., Ho, N. T., Bell, R., & Do, M. K. (2020). Service quality and loyalty in Vietnamese e-commerce. Asian Business Journal, 7(4), 66–84.",
            authors: "Phan, Q. A., Ho, N. T., Bell, R., & Do, M. K.",
            year: "(2020)",
            articleTitle: "Service quality and loyalty in Vietnamese e-commerce",
            sentenceCaseStrict: true,
            italicTargets: ["Asian Business Journal", "7"],
            pubInfo: "7(4), 66–84",
            pubTokens: ["7(4)", "66–84"],
            points: 0.4
          },
          {
            num: 5,
            expectedPlain: "Evans, D., & Price, H. (2018). Green finance and firm value: Evidence from Europe. Finance and Sustainability, 10(1), 1–20.",
            authors: "Evans, D., & Price, H.",
            year: "(2018)",
            articleTitle: "Green finance and firm value: Evidence from Europe",
            sentenceCaseStrict: true,
            italicTargets: ["Finance and Sustainability", "10"],
            pubInfo: "10(1), 1–20",
            pubTokens: ["10(1)", "1–20"],
            points: 0.4
          }
        ],
        rubric: [
          { id: "r1", label: "Tài liệu (1) – Nguyen & Scott (2021) theo APA 7", points: 0.4 },
          { id: "r2", label: "Tài liệu (2) – Young (2019) theo APA 7", points: 0.4 },
          { id: "r3", label: "Tài liệu (3) – Baker et al. (2022) theo APA 7", points: 0.4 },
          { id: "r4", label: "Tài liệu (4) – Phan et al. (2020) theo APA 7", points: 0.4 },
          { id: "r5", label: "Tài liệu (5) – Evans & Price (2018) theo APA 7", points: 0.4 }
        ]
      },
      {
        id: "c9-4-b",
        label: "b",
        group: "A",
        graderType: "fill-blanks",
        categories: ["fill-multi", "parenthetical"],
        style: "APA 7",
        maxPoints: 0.5,
        prompt: "Trích đồng thời (1), (3), (5) theo APA 7, dạng trong ngoặc. (0,5đ)",
        placeholder: "(Baker et al., 2022; Evans & Price, 2018; Nguyen & Scott, 2021).",
        sampleAnswer: "(Baker et al., 2022; Evans & Price, 2018; Nguyen & Scott, 2021).",
        rubricNote: "APA 7 trong ngoặc: 3+ tác giả dùng 'et al.'; 2 tác giả dùng '&'; dấu phẩy trước năm; dấu ';' ngăn cách; sắp xếp theo Alphabet.",
        blanks: [
          {
            id: "blank1",
            label: "Trích dẫn APA 7 trong ngoặc (1), (3), (5)",
            expectedText: "Baker et al., 2022; Evans & Price, 2018; Nguyen & Scott, 2021",
            maxPoints: 0.5,
            entries: [
              { key: "baker", label: "(3) Baker et al., 2022", patterns: ["Baker et al., 2022"], authorTokens: ["Baker"], year: "2022", requiresEtAl: true },
              { key: "evans", label: "(5) Evans & Price, 2018", patterns: ["Evans & Price, 2018"], authorTokens: ["Evans", "Price"], year: "2018", requiresAmpersand: true },
              { key: "nguyen", label: "(1) Nguyen & Scott, 2021", patterns: ["Nguyen & Scott, 2021"], authorTokens: ["Nguyen", "Scott"], year: "2021", requiresAmpersand: true }
            ],
            expectedOrderKeys: ["baker", "evans", "nguyen"]
          }
        ],
        rubric: [
          { id: "authors-years", label: "Đúng tác giả, '&', 'et al.' và năm", points: 0.3 },
          { id: "format-order", label: "Đúng dấu ngoặc, dấu câu (',', ';') và thứ tự Alphabet", points: 0.2 }
        ]
      },
      {
        id: "c9-4-c",
        label: "c",
        group: "A",
        graderType: "alphabet-simple",
        categories: ["alphabet"],
        style: "APA 7",
        maxPoints: 0.5,
        prompt: "Sắp xếp 5 tài liệu theo Alphabet (ghi số). (0,5đ)",
        placeholder: "3-5-1-4-2",
        sampleAnswer: "3-5-1-4-2.",
        expectedOrder: [3, 5, 1, 4, 2],
        rubricNote: "Thứ tự theo họ: (3) Baker, (5) Evans, (1) Nguyen, (4) Phan, (2) Young.",
        rubric: [
          { id: "order", label: "Sắp xếp đúng thứ tự 3-5-1-4-2", points: 0.5 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 5 =====================
  {
    id: 5,
    title: "Đề 5",
    subtitle: "Harvard: Sách và Website (tiếng Việt & tiếng nước ngoài)",
    style: "Harvard",
    maxPoints: 3.0,
    contextIntro: "Cho thông tin 5 tài liệu gồm sách và website:",
    sources: [
      { num: 1, text: "Business research in practice (2020). Mark J. Reid, Susan Lowe. 3rd edition. Northfield Press, London." },
      { num: 2, text: "Collins P. Understanding consumer choice. New York: Harbor Books; 2018." },
      { num: 3, text: "Trần Văn Phúc, Lê Ngọc Mai. Phương pháp khảo sát trong kinh doanh, tái bản lần 2. Hà Nội: Nhà xuất bản Tri Thức Mẫu; 2021." },
      { num: 4, text: "“Online shopping trends”. Global Retail Institute. Đăng ngày 5/3/2025. https://example.org/trends (truy cập ngày 28/12/2026)." },
      { num: 5, text: "Hành vi tiết kiệm của người trẻ. Nguyễn Thị Hạnh. Đăng ngày 10/8/2024 trên Cổng Tài chính Mẫu. https://example.com/tiet-kiem (truy cập ngày 28/12/2026)." }
    ],
    parts: [
      {
        id: "c9-5-a",
        label: "a",
        group: "A",
        graderType: "references",
        categories: ["references"],
        style: "Harvard",
        supportsItalics: true,
        maxPoints: 2.0,
        prompt: "Chuyển về đúng cấu trúc References theo Harvard. (2đ)",
        placeholder: "Nhập 5 dòng References (dùng Ctrl+I hoặc *tên sách* để in nghiêng)...",
        sampleAnswer: [
          "Reid, M.J. & Lowe, S., 2020, *Business research in practice*, 3rd edn, Northfield Press, London.",
          "Collins, P., 2018, *Understanding consumer choice*, Harbor Books, New York.",
          "Trần Văn Phúc & Lê Ngọc Mai, 2021, *Phương pháp khảo sát trong kinh doanh*, tái bản lần 2, Nhà xuất bản Tri Thức Mẫu, Hà Nội.",
          "Global Retail Institute, 2025, ‘Online shopping trends’, available at: https://example.org/trends (accessed 28 December 2026).",
          "Nguyễn Thị Hạnh, 2024, ‘Hành vi tiết kiệm của người trẻ’, available at: https://example.com/tiet-kiem (truy cập ngày 28/12/2026)."
        ].join("\n"),
        rubricNote: "Sách Harvard: Tác giả, Năm, *Tên sách*, ấn bản (3rd edn / tái bản lần 2), NXB, Nơi XB. Website Harvard: Tác giả/Tổ chức, Năm, ‘Tiêu đề trang’, available at: URL (accessed DD Month YYYY / truy cập ngày DD/MM/YYYY). Lưu ý: KEY gốc có khoảng trắng thừa cuối ‘người trẻ ’, hệ thống bỏ qua khoảng trắng thừa đó.",
        references: [
          {
            num: 1,
            expectedPlain: "Reid, M.J. & Lowe, S., 2020, Business research in practice, 3rd edn, Northfield Press, London.",
            authors: "Reid, M.J. & Lowe, S.",
            year: "2020",
            articleTitle: "Business research in practice",
            italicTargets: ["Business research in practice"],
            isBook: true,
            pubInfo: "3rd edn, Northfield Press, London",
            pubTokens: ["3rd edn", "Northfield Press", "London"],
            points: 0.4
          },
          {
            num: 2,
            expectedPlain: "Collins, P., 2018, Understanding consumer choice, Harbor Books, New York.",
            authors: "Collins, P.",
            year: "2018",
            articleTitle: "Understanding consumer choice",
            italicTargets: ["Understanding consumer choice"],
            isBook: true,
            pubInfo: "Harbor Books, New York",
            pubTokens: ["Harbor Books", "New York"],
            points: 0.4
          },
          {
            num: 3,
            expectedPlain: "Trần Văn Phúc & Lê Ngọc Mai, 2021, Phương pháp khảo sát trong kinh doanh, tái bản lần 2, Nhà xuất bản Tri Thức Mẫu, Hà Nội.",
            authors: "Trần Văn Phúc & Lê Ngọc Mai",
            year: "2021",
            articleTitle: "Phương pháp khảo sát trong kinh doanh",
            italicTargets: ["Phương pháp khảo sát trong kinh doanh"],
            isBook: true,
            pubInfo: "tái bản lần 2, Nhà xuất bản Tri Thức Mẫu, Hà Nội",
            pubTokens: ["tái bản lần 2", "Nhà xuất bản Tri Thức Mẫu", "Hà Nội"],
            points: 0.4
          },
          {
            num: 4,
            expectedPlain: "Global Retail Institute, 2025, ‘Online shopping trends’, available at: https://example.org/trends (accessed 28 December 2026).",
            authors: "Global Retail Institute",
            year: "2025",
            articleTitle: "Online shopping trends",
            italicTargets: [],
            isWebsite: true,
            pubInfo: "available at: https://example.org/trends (accessed 28 December 2026)",
            pubTokens: ["available at:", "https://example.org/trends", "accessed 28 December 2026"],
            points: 0.4
          },
          {
            num: 5,
            expectedPlain: "Nguyễn Thị Hạnh, 2024, ‘Hành vi tiết kiệm của người trẻ’, available at: https://example.com/tiet-kiem (truy cập ngày 28/12/2026).",
            authors: "Nguyễn Thị Hạnh",
            year: "2024",
            articleTitle: "Hành vi tiết kiệm của người trẻ",
            italicTargets: [],
            isWebsite: true,
            pubInfo: "available at: https://example.com/tiet-kiem (truy cập ngày 28/12/2026)",
            pubTokens: ["available at:", "https://example.com/tiet-kiem", "truy cập ngày 28/12/2026"],
            points: 0.4
          }
        ],
        rubric: [
          { id: "r1", label: "Tài liệu (1) – Sách Reid & Lowe (2020)", points: 0.4 },
          { id: "r2", label: "Tài liệu (2) – Sách Collins (2018)", points: 0.4 },
          { id: "r3", label: "Tài liệu (3) – Sách Trần Văn Phúc & Lê Ngọc Mai (2021)", points: 0.4 },
          { id: "r4", label: "Tài liệu (4) – Website Global Retail Institute (2025)", points: 0.4 },
          { id: "r5", label: "Tài liệu (5) – Website Nguyễn Thị Hạnh (2024)", points: 0.4 }
        ]
      },
      {
        id: "c9-5-b",
        label: "b",
        group: "A",
        graderType: "alphabet-grouped",
        categories: ["alphabet"],
        style: "Harvard",
        maxPoints: 0.5,
        prompt: "Sắp xếp theo Alphabet, chia 2 nhóm tiếng Việt và tiếng nước ngoài. (0,5đ)",
        placeholder: "Tiếng Việt: 5-3\nTiếng nước ngoài: 2-4-1",
        sampleAnswer: "Tiếng Việt: 5-3. Tiếng nước ngoài: 2-4-1.",
        expectedOrder: {
          vi: [5, 3],
          en: [2, 4, 1]
        },
        rubricNote: "Tiếng Việt xếp theo tên: (5) Hạnh, (3) Phúc. Tiếng nước ngoài xếp theo họ/tên tổ chức: (2) Collins, (4) Global Retail Institute, (1) Reid.",
        rubric: [
          { id: "vi-group", label: "Nhóm tiếng Việt đúng thứ tự (5-3)", points: 0.2 },
          { id: "en-group", label: "Nhóm tiếng nước ngoài đúng thứ tự (2-4-1)", points: 0.25 },
          { id: "split-label", label: "Chia rõ 2 nhóm tiếng Việt và tiếng nước ngoài", points: 0.05 }
        ]
      },
      {
        id: "c9-5-c",
        label: "c",
        group: "B",
        graderType: "sentence-narrative",
        categories: ["narrative", "fill-multi"],
        style: "Harvard",
        maxPoints: 0.5,
        prompt: "Đặt 1 câu có trích dẫn là bộ phận của câu theo Harvard cho (1), (2), (3), (4). (0,5đ)",
        placeholder: "Nhập 1 câu văn có trích dẫn đóng vai trò là bộ phận của câu...",
        sampleAnswer: "Hành vi người tiêu dùng đã được bàn đến bởi Trần Văn Phúc và Lê Ngọc Mai (2021), Collins (2018), Global Retail Institute (2025), và Reid và Lowe (2020).",
        rubricNote: "Câu văn chấp nhận nhiều cách diễn đạt tự nhiên, miễn sử dụng đủ (1), (2), (3), (4) đúng thể thức bộ phận của câu Harvard: Tác giả (Năm).",
        requiredCitations: [
          {
            num: 1,
            label: "Reid và Lowe (2020)",
            year: "2020",
            narrativeForms: ["Reid và Lowe (2020)", "Reid & Lowe (2020)"]
          },
          {
            num: 2,
            label: "Collins (2018)",
            year: "2018",
            narrativeForms: ["Collins (2018)"]
          },
          {
            num: 3,
            label: "Trần Văn Phúc và Lê Ngọc Mai (2021)",
            year: "2021",
            narrativeForms: ["Trần Văn Phúc và Lê Ngọc Mai (2021)", "Trần Văn Phúc & Lê Ngọc Mai (2021)"]
          },
          {
            num: 4,
            label: "Global Retail Institute (2025)",
            year: "2025",
            narrativeForms: ["Global Retail Institute (2025)"]
          }
        ],
        rubric: [
          { id: "meaning", label: "Nội dung câu văn có ý nghĩa, tự nhiên, phù hợp nghiên cứu", points: 0.15 },
          { id: "cite", label: "Đủ 4 tài liệu (1), (2), (3), (4), đúng thể thức bộ phận của câu Harvard, dấu câu", points: 0.35 }
        ]
      }
    ]
  }
];
