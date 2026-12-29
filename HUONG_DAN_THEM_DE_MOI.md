# Hướng dẫn bổ sung đề mới (không cần xây dựng lại website)

Toàn bộ câu hỏi, đáp án và Rubric được tách riêng trong thư mục `data/`. Để thêm Đề 6, Đề 7..., chỉ cần thêm phần tử mới vào đúng mảng dữ liệu tương ứng.

## 1. Thêm bộ đề Trắc nghiệm (`data/mcq-bank.js`)

Thêm bộ đề mới vào `window.PPR.MCQ_SETS`:

```js
{ id: 6, title: "Đề 6", subtitle: "Ôn tập mở rộng", note: "" }
```

Thêm câu hỏi vào `window.PPR.MCQ_BANK`:

```js
{
  id: "mcq-6-1",
  setId: 6,
  num: 1,
  question: "Nội dung câu hỏi nguyên văn...",
  options: {
    A: "Phương án A",
    B: "Phương án B",
    C: "Phương án C",
    D: "Phương án D"
  },
  answer: "B",
  explanation: "Giải thích ngắn nếu File KEY có ghi chú (hoặc null)"
}
```

## 2. Thêm bộ đề Câu 9 (`data/cau9-bank.js`)

Thêm một đối tượng mới vào `window.PPR.CAU9_SETS`. Mỗi ý con (`parts`) cần ghi rõ:
- `group`: `"A"` (chấm kỹ thuật nghiêm ngặt) hoặc `"B"` (đánh giá 2 lớp)
- `graderType`: `"alphabet-simple"` | `"alphabet-grouped"` | `"fill-blanks"` | `"references"` | `"sentence-both"` | `"sentence-narrative"`
- `categories`: mảng nhãn lọc (`"references"`, `"alphabet"`, `"fill-multi"`, `"parenthetical"`, `"narrative"`)
- `rubric`: tổng `points` phải bằng đúng `maxPoints` của ý đó.

## 3. Thêm bộ đề Câu 10 (`data/cau10-bank.js`)

Thêm một đối tượng mới vào `window.PPR.CAU10_SETS`:

```js
{
  id: 6,
  title: "Đề 6: Tên chủ đề",
  maxPoints: 3.0,
  context: "Mô tả bối cảnh nghiên cứu...",
  equation: "Yi = β1 + β2*Xi + ...",
  variables: [
    { symbol: "Yi", desc: "tên biến, đơn vị" }
  ],
  dependentLabel: "Y",
  table: [
    { varName: "Hệ số chặn", beta: "1,230", se: "0,450", pValue: "0,006" }
  ],
  stats: { rSquare: "0,512", fStat: "42,1", probF: "0,000" },
  parts: [
    {
      id: "c10-6-a",
      label: "a",
      maxPoints: 1.0,
      prompt: "...",
      sampleAnswer: "...",
      rubric: [
        { id: "crit1", label: "...", points: 0.5 },
        { id: "crit2", label: "...", points: 0.5 }
      ]
    }
  ]
}
```

## 4. Quy tắc kiểm tra sau khi thêm đề
- Đảm bảo tổng điểm các tiêu chí trong `rubric` bằng đúng `maxPoints`.
- Không ghi API key vào bất kỳ file nào trong `data/` hoặc `js/`.
- Tải lại trình duyệt để thấy ngay bộ đề mới ở cả chế độ Luyện tập và Thi thử.
