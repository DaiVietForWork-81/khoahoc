# KhoaHoc — Orbit | Vietnam

Phân hệ khóa học độc lập. Giao diện chính đọc dữ liệu từ `data/courses.json` qua GitHub (1-way sync).

| Mục | Giá trị |
|-----|---------|
| Repo | `https://github.com/DaiVietForWork-81/khoahoc` |
| Sync | Web chính tự động đọc `data/courses.json` từ nhánh `main` |
| Lệnh đồng bộ mã nguồn | Chạy `npm run sync:khoahoc` trong repo Web |

## Chạy local

```bash
git clone https://github.com/DaiVietForWork-81/khoahoc.git
cd khoahoc
npm install
npm run dev      # localhost:5174
npm run build    # typecheck + build
```

## Thêm khóa học

Khóa sẵn sàng: **Toán 12 · Đạo hàm, cực trị và tối ưu hóa** — 3 bài tự học có ví dụ và bài luyện, 1 bài kiểm tra 8 câu có giải thích, tổng 90 phút. Đạt từ 6/8 câu (75%). Bản độc lập lưu tiến độ trong trình duyệt; Web Orbit lưu tiến độ và câu sai SRS theo tài khoản Discord.

Chạy `npm run test:content` để kiểm tra đáp án, thời lượng, lộ trình và dữ liệu dự phòng. Bài `document` có thể dùng `content` dạng văn bản thuần, không chứa HTML.

Sửa `data/courses.json` rồi `git push origin main`. Web chính sẽ tự động tải bản mới.

### Cấu trúc 1 khóa học

```json
{
  "id": "course-toan-12-example",
  "slug": "toan-12-example",
  "title": "Toán 12 · Bài học mẫu",
  "subjectId": "TOAN",
  "grade": "12",
  "level": "Cơ bản",
  "instructor": "Ban chuyên môn Orbit",
  "durationHours": 1,
  "lessonsCount": 1,
  "status": "ready",
  "summary": "Một bài học mẫu.",
  "tags": ["Toán 12"],
  "updatedAt": "2026-12-22",
  "chapters": [
    {
      "id": "chapter-example",
      "title": "Chương 1",
      "lessons": [
        {
          "id": "lesson-example",
          "index": 1,
          "title": "Bài 1",
          "type": "document",
          "durationMinutes": 60,
          "content": "Nội dung bài học mẫu."
        }
      ]
    }
  ]
}
```

- `subjectId`: TOAN, VAN, ANH, LY, HOA, SINH, TIN, SU_DIA
- `grade`: 12, 11, 10, THCS, CHUYEN
- `status`: ready, draft, coming_soon
- `type`: video, document, quiz

## Skills khuyến nghị

`/web-ui-master`, `/taste-skill`, `/ui-ux-pro-max`, `/frontend-design`, `/animate-ui`, `/vercel-react-best-practices`, `/antislop`

Màu Cosmic Nebula: nền `#08060e`, primary `#d61f79`, font Be Vietnam Pro.

---
