# AI Tuyển Dụng

> **Mô tả:** Viết mô tả công việc và tóm tắt hồ sơ ứng viên
> **Đối tượng:** Nhà tuyển dụng | **Nhóm:** Việt Nam | **Danh mục:** `Business, Documents, Made for Vietnam`

Viết mô tả công việc và tóm tắt hồ sơ ứng viên.

---

## Khi nào sử dụng

- Cần viết mới hoặc tối ưu JD để đăng tuyển trên TopCV, VietnamWorks, LinkedIn, CareerViet hoặc Facebook.
- Cần đọc nhanh nhiều CV/hồ sơ ứng viên, chấm điểm mức độ phù hợp (Matching Score) và viết bản tóm tắt ngắn gọn trình Hiring Manager duyệt phỏng vấn.
- Cần bộ câu hỏi phỏng vấn chuyên sâu (chuyên môn + hành vi STAR) kèm thang đánh giá cho vòng phỏng vấn.
- Cần soạn Thư mời nhận việc (Offer Letter) rõ ràng về lương Gross/Net, thời gian thử việc, BHXH và các chế độ phúc lợi theo Bộ luật Lao động Việt Nam.

## Quy trình thực hiện

1. **Soạn Mô tả công việc (JD) chuẩn thị trường VN:**
2. **Đánh giá & Tóm tắt hồ sơ (CV Screening & Candidate Summary):**
3. **Thiết kế Bộ câu hỏi phỏng vấn:**
4. **Soạn Thư mời nhận việc (Offer Letter):**

## Tài liệu bên trong

- [skills/ai-tuyen-dung/SKILL.md](./skills/ai-tuyen-dung/SKILL.md) - Tài liệu hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và tiêu chuẩn kiểm tra.
- [skills/ai-tuyen-dung/references/templates.md](./skills/ai-tuyen-dung/references/templates.md) - Biểu mẫu và ví dụ thực tế sẵn sàng áp dụng.

---

## Hướng dẫn cài đặt

```bash
git clone https://github.com/vbc-official/ai-tuyen-dung.git
```

### Antigravity (Dạng Plugin)
Chép thư mục `ai-tuyen-dung/` vào thư mục plugins:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-tuyen-dung\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-tuyen-dung/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Dạng Skill độc lập)
Chép thư mục `skills/ai-tuyen-dung/` vào `~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án của bạn.

---

## Chức năng Cốt lõi

1. **Thực thi AI có cấu trúc:** Nạp toàn bộ quy trình vận hành trong `skills/ai-tuyen-dung/SKILL.md` và biểu mẫu chuẩn tại `skills/ai-tuyen-dung/references/templates.md`.
2. **Kiểm tra dữ liệu đầu vào:** Xác thực các trường ngữ cảnh bắt buộc (`goal`, `context`, `audience`, `outputFormat`) trước khi thực thi.

### Câu lệnh mẫu
- *"Cần viết mới hoặc tối ưu JD để đăng tuyển trên TopCV, VietnamWorks, LinkedIn, CareerViet hoặc Facebook"*
- *"Cần đọc nhanh nhiều CV/hồ sơ ứng viên, chấm điểm mức độ phù hợp (Matching Score) và viết bản tóm tắt ngắn gọn trình Hiring Manager duyệt phỏng vấn"*
- *"Cần bộ câu hỏi phỏng vấn chuyên sâu (chuyên môn + hành vi STAR) kèm thang đánh giá cho vòng phỏng vấn"*

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Bản quyền (c) 2026 Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC).
Xuất bản bởi [Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC)](https://github.com/vbc-official).
