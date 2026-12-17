---
name: ai-business-plan
description: "Lập kế hoạch kinh doanh cho sản phẩm mới (Lean Canvas, TAM/SAM/SOM, GTM, Unit Economics, P&L 12 tháng, Ma trận rủi ro). Kích hoạt khi người khởi nghiệp hoặc quản lý sản phẩm cần xây dựng bản kế hoạch kinh doanh hoàn chỉnh, gọi vốn hoặc đánh giá tính khả thi thương mại."
metadata:
  code: "AI-12"
  title: "AI Business Plan"
  group: "Tiềm năng"
  priority: 10
  target_users: "Người khởi nghiệp"
  score: 5
  menu_categories: ["Popular", "Business"]
  version: "1.0.0"
---

# AI Business Plan - Lập Kế Hoạch Kinh Doanh Cho Sản Phẩm Mới

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill này giúp người khởi nghiệp và đội ngũ phát triển sản phẩm chuyển hóa ý tưởng thành bản kế hoạch kinh doanh có cấu trúc chặt chẽ, định lượng rõ ràng và sẵn sàng trình bày cho nhà đầu tư hoặc ban điều hành.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Cần lập kế hoạch kinh doanh (Business Plan) cho sản phẩm, dịch vụ hoặc startup mới ra mắt.
- Muốn chuẩn hóa mô hình kinh doanh qua **Lean Canvas** hoặc **Business Model Canvas (BMC)**.
- Cần ước lượng quy mô thị trường (**TAM / SAM / SOM**), thiết kế lộ trình **Go-To-Market (GTM)** theo từng giai đoạn.
- Cần tính toán **Unit Economics** (CAC, LTV, Gross Margin, Payback Period, Break-even) và dự phóng **P&L 12 tháng**.
- Cần đánh giá rủi ro thương mại, vận hành, tài chính kèm phương án giảm thiểu (**Risk & Mitigation Matrix**).

Không sử dụng khi người dùng chỉ cần viết code, thiết kế UI thuần túy hoặc kiểm toán báo cáo tài chính quá khứ.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập tối đa 5 nhóm thông tin cốt lõi từ người dùng; nếu thiếu, áp dụng **Smart Defaults** và ghi chú rõ `[Giả định]` để người dùng điều chỉnh sau:

1. **Sản phẩm & Giá trị cốt lõi (Value Proposition)**: Tên sản phẩm, vấn đề giải quyết, đối tượng khách hàng mục tiêu (ICP/Persona), lợi thế cạnh tranh.
   - *Smart Default*: Nếu chưa có ICP chi tiết, đề xuất 1 phân khúc B2B SME hoặc B2C đô thị tại Việt Nam có mức sẵn sàng chi trả rõ ràng.
2. **Mô hình doanh thu & Giá bán (Pricing & Revenue Model)**: Subscription, giao dịch (transaction fee), bán lẻ/sỉ hay freemium; mức giá dự kiến (VNĐ hoặc USD).
   - *Smart Default*: Đề xuất 2-3 gói giá (Starter / Pro / Enterprise) hoặc giá bán lẻ kèm biên lợi nhuận gộp mục tiêu ngành (SaaS: 70-80%, Thương mại/F&B: 35-55%).
3. **Ngân sách & Nguồn lực khởi đầu (Budget & Team)**: Vốn tự có/gọi vốn, quy mô nhân sự nòng cốt, thời gian triển khai (mặc định 12 tháng).
   - *Smart Default*: Đội ngũ tinh gọn 3-5 người, ngân sách marketing thử nghiệm tháng đầu chiếm 15-25% tổng chi phí vận hành.
4. **Thị trường & Kênh tiếp cận (Market & Channels)**: Khu vực địa lý, kênh thu hút khách hàng dự kiến (Performance Ads, B2B Outbound, Đối tác, Organic).
5. **Mục tiêu 12 tháng (12-Month Milestones)**: Doanh thu mục tiêu, số lượng khách hàng trả phí hoặc điểm hòa vốn kỳ vọng.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện tuần tự 6 bước sau và đảm bảo tính nhất quán số liệu giữa các phần:

