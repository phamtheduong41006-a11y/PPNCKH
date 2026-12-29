/**
 * PPR – RESEARCH METHODS PRACTICE
 * Cấu hình chung & ghi chú học thuật từ tài liệu nguồn.
 * Để bổ sung đề mới trong tương lai, chỉ cần thêm dữ liệu vào mcq-bank.js,
 * cau9-bank.js, cau10-bank.js và cập nhật danh sách dưới đây nếu cần.
 */
window.PPR = window.PPR || {};

window.PPR.META = {
  siteName: "PPR – RESEARCH METHODS PRACTICE",
  siteSubtitle: "Luyện tập Phương pháp nghiên cứu khoa học trong kinh doanh.",
  sourceDate: "29/12/2026",
  version: "1.0.0",
  lecturerNotes: [
    {
      section: "Trắc nghiệm",
      type: "info",
      title: "Ghi chú phạm vi ôn tập từ tài liệu nguồn",
      content:
        "Đề 1–4 lấy từ vùng kiến thức phần trắc nghiệm (Phần A). Đề 5 lấy từ phần kiến thức chưa được hỏi. Tài liệu gốc ghi nhận: file 2B được gửi hai lần và không có file 2A; ba câu về câu hỏi nghiên cứu (Đề 1-C1, C2; Đề 2-C1) được soạn theo kiểu đề mẫu và kiến thức chung."
    },
    {
      section: "Trắc nghiệm",
      type: "diagram",
      title: "Bảo toàn sơ đồ mô hình (Đề 1–4, Câu 5)",
      content:
        "Các câu hỏi có [Xem hình minh họa trong file gốc: ...] đã được tái dựng thành sơ đồ SVG trực quan bám sát từng nút và mũi tên mô tả trong đề."
    },
    {
      section: "Câu 9",
      type: "warning",
      title: "Lưu ý kiểm chứng in nghiêng trong File KEY (PDF)",
      content:
        "Trong bản PDF File KEY hiển thị, tên tạp chí và tên sách không thể hiện rõ nét in nghiêng do quá trình xuất file từ Word/PDF. Hệ thống vẫn kiểm tra tiêu chí in nghiêng theo chuẩn Harvard (tên tạp chí/tên sách) và APA 7 (tên tạp chí, số tập) bằng trình soạn thảo hỗ trợ Ctrl+I hoặc *chữ nghiêng*, đồng thời tách riêng phần trừ điểm định dạng nghiêng để người học dễ đối chiếu với yêu cầu cụ thể của giảng viên."
    },
    {
      section: "Câu 9",
      type: "info",
      title: "Ghi chú nguồn (Đề 5, ý a – tài liệu 5)",
      content:
        "Trong File KEY gốc có một khoảng trắng thừa ở cuối dấu nháy đơn: ‘Hành vi tiết kiệm của người trẻ ’. Hệ thống chấp nhận bản sạch ‘Hành vi tiết kiệm của người trẻ’ và không trừ điểm khác biệt khoảng trắng này."
    },
    {
      section: "Câu 9",
      type: "info",
      title: "Ghi chú giảng viên cho câu tự đặt",
      content:
        "Theo File KEY: “Với các câu đặt câu, đáp án chỉ là ví dụ. Có thể dùng “et al.” thay “cộng sự” trong Harvard.”"
    },
    {
      section: "Câu 10",
      type: "warning",
      title: "Lưu ý thêm (ngoài đáp án) từ File KEY",
      content:
        "“Khi mô hình có biến tương tác, hệ số của biến độc lập chỉ đúng cho nhóm mã 0. Chênh lệch của biến giả cũng chỉ đúng khi biến độc lập bằng 0. Đáp án trên viết gọn theo mẫu của giảng viên.”"
    },
    {
      section: "Câu 10",
      type: "info",
      title: "Ghi chú từ tài liệu phạm vi đề (Đề 1–2 mẫu cũ)",
      content:
        "Tài liệu ôn tập có nhắc người học khi đi thi cần bám sát định nghĩa biến trong mô hình; nếu có biến tương tác, nên hiểu cả cách trình bày chặt chẽ (tại nhóm mã 0 / khi biến độc lập = 0) và cách trình bày gọn theo mẫu của giảng viên."
    }
  ],
  mcqTopicTable: [
    { file: "3B Đạo văn, trích dẫn", asked: "Trường hợp không cần trích dẫn (Đ1-C5); xếp Alphabet (Đ3-C4); trích dẫn tiếng Việt trong bài tiếng Anh (Đ3-C6); tự luận câu 9 của cả 3 đề", priority: "Rất cao" },
    { file: "5A Định lượng", asked: "Độ lệch chuẩn (Đ1-C8); phân phối lệch (Đ2-C8); R², Prob(F), p-value, hệ số hồi quy (câu 10 cả 3 đề)", priority: "Rất cao" },
    { file: "2B Khung lý thuyết", asked: "Biến độc lập, phụ thuộc (Đ1-C4, Đ2-C3, câu 10); quan hệ nhân quả, trung gian, điều tiết (Đ3-C1, C7)", priority: "Cao" },
    { file: "4 Thu thập dữ liệu", asked: "Dữ liệu thứ cấp, sơ cấp (Đ1-C6, Đ2-C5); câu hỏi đóng, mở (Đ1-C7, Đ2-C6); nguyên tắc bảng hỏi (Đ3-C2, C5); nhóm trọng tâm (Đ3-C3); quả bóng tuyết (Đ2-C7)", priority: "Cao" },
    { file: "3A Tổng quan", asked: "Khoảng trống (Đ1-C3); vị trí phân tích nghiên cứu cũ (Đ2-C2); quan niệm sai (Đ2-C4); lý thuyết nền (Đ3-C8)", priority: "Cao" },
    { file: "1 Giới thiệu", asked: "Không thấy câu hỏi trực tiếp", priority: "Đọc thêm" },
    { file: "5B+C Sơ cấp, định tính", asked: "Không thấy câu hỏi", priority: "Đọc thêm" },
    { file: "Đề cương học phần", asked: "Chỉ là thông tin môn học", priority: "Thấp" }
  ]
};
