# Templates & Worked Example - AI Business Plan

Tài liệu này cung cấp các mẫu cấu trúc sao chép nhanh (copy-ready) và 1 ví dụ hoàn chỉnh bằng tiếng Việt cho skill **AI Business Plan**.

---

## Template 1: Khung Lean Canvas & TAM/SAM/SOM

```markdown
### 1. Lean Canvas - [Tên Sản Phẩm]
| Thành phần | Nội dung chi tiết |
| :--- | :--- |
| **Customer Segments (Phân khúc KH)** | [ICP chính, Early Adopters] |
| **Problem (Vấn đề cốt lõi)** | 1. [Vấn đề 1] • 2. [Vấn đề 2] • 3. [Vấn đề 3] |
| **Unique Value Proposition (UVP)** | [1 câu định vị khác biệt rõ ràng] |
| **Solution (Giải pháp)** | [3 tính năng/giá trị giải quyết trực tiếp 3 vấn đề trên] |
| **Channels (Kênh tiếp cận)** | [Kênh Organic, Paid, Outbound, Đối tác] |
| **Revenue Streams (Nguồn thu)** | [Mô hình thu phí, mức giá, chu kỳ thanh toán] |
| **Cost Structure (Cấu trúc chi phí)** | [Chi phí cố định + Chi phí biến đổi chính] |
| **Key Metrics (Chỉ số đo lường)** | [North Star Metric + 3 chỉ số phễu AARRR] |
| **Unfair Advantage (Lợi thế khó sao chép)** | [Dữ liệu độc quyền, mạng lưới, công nghệ, thương hiệu] |

### 2. Quy mô Thị trường (TAM / SAM / SOM)
- **TAM**: `[Số lượng khách hàng tiềm năng toàn thị trường]` × `[Doanh thu/KH/năm]` = `[Giá trị]`
- **SAM**: `[% phân khúc phục vụ được]` × TAM = `[Giá trị]`
- **SOM (12-24 tháng)**: `[Số KH mục tiêu thực tế]` × `[ARPU năm]` = `[Giá trị]` (`[%]` SAM)
```

---

## Template 2: Bảng Unit Economics, P&L 12 Tháng & Ma Trận Rủi Ro

```markdown
### Unit Economics
| Chỉ số | Công thức / Cơ sở | Giá trị | Ngưỡng mục tiêu |
| :--- | :--- | :--- | :--- |
| **ARPU (tháng)** | Doanh thu TB / KH / tháng | | |
| **Gross Margin (%)** | (Doanh thu - COGS) / Doanh thu | | ≥ 70% (SaaS) / ≥ 40% (Bán lẻ) |
| **CAC** | Tổng chi phí S&M / Số KH mới | | |
| **LTV** | (ARPU × Gross Margin%) / Churn tháng | | |
| **LTV : CAC** | LTV / CAC | | ≥ 3.0x |
| **Payback Period** | CAC / (ARPU × Gross Margin%) | | ≤ 12 tháng |
| **Break-even Point** | Định phí tháng / (ARPU × Gross Margin%) | | [Số KH hòa vốn/tháng] |

### Dự phóng P&L 12 Tháng (Đơn vị: triệu VNĐ)
| Hạng mục | Q1 (T1-T3) | Q2 (T4-T6) | Q3 (T7-T9) | Q4 (T10-T12) | Cả năm |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Khách hàng trả phí cuối kỳ | | | | | |
| Doanh thu thuần | | | | | |
| Giá vốn (COGS) | | | | | |
| Lợi nhuận gộp | | | | | |
| Chi phí S&M | | | | | |
| Chi phí R&D & Vận hành (G&A) | | | | | |
| **EBITDA / Lợi nhuận ròng** | | | | | |

### Ma trận Rủi ro & Giảm thiểu
| Rủi ro | Mức độ | Xác suất | Cảnh báo sớm | Phương án giảm thiểu |
| :--- | :---: | :---: | :--- | :--- |
| [Tên rủi ro] | Cao/TB | Cao/TB/Thấp | [Chỉ số kích hoạt] | [Hành động cụ thể] |
```

---

## Ví dụ mẫu hoàn chỉnh (Worked Example): Nền tảng SaaS Quản lý Lịch hẹn Spa/Salon "GlowBook"

- **Bối cảnh**: Startup SaaS B2B tại Việt Nam, gói giá 490.000 VNĐ/tháng (ARPU = 0,49 triệu/tháng), Gross Margin = 80% (`[Giả định]` chi phí cloud/SMS ~98k/tháng). Vốn khởi đầu: 600 triệu VNĐ.
- **TAM / SAM / SOM**:
  - **TAM**: 45.000 cơ sở làm đẹp toàn quốc × 5,88 triệu/năm = **264,6 tỷ VNĐ/năm**.
  - **SAM**: 18.000 cơ sở tại TP.HCM, Hà Nội, Đà Nẵng sẵn sàng dùng SaaS = **105,8 tỷ VNĐ/năm**.
  - **SOM (12 tháng)**: 350 cơ sở trả phí (~1,94% SAM) × 5,88 triệu/năm = **2,06 tỷ VNĐ ARR**.
- **GTM 3 Giai đoạn**:
  - *T1-T3 (Validation)*: Outbound trực tiếp + giới thiệu từ đối tác mỹ phẩm → Mục tiêu 45 khách hàng, hoàn thiện onboarding.
  - *T4-T6 (Channel Fit)*: Chạy Facebook/TikTok Lead Ads + Webinar quản trị Spa → Đạt 140 khách hàng lũy kế, tối ưu CAC ≤ 2,5 triệu.
  - *T7-T12 (Scale)*: Chương trình Referral (tặng 1 tháng dùng miễn phí) + mở rộng đội Telesales → Đạt 350 khách hàng cuối T12.
- **Unit Economics**:
  - CAC = 2,2 triệu VNĐ (`[Giả định]`); Churn tháng = 4% (vòng đời TB 25 tháng).
  - LTV = `(0,49 × 80%) / 4%` = **9,8 triệu VNĐ**.
  - **LTV : CAC = 4,45x** (Đạt chuẩn > 3x); **Payback Period** = `2,2 / (0,49 × 0,8)` = **5,6 tháng**.
  - **Break-even**: Với định phí cố định 110 triệu/tháng → Cần `110 / 0,392` = **281 khách hàng trả phí** (dự kiến hòa vốn tháng thứ 11).
- **Rủi ro trọng yếu**: Khách hàng hủy gói sau 2 tháng vì nhân viên ngại nhập liệu → *Cảnh báo sớm*: Tỷ lệ kích hoạt tuần đầu < 60% → *Giảm thiểu*: Tặng gói cài đặt dữ liệu ban đầu miễn phí trong 48h và tích hợp nhắc lịch qua Zalo OA.