1. **Chuẩn hóa Mô hình Kinh doanh (Lean Canvas & BMC)**:
   - Tóm tắt 9 ô Lean Canvas (Problem, Solution, UVP, Unfair Advantage, Customer Segments, Key Metrics, Channels, Cost Structure, Revenue Streams).
   - Đối chiếu với Business Model Canvas (Key Partners, Key Activities, Key Resources, Customer Relationships) nếu sản phẩm cần chuỗi cung ứng hoặc đối tác chiến lược.
2. **Định cỡ Thị trường (TAM / SAM / SOM Sizing)**:
   - Tính **TAM** (Total Addressable Market) theo phương pháp Top-down kết hợp kiểm chứng Bottom-up.
   - Thu hẹp về **SAM** (Serviceable Available Market) theo phân khúc địa lý, ngôn ngữ và kênh phân phối thực tế.
   - Xác định **SOM** (Serviceable Obtainable Market) trong 12-24 tháng đầu dựa trên năng lực bán hàng và ngân sách marketing.
3. **Thiết kế Lộ trình Go-To-Market (GTM Phases)**:
   - Chia làm 3 giai đoạn: **Phase 1 (Tháng 1-3: Validation & Early Adopters)**, **Phase 2 (Tháng 4-6: Channel Fit & Optimization)**, **Phase 3 (Tháng 7-12: Scale & Retention)**.
   - Mỗi giai đoạn nêu rõ: Mục tiêu định lượng, Kênh trọng tâm, Thông điệp chính và Chỉ số cổng chuyển giai đoạn (Stage-gate KPIs).
4. **Tính toán Unit Economics**:
   - Tính **CAC** (Customer Acquisition Cost), **ARPU / AOV**, **Gross Margin (%)**, **LTV** (Lifetime Value = `(ARPU × Gross Margin %) / Churn Rate` hoặc theo chu kỳ mua lặp lại).
   - Tính tỷ lệ **LTV:CAC** (mục tiêu ≥ 3:1), **CAC Payback Period** (số tháng hoàn vốn CAC, mục tiêu ≤ 12 tháng) và **Break-even Point** (sản lượng/doanh thu hòa vốn).
5. **Dự phóng Báo cáo Kết quả Kinh doanh 12 tháng (12-Month P&L Projection)**:
   - Lập bảng theo từng tháng hoặc gộp theo 4 quý (Q1-Q4) gồm: Số khách hàng mới/lũy kế, Doanh thu thuần, Giá vốn hàng bán (COGS), Lợi nhuận gộp, Chi phí vận hành (OPEX: Sales & Marketing, R&D/Product, G&A), EBITDA / Lợi nhuận ròng và Dòng tiền tích lũy.
6. **Xây dựng Ma trận Rủi ro & Giảm thiểu (Risk & Mitigation Matrix)**:
   - Liệt kê tối thiểu 5 rủi ro trọng yếu (Thị trường, Tài chính/Dòng tiền, Sản phẩm/Kỹ thuật, Vận hành, Pháp lý) với Mức độ ảnh hưởng (High/Med/Low), Xác suất xảy ra, Dấu hiệu cảnh báo sớm (Early Warning) và Kế hoạch hành động (Mitigation & Contingency).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày bản kế hoạch bằng tiếng Việt chuyên nghiệp, cấu trúc Markdown rõ ràng gồm 7 phần:
1. **Tóm tắt điều hành (Executive Summary)**: 1 đoạn súc tích nêu bài toán, giải pháp, thị trường, nhu cầu vốn và mục tiêu 12 tháng.
2. **Lean Canvas & Business Model Canvas**: Bảng tóm tắt trực quan 9 thành phần, làm rõ lợi thế cạnh tranh khó sao chép (Unfair Advantage).
3. **Phân tích Quy mô Thị trường (TAM / SAM / SOM)**: Bảng công thức tính, nguồn tham chiếu và giả định độ thâm nhập thị trường.
4. **Chiến lược Go-To-Market (GTM 3 Giai đoạn)**: Bảng lộ trình theo tháng/quý với kênh thu hút khách hàng, thông điệp và chỉ số cổng (Stage-gate KPIs).
5. **Unit Economics & Điểm hòa vốn**: Bảng chỉ số CAC, LTV, Gross Margin, Payback Period, Break-even kèm công thức minh bạch.
6. **Dự phóng P&L 12 tháng**: Bảng số liệu theo quý/tháng kèm phân tích độ nhạy 3 kịch bản (Best / Base / Worst case).
7. **Ma trận Rủi ro & Kế hoạch Hành động 30-60-90 ngày**: Bảng rủi ro và checklist triển khai ngay cho đội ngũ sáng lập.

