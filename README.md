# PPR – RESEARCH METHODS PRACTICE

Website luyện thi tương tác môn **Phương pháp nghiên cứu khoa học trong kinh doanh**, xây dựng bám sát 100% nội dung File Đề và File KEY (29/12/2026).

## 1. Cấu trúc nội dung (3 mục chính)

1. **Trắc nghiệm (100 câu – 5 bộ đề × 20 câu)**
   - Giữ nguyên nội dung câu hỏi, thuật ngữ, 4 phương án A/B/C/D và đáp án chính xác từ File KEY.
   - Tái dựng **sơ đồ vector SVG** trực quan cho các câu mô hình (Đề 1–4, Câu 5).
   - Hỗ trợ làm từng bộ đề, làm ngẫu nhiên, lọc câu đã sai, xem lại toàn bộ kết quả.
2. **Câu 9 – Trích dẫn tài liệu tham khảo (5 bộ đề × 3 điểm)**
   - Hỗ trợ lọc theo từng bộ đề (Đề 1–5) hoặc theo dạng bài (Chuyển sang References, Sắp xếp Alphabet, Trích dẫn đồng thời/Điền chỗ trống, Trích dẫn trong ngoặc, Trích dẫn là bộ phận của câu).
   - **Nhóm A (Chấm kỹ thuật nghiêm ngặt):** tự động kiểm tra tác giả, chữ viết tắt, năm xuất bản, cấu trúc Harvard/APA 7, dấu câu (`'...'`, `,`, `;`, `.`, `–`), viết tắt (`et al.`, `Vol.`, `No.`, `pp.`, `p.`, `Tập`, `Số`, `tr.`, `Article`, `edn`), **in nghiêng** (qua nút `In nghiêng` / `Ctrl+I` hoặc cú pháp `*chữ nghiêng*`), thứ tự thành phần, thông tin xuất bản/URL và thứ tự Alphabet.
   - **Nhóm B (Đánh giá 2 lớp):** Lớp 2 kiểm tra kỹ thuật trích dẫn nghiêm ngặt tự động; Lớp 1 gửi sang AI API đánh giá ngữ nghĩa câu văn tự đặt (hoặc báo *Cần kiểm tra thủ công* nếu chưa bật AI API).
3. **Câu 10 – Phân tích mô hình hồi quy (5 bộ đề × 3 điểm)**
   - Hiển thị đầy đủ phương trình hồi quy, định nghĩa biến kèm đơn vị & mã hóa biến giả, bảng hệ số β / Sai số chuẩn / P-value, `R-square`, `F-stat`, `Prob (F-stat)`.
   - Chia rõ 4 ý: **a (1đ)** xác định loại biến; **b (0,5đ)** R-square & Prob(F); **c (1đ)** giải thích hệ số hồi quy; **d (0,5đ)** biến tương tác & điều tiết.
   - Chấm điểm theo phương pháp **AI Semantic Evaluation + Rubric-based Grading + Partial Credit** thông qua endpoint máy chủ `/api/grade`.
   - Khi chưa cấu hình AI API, hệ thống **không giả lập điểm AI** mà thông báo rõ *Cần kiểm tra thủ công*, kèm bảng tự đối chiếu Rubric chi tiết và đáp án mẫu của giảng viên.

## 2. Hai chế độ học tập

- **Chế độ Luyện tập:** Kiểm tra đáp án từng câu/từng ý ngay sau khi trả lời, xem lời giải/Rubric, làm lại không giới hạn.
- **Chế độ Thi thử:** Ẩn đáp án trong suốt quá trình làm, có thể xem lại & sửa câu trả lời trước khi nộp; sau khi nộp mới tổng kết điểm và hiển thị nhận xét chi tiết.

Tất cả tiến độ làm bài, danh sách câu sai, bản nháp và lịch sử thi thử được lưu tự động trên `localStorage` của trình duyệt.

## 3. Hướng dẫn sử dụng nhanh

### Cách A – Mở trực tiếp không cần cài đặt (Offline)
Mở trực tiếp file `index.html` bằng Chrome / Edge / Firefox.
- Hoạt động đầy đủ ngay lập tức: **Trắc nghiệm (100 câu)**, **Câu 9 Nhóm A**, **Câu 9 Nhóm B (Lớp 2 kỹ thuật)**, xem Rubric và tự đối chiếu Câu 10.
- Các phần cần **AI API** (Câu 9 Nhóm B Lớp 1 & Câu 10 chấm ngữ nghĩa tự động) sẽ hiển thị trạng thái **Cần kiểm tra thủ công** (không giả lập điểm).

### Cách B – Chạy cục bộ kèm AI chấm tự luận thật (Node.js ≥ 18, không cần `npm install`)
1. Sao chép `.env.example` thành `.env`.
2. Điền API key vào phía máy chủ:
   - Google Gemini (khuyên dùng): `GEMINI_API_KEY=...`
   - Hoặc OpenAI / API tương thích: `OPENAI_API_KEY=...`
3. Chạy lệnh:
   ```bash
   node server.js
   ```
4. Truy cập `http://localhost:3000` (nút trạng thái **AI sẵn sàng** trên thanh trên cùng sẽ chuyển xanh).

## 4. Hướng dẫn triển khai & chia sẻ link cho bạn bè (Vercel)

1. Tạo một repository trên GitHub và đẩy toàn bộ thư mục dự án lên.
2. Đăng nhập [Vercel](https://vercel.com) → **Add New Project** → chọn repository vừa tạo → **Deploy**.
3. Sau khi deploy, vào **Settings → Environment Variables** và thêm:
   - `GEMINI_API_KEY` (khuyên dùng) và tùy chọn `GEMINI_MODEL` (mặc định `gemini-2.5-flash`)
   - Hoặc `OPENAI_API_KEY` (+ tùy chọn `OPENAI_BASE_URL`, `OPENAI_MODEL`)
4. Vào **Deployments → Redeploy** để kích hoạt biến môi trường.
5. Gửi đường link `https://ten-du-an.vercel.app` cho bạn bè sử dụng! API key được bảo vệ hoàn toàn trên server Vercel (`api/grade.js`), không bao giờ lộ trong mã nguồn phía trình duyệt.

## 5. Hướng dẫn bổ sung đề mới

Xem chi tiết cấu trúc JSON/JS tại file [`HUONG_DAN_THEM_DE_MOI.md`](./HUONG_DAN_THEM_DE_MOI.md).

## 6. Ghi chú minh bạch về dữ liệu nguồn

- **Câu 9 – In nghiêng:** Trong bản PDF File KEY gốc xuất từ Word, tên tạp chí và tên sách không hiển thị rõ nét in nghiêng. Hệ thống vẫn chấm tiêu chí in nghiêng theo chuẩn Harvard/APA 7 và tách rõ từng dòng trừ điểm để dễ đối chiếu với giảng viên.
- **Câu 9 – Đề 5a (tài liệu 5):** Bản KEY gốc có khoảng trắng thừa cuối dấu nháy đơn (`‘Hành vi tiết kiệm của người trẻ ’`). Hệ thống chấp nhận bản sạch không có khoảng trắng thừa.
- **Câu 10 – Biến tương tác:** Đã đính kèm nguyên văn mục *Lưu ý thêm (ngoài đáp án)* từ File KEY trang 4.
- **Trắc nghiệm:** Đề 1–4 thuộc vùng kiến thức Phần A; Đề 5 là kiến thức chưa được hỏi. Đề 1–4 Câu 5 được tái dựng sơ đồ SVG bám sát mô tả trong File Đề.
