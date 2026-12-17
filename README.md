# AI Tuyển Dụng

> **EN:** Write job descriptions and summarize candidate CVs | **VI:** Viết mô tả công việc và tóm tắt hồ sơ ứng viên
> **Target Users / Đối tượng:** Recruiters / Nhà tuyển dụng | **Group:** Việt Nam | **Categories:** `Business, Documents, Made for Vietnam`

Write job descriptions and summarize candidate CVs. Viết mô tả công việc và tóm tắt hồ sơ ứng viên.

---

## When to Use / Khi nào sử dụng

- Cần viết mới hoặc tối ưu JD để đăng tuyển trên TopCV, VietnamWorks, LinkedIn, CareerViet hoặc Facebook.
- Cần đọc nhanh nhiều CV/hồ sơ ứng viên, chấm điểm mức độ phù hợp (Matching Score) và viết bản tóm tắt ngắn gọn trình Hiring Manager duyệt phỏng vấn.
- Cần bộ câu hỏi phỏng vấn chuyên sâu (chuyên môn + hành vi STAR) kèm thang đánh giá cho vòng phỏng vấn.
- Cần soạn Thư mời nhận việc (Offer Letter) rõ ràng về lương Gross/Net, thời gian thử việc, BHXH và các chế độ phúc lợi theo Bộ luật Lao động Việt Nam.

## Workflow / Quy trình thực hiện

1. **Soạn Mô tả công việc (JD) chuẩn thị trường VN:**
2. **Đánh giá & Tóm tắt hồ sơ (CV Screening & Candidate Summary):**
3. **Thiết kế Bộ câu hỏi phỏng vấn:**
4. **Soạn Thư mời nhận việc (Offer Letter):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-tuyen-dung/SKILL.md](./skills/ai-tuyen-dung/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-tuyen-dung/references/templates.md](./skills/ai-tuyen-dung/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-tuyen-dung.git
```

### Antigravity (Plugin)
Copy `ai-tuyen-dung/` into your plugins directory / Chép thư mục `ai-tuyen-dung/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-tuyen-dung\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-tuyen-dung/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-tuyen-dung/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-tuyen-dung/SKILL.md` and bilingual templates in `skills/ai-tuyen-dung/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần viết mới hoặc tối ưu JD để đăng tuyển trên TopCV, VietnamWorks, LinkedIn, CareerViet hoặc Facebook"*
- *"Cần đọc nhanh nhiều CV/hồ sơ ứng viên, chấm điểm mức độ phù hợp (Matching Score) và viết bản tóm tắt ngắn gọn trình Hiring Manager duyệt phỏng vấn"*
- *"Cần bộ câu hỏi phỏng vấn chuyên sâu (chuyên môn + hành vi STAR) kèm thang đánh giá cho vòng phỏng vấn"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