### Bảng tham chiếu Công thức & Ngưỡng chuẩn (Reference Benchmarks)
| Chỉ số | Công thức chuẩn | Ngưỡng lành mạnh (Tham khảo) |
| :--- | :--- | :--- |
| **Gross Margin (%)** | `(Doanh thu - COGS) / Doanh thu` | SaaS: 70-85% \| Thương mại/F&B: 35-55% |
| **LTV** | `(ARPU × Gross Margin %) / Churn tháng` | Tối thiểu gấp 3 lần CAC |
| **LTV : CAC** | `LTV / CAC` | ≥ 3.0x (dưới 2.0x cần tối ưu lại kênh/giá) |
| **CAC Payback** | `CAC / (ARPU × Gross Margin %)` | ≤ 12 tháng (tối ưu ≤ 6 tháng với SME) |
| **Break-even** | `Định phí tháng / (ARPU × Gross Margin %)` | Nêu rõ số khách hàng/đơn hàng hòa vốn mỗi tháng |

### Nguyên tắc xử lý ngoại lệ & Thiếu dữ liệu (Edge Cases)
- Nếu người dùng chưa có dữ liệu chi phí thực tế (COGS, CAC), sử dụng benchmark ngành tương đương tại Việt Nam, gắn nhãn `[Giả định]` và liệt kê thành danh sách cần kiểm chứng trong Phase 1 (30 ngày đầu).
- Nếu mô hình có nhiều dòng sản phẩm/gói giá, tính Unit Economics cho gói chủ lực (Flagship) hoặc tính trung bình gia quyền theo tỷ trọng doanh thu dự kiến.
- Luôn kiểm tra kịch bản xấu nhất (Worst Case: doanh thu đạt 70% kế hoạch, chi phí tăng 15%) để xác định lượng tiền mặt dự phòng tối thiểu trước khi hết vốn.
- Nếu dự án là mở rộng dòng sản phẩm mới trong doanh nghiệp hiện hữu, tách riêng chi phí gia tăng (Incremental Costs) và doanh thu tự ăn mòn (Cannibalization) khỏi hoạt động cốt lõi.
- Không phóng đại SOM vượt quá 5% SAM trong năm đầu tiên trừ khi đã có hợp đồng bao tiêu hoặc tệp khách hàng sẵn có để chuyển đổi ngay.

### Kịch bản Kích hoạt Nhanh (Quick Triggers)
- *"Lập bản kế hoạch kinh doanh hoàn chỉnh cho sản phẩm mới để trình nhà đầu tư"* → Xuất đủ 7 phần theo Blueprint.
- *"Tính giúp tôi TAM/SAM/SOM, Unit Economics và điểm hòa vốn"* → Tập trung Phần 3, Phần 5 và bảng kiểm chứng độ nhạy.
- *"Thiết kế lộ trình GTM 12 tháng và dự phóng P&L"* → Tập trung Phần 4, Phần 6 và ma trận rủi ro.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi xuất kết quả cuối cùng, tự kiểm tra toàn bộ các tiêu chí sau (tham khảo mẫu chuẩn tại [references/templates.md](./references/templates.md)):
- [ ] Mọi con số giả định đều gắn nhãn `[Giả định]` và giải thích cơ sở hợp lý.
- [ ] Số liệu giữa Unit Economics (CAC, ARPU, Gross Margin) khớp hoàn toàn với bảng P&L 12 tháng (không tự mâu thuẫn).
- [ ] TAM ≥ SAM ≥ SOM và SOM phù hợp với ngân sách Marketing + năng lực đội ngũ.
- [ ] Đã tính đầy đủ LTV:CAC, Payback Period và Break-even Point.
- [ ] Ma trận rủi ro có đủ Dấu hiệu cảnh báo sớm và Hành động ứng phó cụ thể.
- [ ] Ngôn ngữ rõ ràng, súc tích, sẵn sàng sao chép vào Pitch Deck hoặc tài liệu gọi vốn.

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
