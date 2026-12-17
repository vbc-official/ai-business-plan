# AI Business Plan

> **EN:** Create business plans for new products and ventures | **VI:** Lập kế hoạch kinh doanh cho sản phẩm mới
> **Target Users / Đối tượng:** Entrepreneurs / Người khởi nghiệp | **Group:** Priority #10 (AI Business Assistant) | **Categories:** `Popular, Business`

Create business plans for new products and ventures. Lập kế hoạch kinh doanh cho sản phẩm mới.

---

## When to Use / Khi nào sử dụng

- Cần lập kế hoạch kinh doanh (Business Plan) cho sản phẩm, dịch vụ hoặc startup mới ra mắt.
- Muốn chuẩn hóa mô hình kinh doanh qua **Lean Canvas** hoặc **Business Model Canvas (BMC)**.
- Cần ước lượng quy mô thị trường (**TAM / SAM / SOM**), thiết kế lộ trình **Go-To-Market (GTM)** theo từng giai đoạn.
- Cần tính toán **Unit Economics** (CAC, LTV, Gross Margin, Payback Period, Break-even) và dự phóng **P&L 12 tháng**.
- Cần đánh giá rủi ro thương mại, vận hành, tài chính kèm phương án giảm thiểu (**Risk & Mitigation Matrix**).

## Workflow / Quy trình thực hiện

1. **Chuẩn hóa Mô hình Kinh doanh (Lean Canvas & BMC)**:
2. **Định cỡ Thị trường (TAM / SAM / SOM Sizing)**:
3. **Thiết kế Lộ trình Go-To-Market (GTM Phases)**:
4. **Tính toán Unit Economics**:
5. **Dự phóng Báo cáo Kết quả Kinh doanh 12 tháng (12-Month P&L Projection)**:
6. **Xây dựng Ma trận Rủi ro & Giảm thiểu (Risk & Mitigation Matrix)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-business-plan/SKILL.md](./skills/ai-business-plan/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-business-plan/references/templates.md](./skills/ai-business-plan/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-business-plan.git
```

### Antigravity (Plugin)
Copy `ai-business-plan/` into your plugins directory / Chép thư mục `ai-business-plan/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-business-plan\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-business-plan/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-business-plan/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-business-plan/SKILL.md` and bilingual templates in `skills/ai-business-plan/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần lập kế hoạch kinh doanh (Business Plan) cho sản phẩm, dịch vụ hoặc startup mới ra mắt"*
- *"Muốn chuẩn hóa mô hình kinh doanh qua Lean Canvas hoặc Business Model Canvas (BMC)"*
- *"Cần ước lượng quy mô thị trường (TAM / SAM / SOM), thiết kế lộ trình Go-To-Market (GTM) theo từng giai đoạn"*

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.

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
