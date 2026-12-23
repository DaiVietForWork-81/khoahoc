# KhoaHoc — Orbit | Vietnam

Phân hệ khóa học độc lập. Giao diện chính đọc dữ liệu từ `data/courses.json` qua GitHub (1-way sync).

| Mục | Giá trị |
|-----|---------|
| Repo | `https://github.com/DaiVietForWork-81/khoahoc` |
| Sync | Web chính tự động đọc `data/courses.json` từ nhánh `main` |
| Lệnh | `npm run sync:khoahoc` |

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
  "id": "course-toan-12-2025",
  "subjectId": "TOAN",
  "grade": "12",
  "status": "ready",
  "chapters": [{ "title": "...", "lessons": [{ "id": "...", "title": "...", "type": "video", "durationMinutes": 45 }] }]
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
