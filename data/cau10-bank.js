/**
 * Ngân hàng 5 đề luyện tập Câu 10 – Phân tích mô hình hồi quy
 * Trích xuất nguyên văn từ File Đề (trang 1–4) và File KEY (trang 1–4).
 * Mỗi đề 3 điểm: a (1đ), b (0,5đ), c (1đ), d (0,5đ).
 */
window.PPR = window.PPR || {};

window.PPR.CAU10_KEY_NOTE =
  "Lưu ý thêm (ngoài đáp án từ File KEY): Khi mô hình có biến tương tác, hệ số của biến độc lập chỉ đúng cho nhóm mã 0. Chênh lệch của biến giả cũng chỉ đúng khi biến độc lập bằng 0. Đáp án mẫu của giảng viên viết gọn theo quy ước trên lớp.";

window.PPR.CAU10_SETS = [
  // ===================== ĐỀ 1 =====================
  {
    id: 1,
    title: "Đề 1: Doanh thu cửa hàng trực tuyến",
    maxPoints: 3.0,
    context: "Nhằm đánh giá tác động của chi phí quảng cáo tới doanh thu của cửa hàng trực tuyến, nhà nghiên cứu tiến hành khảo sát và xây dựng mô hình sau:",
    equation: "DTi = β1 + β2*QCi + β3*GBi + β4*SNi + β5*KVi + β6*KVi*QCi + ei",
    variables: [
      { symbol: "DTi", desc: "doanh thu hàng tháng, triệu đồng" },
      { symbol: "QCi", desc: "chi phí quảng cáo hàng tháng, triệu đồng" },
      { symbol: "GBi", desc: "giá bán trung bình, nghìn đồng" },
      { symbol: "SNi", desc: "số nhân viên" },
      { symbol: "KVi", desc: "khu vực, bằng 1 (thành phố lớn) và 0 (nơi khác)" },
      { symbol: "ei", desc: "sai số" }
    ],
    dependentLabel: "DT",
    table: [
      { varName: "Hệ số chặn", beta: "12,450", se: "3,100", pValue: "0,000" },
      { varName: "QC", beta: "2,140", se: "0,452", pValue: "0,000" },
      { varName: "GB", beta: "-0,035", se: "0,041", pValue: "0,394" },
      { varName: "SN", beta: "1,820", se: "0,710", pValue: "0,011" },
      { varName: "KV", beta: "5,600", se: "2,150", pValue: "0,010" },
      { varName: "KV*QC", beta: "0,640", se: "0,290", pValue: "0,028" }
    ],
    stats: { rSquare: "0,612", fStat: "95,4", probF: "0,000" },
    parts: [
      {
        id: "c10-1-a", label: "a", maxPoints: 1.0,
        prompt: "Trong mô hình trên có những loại biến gì? Chỉ rõ loại biến đối với từng biến trong mô hình. (1đ)",
        sampleAnswer: "Biến phụ thuộc: doanh thu, DT;\nBiến độc lập: chi phí quảng cáo, QC;\nBiến kiểm soát: giá bán trung bình, GB; số nhân viên, SN;\nBiến điều tiết: khu vực, KV.",
        rubric: [
          { id: "dep", label: "Xác định đúng biến phụ thuộc: doanh thu (DT)", points: 0.2 },
          { id: "indep", label: "Xác định đúng biến độc lập: chi phí quảng cáo (QC)", points: 0.2 },
          { id: "ctrl", label: "Xác định đúng biến kiểm soát: giá bán trung bình (GB) và số nhân viên (SN)", points: 0.4 },
          { id: "mod", label: "Xác định đúng biến điều tiết: khu vực (KV) (ghi nhận thêm biến tương tác KV*QC nếu có)", points: 0.2 }
        ]
      },
      {
        id: "c10-1-b", label: "b", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của R-square và Prob (F-stat). (0,5đ)",
        sampleAnswer: "R-square = 0,612 → 61,2% biến động của biến phụ thuộc (doanh thu hàng tháng) được giải thích bởi mô hình hồi quy.\nProb (F-statistic) < 0,01 → mô hình hồi quy phù hợp.",
        rubric: [
          { id: "rsq", label: "Giải thích đúng R-square = 0,612: 61,2% biến động của doanh thu hàng tháng (biến phụ thuộc) được giải thích bởi mô hình", points: 0.25 },
          { id: "probf", label: "Giải thích đúng Prob (F-stat) = 0,000 < 0,01 (hoặc < 0,05) → mô hình hồi quy phù hợp (có ý nghĩa thống kê)", points: 0.25 }
        ]
      },
      {
        id: "c10-1-c", label: "c", maxPoints: 1.0,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với QC, GB, SN, KV. Biến nào có tác động đến doanh thu, biến nào không? (1đ)",
        sampleAnswer: "Chi phí quảng cáo có tác động tích cực (cùng chiều) đến doanh thu, với mức ý nghĩa là 1% / chi phí quảng cáo tăng 1 triệu đồng, trong điều kiện các yếu tố khác không đổi, thì doanh thu ước tính tăng thêm 2,140 triệu đồng, với mức ý nghĩa là 1%.\nGiá bán trung bình không có tác động đến doanh thu.\nSố nhân viên có tác động tích cực (cùng chiều) đến doanh thu, với mức ý nghĩa là 5% / số nhân viên tăng 1 người, trong điều kiện các yếu tố khác không đổi, thì doanh thu ước tính tăng thêm 1,820 triệu đồng, với mức ý nghĩa là 5%.\nCửa hàng ở thành phố lớn có doanh thu cao hơn ở nơi khác, với mức ý nghĩa 1% / cửa hàng ở thành phố lớn có doanh thu ước tính nhiều hơn ở nơi khác là 5,600 triệu đồng, trong điều kiện các yếu tố khác không đổi, với mức ý nghĩa là 1%.",
        rubric: [
          { id: "qc", label: "QC: tích cực/cùng chiều, +2,140 triệu đồng khi tăng 1 triệu đồng (các yếu tố khác không đổi), P=0,000 → mức ý nghĩa 1%", points: 0.25 },
          { id: "gb", label: "GB: P=0,394 > 0,1 → không có tác động có ý nghĩa thống kê đến doanh thu", points: 0.25 },
          { id: "sn", label: "SN: tích cực/cùng chiều, +1,820 triệu đồng khi tăng 1 nhân viên (các yếu tố khác không đổi), P=0,011 → mức ý nghĩa 5%", points: 0.25 },
          { id: "kv", label: "KV: biến giả, thành phố lớn (KV=1) cao hơn nơi khác (KV=0) là 5,600 triệu đồng (các yếu tố khác không đổi), P=0,010 → mức ý nghĩa 1%", points: 0.25 }
        ]
      },
      {
        id: "c10-1-d", label: "d", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với biến KV*QC. (0,5đ)",
        sampleAnswer: "Tại thành phố lớn, tác động của chi phí quảng cáo tới doanh thu mạnh hơn tại nơi khác, với mức ý nghĩa 5%.",
        rubric: [
          { id: "sig", label: "Xác định biến tương tác KV*QC có ý nghĩa thống kê ở mức 5% (P = 0,028 < 0,05) và hệ số dương (+0,640)", points: 0.2 },
          { id: "dir", label: "Kết luận đúng chiều điều tiết: tại thành phố lớn (KV=1), tác động của chi phí quảng cáo tới doanh thu mạnh hơn nơi khác (KV=0)", points: 0.3 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 2 =====================
  {
    id: 2,
    title: "Đề 2: Kết quả học tập của sinh viên",
    maxPoints: 3.0,
    context: "Nhằm đánh giá tác động của thời gian tự học tới kết quả học tập của sinh viên, nhà nghiên cứu tiến hành khảo sát và xây dựng mô hình sau:",
    equation: "DIEMi = β1 + β2*THi + β3*MXHi + β4*LTi + β5*NHi + β6*LTi*THi + ei",
    variables: [
      { symbol: "DIEMi", desc: "điểm trung bình học kỳ, thang 10" },
      { symbol: "THi", desc: "số giờ tự học mỗi ngày" },
      { symbol: "MXHi", desc: "số giờ dùng mạng xã hội mỗi ngày" },
      { symbol: "LTi", desc: "làm thêm, bằng 1 (có) và 0 (không)" },
      { symbol: "NHi", desc: "năm học" },
      { symbol: "ei", desc: "sai số" }
    ],
    dependentLabel: "DIEM",
    table: [
      { varName: "Hệ số chặn", beta: "5,820", se: "0,410", pValue: "0,000" },
      { varName: "TH", beta: "0,420", se: "0,110", pValue: "0,000" },
      { varName: "MXH", beta: "-0,180", se: "0,052", pValue: "0,001" },
      { varName: "LT", beta: "-0,350", se: "0,170", pValue: "0,040" },
      { varName: "NH", beta: "0,060", se: "0,055", pValue: "0,276" },
      { varName: "LT*TH", beta: "-0,150", se: "0,083", pValue: "0,072" }
    ],
    stats: { rSquare: "0,384", fStat: "48,7", probF: "0,000" },
    parts: [
      {
        id: "c10-2-a", label: "a", maxPoints: 1.0,
        prompt: "Trong mô hình trên có những loại biến gì? Chỉ rõ loại biến đối với từng biến trong mô hình. (1đ)",
        sampleAnswer: "Biến phụ thuộc: điểm trung bình học kỳ, DIEM;\nBiến độc lập: thời gian tự học, TH;\nBiến kiểm soát: thời gian dùng mạng xã hội, MXH; năm học, NH;\nBiến điều tiết: làm thêm, LT.",
        rubric: [
          { id: "dep", label: "Xác định đúng biến phụ thuộc: điểm trung bình học kỳ (DIEM)", points: 0.2 },
          { id: "indep", label: "Xác định đúng biến độc lập: thời gian tự học (TH)", points: 0.2 },
          { id: "ctrl", label: "Xác định đúng biến kiểm soát: thời gian dùng mạng xã hội (MXH) và năm học (NH)", points: 0.4 },
          { id: "mod", label: "Xác định đúng biến điều tiết: làm thêm (LT) (ghi nhận thêm LT*TH nếu có)", points: 0.2 }
        ]
      },
      {
        id: "c10-2-b", label: "b", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của R-square và Prob (F-stat). (0,5đ)",
        sampleAnswer: "R-square = 0,384 → 38,4% biến động của biến phụ thuộc (điểm trung bình học kỳ) được giải thích bởi mô hình hồi quy.\nProb (F-statistic) < 0,01 → mô hình hồi quy phù hợp.",
        rubric: [
          { id: "rsq", label: "Giải thích đúng R-square = 0,384: 38,4% biến động của điểm trung bình học kỳ được giải thích bởi mô hình", points: 0.25 },
          { id: "probf", label: "Giải thích đúng Prob (F-stat) = 0,000 < 0,01 → mô hình hồi quy phù hợp", points: 0.25 }
        ]
      },
      {
        id: "c10-2-c", label: "c", maxPoints: 1.0,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với TH, MXH, LT, NH. Biến nào có tác động đến điểm trung bình, biến nào không? (1đ)",
        sampleAnswer: "Thời gian tự học có tác động tích cực (cùng chiều) đến điểm trung bình, với mức ý nghĩa là 1% / thời gian tự học tăng 1 giờ mỗi ngày, trong điều kiện các yếu tố khác không đổi, thì điểm trung bình ước tính tăng thêm 0,420 điểm, với mức ý nghĩa là 1%.\nThời gian dùng mạng xã hội có tác động tiêu cực (ngược chiều) đến điểm trung bình, với mức ý nghĩa là 1% / thời gian dùng mạng xã hội tăng 1 giờ mỗi ngày, trong điều kiện các yếu tố khác không đổi, thì điểm trung bình ước tính giảm 0,180 điểm, với mức ý nghĩa là 1%.\nSinh viên không làm thêm có điểm trung bình cao hơn sinh viên làm thêm, với mức ý nghĩa 5% / sinh viên không làm thêm có điểm trung bình ước tính nhiều hơn sinh viên làm thêm là 0,350 điểm, trong điều kiện các yếu tố khác không đổi, với mức ý nghĩa là 5%.\nNăm học không có tác động đến điểm trung bình.",
        rubric: [
          { id: "th", label: "TH: tích cực/cùng chiều, +0,420 điểm khi tăng 1 giờ/ngày (các yếu tố khác không đổi), P=0,000 → mức ý nghĩa 1%", points: 0.25 },
          { id: "mxh", label: "MXH: tiêu cực/ngược chiều, -0,180 điểm khi tăng 1 giờ/ngày (các yếu tố khác không đổi), P=0,001 → mức ý nghĩa 1%", points: 0.25 },
          { id: "lt", label: "LT: biến giả β=-0,350, SV không làm thêm (LT=0) cao hơn SV làm thêm (LT=1) là 0,350 điểm (các yếu tố khác không đổi), P=0,040 → mức ý nghĩa 5%", points: 0.25 },
          { id: "nh", label: "NH: P=0,276 > 0,1 → không có tác động có ý nghĩa thống kê đến điểm trung bình", points: 0.25 }
        ]
      },
      {
        id: "c10-2-d", label: "d", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với biến LT*TH. (0,5đ)",
        sampleAnswer: "Với sinh viên không làm thêm, tác động của thời gian tự học tới điểm trung bình mạnh hơn sinh viên làm thêm, với mức ý nghĩa 10%.",
        rubric: [
          { id: "sig", label: "Nhận diện LT*TH có hệ số âm (-0,150) và có ý nghĩa thống kê ở mức 10% (P = 0,072 < 0,1)", points: 0.2 },
          { id: "dir", label: "Giải thích đúng chiều: sinh viên không làm thêm (LT=0) có tác động của thời gian tự học tới điểm TB mạnh hơn sinh viên làm thêm (LT=1)", points: 0.3 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 3 =====================
  {
    id: 3,
    title: "Đề 3: Tiết kiệm của người đi làm",
    maxPoints: 3.0,
    context: "Nhằm đánh giá tác động của thu nhập tới mức tiết kiệm của người đi làm, nhà nghiên cứu tiến hành khảo sát và xây dựng mô hình sau:",
    equation: "TKi = β1 + β2*TNi + β3*PTi + β4*TUOI i + β5*HNi + β6*HNi*TNi + ei",
    variables: [
      { symbol: "TKi", desc: "tiết kiệm hàng tháng, triệu đồng" },
      { symbol: "TNi", desc: "thu nhập hàng tháng, triệu đồng" },
      { symbol: "PTi", desc: "số người phụ thuộc" },
      { symbol: "TUOIi", desc: "độ tuổi" },
      { symbol: "HNi", desc: "hôn nhân, bằng 1 (đã kết hôn) và 0 (chưa kết hôn)" },
      { symbol: "ei", desc: "sai số" }
    ],
    dependentLabel: "TK",
    table: [
      { varName: "Hệ số chặn", beta: "1,240", se: "0,520", pValue: "0,017" },
      { varName: "TN", beta: "0,310", se: "0,064", pValue: "0,000" },
      { varName: "PT", beta: "-0,540", se: "0,190", pValue: "0,005" },
      { varName: "TUOI", beta: "0,018", se: "0,021", pValue: "0,392" },
      { varName: "HN", beta: "-0,620", se: "0,350", pValue: "0,078" },
      { varName: "HN*TN", beta: "0,085", se: "0,038", pValue: "0,026" }
    ],
    stats: { rSquare: "0,468", fStat: "71,2", probF: "0,000" },
    parts: [
      {
        id: "c10-3-a", label: "a", maxPoints: 1.0,
        prompt: "Trong mô hình trên có những loại biến gì? Chỉ rõ loại biến đối với từng biến trong mô hình. (1đ)",
        sampleAnswer: "Biến phụ thuộc: tiết kiệm, TK;\nBiến độc lập: thu nhập, TN;\nBiến kiểm soát: số người phụ thuộc, PT; độ tuổi, TUOI;\nBiến điều tiết: hôn nhân, HN.",
        rubric: [
          { id: "dep", label: "Xác định đúng biến phụ thuộc: tiết kiệm (TK)", points: 0.2 },
          { id: "indep", label: "Xác định đúng biến độc lập: thu nhập (TN)", points: 0.2 },
          { id: "ctrl", label: "Xác định đúng biến kiểm soát: số người phụ thuộc (PT) và độ tuổi (TUOI)", points: 0.4 },
          { id: "mod", label: "Xác định đúng biến điều tiết: hôn nhân (HN) (ghi nhận thêm HN*TN nếu có)", points: 0.2 }
        ]
      },
      {
        id: "c10-3-b", label: "b", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của R-square và Prob (F-stat). (0,5đ)",
        sampleAnswer: "R-square = 0,468 → 46,8% biến động của biến phụ thuộc (tiết kiệm hàng tháng) được giải thích bởi mô hình hồi quy.\nProb (F-statistic) < 0,01 → mô hình hồi quy phù hợp.",
        rubric: [
          { id: "rsq", label: "Giải thích đúng R-square = 0,468: 46,8% biến động của tiết kiệm hàng tháng được giải thích bởi mô hình", points: 0.25 },
          { id: "probf", label: "Giải thích đúng Prob (F-stat) = 0,000 < 0,01 → mô hình hồi quy phù hợp", points: 0.25 }
        ]
      },
      {
        id: "c10-3-c", label: "c", maxPoints: 1.0,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với TN, PT, TUOI, HN. Biến nào có tác động đến tiết kiệm, biến nào không? (1đ)",
        sampleAnswer: "Thu nhập có tác động tích cực (cùng chiều) đến tiết kiệm, với mức ý nghĩa là 1% / thu nhập tăng 1 triệu đồng, trong điều kiện các yếu tố khác không đổi, thì tiết kiệm ước tính tăng thêm 0,310 triệu đồng, với mức ý nghĩa là 1%.\nSố người phụ thuộc có tác động tiêu cực (ngược chiều) đến tiết kiệm, với mức ý nghĩa là 1% / số người phụ thuộc tăng 1 người, trong điều kiện các yếu tố khác không đổi, thì tiết kiệm ước tính giảm 0,540 triệu đồng, với mức ý nghĩa là 1%.\nĐộ tuổi không có tác động đến tiết kiệm.\nNgười chưa kết hôn có mức tiết kiệm cao hơn người đã kết hôn, với mức ý nghĩa 10% / người chưa kết hôn có mức tiết kiệm ước tính nhiều hơn người đã kết hôn là 0,620 triệu đồng, trong điều kiện các yếu tố khác không đổi, với mức ý nghĩa là 10%.",
        rubric: [
          { id: "tn", label: "TN: tích cực/cùng chiều, +0,310 triệu đồng khi tăng 1 triệu đồng (các yếu tố khác không đổi), P=0,000 → mức ý nghĩa 1%", points: 0.25 },
          { id: "pt", label: "PT: tiêu cực/ngược chiều, -0,540 triệu đồng khi tăng 1 người (các yếu tố khác không đổi), P=0,005 → mức ý nghĩa 1%", points: 0.25 },
          { id: "tuoi", label: "TUOI: P=0,392 > 0,1 → không có tác động có ý nghĩa thống kê đến tiết kiệm", points: 0.25 },
          { id: "hn", label: "HN: biến giả β=-0,620, chưa kết hôn (HN=0) cao hơn đã kết hôn (HN=1) là 0,620 triệu đồng (các yếu tố khác không đổi), P=0,078 → mức ý nghĩa 10%", points: 0.25 }
        ]
      },
      {
        id: "c10-3-d", label: "d", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với biến HN*TN. (0,5đ)",
        sampleAnswer: "Với người đã kết hôn, tác động của thu nhập tới tiết kiệm mạnh hơn người chưa kết hôn, với mức ý nghĩa 5%.",
        rubric: [
          { id: "sig", label: "Nhận diện HN*TN có hệ số dương (+0,085) và có ý nghĩa thống kê ở mức 5% (P = 0,026 < 0,05)", points: 0.2 },
          { id: "dir", label: "Giải thích đúng chiều: người đã kết hôn (HN=1) có tác động của thu nhập tới tiết kiệm mạnh hơn người chưa kết hôn (HN=0)", points: 0.3 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 4 =====================
  {
    id: 4,
    title: "Đề 4: Năng suất công nhân",
    maxPoints: 3.0,
    context: "Nhằm đánh giá tác động của đào tạo tới năng suất công nhân, nhà nghiên cứu tiến hành khảo sát và xây dựng mô hình sau:",
    equation: "NSi = β1 + β2*DTi + β3*TNIi + β4*TCi + β5*CAi + β6*CAi*DTi + ei",
    variables: [
      { symbol: "NSi", desc: "số sản phẩm làm được mỗi giờ" },
      { symbol: "DTi", desc: "số giờ đào tạo mỗi tháng" },
      { symbol: "TNIi", desc: "thâm niên, năm" },
      { symbol: "TCi", desc: "số giờ tăng ca mỗi tuần" },
      { symbol: "CAi", desc: "ca làm việc, bằng 1 (ca đêm) và 0 (ca ngày)" },
      { symbol: "ei", desc: "sai số" }
    ],
    dependentLabel: "NS",
    table: [
      { varName: "Hệ số chặn", beta: "21,300", se: "2,450", pValue: "0,000" },
      { varName: "DT", beta: "0,850", se: "0,240", pValue: "0,001" },
      { varName: "TNI", beta: "0,420", se: "0,160", pValue: "0,009" },
      { varName: "TC", beta: "-0,110", se: "0,095", pValue: "0,248" },
      { varName: "CA", beta: "-2,300", se: "0,940", pValue: "0,015" },
      { varName: "CA*DT", beta: "-0,310", se: "0,175", pValue: "0,078" }
    ],
    stats: { rSquare: "0,533", fStat: "84,6", probF: "0,000" },
    parts: [
      {
        id: "c10-4-a", label: "a", maxPoints: 1.0,
        prompt: "Trong mô hình trên có những loại biến gì? Chỉ rõ loại biến đối với từng biến trong mô hình. (1đ)",
        sampleAnswer: "Biến phụ thuộc: năng suất công nhân, NS;\nBiến độc lập: số giờ đào tạo, DT;\nBiến kiểm soát: thâm niên, TNI; số giờ tăng ca, TC;\nBiến điều tiết: ca làm việc, CA.",
        rubric: [
          { id: "dep", label: "Xác định đúng biến phụ thuộc: năng suất công nhân (NS)", points: 0.2 },
          { id: "indep", label: "Xác định đúng biến độc lập: số giờ đào tạo (DT)", points: 0.2 },
          { id: "ctrl", label: "Xác định đúng biến kiểm soát: thâm niên (TNI) và số giờ tăng ca (TC)", points: 0.4 },
          { id: "mod", label: "Xác định đúng biến điều tiết: ca làm việc (CA) (ghi nhận thêm CA*DT nếu có)", points: 0.2 }
        ]
      },
      {
        id: "c10-4-b", label: "b", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của R-square và Prob (F-stat). (0,5đ)",
        sampleAnswer: "R-square = 0,533 → 53,3% biến động của biến phụ thuộc (năng suất công nhân) được giải thích bởi mô hình hồi quy.\nProb (F-statistic) < 0,01 → mô hình hồi quy phù hợp.",
        rubric: [
          { id: "rsq", label: "Giải thích đúng R-square = 0,533: 53,3% biến động của năng suất công nhân được giải thích bởi mô hình", points: 0.25 },
          { id: "probf", label: "Giải thích đúng Prob (F-stat) = 0,000 < 0,01 → mô hình hồi quy phù hợp", points: 0.25 }
        ]
      },
      {
        id: "c10-4-c", label: "c", maxPoints: 1.0,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với DT, TNI, TC, CA. Biến nào có tác động đến năng suất, biến nào không? (1đ)",
        sampleAnswer: "Số giờ đào tạo có tác động tích cực (cùng chiều) đến năng suất, với mức ý nghĩa là 1% / số giờ đào tạo tăng 1 giờ mỗi tháng, trong điều kiện các yếu tố khác không đổi, thì năng suất ước tính tăng thêm 0,850 sản phẩm mỗi giờ, với mức ý nghĩa là 1%.\nThâm niên có tác động tích cực (cùng chiều) đến năng suất, với mức ý nghĩa là 1% / thâm niên tăng 1 năm, trong điều kiện các yếu tố khác không đổi, thì năng suất ước tính tăng thêm 0,420 sản phẩm mỗi giờ, với mức ý nghĩa là 1%.\nSố giờ tăng ca không có tác động đến năng suất.\nCa ngày có năng suất cao hơn ca đêm, với mức ý nghĩa 5% / ca ngày có năng suất ước tính nhiều hơn ca đêm là 2,300 sản phẩm mỗi giờ, trong điều kiện các yếu tố khác không đổi, với mức ý nghĩa là 5%.",
        rubric: [
          { id: "dt", label: "DT: tích cực/cùng chiều, +0,850 SP/giờ khi tăng 1 giờ đào tạo/tháng (các yếu tố khác không đổi), P=0,001 → mức ý nghĩa 1%", points: 0.25 },
          { id: "tni", label: "TNI: tích cực/cùng chiều, +0,420 SP/giờ khi tăng 1 năm thâm niên (các yếu tố khác không đổi), P=0,009 → mức ý nghĩa 1%", points: 0.25 },
          { id: "tc", label: "TC: P=0,248 > 0,1 → không có tác động có ý nghĩa thống kê đến năng suất", points: 0.25 },
          { id: "ca", label: "CA: biến giả β=-2,300, ca ngày (CA=0) cao hơn ca đêm (CA=1) là 2,300 SP/giờ (các yếu tố khác không đổi), P=0,015 → mức ý nghĩa 5%", points: 0.25 }
        ]
      },
      {
        id: "c10-4-d", label: "d", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với biến CA*DT. (0,5đ)",
        sampleAnswer: "Với ca ngày, tác động của số giờ đào tạo tới năng suất mạnh hơn ca đêm, với mức ý nghĩa 10%.",
        rubric: [
          { id: "sig", label: "Nhận diện CA*DT có hệ số âm (-0,310) và có ý nghĩa thống kê ở mức 10% (P = 0,078 < 0,1)", points: 0.2 },
          { id: "dir", label: "Giải thích đúng chiều: ở ca ngày (CA=0), tác động của số giờ đào tạo tới năng suất mạnh hơn ca đêm (CA=1)", points: 0.3 }
        ]
      }
    ]
  },

  // ===================== ĐỀ 5 =====================
  {
    id: 5,
    title: "Đề 5: Hiệu quả tài chính doanh nghiệp",
    maxPoints: 3.0,
    context: "Nhằm đánh giá tác động của tỷ lệ nợ tới hiệu quả tài chính của doanh nghiệp, nhà nghiên cứu tiến hành thu thập dữ liệu và xây dựng mô hình sau:",
    equation: "ROAi = β1 + β2*NOi + β3*QMi + β4*TDi + β5*SHi + β6*SHi*NOi + ei",
    variables: [
      { symbol: "ROAi", desc: "tỷ suất sinh lời trên tài sản, %" },
      { symbol: "NOi", desc: "tỷ lệ nợ, %" },
      { symbol: "QMi", desc: "tổng tài sản, nghìn tỷ đồng" },
      { symbol: "TDi", desc: "tuổi doanh nghiệp, năm" },
      { symbol: "SHi", desc: "sở hữu nhà nước, bằng 1 (có) và 0 (không)" },
      { symbol: "ei", desc: "sai số" }
    ],
    dependentLabel: "ROA",
    table: [
      { varName: "Hệ số chặn", beta: "8,640", se: "1,320", pValue: "0,000" },
      { varName: "NO", beta: "-0,045", se: "0,012", pValue: "0,000" },
      { varName: "QM", beta: "0,320", se: "0,180", pValue: "0,077" },
      { varName: "TD", beta: "0,008", se: "0,015", pValue: "0,594" },
      { varName: "SH", beta: "-1,150", se: "0,520", pValue: "0,028" },
      { varName: "SH*NO", beta: "0,012", se: "0,010", pValue: "0,231" }
    ],
    stats: { rSquare: "0,297", fStat: "18,9", probF: "0,000" },
    parts: [
      {
        id: "c10-5-a", label: "a", maxPoints: 1.0,
        prompt: "Trong mô hình trên có những loại biến gì? Chỉ rõ loại biến đối với từng biến trong mô hình. (1đ)",
        sampleAnswer: "Biến phụ thuộc: tỷ suất sinh lời trên tài sản, ROA;\nBiến độc lập: tỷ lệ nợ, NO;\nBiến kiểm soát: tổng tài sản, QM; tuổi doanh nghiệp, TD;\nBiến điều tiết: sở hữu nhà nước, SH.",
        rubric: [
          { id: "dep", label: "Xác định đúng biến phụ thuộc: tỷ suất sinh lời trên tài sản (ROA)", points: 0.2 },
          { id: "indep", label: "Xác định đúng biến độc lập: tỷ lệ nợ (NO)", points: 0.2 },
          { id: "ctrl", label: "Xác định đúng biến kiểm soát: tổng tài sản (QM) và tuổi doanh nghiệp (TD)", points: 0.4 },
          { id: "mod", label: "Xác định đúng biến điều tiết: sở hữu nhà nước (SH) (ghi nhận thêm SH*NO nếu có)", points: 0.2 }
        ]
      },
      {
        id: "c10-5-b", label: "b", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của R-square và Prob (F-stat). (0,5đ)",
        sampleAnswer: "R-square = 0,297 → 29,7% biến động của biến phụ thuộc (ROA) được giải thích bởi mô hình hồi quy.\nProb (F-statistic) < 0,01 → mô hình hồi quy phù hợp.",
        rubric: [
          { id: "rsq", label: "Giải thích đúng R-square = 0,297: 29,7% biến động của ROA được giải thích bởi mô hình", points: 0.25 },
          { id: "probf", label: "Giải thích đúng Prob (F-stat) = 0,000 < 0,01 → mô hình hồi quy phù hợp", points: 0.25 }
        ]
      },
      {
        id: "c10-5-c", label: "c", maxPoints: 1.0,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với NO, QM, TD, SH. Biến nào có tác động đến ROA, biến nào không? (1đ)",
        sampleAnswer: "Tỷ lệ nợ có tác động tiêu cực (ngược chiều) đến ROA, với mức ý nghĩa là 1% / tỷ lệ nợ tăng 1 điểm phần trăm, trong điều kiện các yếu tố khác không đổi, thì ROA ước tính giảm 0,045 điểm phần trăm, với mức ý nghĩa là 1%.\nTổng tài sản có tác động tích cực (cùng chiều) đến ROA, với mức ý nghĩa là 10% / tổng tài sản tăng 1 nghìn tỷ đồng, trong điều kiện các yếu tố khác không đổi, thì ROA ước tính tăng thêm 0,320 điểm phần trăm, với mức ý nghĩa là 10%.\nTuổi doanh nghiệp không có tác động đến ROA.\nDoanh nghiệp không có sở hữu nhà nước có ROA cao hơn doanh nghiệp có sở hữu nhà nước, với mức ý nghĩa 5% / doanh nghiệp không có sở hữu nhà nước có ROA ước tính nhiều hơn doanh nghiệp có sở hữu nhà nước là 1,150 điểm phần trăm, trong điều kiện các yếu tố khác không đổi, với mức ý nghĩa là 5%.",
        rubric: [
          { id: "no", label: "NO: tiêu cực/ngược chiều, -0,045 điểm phần trăm khi tăng 1 điểm phần trăm (các yếu tố khác không đổi), P=0,000 → mức ý nghĩa 1%", points: 0.25 },
          { id: "qm", label: "QM: tích cực/cùng chiều, +0,320 điểm phần trăm khi tăng 1 nghìn tỷ đồng (các yếu tố khác không đổi), P=0,077 → mức ý nghĩa 10%", points: 0.25 },
          { id: "td", label: "TD: P=0,594 > 0,1 → không có tác động có ý nghĩa thống kê đến ROA", points: 0.25 },
          { id: "sh", label: "SH: biến giả β=-1,150, không có SHNN (SH=0) cao hơn có SHNN (SH=1) là 1,150 điểm phần trăm (các yếu tố khác không đổi), P=0,028 → mức ý nghĩa 5%", points: 0.25 }
        ]
      },
      {
        id: "c10-5-d", label: "d", maxPoints: 0.5,
        prompt: "Giải thích ý nghĩa của hệ số hồi quy gắn với biến SH*NO. (0,5đ)",
        sampleAnswer: "Sở hữu nhà nước không điều tiết tác động của tỷ lệ nợ tới ROA, do hệ số của SH*NO không có ý nghĩa thống kê (P-value = 0,231 > 0,1).",
        rubric: [
          { id: "pval", label: "Chỉ ra căn cứ P-value = 0,231 > 0,1 → hệ số SH*NO không có ý nghĩa thống kê", points: 0.25 },
          { id: "concl", label: "Kết luận đúng: sở hữu nhà nước (SH) KHÔNG điều tiết tác động của tỷ lệ nợ tới ROA", points: 0.25 }
        ]
      }
    ]
  }
];
