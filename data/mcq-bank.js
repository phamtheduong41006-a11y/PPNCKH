/**
 * Ngân hàng 100 câu trắc nghiệm PPNCKH (5 bộ đề × 20 câu)
 * Trích xuất nguyên văn từ File Đề (trang 8–20) và File KEY (trang 7).
 */
window.PPR = window.PPR || {};

window.PPR.MCQ_SETS = [
  { id: 1, title: "Đề 1", subtitle: "Vùng kiến thức trọng tâm (Phần A)", note: "" },
  { id: 2, title: "Đề 2", subtitle: "Vùng kiến thức trọng tâm (Phần A)", note: "" },
  { id: 3, title: "Đề 3", subtitle: "Vùng kiến thức trọng tâm (Phần A)", note: "" },
  { id: 4, title: "Đề 4", subtitle: "Vùng kiến thức trọng tâm (Phần A)", note: "" },
  { id: 5, title: "Đề 5", subtitle: "Kiến thức chưa được hỏi", note: "Đề 5 lấy từ phần kiến thức chưa được hỏi trong các đề mẫu." }
];

window.PPR.MCQ_BANK = [
  // ===================== ĐỀ 1 =====================
  {
    id: "mcq-1-1", setId: 1, num: 1,
    question: "Đâu là một yêu cầu đối với câu hỏi nghiên cứu?",
    options: {
      A: "Trả lời được ngay bằng “có” dựa trên kinh nghiệm",
      B: "Hướng tới việc phát hiện hoặc kiểm chứng quy luật",
      C: "Bao gồm luôn giải pháp mà người nghiên cứu đề xuất",
      D: "Bao quát mọi khía cạnh của lĩnh vực"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-1-2", setId: 1, num: 2,
    question: "Mệnh đề nào là câu hỏi nghiên cứu?",
    options: {
      A: "Làm thế nào để tăng lòng trung thành của khách hàng?",
      B: "Ngân hàng có nên đầu tư thêm vào ứng dụng di động?",
      C: "Chất lượng ứng dụng di động có ảnh hưởng đến lòng trung thành không?",
      D: "Cần làm gì để cải thiện chất lượng ứng dụng di động?"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-1-3", setId: 1, num: 3,
    question: "Cho vấn đề “sinh viên chi tiêu quá mức”. Câu nào đạt yêu cầu câu hỏi nghiên cứu nhất?",
    options: {
      A: "Sinh viên có nên lập kế hoạch chi tiêu không?",
      B: "Làm sao để sinh viên bớt tiêu tiền?",
      C: "Nhà trường có cần dạy quản lý tài chính không?",
      D: "Hiểu biết tài chính tác động thế nào đến hành vi chi tiêu của sinh viên?"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-1-4", setId: 1, num: 4,
    question: "Trong nghiên cứu tác động của thương mại điện tử đến doanh thu doanh nghiệp bán lẻ thì",
    options: {
      A: "Thương mại điện tử là biến độc lập, doanh thu là biến phụ thuộc",
      B: "Thương mại là biến độc lập, điện tử và doanh thu là biến phụ thuộc",
      C: "Doanh thu là biến độc lập, thương mại điện tử là biến phụ thuộc",
      D: "Thương mại điện tử là biến độc lập, doanh thu là biến kiểm soát"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-1-5", setId: 1, num: 5,
    question: "Mô hình sau chứa đựng dạng quan hệ nào (chọn đáp án chính xác nhất)?",
    diagramId: "d1-q5",
    diagramCaption: "Mô hình gốc: Chất lượng dịch vụ / Giá cả cảm nhận → Sự hài lòng; Hình ảnh thương hiệu / Độ an toàn → Niềm tin; Sự hài lòng & Niềm tin → Lòng trung thành → Truyền miệng; Thu nhập tác động vào mũi tên Sự hài lòng → Lòng trung thành; Độ tuổi tác động vào mũi tên Niềm tin → Lòng trung thành.",
    options: {
      A: "Nhân quả, điều tiết",
      B: "Nhân quả, trung gian, điều tiết",
      C: "Tương quan, trung gian",
      D: "Trung gian, tương quan, điều tiết"
    },
    answer: "B", explanation: "có chuỗi trung gian và biến điều tiết"
  },
  {
    id: "mcq-1-6", setId: 1, num: 6,
    question: "Phát biểu đúng khi phân biệt biến điều tiết và biến trung gian là",
    options: {
      A: "Cả hai đều bắt buộc chịu tác động của biến độc lập",
      B: "Biến điều tiết nằm giữa chuỗi nhân quả, biến trung gian thì không",
      C: "Biến trung gian có liên hệ với cả biến tác động và hệ quả; biến điều tiết không nhất thiết",
      D: "Biến điều tiết chỉ là biến phân loại, biến trung gian chỉ là biến liên tục"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-1-7", setId: 1, num: 7,
    question: "Khoảng trống nghiên cứu thường được đặt ở phần nào?",
    options: {
      A: "Phương pháp nghiên cứu",
      B: "Kết quả nghiên cứu",
      C: "Kết luận và hàm ý",
      D: "Tổng quan nghiên cứu"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-1-8", setId: 1, num: 8,
    question: "Nhận định nào KHÔNG phải quan niệm sai về tổng quan nghiên cứu?",
    options: {
      A: "Tổng quan là đánh giá, so sánh để làm rõ điều đã biết và chưa biết",
      B: "Tổng quan là liệt kê công trình kèm kết quả",
      C: "Tổng quan càng nhiều tài liệu thì chắc chắn càng tốt",
      D: "Tổng quan tách biệt với các phần khác của bài"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-1-9", setId: 1, num: 9,
    question: "Vai trò nào KHÔNG thuộc về tổng quan nghiên cứu?",
    options: {
      A: "Đánh giá tính mới của đề tài",
      B: "Chọn lọc lý thuyết liên quan",
      C: "Thay thế việc thu thập dữ liệu để kiểm định giả thuyết",
      D: "Cung cấp thông tin xây dựng khung phân tích"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-1-10", setId: 1, num: 10,
    question: "Không cần trích dẫn trong trường hợp nào?",
    options: {
      A: "Bảng số liệu lấy từ tổ chức quốc tế rồi vẽ lại thành biểu đồ",
      B: "Kết luận rút ra từ lập luận riêng của tác giả",
      C: "Nhận định của chuyên gia đã được diễn đạt lại",
      D: "Kết quả trong bài báo tác giả đã công bố trước đó"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-1-11", setId: 1, num: 11,
    question: "Xếp theo Alphabet, không tách nhóm: (1) Lê Minh Quân (2011); (2) Wilson và Park (2008); (3) Harris và Cole (2019); (4) Wilson và Moore (2015); (5) Harris và Cole (2013); (6) Adams et al. (2010)",
    options: {
      A: "6, 3, 5, 1, 4, 2",
      B: "6, 5, 3, 4, 2, 1",
      C: "6, 5, 3, 1, 4, 2",
      D: "6, 1, 5, 3, 2, 4"
    },
    answer: "C", explanation: "Lê Minh Quân xếp ở Q"
  },
  {
    id: "mcq-1-12", setId: 1, num: 12,
    question: "Dữ liệu sơ cấp là dữ liệu",
    options: {
      A: "Được người khác thu thập, người dùng chỉ xử lý lại",
      B: "Được người dùng thu thập, phục vụ mục đích nghiên cứu riêng của họ",
      C: "Được công bố đầu tiên bởi cơ quan thống kê",
      D: "Được thu thập trực tiếp nhưng cho cộng đồng sử dụng chung"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-1-13", setId: 1, num: 13,
    question: "Nhược điểm của dữ liệu thứ cấp là",
    options: {
      A: "Tốn thời gian và chi phí hơn dữ liệu sơ cấp",
      B: "Khó so sánh với các nghiên cứu khác",
      C: "Người nghiên cứu phải tự thiết kế công cụ đo",
      D: "Có thể không cập nhật và không khớp mục tiêu nghiên cứu"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-1-14", setId: 1, num: 14,
    question: "“Hãy cho biết hai lý do khiến anh/chị ngừng dùng ví điện tử?” thuộc dạng",
    options: {
      A: "Câu hỏi mở",
      B: "Câu hỏi đóng dạng lựa chọn",
      C: "Câu hỏi xếp hạng",
      D: "Câu hỏi định lượng"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-1-15", setId: 1, num: 15,
    question: "Nguyên tắc “giá trị” (validity) trong thiết kế bảng hỏi nghĩa là",
    options: {
      A: "Thước đo được diễn giải thống nhất theo bối cảnh",
      B: "Thước đo không bị hiểu quá hoặc dưới mức thực tế",
      C: "Thước đo, định nghĩa sử dụng trong nghiên cứu phải đúng",
      D: "Thước đo phân biệt được các đối tượng khác nhau"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-1-16", setId: 1, num: 16,
    question: "Đâu KHÔNG phải dạng câu hỏi đóng?",
    options: {
      A: "Lựa chọn",
      B: "Trả lời tự do",
      C: "Chấm điểm",
      D: "Định lượng"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-1-17", setId: 1, num: 17,
    question: "Quy mô và thời lượng phù hợp của một cuộc phỏng vấn nhóm trọng tâm là",
    options: {
      A: "4–6 người; 2–3 tiếng",
      B: "8–10 người; 1–2 tiếng",
      C: "6–8 người; 2–3 tiếng",
      D: "6–8 người; 1–2 tiếng"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-1-18", setId: 1, num: 18,
    question: "Chia sinh viên theo năm học rồi chọn ngẫu nhiên trong từng năm là chọn mẫu",
    options: {
      A: "Phân tầng",
      B: "Hạn ngạch",
      C: "Hệ thống",
      D: "Cụm"
    },
    answer: "A", explanation: "có chọn ngẫu nhiên trong tầng"
  },
  {
    id: "mcq-1-19", setId: 1, num: 19,
    question: "Đại lượng bằng căn bậc hai của phương sai, đo mức lệch quanh trung bình, là",
    options: {
      A: "Hệ số biến thiên",
      B: "Khoảng phân tán",
      C: "Độ lệch chuẩn",
      D: "Trung vị"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-1-20", setId: 1, num: 20,
    question: "Khi Mean < Median < Mode, phân phối có dạng",
    options: {
      A: "Lệch phải",
      B: "Lệch trái",
      C: "Đối xứng",
      D: "Chưa đủ thông tin để kết luận"
    },
    answer: "B", explanation: null
  },

  // ===================== ĐỀ 2 =====================
  {
    id: "mcq-2-1", setId: 2, num: 1,
    question: "Mệnh đề nào là câu hỏi nghiên cứu?",
    options: {
      A: "Kinh tế số là gì?",
      B: "Có nên ưu tiên phát triển kinh tế số?",
      C: "Làm thế nào để phát triển kinh tế số tại địa phương?",
      D: "Có tồn tại mối quan hệ giữa kinh tế số và năng suất lao động không?"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-2-2", setId: 2, num: 2,
    question: "Câu “Có nên tăng học phí để nâng chất lượng đào tạo?” chưa phù hợp làm câu hỏi nghiên cứu chủ yếu vì",
    options: {
      A: "Hỏi về khuyến nghị hành động, không hướng tới quy luật",
      B: "Chỉ có một biến là biến định tính",
      C: "Không thể trả lời bằng “có” hoặc “không”",
      D: "Chủ đề giáo dục không nghiên cứu định lượng được"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-2-3", setId: 2, num: 3,
    question: "Câu hỏi nghiên cứu nào tương ứng với mục tiêu “Đo lường ảnh hưởng của lãi suất đến tiết kiệm hộ gia đình”?",
    options: {
      A: "Hộ gia đình nên gửi tiết kiệm ở đâu?",
      B: "Lãi suất ảnh hưởng ở mức nào đến tiết kiệm của hộ gia đình?",
      C: "Ngân hàng làm gì để huy động thêm tiết kiệm?",
      D: "Có nên tăng lãi suất huy động không?"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-2-4", setId: 2, num: 4,
    question: "Trong nghiên cứu các nhân tố ảnh hưởng đến sự hài lòng trong công việc của nhân viên thì",
    options: {
      A: "Sự hài lòng là biến độc lập, lương là biến phụ thuộc",
      B: "Sự hài lòng là biến kiểm soát, lương là biến độc lập",
      C: "Sự hài lòng là biến phụ thuộc, các nhân tố như lương là biến độc lập",
      D: "Sự hài lòng là biến điều tiết, lương là biến phụ thuộc"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-2-5", setId: 2, num: 5,
    question: "Mô hình sau chứa đựng dạng quan hệ nào (chọn đáp án chính xác nhất)?",
    diagramId: "d2-q5",
    diagramCaption: "Mô hình gốc: Thương hiệu → Niềm tin → Ý định mua.",
    options: {
      A: "Nhân quả, trung gian",
      B: "Nhân quả, điều tiết",
      C: "Tương quan, điều tiết",
      D: "Nhân quả, trung gian, điều tiết"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-2-6", setId: 2, num: 6,
    question: "Đâu là điều kiện “quan hệ không giả tạo” của quan hệ nhân quả X → Y?",
    options: {
      A: "X xảy ra trước Y",
      B: "Y thay đổi cùng sự thay đổi của X",
      C: "Quan hệ được giải thích hợp lý bằng lý thuyết",
      D: "Không có yếu tố khác nào làm quan hệ X–Y biến mất"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-2-7", setId: 2, num: 7,
    question: "Nội dung phân tích, đánh giá các nghiên cứu đã có thường đặt ở",
    options: {
      A: "Phương pháp nghiên cứu",
      B: "Tổng quan nghiên cứu",
      C: "Kết quả nghiên cứu",
      D: "Kết luận"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-2-8", setId: 2, num: 8,
    question: "Việc giới thiệu lý thuyết nền và phân tích liên hệ với vấn đề nghiên cứu được thực hiện ở",
    options: {
      A: "Đặt vấn đề, nếu gộp chung tổng quan vào phần này",
      B: "Tổng quan nghiên cứu",
      C: "Cả A và B",
      D: "Kết luận và hàm ý"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-2-9", setId: 2, num: 9,
    question: "“Tổng quan nghiên cứu là tóm tắt lần lượt từng công trình đi trước” là",
    options: {
      A: "Định nghĩa đầy đủ về tổng quan",
      B: "Yêu cầu khi viết tổng quan",
      C: "Hướng dẫn khi viết tổng quan",
      D: "Quan niệm sai về tổng quan"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-2-10", setId: 2, num: 10,
    question: "Trường hợp nào KHÔNG bắt buộc trích dẫn?",
    options: {
      A: "Kiến thức phổ biến ai cũng biết",
      B: "Hình ảnh tải từ Internet",
      C: "Số liệu từ tổ chức phi chính phủ",
      D: "Ý của tác giả khác đã viết lại bằng lời mình"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-2-11", setId: 2, num: 11,
    question: "Bài viết bằng tiếng Anh trích tài liệu tiếng Việt của Trần Đức Long và Lê Mai Chi (2020). Cách ghi phù hợp là",
    options: {
      A: "(Long & Chi, 2020)",
      B: "(Tran & Le, 2020)",
      C: "(Long, T.D. & Chi, L.M., 2020)",
      D: "(Duc Long Tran, Mai Chi Le)"
    },
    answer: "B", explanation: "ghi theo họ"
  },
  {
    id: "mcq-2-12", setId: 2, num: 12,
    question: "Xếp theo Alphabet, không tách nhóm: (1) Trần Thu Hà; (2) Nguyễn Văn Bảo; (3) Miller (2017); (4) Đỗ Quang Khải; (5) Clark (2020)",
    options: {
      A: "5, 3, 4, 2, 1",
      B: "2, 5, 4, 1, 3",
      C: "5, 2, 1, 3, 4",
      D: "2, 5, 1, 4, 3"
    },
    answer: "D", explanation: "Bảo, Clark, Hà, Khải, Miller"
  },
  {
    id: "mcq-2-13", setId: 2, num: 13,
    question: "Dữ liệu nào đối với nhóm nghiên cứu là dữ liệu thứ cấp?",
    options: {
      A: "Bản ghi phỏng vấn do nhóm thực hiện",
      B: "Phiếu khảo sát nhóm phát tại trường",
      C: "Bộ khảo sát mức sống do cơ quan thống kê thu thập, nhóm tải về",
      D: "Ghi chép quan sát của nhóm tại siêu thị"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-2-14", setId: 2, num: 14,
    question: "Ưu điểm của dữ liệu sơ cấp là",
    options: {
      A: "Cập nhật, điều chỉnh được theo mục tiêu nghiên cứu",
      B: "Cập nhật, thu thập nhanh",
      C: "Phù hợp mục tiêu, chi phí thấp",
      D: "Cập nhật, sẵn có dễ so sánh"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-2-15", setId: 2, num: 15,
    question: "Nguyên tắc “tin cậy” (reliability) nghĩa là thước đo, khái niệm",
    options: {
      A: "Phải đúng với điều cần đo",
      B: "Không bị diễn giải quá hoặc dưới mức",
      C: "Phân biệt được người có đánh giá khác nhau",
      D: "Thống nhất hoặc được diễn giải phù hợp bối cảnh"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-2-16", setId: 2, num: 16,
    question: "“Anh/chị hài lòng ở mức nào: rất không hài lòng → rất hài lòng (1–5)?” là câu hỏi",
    options: {
      A: "Mở",
      B: "Đóng dạng chấm điểm",
      C: "Đóng dạng xếp hạng",
      D: "Nhị phân"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-2-17", setId: 2, num: 17,
    question: "Đâu là nhược điểm của phỏng vấn nhóm trọng tâm?",
    options: {
      A: "Không đánh giá được mức độ đồng thuận",
      B: "Tốn kém hơn phỏng vấn riêng từng người",
      C: "Quan điểm thiểu số có thể ngại được chia sẻ",
      D: "Không thể dùng để thử nghiệm xây dựng bảng hỏi"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-2-18", setId: 2, num: 18,
    question: "Người trả lời giới thiệu người quen để phỏng vấn tiếp là chọn mẫu",
    options: {
      A: "Có chủ đích",
      B: "Thuận tiện",
      C: "Tình nguyện",
      D: "Quả bóng tuyết"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-2-19", setId: 2, num: 19,
    question: "Giá trị đứng giữa dãy số đã sắp xếp theo thứ tự là",
    options: {
      A: "Trung bình",
      B: "Mode",
      C: "Trung vị",
      D: "Độ lệch chuẩn"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-2-20", setId: 2, num: 20,
    question: "Dữ liệu có Mean > Median > Mode. Nhận định đúng là",
    options: {
      A: "Lệch phải, đuôi kéo về phía giá trị lớn",
      B: "Lệch trái, đuôi kéo về phía giá trị nhỏ",
      C: "Lệch phải, đuôi kéo về phía giá trị nhỏ",
      D: "Đối xứng"
    },
    answer: "A", explanation: null
  },

  // ===================== ĐỀ 3 =====================
  {
    id: "mcq-3-1", setId: 3, num: 1,
    question: "Yêu cầu nào giúp phân biệt câu hỏi nghiên cứu với câu hỏi quản trị?",
    options: {
      A: "Phải dài và nhiều thuật ngữ",
      B: "Hướng tới quy luật có thể kiểm chứng, không chỉ hỏi cách làm",
      C: "Phải bắt đầu bằng “Làm thế nào”",
      D: "Phải đề cập một doanh nghiệp cụ thể"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-3-2", setId: 3, num: 2,
    question: "Mệnh đề nào KHÔNG phải câu hỏi nghiên cứu?",
    options: {
      A: "Áp lực công việc có làm tăng ý định nghỉ việc không?",
      B: "Thu nhập tác động thế nào đến chi tiêu du lịch?",
      C: "Doanh nghiệp nên làm gì để giữ chân nhân viên?",
      D: "Có mối quan hệ giữa văn hóa tổ chức và sự gắn kết không?"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-3-3", setId: 3, num: 3,
    question: "Với đề tài “Trách nhiệm xã hội và ý định nghỉ việc của người lao động”, câu hỏi phù hợp là",
    options: {
      A: "Trách nhiệm xã hội có ảnh hưởng tiêu cực đến ý định nghỉ việc không?",
      B: "Có nên bắt buộc doanh nghiệp làm trách nhiệm xã hội?",
      C: "Làm thế nào để người lao động không nghỉ việc?",
      D: "Trách nhiệm xã hội của doanh nghiệp được hiểu là gì?"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-3-4", setId: 3, num: 4,
    question: "Trong nghiên cứu các yếu tố ảnh hưởng đến ý định khởi nghiệp của sinh viên, ý định khởi nghiệp được đo qua nhiều câu hỏi quan sát. Phát biểu đúng là",
    options: {
      A: "Ý định khởi nghiệp là biến độc lập tiềm ẩn",
      B: "Ý định khởi nghiệp là biến phụ thuộc tiềm ẩn",
      C: "Ý định khởi nghiệp là biến kiểm soát quan sát trực tiếp",
      D: "Mỗi câu hỏi là một biến điều tiết"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-3-5", setId: 3, num: 5,
    question: "Trong mô hình sau, vai trò của Nhận biết và Thu nhập lần lượt là",
    diagramId: "d3-q5",
    diagramCaption: "Mô hình gốc: Quảng cáo / Khuyến mãi → Nhận biết; Truyền miệng / Người ảnh hưởng → Thái độ; Nhận biết & Thái độ → Ý định mua → Hành vi mua; Thu nhập tác động vào mũi tên Nhận biết → Ý định mua; Giới tính tác động vào mũi tên Thái độ → Ý định mua.",
    options: {
      A: "Điều tiết; trung gian",
      B: "Trung gian; kiểm soát",
      C: "Độc lập; điều tiết",
      D: "Trung gian; điều tiết"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-3-6", setId: 3, num: 6,
    question: "Quan hệ giữa X và Y được đo bằng hệ số tương quan cao. Kết luận đúng nhất là",
    options: {
      A: "X chắc chắn là nguyên nhân của Y",
      B: "Y chắc chắn là nguyên nhân của X",
      C: "Có liên hệ tuyến tính nhưng chưa đủ để kết luận nhân quả",
      D: "X là biến trung gian của Y"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-3-7", setId: 3, num: 7,
    question: "Sau khi nêu hạn chế của các nghiên cứu trước, tác giả thường trình bày tiếp",
    options: {
      A: "Khoảng trống nghiên cứu",
      B: "Bảng kết quả",
      C: "Kiến nghị chính sách",
      D: "Phụ lục bảng hỏi"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-3-8", setId: 3, num: 8,
    question: "Phần tổng quan nghiên cứu KHÔNG nhằm",
    options: {
      A: "Phân loại các trường phái",
      B: "So sánh phương pháp của các nghiên cứu trước",
      C: "Chỉ ra khoảng trống",
      D: "Báo cáo kết quả từ dữ liệu của chính đề tài"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-3-9", setId: 3, num: 9,
    question: "Đoạn nào thể hiện tổng quan đúng cách nhất?",
    options: {
      A: "A (2018) nghiên cứu X. B (2019) nghiên cứu X. C (2020) nghiên cứu X.",
      B: "A (2018) thấy tác động dương, trái với B (2019); khác biệt có thể do bối cảnh mẫu.",
      C: "Nhiều người đã nghiên cứu X và đều rất hay.",
      D: "Tôi đã đọc 50 bài nên đề tài chắc chắn mới."
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-3-10", setId: 3, num: 10,
    question: "Trường hợp nào PHẢI trích dẫn?",
    options: {
      A: "Nhận xét của tác giả về dữ liệu tự thu",
      B: "Đề xuất của riêng tác giả",
      C: "Sơ đồ lấy từ sách rồi vẽ lại",
      D: "Phép cộng cơ bản"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-3-11", setId: 3, num: 11,
    question: "Xếp theo Alphabet, không tách nhóm: (1) Tanaka (2014); (2) Phạm Hải Yến (2019); (3) Brown và Lee (2018); (4) Brown và Kim (2021); (5) Vũ Đức Anh (2012)",
    options: {
      A: "3, 4, 2, 1, 5",
      B: "5, 3, 4, 1, 2",
      C: "4, 3, 2, 1, 5",
      D: "5, 4, 3, 1, 2"
    },
    answer: "D", explanation: "Anh, Brown & Kim, Brown & Lee, Tanaka, Yến"
  },
  {
    id: "mcq-3-12", setId: 3, num: 12,
    question: "Phát biểu đúng về dữ liệu thứ cấp là",
    options: {
      A: "Luôn là dữ liệu định lượng",
      B: "Có thể là định lượng hoặc định tính",
      C: "Do người dùng tự phỏng vấn mà có",
      D: "Luôn thu thập riêng cho đề tài đang làm"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-3-13", setId: 3, num: 13,
    question: "Đề tài nào cần dữ liệu sơ cấp nhất?",
    options: {
      A: "Cảm nhận của sinh viên trường về ứng dụng đăng ký học mới",
      B: "Tăng trưởng GDP và xuất khẩu giai đoạn 2000–2022",
      C: "Cấu trúc vốn của doanh nghiệp niêm yết",
      D: "Biến động giá dầu và lạm phát"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-3-14", setId: 3, num: 14,
    question: "“Sắp xếp 4 tiêu chí chọn ngân hàng theo mức độ quan trọng” là",
    options: {
      A: "Câu hỏi mở",
      B: "Câu hỏi chấm điểm",
      C: "Câu hỏi xếp hạng",
      D: "Câu hỏi nhị phân"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-3-15", setId: 3, num: 15,
    question: "Bảng hỏi không giúp tách được nhóm hiểu biết nhiều và nhóm hiểu biết ít về khái niệm. Nguyên tắc bị vi phạm là",
    options: {
      A: "Phân biệt",
      B: "Tin cậy",
      C: "Giá trị",
      D: "Không chệch"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-3-16", setId: 3, num: 16,
    question: "Câu “Anh/chị có đồng ý rằng dịch vụ tuyệt vời của chúng tôi đáng dùng lại?” mắc lỗi chủ yếu là",
    options: {
      A: "Câu phủ định kép",
      B: "Câu dẫn dắt, thiên lệch",
      C: "Câu hỏi mở quá rộng",
      D: "Thiếu đơn vị đo"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-3-17", setId: 3, num: 17,
    question: "Trong thảo luận nhóm trọng tâm, cách làm đúng là",
    options: {
      A: "Mời 15–20 người rất khác nhau",
      B: "Người điều hành nêu trước ý kiến của mình",
      C: "Chỉ để người nói nhiều phát biểu",
      D: "6–8 người tương đối đồng nhất, ai cũng có cơ hội nêu ý kiến"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-3-18", setId: 3, num: 18,
    question: "Danh sách 1.000 người, chọn ngẫu nhiên điểm đầu rồi cứ cách 10 người lấy 1 người. Đây là chọn mẫu",
    options: {
      A: "Ngẫu nhiên đơn giản",
      B: "Phân tầng",
      C: "Hệ thống",
      D: "Hạn ngạch"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-3-19", setId: 3, num: 19,
    question: "Hai lớp có điểm trung bình bằng nhau, lớp A có độ lệch chuẩn lớn hơn. Kết luận đúng là",
    options: {
      A: "Lớp A học giỏi hơn",
      B: "Điểm lớp A phân tán quanh trung bình nhiều hơn",
      C: "Trung vị lớp A chắc chắn lớn hơn",
      D: "Lớp A đông hơn"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-3-20", setId: 3, num: 20,
    question: "Dãy 4, 6, 7, 8, 8, 9 có đặc điểm",
    options: {
      A: "Mode < Median, gợi ý lệch phải",
      B: "Ba giá trị bằng nhau, đối xứng",
      C: "Mean > Median, gợi ý lệch phải",
      D: "Mean < Median < Mode, gợi ý lệch trái"
    },
    answer: "D", explanation: "Mean = 7; Median = 7,5; Mode = 8"
  },

  // ===================== ĐỀ 4 =====================
  {
    id: "mcq-4-1", setId: 4, num: 1,
    question: "Mệnh đề nào là câu hỏi nghiên cứu?",
    options: {
      A: "Chuyển đổi số có tác động đến chất lượng thông tin kế toán không?",
      B: "Doanh nghiệp có nên chuyển đổi số ngay?",
      C: "Làm cách nào để chuyển đổi số thành công?",
      D: "Chuyển đổi số là gì?"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-4-2", setId: 4, num: 2,
    question: "Đâu là câu hỏi nghiên cứu về quan hệ phi tuyến?",
    options: {
      A: "Ngân hàng nên tăng thu nhập ngoài lãi bằng cách nào?",
      B: "Thu nhập ngoài lãi gồm những khoản nào?",
      C: "Thu nhập ngoài lãi có quan hệ phi tuyến với tỷ lệ thu nhập lãi thuần không?",
      D: "Có nên hạn chế thu nhập ngoài lãi không?"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-4-3", setId: 4, num: 3,
    question: "Điểm yếu của câu hỏi “Làm thế nào để nâng cao tinh thần trách nhiệm của nhân viên?” khi dùng làm câu hỏi nghiên cứu là",
    options: {
      A: "Có quá nhiều biến được định nghĩa rõ",
      B: "Hỏi giải pháp, chưa nêu quan hệ nào cần kiểm chứng",
      C: "Không liên quan đến quản trị",
      D: "Trả lời được bằng dữ liệu thứ cấp"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-4-4", setId: 4, num: 4,
    question: "Trong nghiên cứu tác động của công nghệ tài chính đến tài chính toàn diện, có đưa thêm GDP bình quân đầu người để giữ ảnh hưởng của nó không đổi thì",
    options: {
      A: "GDP bình quân là biến phụ thuộc",
      B: "Tài chính toàn diện là biến độc lập",
      C: "Công nghệ tài chính là biến kiểm soát",
      D: "GDP bình quân là biến kiểm soát"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-4-5", setId: 4, num: 5,
    question: "Mô hình sau chứa đựng dạng quan hệ nào (chọn đáp án chính xác nhất)?",
    diagramId: "d4-q5",
    diagramCaption: "Mô hình gốc: Thái độ ↔ Chuẩn chủ quan → Niềm tin; Kiến thức ↔ Kinh nghiệm → Kiểm soát hành vi; Niềm tin & Kiểm soát hành vi → Ý định → Hành vi.",
    options: {
      A: "Nhân quả, điều tiết",
      B: "Tương quan, điều tiết",
      C: "Nhân quả, tương quan, trung gian",
      D: "Nhân quả, tương quan, điều tiết"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-4-6", setId: 4, num: 6,
    question: "Loại hình doanh nghiệp (nhà nước, tư nhân, FDI) làm thay đổi tác động của quản trị đến hiệu quả. Loại hình là",
    options: {
      A: "Biến điều tiết dạng phân loại",
      B: "Biến trung gian dạng phân loại",
      C: "Biến phụ thuộc dạng liên tục",
      D: "Biến tiềm ẩn độc lập"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-4-7", setId: 4, num: 7,
    question: "Tổng quan nghiên cứu giúp tránh “phát minh lại bánh xe” nghĩa là",
    options: {
      A: "Tránh nghiên cứu về giao thông",
      B: "Tránh lặp lại điều đã được giải quyết, gây lãng phí nguồn lực",
      C: "Tránh đọc tài liệu cũ",
      D: "Tránh trích dẫn nhiều"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-4-8", setId: 4, num: 8,
    question: "Khoảng trống nào chưa thuyết phục?",
    options: {
      A: "Chưa nghiên cứu nào xét bối cảnh mới này",
      B: "Các kết quả trước còn mâu thuẫn",
      C: "Phương pháp cũ có hạn chế rõ ràng",
      D: "Tôi chưa tự làm đề tài này bao giờ"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-4-9", setId: 4, num: 9,
    question: "Trong cấu trúc tổng quan, sau mở bài và lý thuyết nền tảng là",
    options: {
      A: "Phân loại các nghiên cứu trước, rồi chỉ ra hạn chế và khoảng trống",
      B: "Kết luận, rồi phương pháp",
      C: "Kết quả hồi quy, rồi hàm ý",
      D: "Danh mục tài liệu, rồi phụ lục"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-4-10", setId: 4, num: 10,
    question: "Không cần trích dẫn khi",
    options: {
      A: "Dùng số liệu của Tổng cục Thống kê",
      B: "Tóm tắt kết quả của một luận án",
      C: "Trình bày nhận định do chính mình suy luận, chưa công bố ở đâu",
      D: "Dùng lại đồ thị trong bài đã công bố của mình"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-4-11", setId: 4, num: 11,
    question: "Xếp theo Alphabet, không tách nhóm: (1) Garcia (2022); (2) Hoàng Thị Lan (2010); (3) Garcia (2015); (4) Garcia và Evans (2012); (5) Đinh Công Minh (2018)",
    options: {
      A: "5, 3, 1, 4, 2",
      B: "3, 1, 4, 2, 5",
      C: "5, 4, 3, 1, 2",
      D: "3, 4, 1, 5, 2"
    },
    answer: "B", explanation: "Garcia một tác giả trước, rồi đến Lan, Minh"
  },
  {
    id: "mcq-4-12", setId: 4, num: 12,
    question: "“Dữ liệu không được thu thập trực tiếp bởi người dùng hoặc thu thập không dành riêng cho họ” là định nghĩa của",
    options: {
      A: "Dữ liệu sơ cấp",
      B: "Dữ liệu định tính",
      C: "Dữ liệu bảng",
      D: "Dữ liệu thứ cấp"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-4-13", setId: 4, num: 13,
    question: "So với dữ liệu thứ cấp, dữ liệu sơ cấp thường",
    options: {
      A: "Sát mục tiêu hơn nhưng tốn thời gian, chi phí hơn",
      B: "Rẻ hơn nhưng kém cập nhật hơn",
      C: "Dễ so sánh hơn nhưng kém phù hợp hơn",
      D: "Sẵn có hơn nhưng khó điều chỉnh hơn"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-4-14", setId: 4, num: 14,
    question: "“Bạn đã từng mua hàng qua livestream chưa? Đã từng / Chưa bao giờ” thuộc dạng",
    options: {
      A: "Câu hỏi mở",
      B: "Câu hỏi đóng nhị phân",
      C: "Câu hỏi đóng chấm điểm",
      D: "Câu hỏi đóng xếp hạng"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-4-15", setId: 4, num: 15,
    question: "Nguyên tắc “không chệch” nghĩa là",
    options: {
      A: "Thước đo phải đúng với định nghĩa",
      B: "Thước đo thống nhất theo bối cảnh",
      C: "Thước đo không bị diễn giải quá mức hoặc dưới mức thực tế",
      D: "Thước đo phân biệt được các đối tượng"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-4-16", setId: 4, num: 16,
    question: "Câu hỏi mở thường hữu ích nhất khi",
    options: {
      A: "Cần thăm dò ý kiến đa dạng để sau đó xây câu hỏi đóng",
      B: "Cần mã hóa thật nhanh mẫu rất lớn",
      C: "Đáp án đã biết đầy đủ",
      D: "Chỉ cần trả lời có hoặc không"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-4-17", setId: 4, num: 17,
    question: "Phỏng vấn nhóm trọng tâm đặc biệt phù hợp để",
    options: {
      A: "Suy rộng tỷ lệ cho cả tổng thể",
      B: "Thu thập chuỗi số liệu nhiều năm",
      C: "Giữ bí mật tuyệt đối thông tin cá nhân",
      D: "Tìm hiểu cảm nhận, ý kiến và mức độ đồng thuận của một nhóm"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-4-18", setId: 4, num: 18,
    question: "Phương pháp nào là chọn mẫu xác suất?",
    options: {
      A: "Quả bóng tuyết",
      B: "Phân tầng ngẫu nhiên",
      C: "Thuận tiện",
      D: "Có chủ đích"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-4-19", setId: 4, num: 19,
    question: "Một vài mức lương cực cao xuất hiện trong mẫu. Thước đo xu thế trung tâm bị ảnh hưởng mạnh nhất là",
    options: {
      A: "Trung bình",
      B: "Trung vị",
      C: "Mode",
      D: "Cả ba như nhau"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-4-20", setId: 4, num: 20,
    question: "Phân phối đối xứng, một đỉnh thường có",
    options: {
      A: "Mean > Median > Mode",
      B: "Mean < Median < Mode",
      C: "Mean ≈ Median ≈ Mode",
      D: "Mean = 0, Mode = 1"
    },
    answer: "C", explanation: null
  },

  // ===================== ĐỀ 5 =====================
  {
    id: "mcq-5-1", setId: 5, num: 1,
    question: "Nghiên cứu khoa học là quá trình",
    options: {
      A: "Thu thập ý kiến cá nhân",
      B: "Quan sát hiện tượng có hệ thống để phát hiện tri thức mới",
      C: "Chép lại tri thức đã có",
      D: "Đưa ra dự đoán không cần dữ liệu"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-5-2", setId: 5, num: 2,
    question: "Nghiên cứu định lượng thường",
    options: {
      A: "Kiểm định lý thuyết theo suy diễn, mẫu lớn",
      B: "Dùng mẫu rất nhỏ, dữ liệu bằng chữ",
      C: "Không đo lường biến",
      D: "Chỉ quan sát hiện trường"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-5-3", setId: 5, num: 3,
    question: "Nghiên cứu ứng dụng nhằm",
    options: {
      A: "Xây nguyên lý tổng quát, trường tồn",
      B: "Mở rộng kiến thức chung",
      C: "Giải quyết một vấn đề cụ thể",
      D: "Không gắn bối cảnh"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-5-4", setId: 5, num: 4,
    question: "Theo slide, trong quy trình nghiên cứu, bước ngay sau ý tưởng nghiên cứu là",
    options: {
      A: "Thu thập dữ liệu",
      B: "Viết báo cáo",
      C: "Thiết kế nghiên cứu",
      D: "Tổng quan nghiên cứu"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-5-5", setId: 5, num: 5,
    question: "Theo Lý thuyết hành vi có kế hoạch (Ajzen, 1991), ba yếu tố là",
    options: {
      A: "Lợi thế, tương thích, phức tạp",
      B: "Thái độ, chuẩn chủ quan, kiểm soát hành vi",
      C: "Thu nhập, giá, sở thích",
      D: "Niềm tin, rủi ro, hài lòng"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-5-6", setId: 5, num: 6,
    question: "Thiết kế nghiên cứu khác đề cương nghiên cứu ở chỗ thiết kế tập trung vào",
    options: {
      A: "Quy trình, phương pháp, nguồn lực và thực hiện",
      B: "Các mục trình bày trong báo cáo",
      C: "Hình thức bìa",
      D: "Danh mục tài liệu"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-5-7", setId: 5, num: 7,
    question: "“Snowballing” khi tìm tài liệu là",
    options: {
      A: "Tìm theo từ khóa ngẫu nhiên",
      B: "Hỏi bạn bè",
      C: "Lần theo danh mục tham khảo của tài liệu liên quan",
      D: "Chỉ đọc bài mới nhất"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-5-8", setId: 5, num: 8,
    question: "Theo quy định trong slide 3B, bài tập có độ trùng lặp 32% bị",
    options: {
      A: "Chấp nhận",
      B: "Trừ 25% điểm",
      C: "Nhận 0 điểm",
      D: "Trừ 50% điểm"
    },
    answer: "D", explanation: "khung 30 đến dưới 40%"
  },
  {
    id: "mcq-5-9", setId: 5, num: 9,
    question: "Khóa luận được chấp nhận bảo vệ khi trùng lặp",
    options: {
      A: "Dưới 20%",
      B: "Dưới 30%",
      C: "Dưới 40%",
      D: "Dưới 45%"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-5-10", setId: 5, num: 10,
    question: "Đâu là biểu hiện đạo văn?",
    options: {
      A: "Trích nguyên văn có ngoặc kép và nguồn",
      B: "Thay vài từ, giữ cấu trúc đoạn của người khác, không dẫn nguồn",
      C: "Trình bày ý tưởng của mình",
      D: "Nêu kiến thức phổ biến"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-5-11", setId: 5, num: 11,
    question: "Cronbach’s alpha dùng để",
    options: {
      A: "Kiểm định đa cộng tuyến",
      B: "Chọn mẫu",
      C: "Đánh giá độ tin cậy của thang đo",
      D: "Dự báo chuỗi thời gian"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-5-12", setId: 5, num: 12,
    question: "EFA dùng để",
    options: {
      A: "Khám phá cấu trúc nhân tố, gom các biến tương quan",
      B: "Tính tỷ lệ phản hồi",
      C: "Kiểm tra đạo văn",
      D: "Ước lượng cỡ tổng thể"
    },
    answer: "A", explanation: null
  },
  {
    id: "mcq-5-13", setId: 5, num: 13,
    question: "Trong nghiên cứu định tính, việc thu thập dừng khi",
    options: {
      A: "Đủ 30 người",
      B: "Hết một tuần",
      C: "p < 0,05",
      D: "Đạt điểm bão hòa"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-5-14", setId: 5, num: 14,
    question: "“Anh/chị có thể nói thêm về điều đó?” là câu hỏi",
    options: {
      A: "Giới thiệu",
      B: "Đào sâu",
      C: "Diễn giải",
      D: "Đóng"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-5-15", setId: 5, num: 15,
    question: "Gán số cho mọi cá thể rồi bốc thăm là chọn mẫu",
    options: {
      A: "Hạn ngạch",
      B: "Cụm",
      C: "Ngẫu nhiên đơn giản",
      D: "Có chủ đích"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-5-16", setId: 5, num: 16,
    question: "Tổng thể 500, cần mẫu 50, chọn hệ thống. Bước nhảy là",
    options: {
      A: "10",
      B: "5",
      C: "50",
      D: "550"
    },
    answer: "A", explanation: "500 / 50"
  },
  {
    id: "mcq-5-17", setId: 5, num: 17,
    question: "Dữ liệu của 30 ngân hàng trong 10 năm là",
    options: {
      A: "Dữ liệu chéo",
      B: "Chuỗi thời gian",
      C: "Dữ liệu định tính",
      D: "Dữ liệu bảng"
    },
    answer: "D", explanation: null
  },
  {
    id: "mcq-5-18", setId: 5, num: 18,
    question: "Hệ số tương quan r = −0,9 cho thấy",
    options: {
      A: "Quan hệ tuyến tính yếu",
      B: "Quan hệ tuyến tính nghịch chặt",
      C: "X chắc chắn gây ra Y",
      D: "Không có quan hệ"
    },
    answer: "B", explanation: null
  },
  {
    id: "mcq-5-19", setId: 5, num: 19,
    question: "Hệ số biến thiên CV bằng",
    options: {
      A: "Phương sai nhân trung bình",
      B: "Max trừ min",
      C: "Độ lệch chuẩn chia trung bình",
      D: "Trung bình chia trung vị"
    },
    answer: "C", explanation: null
  },
  {
    id: "mcq-5-20", setId: 5, num: 20,
    question: "Sau khi nhập phiếu khảo sát vào Excel, mỗi dòng nên là",
    options: {
      A: "Một quan sát (một người trả lời)",
      B: "Một biến",
      C: "Một câu hỏi",
      D: "Một nhóm biến"
    },
    answer: "A", explanation: null
  }
];
