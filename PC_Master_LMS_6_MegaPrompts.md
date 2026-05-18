# 🚀 PC MASTER BUILDER LMS — 6 MEGA PROMPTS NÂNG CẤP TOÀN DIỆN
> **Mục tiêu:** Đưa PC Master Builder từ prototype lên ngang tầm LMS360.vn (Bách Khoa)
> **Stack giả định:** Next.js 14 App Router · TypeScript · TailwindCSS · Prisma · Supabase · Shadcn/ui
> **Nguyên tắc:** Giữ nguyên màu sắc & logo thương hiệu · Không break layout hiện tại · Từng prompt là 1 sprint độc lập

---

## 📊 BẢNG SO SÁNH: PC MASTER vs LMS360

| Tiêu chí | PC Master Builder (hiện tại) | LMS360.vn (Bách Khoa) |
|---|---|---|
| **Xác thực** | Email + Password cơ bản | SSO, Google, Zalo, OAuth |
| **Hồ sơ học sinh** | Chưa có trang profile | Profile đầy đủ, ảnh đại diện, lịch sử |
| **Bài giảng** | Danh sách bài tĩnh | Video tương tác H5P, slide, quiz nhúng |
| **Hệ thống thi** | Chưa có | Thi trắc nghiệm, tự luận, thi có thời gian |
| **Theo dõi tiến độ** | Dashboard giáo viên cơ bản | Analytics chi tiết, biểu đồ, báo cáo |
| **Gamification** | Chưa có | Điểm thưởng, huy hiệu, bảng xếp hạng |
| **Chứng chỉ** | Chưa có | Chứng chỉ số có QR code |
| **Thông báo** | Chưa có | Thông báo real-time, email, push |
| **Mobile** | Responsive cơ bản | PWA, app-like experience |
| **Thanh toán** | Chưa có | Quản lý gói học phí |

---

# ═══════════════════════════════════════════
# MEGA PROMPT #1 — HỆ THỐNG XÁC THỰC & HỒ SƠ NGƯỜI DÙNG NÂNG CAO
# ═══════════════════════════════════════════

## 🎯 MỤC TIÊU SPRINT NÀY
Xây dựng hệ thống đăng nhập/đăng ký chuyên nghiệp, trang hồ sơ cá nhân đầy đủ, và phân quyền người dùng rõ ràng theo mô hình của LMS360. Giữ nguyên màu nền tối và logo PC Master Builder.

---

## 📋 10 THAY ĐỔI CHI TIẾT

### [1] TRANG ĐĂNG NHẬP — Thiết kế lại hoàn toàn (Split-screen Layout)

**File cần sửa:** `app/login/page.tsx`

```
Thiết kế lại trang login theo layout split-screen 2 cột:
- Cột TRÁI (40%): Branding panel với background gradient từ #0f0f1a đến #1a1a2e, 
  hiển thị logo PC Master Builder lớn, tagline "Học Lắp Ráp · Chinh Phục Công Nghệ", 
  và 3 điểm nổi bật (icon + text): "50+ Linh kiện · AI Guru 24/7 · 100% Web-based".
  Thêm animated floating particles (CSS animation) ở background.
  
- Cột PHẢI (60%): Form đăng nhập với:
  * Tab switcher: [Đăng Nhập] | [Đăng Ký] — animate slide khi switch
  * Input fields có floating label animation (label move lên khi focus)
  * Nút "Đăng nhập với Google" (OAuth) — UI button với icon Google SVG
  * Nút "Đăng nhập với Zalo" — màu xanh Zalo #0068FF
  * Divider "hoặc đăng nhập bằng email"
  * Show/hide password toggle với eye icon
  * "Nhớ đăng nhập" checkbox + "Quên mật khẩu?" link
  * Loading spinner animation trên button khi submit
  * Error toast với shake animation khi sai thông tin

QUAN TRỌNG: Không xóa route /login, chỉ redesign UI. Redirect sau login phải giữ nguyên logic role-based (student → /builder, teacher → /teacher/lessons).
```

---

### [2] TRANG ĐĂNG KÝ — 3-Step Wizard

**File cần tạo:** `app/register/page.tsx`

```
Xây dựng form đăng ký theo dạng Wizard 3 bước với progress bar:

BƯỚC 1 — "Thông tin cơ bản":
  - Họ và tên (required)
  - Email (required, validate format)
  - Mật khẩu (required, strength meter: yếu/trung bình/mạnh hiển thị bằng thanh màu)
  - Xác nhận mật khẩu

BƯỚC 2 — "Bạn là ai?":
  - Radio card chọn vai trò với icon lớn và border glow khi chọn:
    * [🎓 Học sinh] — "Tôi muốn học và thực hành"
    * [👩‍🏫 Giáo viên] — "Tôi muốn dạy và quản lý lớp"
  - Nếu chọn Học sinh: input "Mã lớp" (optional)
  - Nếu chọn Giáo viên: input "Trường/Tổ chức" + "Mã xác thực giáo viên"

BƯỚC 3 — "Hoàn thiện hồ sơ":
  - Upload ảnh đại diện (preview trước khi submit, crop hình vuông)
  - Ngày sinh (date picker)
  - Tỉnh/Thành phố (select dropdown với 63 tỉnh)
  - Checkbox "Tôi đồng ý với Điều khoản dịch vụ"
  - Nút "Hoàn tất đăng ký" → hiện confetti animation khi thành công

Progress bar ở trên cùng: Step 1 [●──] Step 2 [─●─] Step 3 [──●]
Các nút Previous/Next validate từng bước trước khi cho qua.
```

---

### [3] TRANG HỒ SƠ CÁ NHÂN (Profile Page)

**File cần tạo:** `app/profile/page.tsx` & `app/profile/[userId]/page.tsx`

```
Trang /profile hiển thị thông tin đầy đủ của user đang đăng nhập:

HEADER SECTION:
  - Banner cover photo (1200x300px, upload được, default là gradient brand)
  - Avatar tròn 120px overlap lên banner (click để đổi ảnh)
  - Tên + vai trò badge (Học sinh / Giáo viên / Admin)
  - Nút "Chỉnh sửa hồ sơ" → mở modal edit inline

STATS BAR (4 ô ngang):
  - 🎓 Bài học hoàn thành: X/Y
  - ⏱️ Tổng giờ học: X giờ
  - 🏆 Điểm tích lũy: X XP
  - 📜 Chứng chỉ đạt được: X

TAB NAVIGATION: [Hoạt động] [Kết quả thi] [Huy hiệu] [Cài đặt]

TAB "Hoạt động":
  - Timeline dọc các hoạt động gần đây: "Hoàn thành bài X", "Đạt điểm Y trong kỳ thi Z"
  - Heatmap calendar kiểu GitHub (365 ngày, màu xanh lá theo tần suất học)

TAB "Kết quả thi":
  - Bảng lịch sử thi: Tên bài thi | Ngày | Điểm | Xếp loại | Nút "Xem chi tiết"

TAB "Huy hiệu":
  - Grid các badge đã unlock (màu) và chưa unlock (grayscale + lock icon)

TAB "Cài đặt":
  - Form đổi mật khẩu
  - Toggle thông báo email
  - Nút xóa tài khoản (có confirm dialog)
```

---

### [4] HỆ THỐNG PHÂN QUYỀN (Role-Based Access Control)

**File cần tạo:** `lib/auth/rbac.ts` + `middleware.ts`

```
Implement RBAC với 4 roles:
  - STUDENT: chỉ xem bài học, làm bài thi, xem kết quả của mình
  - TEACHER: tất cả quyền Student + tạo bài học, tạo đề thi, xem báo cáo lớp
  - ADMIN: tất cả quyền + quản lý user, cấu hình hệ thống
  - GUEST: chỉ xem landing page

Tạo middleware Next.js kiểm tra role trước khi cho vào route:
  - /builder → STUDENT, TEACHER, ADMIN
  - /teacher/* → TEACHER, ADMIN only → redirect /login nếu không đủ quyền
  - /admin/* → ADMIN only
  - /profile → mọi role đã đăng nhập

Hiển thị UI tương ứng role:
  - Navbar: Student thấy [Học · Thi · Hồ sơ], Teacher thấy thêm [Quản lý · Báo cáo]
  - Protected components dùng <RoleGuard role="TEACHER"> wrapper
  
Thêm "Chế độ demo" cho khách: nút "Thử không cần đăng ký" → vào builder với account
tạm thời, không lưu data, hiện banner "Đăng ký để lưu tiến độ".
```

---

### [5] QUÊN MẬT KHẨU & XÁC THỰC EMAIL

**File cần tạo:** `app/forgot-password/page.tsx` + `app/reset-password/page.tsx`

```
Flow quên mật khẩu hoàn chỉnh:

1. /forgot-password: 
   - Input email → nút "Gửi link đặt lại"
   - Sau submit: hiện màn "Kiểm tra email" với animation phong bì bay
   - Gửi email qua Resend API hoặc Nodemailer

2. /reset-password?token=xxx:
   - Validate token (hết hạn sau 1 giờ)
   - Form nhập mật khẩu mới + xác nhận
   - Strength meter realtime
   - Sau reset: tự động login và redirect về dashboard

3. Xác thực email khi đăng ký mới:
   - Gửi email với OTP 6 số (có hiệu lực 10 phút)
   - Trang /verify-email: 6 ô input tự động focus next khi nhập
   - Nút "Gửi lại mã" có countdown 60 giây
```

---

### [6] NAVBAR THÔNG MINH — Responsive & Role-aware

**File cần sửa:** `components/Navbar.tsx`

```
Nâng cấp Navbar hiện tại:

DESKTOP:
  - Logo bên trái
  - Menu giữa: dạng pill navigation với active indicator slide animation
    * Học sinh: [Trang chủ] [Bài học] [Kỳ thi] [Bảng xếp hạng]
    * Giáo viên: [Dashboard] [Bài học] [Đề thi] [Lớp học] [Báo cáo]
  - Bên phải: 
    * 🔔 Icon thông báo với badge đỏ số chưa đọc (click mở dropdown)
    * Avatar user → dropdown: [Hồ sơ] [Cài đặt] [Đăng xuất]

MOBILE (hamburger menu):
  - Slide-in drawer từ trái
  - User info ở trên cùng drawer
  - Menu items với icon
  - Bottom: nút Đăng xuất màu đỏ

Scroll behavior:
  - Khi scroll xuống >100px: navbar thu nhỏ (padding giảm) + backdrop-blur tăng
  - Khi scroll lên: hiện lại full size
  - Dùng framer-motion hoặc CSS transition
```

---

### [7] SESSION MANAGEMENT & AUTO-LOGOUT

**File cần tạo:** `hooks/useSession.ts` + `components/SessionWarning.tsx`

```
Quản lý phiên đăng nhập an toàn:

- Session timeout sau 30 phút không hoạt động
- 5 phút trước khi hết hạn: hiện modal cảnh báo với countdown timer
  * Nút "Tiếp tục làm việc" → reset timer
  * Nút "Đăng xuất" → clear session
  * Nếu không tương tác → tự logout, redirect /login với toast "Phiên làm việc đã hết hạn"

- "Remember me" 30 ngày: lưu refresh token encrypted trong httpOnly cookie

- Hiện banner nếu user đang đăng nhập trên nhiều tab: 
  "Phát hiện đăng nhập trên tab khác" với sync button

- useSession hook trả về: { user, role, isLoading, logout, refreshToken }
```

---

### [8] TRANG ADMIN — QUẢN LÝ NGƯỜI DÙNG

**File cần tạo:** `app/admin/users/page.tsx`

```
Dashboard admin quản lý toàn bộ user:

HEADER: Stats tổng: [Tổng user] [Học sinh] [Giáo viên] [Hoạt động hôm nay]

BẢNG USER (DataTable):
  Cột: Avatar | Tên | Email | Vai trò | Ngày tạo | Trạng thái | Hành động
  
  Features:
  - Tìm kiếm realtime theo tên/email
  - Filter theo vai trò (All/Student/Teacher/Admin)
  - Filter theo trạng thái (Hoạt động/Bị khóa/Chờ xác thực)
  - Sort theo tên, ngày, điểm
  - Bulk actions: Chọn nhiều → Xóa / Đổi vai trò / Gửi email
  - Pagination 20 user/trang
  - Click vào row mở drawer chi tiết user
  
  Drawer chi tiết user:
  - Thông tin đầy đủ + lịch sử hoạt động
  - Toggle kích hoạt/khóa tài khoản (có lý do)
  - Nút "Đổi vai trò" → select dropdown
  - Nút "Gửi email" → mở modal compose
  - Nút "Xem profile" → link sang /profile/userId
```

---

### [9] ĐĂNG NHẬP BẰNG MÃ QR (Quick Login)

**File cần tạo:** `app/login/qr/page.tsx`

```
Tính năng đăng nhập nhanh bằng QR code (tiện trong lớp học):

Luồng hoạt động:
1. Giáo viên trên màn hình máy tính vào /login → tab "QR Login"
2. Hệ thống hiện QR code (refresh mỗi 30 giây, có countdown)
3. Học sinh mở app/web trên điện thoại → quét QR
4. Điện thoại hiện "Xác nhận đăng nhập trên thiết bị Windows/Chrome?"
5. Nhấn Xác nhận → máy tính tự động đăng nhập (WebSocket polling)

UI:
- QR code tầm 250x250px với logo PC Master ở giữa
- Countdown ring animation xung quanh QR
- Instructions "Mở PC Master trên điện thoại → Quét mã"
- Fallback: "Không quét được? Nhập mã 8 số: XXXX-XXXX"
```

---

### [10] ONBOARDING WIZARD CHO USER MỚI

**File cần tạo:** `components/Onboarding.tsx`

```
Lần đầu đăng nhập (isFirstLogin = true) → hiện Onboarding overlay:

BƯỚC 1 — Chào mừng:
  - Animation tên user xuất hiện + confetti
  - "Chào mừng [Tên] đến với PC Master Builder! 🎉"

BƯỚC 2 — Tour tính năng (Tooltip-based tour):
  - Dùng thư viện react-joyride hoặc tự build
  - Highlight từng phần UI với tooltip giải thích:
    * Navbar menu
    * Builder (PC Lab)
    * AI Guru button
    * Bài học

BƯỚC 3 — Chọn mục tiêu học:
  - Card chọn: "Chuẩn bị thi THPT" / "Học nghề IT" / "Tìm hiểu tự học" / "Dạy học"
  - Dựa vào chọn → gợi ý lộ trình học phù hợp

BƯỚC 4 — Cài đặt nhanh:
  - Toggle thông báo email
  - Chọn ngôn ngữ (VI/EN)
  - Chọn theme (Dark/Light)

Có thể bỏ qua ("Skip tour"), lưu flag vào user settings.
```

---

**📦 DEPENDENCIES CẦN CÀI:**
```bash
npm install next-auth @auth/prisma-adapter
npm install react-hook-form @hookform/resolvers zod
npm install react-joyride
npm install canvas-confetti
npm install qrcode.react
npm install resend
```

**⚠️ LƯU Ý QUAN TRỌNG:**
- Chạy `npx prisma migrate dev` sau khi thêm fields mới vào schema
- Tất cả route mới phải test với cả 3 role: student, teacher, admin
- Giữ màu brand: `--primary: #6366f1` (indigo) hoặc màu hiện tại của web

---

# ═══════════════════════════════════════════
# MEGA PROMPT #2 — HỆ THỐNG BÀI GIẢNG & NỘI DUNG HỌC TẬP TƯƠNG TÁC
# ═══════════════════════════════════════════

## 🎯 MỤC TIÊU SPRINT NÀY
Nâng cấp hệ thống bài giảng từ danh sách tĩnh lên ngang tầm LMS360 với video tương tác, progress tracking theo từng bài, hệ thống note và bookmark, và giao diện học viên trực quan. Giữ nguyên layout teacher dashboard hiện tại, chỉ bổ sung.

---

## 📋 10 THAY ĐỔI CHI TIẾT

### [1] TRANG DANH SÁCH KHÓA HỌC (Course Catalog)

**File cần tạo:** `app/courses/page.tsx`

```
Xây dựng trang /courses — trung tâm học tập chính:

HEADER:
  - Search bar lớn với placeholder "Tìm kiếm bài học, chủ đề..."
  - Autocomplete dropdown hiện gợi ý khi gõ

FILTER SIDEBAR (desktop) / Bottom sheet (mobile):
  - Chủ đề: [Linh kiện CPU] [Mainboard] [RAM] [GPU] [PSU] [Storage] [Cooling] [Cấu hình PC]
  - Cấp độ: [Mới bắt đầu] [Trung cấp] [Nâng cao]
  - Loại: [Video] [Bài đọc] [Lab thực hành] [Quiz]
  - Trạng thái: [Tất cả] [Chưa học] [Đang học] [Đã hoàn thành]

COURSE GRID (3 cột desktop, 1 cột mobile):
  Mỗi course card:
  - Thumbnail (16:9, gradient fallback với icon chủ đề)
  - Badge cấp độ (màu xanh/vàng/đỏ)
  - Tên bài học
  - Mô tả ngắn (2 dòng truncate)
  - Progress bar nếu đang học (x% hoàn thành)
  - Thời lượng ước tính + số bài
  - Nút [Bắt đầu học] hoặc [Tiếp tục] hoặc [Xem lại]
  - Hover: card lift lên 4px + shadow

FEATURED SECTION (trên grid):
  - Carousel "Đề xuất cho bạn" — 4 bài dựa theo lịch sử học
  - Banner "Bài mới nhất" + "Phổ biến nhất"
```

---

### [2] TRANG CHI TIẾT BÀI HỌC (Lesson Detail Page)

**File cần tạo:** `app/courses/[courseId]/lessons/[lessonId]/page.tsx`

```
Layout 2 cột kiểu YouTube/Udemy:

CỘT TRÁI (70%) — Nội dung chính:
  A. Nếu bài có VIDEO:
    - Video player custom (không dùng YouTube iframe trực tiếp)
    - Controls: Play/Pause · Timeline scrub · Volume · 0.75x/1x/1.25x/1.5x/2x speed
    - Fullscreen · Picture-in-Picture
    - Phụ đề (VTT) toggle
    - Tua đến chương (chapters/timestamps) — click timeline jump
    - Tự động sang bài tiếp theo sau 5 giây (có countdown + nút hủy)
    
  B. Nếu bài là BÀI ĐỌC:
    - Renderer MDX với syntax highlighting cho code block
    - Heading tự động tạo anchor links
    - Reading progress bar ở top (fill theo scroll)
    - Estimated reading time
    
  C. Nếu bài là LAB (Builder):
    - Embed /builder component inline hoặc nút "Mở Lab đầy đủ"
    - Checklist nhiệm vụ cần hoàn thành trong lab

DƯỚI content:
  - Tab [Ghi chú] [Hỏi đáp] [Tài nguyên]
  
  Tab Ghi chú:
    - Textarea để user ghi chú riêng tư (auto-save debounce 2s)
    - Nút ghi chú theo timestamp video "Ghi chú tại 3:24"
    - Danh sách ghi chú có timestamp → click nhảy đến đó
    
  Tab Hỏi đáp:
    - Textarea hỏi + submit
    - List câu hỏi + câu trả lời (teacher hoặc AI Guru trả lời)
    - Upvote câu hỏi hay

CỘT PHẢI (30%) — Sidebar:
  - Danh sách tất cả bài trong khóa
  - Checkmark bài đã hoàn thành, icon lock bài chưa unlock
  - Progress tổng khóa "7/12 bài · 58%"
  - Estimated time còn lại
  - Nút "Thi thử ngay" (link đến quiz của bài này)
```

---

### [3] HỆ THỐNG THEO DÕI TIẾN ĐỘ (Progress Tracking)

**File cần tạo:** `lib/progress.ts` + `hooks/useProgress.ts`

```
Tracking học tập chi tiết:

DATABASE SCHEMA (thêm vào Prisma):
  model LessonProgress {
    id          String   @id
    userId      String
    lessonId    String
    courseId    String
    status      ProgressStatus  // NOT_STARTED, IN_PROGRESS, COMPLETED
    watchedSeconds  Int     @default(0)  // video seconds watched
    totalSeconds    Int     // total video duration
    completedAt     DateTime?
    lastWatchedAt   DateTime
    notes           Json?   // [{timestamp, content}]
    @@unique([userId, lessonId])
  }

LOGIC:
  - Video: cập nhật watchedSeconds mỗi 10 giây (debounce)
  - Đánh dấu COMPLETED khi:
    * Video: xem >85% tổng thời lượng
    * Bài đọc: scroll đến >90% trang
    * Lab: hoàn thành tất cả checklist
  - Khóa bài tiếp theo cho đến khi bài hiện tại COMPLETED (optional setting của giáo viên)
  - Certificate unlock khi hoàn thành 100% khóa

API ROUTES:
  POST /api/progress/update — { lessonId, seconds, action }
  GET  /api/progress/course/[courseId] — trả về progress toàn khóa
  GET  /api/progress/user/[userId] — trả về progress tất cả khóa
```

---

### [4] TRÌNH SOẠN THẢO BÀI GIẢNG CHO GIÁO VIÊN (Rich Editor)

**File cần sửa:** `app/teacher/lessons/create/page.tsx`

```
Nâng cấp form tạo bài học lên rich editor:

SIDEBAR TRÁI — Block Picker:
  Kéo thả các block vào editor:
  - 📝 Text (heading H1-H4, paragraph, quote)
  - 🖼️ Image (upload hoặc URL, caption)
  - 🎬 Video (upload MP4 hoặc nhúng YouTube/Vimeo URL)
  - 💻 Code Block (syntax highlight, copy button)
  - 📊 Bảng (table editor)
  - ❓ Quiz nhúng (câu hỏi trắc nghiệm ngay trong bài)
  - 🔧 Lab Task (checklist nhiệm vụ thực hành)
  - 📎 File đính kèm (PDF, slides)
  - 💡 Callout Box (Info/Warning/Success/Danger)

EDITOR CHÍNH:
  - Dùng BlockNote hoặc TipTap editor
  - Toolbar nổi khi select text
  - Drag & drop reorder blocks
  - Preview mode (xem như học sinh sẽ thấy)

SIDEBAR PHẢI — Cài đặt bài:
  - Tên bài học
  - Mô tả ngắn
  - Thumbnail upload
  - Danh mục + tags
  - Cấp độ (Cơ bản/Trung bình/Nâng cao)
  - Thứ tự trong khóa (number input)
  - Unlock điều kiện: [Tự do] [Sau khi hoàn thành bài X]
  - Publish toggle (Draft/Published)
  - Estimated duration input

AUTO-SAVE mỗi 30 giây với "Lưu tự động lúc 14:32" indicator.
```

---

### [5] VIDEO PLAYER TƯƠNG TÁC — Câu hỏi Pop-up Trong Video

**File cần tạo:** `components/InteractiveVideoPlayer.tsx`

```
Giáo viên có thể chèn câu hỏi vào video tại timestamp cụ thể:

CÁCH HOẠT ĐỘNG:
  1. Khi dạy tạo video, cài đặt quiz tại timestamp (ví dụ 2:30)
  2. Học sinh xem đến 2:30 → video TỰ PAUSE
  3. Hiện modal câu hỏi trắc nghiệm overlay trên video
  4. Học sinh trả lời → [Đúng] flash xanh + explain · [Sai] flash đỏ + gợi ý
  5. Nút "Tiếp tục xem" → video resume từ đúng timestamp

CÀI ĐẶT GIÁO VIÊN (khi tạo bài):
  - Danh sách timestamps có câu hỏi
  - Nút "+ Thêm câu hỏi tại [HH:MM:SS]"
  - Form: câu hỏi + 4 lựa chọn + đáp án + giải thích

UI POP-UP:
  - Background blur video phía sau
  - Card trắng bo tròn slide-in từ dưới
  - Timer 30 giây (progress ring) — optional
  - Câu hỏi bold + 4 option buttons
  - Sau trả lời: "✓ Chính xác! CPU socket AM5 dùng cho thế hệ Ryzen 7000"

Lưu kết quả quiz-in-video vào database (tính vào điểm tổng kết).
```

---

### [6] HỆ THỐNG BOOKMARK & YÊU THÍCH

**File cần tạo:** `components/BookmarkButton.tsx` + `app/saved/page.tsx`

```
Cho phép học sinh lưu nội dung quan trọng:

BOOKMARK BUTTON:
  - Icon bookmark trên mỗi bài học card và trong video player
  - Click toggle: outline → filled với animation "pop" scale
  - Optimistic update (UI phản hồi ngay, rồi mới sync server)
  - Toast "Đã lưu vào mục Yêu thích"

TRANG /saved:
  - Tab [Bài học] [Đoạn video] [Ghi chú] [Câu hỏi thi]
  - Bài học đã bookmark: danh sách với thumbnail + progress
  - Đoạn video: hiện với timestamp "Lưu tại 3:24 · Bài Cài đặt CPU"
    * Click → mở bài + seek đến timestamp
  - Sort: [Gần đây nhất] [Tên A-Z] [Khóa học]
  - Nút xóa từng item hoặc "Xóa tất cả"
  - Export ghi chú ra PDF (dùng jsPDF)
```

---

### [7] AI GURU — NÂNG CẤP TRỢ LÝ HỌC TẬP

**File cần sửa:** AI Guru component hiện có

```
Nâng cấp AI Guru từ chatbot đơn giản thành Learning Assistant:

CỬA SỔ CHAT (floating, có thể resize & move):
  - Header: "AI Guru 🤖" + badge "Online" xanh + nút minimize/expand
  - Chat history: bubble user (phải) và Guru (trái)
  - Typing indicator "..." animation khi Guru đang nghĩ
  - Markdown render trong tin nhắn Guru (bold, list, code)
  - Nút copy tin nhắn Guru

CONTEXT-AWARE (biết bài đang học):
  - Tự động inject context: "User đang xem bài [Tên bài] tại [X:XX video]"
  - Nút nhanh (Quick Actions):
    * "Giải thích lại khái niệm này"
    * "Cho tôi ví dụ thực tế"
    * "So sánh với [component khác]"
    * "Tôi nên học gì tiếp theo?"

LỊCH SỬ CHAT:
  - Lưu lịch sử theo session và theo bài học
  - Sidebar "Cuộc hội thoại" dropdown → chọn lịch sử cũ
  - Export lịch sử ra TXT/PDF

GIỚI HẠN DÙNG:
  - Free: 20 tin nhắn/ngày
  - Hiện progress bar "Còn 8/20 câu hỏi hôm nay"
  - Khi hết: "Bạn đã dùng hết lượt hôm nay. Reset lúc 00:00"
```

---

### [8] HỆ THỐNG THẢO LUẬN THEO BÀI HỌC (Discussion Forum)

**File cần tạo:** `app/courses/[courseId]/lessons/[lessonId]/discussion/page.tsx`

```
Forum Q&A cho từng bài học:

GIAO DIỆN:
  - Sort: [Mới nhất] [Nhiều vote nhất] [Chưa có câu trả lời]
  - Filter: [Tất cả] [Câu hỏi] [Thảo luận] [Báo lỗi]

MỖI POST:
  - Avatar + tên + vai trò badge (Học sinh / Giáo viên) + thời gian
  - Nội dung (hỗ trợ Markdown, ảnh inline)
  - Upvote (thumb up) button + số vote
  - Nút Reply (threaded comment, max 2 cấp)
  - Giáo viên có thể "Pin" câu hỏi quan trọng → hiện đầu
  - "Đánh dấu là câu trả lời chính xác" (checkmark xanh lá)
  
TẠOO POST MỚI:
  - Textarea có rich text nhỏ gọn
  - Upload ảnh attach
  - Mention @username
  - Submit → optimistic update

NOTIFICATION:
  - User nhận thông báo khi reply vào post của mình
  - Giáo viên nhận thông báo khi có câu hỏi mới
```

---

### [9] LỘ TRÌNH HỌC TẬP (Learning Path — Roadmap Visual)

**File cần tạo:** `app/roadmap/page.tsx`

```
Trang /roadmap hiển thị lộ trình học dạng flow chart:

VISUAL ROADMAP:
  - Dùng React Flow hoặc custom SVG
  - Các node = bài học, kết nối bằng đường mũi tên
  - Node trạng thái:
    * ✅ Hoàn thành: màu xanh, filled
    * 🔵 Đang học: màu brand, pulse animation
    * 🔒 Chưa mở khóa: grayscale, lock icon
    * ⭕ Chưa bắt đầu: outline only

LAYOUT:
  - Chiều ngang scroll (horizontal flow)
  - Nhóm theo chủ đề: "Cơ bản PC" → "Linh kiện nâng cao" → "Cấu hình thực tế" → "Kỳ thi"
  - Click node → hiện tooltip: Tên bài + Mô tả + [Bắt đầu ngay]
  - Zoom in/out, pan

SIDEBAR:
  - Progress tổng: "Bạn đã hoàn thành 45% lộ trình"
  - Estimated time to complete: "Còn khoảng 8 giờ 30 phút"
  - Next recommended: card bài tiếp theo nên học
  - Milestones: đạt được badge/chứng chỉ ở node nào

CÀI ĐẶT GIÁO VIÊN:
  - Kéo thả sắp xếp node
  - Vẽ kết nối giữa các bài (prerequisite)
  - Group bài theo milestone
```

---

### [10] TRANG DASHBOARD HỌC SINH — MY LEARNING

**File cần tạo:** `app/dashboard/page.tsx` (student view)

```
Trang chính học sinh sau khi đăng nhập:

GREETING SECTION:
  - "Chào buổi sáng, [Tên]! ☀️" (thay đổi theo giờ)
  - Streak học tập: "🔥 5 ngày liên tiếp!" với flame animation
  - Quote ngẫu nhiên về học tập/công nghệ

MY LEARNING SECTION:
  - "Tiếp tục học" → card bài đang dở dang gần nhất, có nút "Tiếp tục"
  - Progress bar + "Còn X bài nữa để hoàn thành"

STATS OVERVIEW (4 card):
  - 📖 Bài học hôm nay: X bài
  - ⏱️ Thời gian học tuần này: X giờ (so với tuần trước: +/-%)
  - ✅ Bài thi đã làm: X
  - 🏆 Điểm XP tích lũy: X

UPCOMING (bài sắp học, kỳ thi sắp tới):
  - Timeline dạng list: Icon loại | Tên | Ngày | Action button

ACTIVITY HEATMAP:
  - Calendar 12 tuần gần nhất
  - Màu theo cường độ học (nhạt → đậm)

RECOMMENDED NEXT:
  - Grid 3 bài gợi ý dựa theo AI hoặc progress (collaborative filtering đơn giản)
```

---

**📦 DEPENDENCIES CẦN CÀI:**
```bash
npm install @blocknote/react @blocknote/mantine
npm install react-player
npm install react-flow-renderer  
npm install jspdf html2canvas
npm install @tiptap/react @tiptap/starter-kit
npm install react-markdown remark-gfm
```

---

# ═══════════════════════════════════════════
# MEGA PROMPT #3 — HỆ THỐNG THI & KIỂM TRA TOÀN DIỆN
# ═══════════════════════════════════════════

## 🎯 MỤC TIÊU SPRINT NÀY
Đây là sprint QUAN TRỌNG NHẤT — xây dựng hệ thống thi đầy đủ bao gồm: thi trắc nghiệm, thi tự luận, thi thực hành (PC Lab), quiz nhanh, thi theo lớp có giám sát, và hệ thống chấm điểm tự động. Đây là tính năng chủ lực mà LMS360 có nhưng PC Master hoàn toàn thiếu.

---

## 📋 10 THAY ĐỔI CHI TIẾT

### [1] MODULE TẠO ĐỀ THI (Exam Builder — Teacher)

**File cần tạo:** `app/teacher/exams/create/page.tsx`

```
Trình soạn đề thi chuyên nghiệp:

LAYOUT 2 CỘT:
  CỘT TRÁI — Ngân hàng câu hỏi:
    - Search câu hỏi theo từ khóa, chủ đề, độ khó
    - Filter: [Trắc nghiệm 1 đáp án] [Trắc nghiệm nhiều đáp án] [Điền từ] [Đúng/Sai] [Tự luận ngắn]
    - Danh sách câu hỏi → drag vào cột phải hoặc nút "+ Thêm"
    - Nút "Tạo câu hỏi mới" → mở modal nhanh
    
  CỘT PHẢI — Đề thi:
    - Danh sách câu hỏi đã chọn (drag reorder)
    - Mỗi câu: số thứ tự + preview + điểm số + nút xóa
    - "Trộn câu hỏi" toggle (shuffle khi thi)
    - "Trộn đáp án" toggle (shuffle options)
    - Tổng điểm tự tính (sum)

FORM CÀI ĐẶT ĐỀ THI (sidebar phải):
  - Tên kỳ thi
  - Mô tả + hướng dẫn làm bài
  - Thời gian làm bài: [15] [30] [45] [60] [90] phút hoặc nhập tay
  - Ngày mở đề → Ngày đóng đề (date range picker)
  - Số lần thi tối đa (1/2/3/Không giới hạn)
  - Hiện đáp án sau khi nộp: [Ngay lập tức] [Sau khi đóng đề] [Không hiện]
  - Ngẫu nhiên hóa: [Câu hỏi] [Đáp án] [Cả hai] [Không]
  - Điểm qua môn: input % (mặc định 50%)
  - Bật/tắt chống gian lận (anti-cheat)
```

---

### [2] NGÂN HÀNG CÂU HỎI (Question Bank)

**File cần tạo:** `app/teacher/questions/page.tsx`

```
Quản lý ngân hàng câu hỏi tập trung:

TRANG CHÍNH:
  - Stats: Tổng câu hỏi | Theo chủ đề | Theo độ khó
  - Bảng câu hỏi: ID | Nội dung (truncate) | Loại | Chủ đề | Độ khó | Số lần dùng | Hành động
  - Import hàng loạt từ file Excel/CSV (template download sẵn)
  - Export ra Excel

FORM TẠO CÂU HỎI — 5 LOẠI:

  LOẠI 1 — Trắc nghiệm 1 đáp án (Multiple Choice):
    Câu hỏi: [Rich text editor mini]
    Đáp án A: [input] [Radio chọn đúng]
    Đáp án B: [input] [Radio]
    Đáp án C: [input] [Radio]  
    Đáp án D: [input] [Radio]
    [+ Thêm lựa chọn E, F]
    Giải thích (hiện sau khi thi): [textarea]
    Điểm số: [input number]
    
  LOẠI 2 — Trắc nghiệm nhiều đáp án:
    Câu hỏi: [rich text]
    Các đáp án: checkbox thay vì radio
    
  LOẠI 3 — Đúng / Sai:
    Câu hỏi: [rich text]
    Đáp án: [Đúng ●] [Sai ●]
    
  LOẠI 4 — Điền vào chỗ trống:
    Câu có ___ → user điền text
    Đáp án chấp nhận: ["cpu", "CPU", "bộ xử lý"] (không phân biệt hoa thường)
    
  LOẠI 5 — Tự luận ngắn:
    Câu hỏi
    Gợi ý chấm điểm (rubric) cho giáo viên
    Không auto-grade → chờ giáo viên chấm thủ công

Thêm: Image/Diagram vào câu hỏi (upload)
Thêm: Tag label màu sắc theo chủ đề
```

---

### [3] PHÒNG THI — GIAO DIỆN LÀM BÀI THI (Exam Room)

**File cần tạo:** `app/exam/[examId]/take/page.tsx`

```
Giao diện phòng thi chuyên nghiệp — FULL SCREEN mode:

PRE-EXAM SCREEN (trước khi vào thi):
  - Tên kỳ thi + Mô tả
  - Thông tin: Số câu | Thời gian | Số lần còn lại
  - Hướng dẫn làm bài (accordion)
  - "Kết nối internet của bạn: ✅ Ổn định"
  - Nút to "🚀 Bắt đầu làm bài" → confirm dialog "Sau khi bắt đầu, thời gian sẽ chạy"

GIAO DIỆN PHÒNG THI (full screen):
  
  HEADER (fixed top):
    - Logo nhỏ + Tên kỳ thi
    - Đồng hồ đếm ngược: [MM:SS] — màu đỏ khi còn < 5 phút, nhấp nháy khi < 1 phút
    - Tiến độ: "Câu 7/30" + progress bar
    - Nút "Nộp bài" (confirm trước khi nộp)
    
  BODY:
    CỘT TRÁI (70%) — Câu hỏi:
      - Số câu + tag độ khó (🟢🟡🔴)
      - Nội dung câu hỏi (hỗ trợ image, math formula KaTeX)
      - Các đáp án (radio/checkbox/input)
      - Nút "🚩 Đánh dấu xem lại" toggle
      - Nút [← Câu trước] [Câu sau →]
      
    CỘT PHẢI (30%) — Navigator:
      - Grid số câu (1-30):
        * Trắng: chưa trả lời
        * Xanh: đã trả lời
        * Vàng: đã đánh dấu xem lại
        * Click → nhảy đến câu đó
      - Tóm tắt: "Đã trả lời 20/30 · Đánh dấu 3 câu"
      
  ANTI-CHEAT (bật bởi giáo viên):
    - Phát hiện chuyển tab: "⚠️ Bạn vừa rời khỏi phòng thi (lần 1/3)"
    - Sau 3 lần: tự nộp bài
    - Chặn chuột phải (context menu)
    - Tắt copy/paste (Ctrl+C/V)
    - Full screen mode → cảnh báo nếu exit
```

---

### [4] TRANG KẾT QUẢ THI (Exam Result Page)

**File cần tạo:** `app/exam/[examId]/result/[attemptId]/page.tsx`

```
Trang kết quả thi sau khi nộp:

HERO SECTION:
  - Animation tùy kết quả:
    * ≥ Pass (điểm qua): confetti + "🎉 Chúc mừng bạn đã qua!" + màu xanh
    * < Pass: "💪 Tiếc quá! Hãy thử lại!" + màu vàng/đỏ
  - Điểm số lớn ở giữa: "85/100" với circular progress ring
  - Xếp loại: Xuất sắc (≥90) / Giỏi (≥80) / Khá (≥65) / Trung bình (≥50) / Yếu (<50)
  - Thời gian làm bài: "Bạn làm trong 23 phút 15 giây"
  - Xếp hạng trong lớp: "Top 5 lớp 🏆"

STATS BREAKDOWN:
  - Donut chart: Đúng (xanh) / Sai (đỏ) / Bỏ trống (xám)
  - Điểm theo chủ đề: Horizontal bar chart
    * CPU & Mainboard: 9/10
    * RAM & Storage: 6/10
    * GPU & PSU: 7/10

REVIEW CÂU HỎI (nếu giáo viên cho phép):
  - Accordion list từng câu:
    * ✅ Câu đúng: highlight xanh đáp án chọn
    * ❌ Câu sai: highlight đỏ đáp án sai + highlight xanh đáp án đúng
    * Giải thích chi tiết bên dưới
    
ACTIONS:
  - "📄 Tải kết quả PDF"
  - "🔄 Thi lại" (nếu còn lượt)
  - "📚 Ôn tập bài yếu" → link đến bài học liên quan câu sai
  - "🏆 Chia sẻ kết quả" → modal share link
```

---

### [5] KỲ THI THỰC HÀNH — TÍCH HỢP PC LAB

**File cần tạo:** `app/exam/[examId]/lab-exam/page.tsx`

```
Loại kỳ thi đặc biệt — thi lắp ráp PC trong Lab:

CẤU TRÚC:
  - Phần 1 (30 phút): Trắc nghiệm lý thuyết PC (30 câu)
  - Phần 2 (30 phút): Thực hành trong PC Lab 2D

PHẦN THỰC HÀNH:
  - Giáo viên tạo "Scenario": "Lắp ráp PC cho văn phòng, ngân sách 15 triệu, chạy Office và Zoom"
  - Học sinh vào Builder → lắp ráp
  - Hệ thống auto-check khi học sinh nhấn "Nộp Lab":
    ✅ Đủ linh kiện cơ bản (CPU, RAM, Mainboard, PSU, Storage)
    ✅ TDP tổng không vượt quá PSU capacity
    ✅ CPU socket match Mainboard socket
    ✅ RAM tương thích (DDR4/DDR5, speed)
    ✅ Ngân sách không vượt quá 15 triệu
    ⭐ Bonus: Chọn linh kiện có giá/hiệu năng tốt nhất
    
  - Chấm điểm tự động theo checklist (mỗi tiêu chí 1 điểm)
  - Giáo viên có thể xem cấu hình của từng học sinh

TIMER CHUNG:
  - Đồng hồ đếm ngược cho toàn bài (60 phút)
  - Chuyển giữa Phần 1 và Phần 2 tự do trong thời gian
```

---

### [6] QUẢN LÝ KỲ THI — GIÁO VIÊN (Exam Management Dashboard)

**File cần tạo:** `app/teacher/exams/page.tsx`

```
Trung tâm quản lý tất cả kỳ thi của giáo viên:

DANH SÁCH KỲ THI:
  - Tab: [Sắp diễn ra] [Đang diễn ra] [Đã kết thúc] [Nháp]
  - Table: Tên | Lớp | Thời gian | Số học sinh | Tỷ lệ nộp | Điểm TB | Hành động
  - Hành động: [👁 Xem] [✏️ Sửa] [📊 Báo cáo] [📋 Nhân bản] [🗑 Xóa]

KHI ĐANG DIỄN RA — LIVE MONITOR:
  - Danh sách học sinh đang làm bài (realtime, WebSocket)
  - Mỗi học sinh: Avatar + Tên + Tiến độ "15/30 câu" + Thời gian còn lại
  - Học sinh nào submit → hiện ✅ và điểm ngay
  - Nút "Gửi thông báo đến lớp" (broadcast message)
  - Nút "Thêm thời gian 10 phút" (emergency)
  - Nút "Kết thúc sớm" → auto submit tất cả

SAU KỲ THI — BÁO CÁO:
  - Histogram phân bố điểm
  - Danh sách học sinh + điểm + thời gian nộp + số lần thi
  - Highlight câu hỏi bị sai nhiều nhất (>60% sai)
  - Export Excel: tên, điểm, ngày, thời gian làm
```

---

### [7] QUIZ NHANH — MINI QUIZ (5-10 câu, không giám sát)

**File cần tạo:** `app/quiz/[quizId]/page.tsx`

```
Quiz kiểu Kahoot/Quizlet — học và ôn nhanh:

GIAO DIỆN:
  - Full screen, 1 câu 1 màn hình
  - Màu nền đổi theo đáp án (giống Kahoot)
  - Progress bar top
  - Câu hỏi to, rõ
  - 4 nút đáp án màu sắc khác nhau (A=xanh, B=đỏ, C=vàng, D=tím)
  - Timer bar chạy (10 giây mặc định) — hết giờ tự chuyển
  
SAU MỖI CÂU:
  - Flash kết quả 2 giây: ✅ Đúng! / ❌ Sai! Đáp án: [X]
  - Giải thích ngắn (1-2 câu)
  - Điểm thưởng: +100 nếu đúng, +50 nếu đúng nhưng chậm
  - Streak bonus: 3 câu liên tiếp đúng → "+150 🔥"

KẾT QUẢ QUIZ:
  - Tổng điểm + animation
  - "Xuất sắc! Bạn đúng 8/10 câu" 
  - Nút [Làm lại] [Xem đáp án sai] [Chia sẻ điểm]
  - Lưu vào lịch sử kết quả

GIÁO VIÊN TẠO QUIZ:
  - Chọn từ ngân hàng câu hỏi
  - Set thời gian mỗi câu (5-30 giây)
  - Chia sẻ link quiz cho lớp
  - Chế độ Class Mode: học sinh join bằng mã phòng → làm đồng thời → leaderboard live
```

---

### [8] LỊCH SỬ THI & PHÂN TÍCH CÁ NHÂN (Student Analytics)

**File cần tạo:** `app/my-exams/page.tsx`

```
Trang lịch sử và phân tích kết quả thi của học sinh:

OVERVIEW CARDS:
  - Tổng số bài thi đã làm
  - Điểm trung bình tổng
  - Điểm cao nhất đạt được
  - Tỷ lệ qua môn (X%)

BIỂU ĐỒ:
  - Line chart: Điểm theo thời gian (trending up/down)
  - Radar chart: Điểm theo chủ đề (CPU/RAM/GPU/Storage/PSU...)
  - Bar chart: So sánh với điểm trung bình lớp

LỊCH SỬ THI (table):
  Cột: Tên kỳ thi | Ngày | Điểm | Xếp loại | Thời gian | Lần thứ | Hành động
  - Click "Xem chi tiết" → trang kết quả đó
  - Filter theo khoảng thời gian (1 tuần / 1 tháng / tất cả)
  - Export CSV

PHÂN TÍCH ĐIỂM YẾU:
  - "Bạn hay sai ở chủ đề: RAM & Compatibility"
  - Nút "Ôn tập ngay" → link bài học + quiz liên quan
  - "Câu bạn sai nhiều nhất:" → hiện 3 câu hỏi với giải thích
```

---

### [9] THI TRỰC TUYẾN CÓ GIÁM SÁT (Proctored Exam — Advanced)

**File cần tạo:** `app/exam/[examId]/proctored/page.tsx`

```
Kỳ thi cấp cao với giám sát online (cho kỳ thi quan trọng):

CÀI ĐẶT GIÁO VIÊN (khi tạo đề):
  Toggle: "Bật chế độ giám sát" → các option:
  - ✅ Chụp ảnh định kỳ (mỗi 2 phút qua webcam)
  - ✅ Ghi lại IP đăng nhập
  - ✅ Phát hiện rời tab (max 3 lần)
  - ✅ Chống copy-paste
  - ✅ Yêu cầu full screen

TRẢI NGHIỆM HỌC SINH:
  1. Trước khi vào thi → Check webcam + mic
  2. Chụp ảnh xác minh danh tính (manual review sau)
  3. Yêu cầu full screen → cảnh báo nếu exit
  4. Tab detection: "⚠️ Cảnh báo: Bạn rời tab (1/3). Lần 3 bài sẽ tự nộp"
  5. Chụp ảnh ngẫu nhiên định kỳ (không báo trước)

GIÁO VIÊN XEM LOG:
  - Ảnh chụp từng học sinh + timestamp
  - Log sự kiện: "14:32 - rời tab" / "14:35 - quay lại"
  - Flag học sinh đáng ngờ
  - Xem IP + browser + device
```

---

### [10] CHỨNG CHỈ ĐIỆN TỬ TỰ ĐỘNG (Auto Certificate Generation)

**File cần tạo:** `app/certificates/page.tsx` + `lib/certificate-generator.ts`

```
Cấp chứng chỉ điện tử khi học sinh đạt điều kiện:

ĐIỀU KIỆN CẤP CHỨNG CHỈ (giáo viên cài đặt):
  - Hoàn thành 100% bài học trong khóa, VÀ
  - Đạt điểm kỳ thi cuối ≥ 70%
  
KHI ĐẠT ĐIỀU KIỆN:
  - Trigger tự động (sau khi nộp bài thi)
  - Toast popup + confetti: "🎓 Bạn đã được cấp chứng chỉ!"
  - Email thông báo với link download

THIẾT KẾ CHỨNG CHỈ (HTML → PDF):
  - Background: template brand PC Master Builder (màu tối, circuit board pattern)
  - Logo + "PC MASTER BUILDER" tiêu đề lớn
  - "Chứng nhận" chữ vàng italic
  - "Đây là để chứng nhận rằng"
  - TÊN HỌC SINH (font lớn, bold)
  - "Đã hoàn thành xuất sắc khóa học"
  - TÊN KHÓA HỌC (in đậm)
  - Điểm số: "Điểm đạt: 92/100 — Xếp loại: Xuất sắc"
  - Ngày cấp + Mã chứng chỉ: PC-2026-XXXXX
  - QR Code: trỏ đến /verify/PC-2026-XXXXX (trang xác minh công khai)
  - Chữ ký số (PNG chữ ký) + dấu tròn

TRANG XÁC MINH CÔNG KHAI: /verify/[code]
  - Bất kỳ ai có link có thể xem
  - Hiện tên, khóa học, điểm, ngày cấp, trạng thái (Hợp lệ / Đã thu hồi)

TRANG MY CERTIFICATES /certificates:
  - Gallery chứng chỉ đã đạt
  - Nút Download PDF + Share LinkedIn
```

---

**📦 DEPENDENCIES CẦN CÀI:**
```bash
npm install jspdf html2canvas qrcode
npm install recharts
npm install @react-pdf/renderer
npm install socket.io-client
npm install katex react-katex  # math formula in questions
```

---

# ═══════════════════════════════════════════
# MEGA PROMPT #4 — DASHBOARD ANALYTICS & QUẢN LÝ LỚP HỌC
# ═══════════════════════════════════════════

## 🎯 MỤC TIÊU SPRINT NÀY
Xây dựng hệ thống quản lý lớp học đầy đủ cho giáo viên, dashboard analytics với biểu đồ realtime, hệ thống báo cáo, và công cụ giao tiếp thầy-trò. Giữ nguyên teacher dashboard hiện tại và bổ sung tab mới.

---

## 📋 10 THAY ĐỔI CHI TIẾT

### [1] LỚP HỌC — CLASSROOM MANAGEMENT

**File cần tạo:** `app/teacher/classes/page.tsx` + `app/teacher/classes/[classId]/page.tsx`

```
Hệ thống lớp học:

TRANG /teacher/classes:
  - Grid các lớp học (card mỗi lớp):
    * Tên lớp + Mã lớp (VD: PCM-2026-A1)
    * Số học sinh / Sĩ số tối đa
    * Trạng thái: Đang học / Kết thúc / Chờ bắt đầu
    * Avatar 5 học sinh gần nhất (overlap)
    * Nút [Vào lớp] [Cài đặt] [Thêm học sinh]
  - Nút "Tạo lớp mới" → modal: Tên lớp + Sĩ số tối đa + Thời gian + Khóa học gán

TRANG /teacher/classes/[classId]:
  TAB [Tổng quan] [Học sinh] [Bài tập] [Kỳ thi] [Thông báo] [Cài đặt]
  
  TAB TỔNG QUAN:
    - Stats: Sĩ số | Tỷ lệ tham gia | Điểm TB | Tiến độ TB
    - Bar chart: Phân bố điểm học sinh
    - Top 5 học sinh tốt nhất + bottom 5 cần hỗ trợ
    
  TAB HỌC SINH:
    - Danh sách + Avatar + Tên + Email + Tiến độ bar + Điểm TB + Lần hoạt động cuối
    - Thêm học sinh: nhập email hoặc upload CSV
    - Remove học sinh (có confirm)
    - Click học sinh → drawer chi tiết: tất cả điểm thi, tiến độ từng bài
    
  TAB BÀI TẬP:
    - Gán bài học (từ danh sách bài) → thêm deadline
    - Theo dõi hoàn thành: X/Y học sinh đã làm
    
  TAB KỲ THI:
    - Gán đề thi cho lớp
    - Xem kết quả toàn lớp
```

---

### [2] ANALYTICS DASHBOARD — GIÁO VIÊN

**File cần tạo:** `app/teacher/analytics/page.tsx`

```
Trang phân tích dữ liệu toàn diện:

DATE RANGE PICKER: chọn khoảng thời gian phân tích (7 ngày / 30 ngày / 3 tháng / Tùy chỉnh)

ROW 1 — KPI CARDS (4 card):
  📊 Tổng học sinh hoạt động: X (vs tuần trước: ±%)
  ⏱️ Tổng giờ học (tất cả học sinh): X giờ
  📝 Số bài thi đã tổ chức: X
  ✅ Tỷ lệ qua môn trung bình: X%

ROW 2 — BIỂU ĐỒ CHÍNH:
  Line chart: Số học sinh active mỗi ngày (7/30 ngày)
  Area chart: Tổng giờ học tích lũy theo tuần

ROW 3 — PHÂN TÍCH SÂU:
  Heatmap giờ học: 7 ngày × 24 giờ → ô nào học nhiều (màu đậm)
  Bar chart: Bài học nào được xem nhiều nhất (top 10)
  Bar chart: Câu hỏi nào bị sai nhiều nhất (top 10)

ROW 4 — PHÂN TÍCH THEO LỚP:
  Table: Lớp | Sĩ số | Tỷ lệ tham gia | Điểm TB | Tiến độ | So sánh
  Có thể so sánh 2 lớp: cột song song

EXPORT:
  - Nút "Xuất báo cáo PDF" → auto-generate PDF với biểu đồ
  - Nút "Xuất Excel" → raw data
```

---

### [3] THÔNG BÁO & ANNOUNCEMENT SYSTEM

**File cần tạo:** `app/teacher/announcements/page.tsx` + `components/NotificationCenter.tsx`

```
Hệ thống thông báo đa kênh:

GIÁO VIÊN GỬI THÔNG BÁO:
  Form tạo thông báo:
  - Tiêu đề
  - Nội dung (rich text)
  - Gửi đến: [Tất cả] [Lớp cụ thể] [Học sinh cụ thể]
  - Loại: 📢 Thông báo chung | 📝 Bài tập | ⏰ Nhắc nhở thi | 🎉 Kết quả
  - Kênh gửi: ✅ Trong app | ✅ Email | (optional SMS)
  - Hẹn giờ gửi (scheduled send)
  
NOTIFICATION CENTER (học sinh + giáo viên):
  - Bell icon trên navbar với badge số chưa đọc
  - Click → dropdown Notification Panel (width 380px):
    * Header: "Thông báo" + "Đánh dấu tất cả đã đọc"
    * List thông báo: icon loại + tiêu đề + thời gian + preview
    * Unread: background highlight nhẹ
    * Click → navigate đến nội dung liên quan
    * "Xem tất cả" → /notifications page
  - Notification dot animation (ping) khi có mới

TRANG /notifications:
  - Tab [Tất cả] [Chưa đọc] [Bài học] [Kỳ thi] [Hệ thống]
  - List đầy đủ với filter theo ngày
  - Bulk actions: Đánh dấu đọc / Xóa
  
PUSH NOTIFICATION (PWA):
  - Request permission khi đăng nhập lần đầu
  - Gửi push khi có thông báo mới (Service Worker)
```

---

### [4] GIAO BÀI TẬP VỀ NHÀ (Assignment System)

**File cần tạo:** `app/teacher/assignments/page.tsx` + `app/assignments/page.tsx`

```
Hệ thống giao và nộp bài tập:

GIÁO VIÊN TẠO BÀI TẬP:
  - Tên bài tập
  - Mô tả + yêu cầu (rich text)
  - Loại: [Trả lời câu hỏi] [Upload file] [Làm trong Lab Builder] [Quiz]
  - Deadline (date + time picker)
  - Điểm tối đa
  - File đính kèm (đề bài, tài liệu tham khảo)
  - Gán cho: Lớp / Nhóm / Cá nhân

HỌC SINH NỘP BÀI:
  Trang /assignments:
  - Tab [Cần làm] [Đã nộp] [Quá hạn]
  - Card bài tập: Tên | Môn | Deadline | Trạng thái
  - Color coding: Xanh (còn nhiều thời gian) | Vàng (<2 ngày) | Đỏ (quá hạn)
  - Click → trang nộp bài:
    * Xem đề bài
    * Textbox nhập câu trả lời hoặc upload file (PDF, DOCX, images)
    * Preview file trước nộp
    * Nút "Nộp bài" + confirm
    * Sau nộp: "✅ Đã nộp lúc 14:35 ngày 10/5/2026"

GIÁO VIÊN CHẤM BÀI:
  - Danh sách nộp bài: tên + thời gian nộp + file
  - Xem câu trả lời/file inline
  - Nhập điểm + feedback text
  - "Trả bài" → học sinh nhận notification
```

---

### [5] LỊCH HỌC & TIMELINE (Academic Calendar)

**File cần tạo:** `app/calendar/page.tsx`

```
Lịch học tích hợp:

CALENDAR VIEW:
  - Switch [Tháng] [Tuần] [Ngày] [Danh sách]
  - Sự kiện màu sắc theo loại:
    * 🔵 Bài học mới
    * 🔴 Kỳ thi / Bài kiểm tra
    * 🟡 Deadline bài tập
    * 🟢 Kết quả trả về
    
  Tháng view:
    - Dot màu trên ngày có sự kiện
    - Click ngày → hiện list sự kiện ngày đó

  Tuần view:
    - Timeline theo giờ (nếu có lịch cố định)
    - Kéo thả tạo sự kiện (giáo viên)

  Ngày view:
    - Chi tiết từng sự kiện

UPCOMING SIDEBAR:
  - "Tuần này" list compact
  - "Sắp tới" (7 ngày): timeline dọc

THÊM SỰ KIỆN (giáo viên):
  - Quick add: click ngày → popup nhỏ
  - Full form: tiêu đề + mô tả + thời gian + lớp + loại + nhắc nhở (trước X ngày)
  
SYNC:
  - Export ICS (Google Calendar, Apple Calendar)
  - "Thêm vào Google Calendar" button
```

---

### [6] NHÓM HỌC TẬP (Study Groups)

**File cần tạo:** `app/groups/page.tsx`

```
Tính năng nhóm học tập giữa học sinh:

TẠO/THAM GIA NHÓM:
  - Tạo nhóm: Tên + Chủ đề + Public/Private (cần mã mời)
  - Browse nhóm public (grid card)
  - Join bằng mã mời hoặc link

TRANG NHÓM /groups/[groupId]:
  - Header: Ảnh nhóm + Tên + Số thành viên + Chủ đề
  - Tab [Thảo luận] [Tài nguyên chia sẻ] [Thành viên] [Bảng xếp hạng nhóm]
  
  Tab Thảo luận:
    - Chat theo thread (không phải chat realtime nhưng async)
    - Reply + Upvote + Pin
    - Chia sẻ link bài học, câu hỏi
    
  Tab Tài nguyên:
    - Upload và chia sẻ file trong nhóm
    - Ghi chú chia sẻ
    
  Tab Thành viên:
    - Danh sách + điểm XP trong nhóm
    
  Tab Bảng xếp hạng nhóm:
    - Ai học nhiều nhất tuần này
    - Ai đạt điểm cao nhất bài thi gần đây

THÔNG BÁO NHÓM:
  - Notification khi có post/reply mới trong nhóm mình đã join
```

---

### [7] BÁOCÁO VÀ XUẤT DỮ LIỆU (Reports & Export)

**File cần tạo:** `app/teacher/reports/page.tsx`

```
Hệ thống báo cáo tự động:

CÁC LOẠI BÁO CÁO:

  1. Báo cáo tổng kết học kỳ:
     - Tên học sinh | Tổng giờ học | Số bài hoàn thành | Điểm TB thi | Xếp loại
     - Xuất Excel → giáo viên nộp lên hệ thống trường
     
  2. Báo cáo tiến độ từng bài:
     - Bài học | Số lượt xem | Tỷ lệ hoàn thành | Thời gian TB | Rating
     
  3. Báo cáo câu hỏi thi:
     - Câu hỏi | % trả lời đúng | Độ khó thực tế | Gợi ý cải thiện
     
  4. Báo cáo cá nhân học sinh (gửi cho phụ huynh):
     - PDF đẹp: Avatar + Tên + Điểm mạnh/yếu + Khuyến nghị
     - Nút "Gửi email cho phụ huynh"

LỊCH BÁO CÁO TỰ ĐỘNG:
  - Cài đặt: Gửi báo cáo hàng tuần/tháng qua email
  - Người nhận: Giáo viên + Admin

TÙY CHỈNH CỘT:
  - Kéo thả chọn cột muốn xuất
  - Lưu template báo cáo ưa thích
```

---

### [8] TÍCH HỢP GOOGLE CLASSROOM / MICROSOFT TEAMS

**File cần tạo:** `lib/integrations/google-classroom.ts`

```
Kết nối với nền tảng bên ngoài:

GOOGLE CLASSROOM IMPORT:
  - OAuth với Google → lấy danh sách lớp học
  - Import học sinh từ Google Classroom vào PC Master
  - Sync bài tập 2 chiều (optional)
  - Nút "Import từ Google Classroom" trong create class

MICROSOFT TEAMS:
  - Teams webhook để gửi thông báo vào kênh Teams
  - Giáo viên cài: paste webhook URL vào settings
  - Khi có kỳ thi mới/kết quả → auto post vào Teams

EMBED LINK:
  - Tạo link nhúng (/embed/lesson/[id]) không có navbar để nhúng vào Google Classroom/LMS khác
  - Nhẹ, chỉ hiện video/content + nút mark complete
  - Auto-report completion về PC Master

SETTINGS UI:
  - Trang /teacher/settings/integrations
  - Card mỗi integration: logo + mô tả + Connect button
  - Status indicator: Connected (xanh) / Disconnected (xám)
```

---

### [9] QUẢN LÝ BÀI HỌC NÂNG CAO — TEACHER

**File cần sửa:** `app/teacher/lessons/page.tsx`

```
Nâng cấp trang quản lý bài học hiện tại:

LAYOUT:
  - Sidebar trái: Danh mục theo chủ đề (collapsible tree)
  - Main area: Grid hoặc List view (toggle) tất cả bài học

CARD BÀI HỌC (nâng cấp từ card cũ):
  - Thumbnail nhỏ (hoặc icon loại bài)
  - Tên + Chủ đề badge
  - Status: [Draft 🔶] [Published ✅] [Archived 📦]
  - Stats nhỏ: X lượt xem | X% hoàn thành TB | ⭐ X.X/5
  - Last updated
  - Action menu (3 dots): Sửa | Nhân bản | Archive | Xóa | Xem thống kê

BULK ACTIONS:
  - Checkbox chọn nhiều → Publish all / Archive all / Delete all / Đổi danh mục

THÊM:
  - Drag & drop sắp xếp thứ tự
  - Filter: [Tất cả] [Đã đăng] [Nháp] [Có video] [Lab]
  - Sort: Ngày tạo | Lượt xem | Điểm đánh giá
  - Quick stats bar: "12 bài · 8 đã đăng · 4 nháp · 3,450 lượt xem tổng"
```

---

### [10] DASHBOARD CHÍNH — GIÁO VIÊN (Redesign)

**File cần sửa:** `app/teacher/page.tsx` hoặc tạo mới

```
Dashboard tổng quan cho giáo viên khi vào /teacher:

GREETING + QUICK ACTIONS:
  - "Chào GV [Tên]! Hôm nay bạn có X học sinh hoạt động"
  - Quick action buttons: [+ Tạo bài học] [+ Tạo đề thi] [📢 Thông báo] [📊 Báo cáo]

ROW 1 — STATS HÔM NAY (4 cards):
  👥 Học sinh online ngay lúc này: X (badge xanh pulse)
  📚 Bài học được xem hôm nay: X lượt
  📝 Bài thi đang diễn ra: X
  ✅ Bài tập nộp mới: X

ROW 2 — TIMELINE HOẠT ĐỘNG (real-time feed):
  - "14:32 · Nguyễn Văn A hoàn thành bài 'Cài đặt CPU'"
  - "14:28 · Trần Thị B nộp bài kỳ thi · Điểm: 85/100"
  - "14:15 · 5 học sinh mới tham gia lớp 12A"
  - Auto-refresh mỗi 30 giây hoặc WebSocket

ROW 3 — UPCOMING TASKS:
  - Cột trái: Kỳ thi sắp diễn ra (3 ngày tới)
  - Cột phải: Deadline bài tập chưa chấm

ROW 4 — BIỂU ĐỒ NHANH:
  - Sparkline: Học sinh active 7 ngày qua
  - Donut: Phân bố xếp loại học sinh tất cả lớp
```

---

**📦 DEPENDENCIES CẦN CÀI:**
```bash
npm install recharts date-fns
npm install react-big-calendar
npm install socket.io socket.io-client
npm install @tanstack/react-table
npm install react-dropzone
```

---

# ═══════════════════════════════════════════
# MEGA PROMPT #5 — GAMIFICATION, LEADERBOARD, THÀNH TÍCH & CHỨNG CHỈ
# ═══════════════════════════════════════════

## 🎯 MỤC TIÊU SPRINT NÀY
Tăng động lực học tập bằng hệ thống gamification hoàn chỉnh: điểm XP, level, huy hiệu, bảng xếp hạng, daily challenges và streak system. Đây là điểm khác biệt tạo sự gắn kết người dùng.

---

## 📋 10 THAY ĐỔI CHI TIẾT

### [1] HỆ THỐNG ĐIỂM XP & LEVEL

**File cần tạo:** `lib/gamification/xp.ts` + `components/XPBar.tsx`

```
Hệ thống điểm kinh nghiệm:

CÁCH KIẾM XP:
  Hành động                    → XP
  Hoàn thành bài học           → +50 XP
  Xem video đến hết            → +30 XP
  Làm quiz đúng tất cả         → +100 XP
  Đạt điểm thi ≥ 90%          → +200 XP
  Đạt điểm thi 70-89%         → +100 XP
  Streak 3 ngày liên tiếp      → +50 XP bonus
  Streak 7 ngày liên tiếp      → +200 XP bonus
  Đăng nhập hàng ngày          → +10 XP
  Hoàn thành Lab Builder       → +80 XP
  Post câu hỏi được upvote     → +20 XP/upvote
  
HỆ THỐNG LEVEL (10 cấp):
  Level 1: 0 XP       — "PC Newbie" 🖥️
  Level 2: 200 XP     — "PC Curious" 🔍
  Level 3: 500 XP     — "Component Learner" 🔧
  Level 4: 1000 XP    — "Builder Rookie" 🔨
  Level 5: 2000 XP    — "Tech Enthusiast" ⚡
  Level 6: 3500 XP    — "PC Assembler" 🛠️
  Level 7: 5500 XP    — "Hardware Expert" 💡
  Level 8: 8000 XP    — "PC Architect" 🏗️
  Level 9: 11000 XP   — "Tech Master" 🧠
  Level 10: 15000 XP  — "PC MASTER BUILDER" 👑

UI:
  - XP bar hiện dưới avatar trên profile
  - Level badge hiện cạnh tên user
  - Khi lên level: full-screen animation "LEVEL UP! 🎉" + flash + confetti
  - Toast nhỏ mỗi khi kiếm XP: "+50 XP · Hoàn thành bài học!"
```

---

### [2] HỆ THỐNG HUY HIỆU (Badge System)

**File cần tạo:** `lib/gamification/badges.ts` + `components/BadgeDisplay.tsx`

```
30+ huy hiệu có thể đạt được:

NHÓM "BẮT ĐẦU":
  🌟 "First Step" — Hoàn thành bài học đầu tiên
  🔑 "Welcome" — Đăng ký và đăng nhập lần đầu
  🎯 "First Quiz" — Làm quiz đầu tiên
  
NHÓM "CHUYÊN CẦN":
  🔥 "3 Day Streak" — Học 3 ngày liên tiếp
  💪 "Week Warrior" — Học 7 ngày liên tiếp
  ⚡ "Month Master" — Học 30 ngày liên tiếp
  🌅 "Early Bird" — Học trước 7 giờ sáng (3 lần)
  🦉 "Night Owl" — Học sau 22 giờ (3 lần)
  
NHÓM "KIẾN THỨC":
  🖥️ "CPU Expert" — Hoàn thành tất cả bài về CPU
  💾 "Memory Master" — Hoàn thành tất cả bài về RAM
  🎮 "GPU Guru" — Hoàn thành tất cả bài về GPU
  ⚡ "Power Pro" — Hoàn thành tất cả bài về PSU
  🌡️ "Cool Head" — Hoàn thành tất cả bài về Cooling
  
NHÓM "THI CỬ":
  💯 "Perfect Score" — Đạt 100/100 trong 1 bài thi
  🏆 "Top Student" — Đứng #1 trong 1 kỳ thi
  🚀 "Speed Demon" — Hoàn thành kỳ thi trong <50% thời gian với điểm ≥80
  📚 "Consistent" — Thi 5 lần đạt ≥70%
  
NHÓM "THỰC HÀNH LAB":
  🔧 "First Build" — Lắp ráp PC hoàn chỉnh lần đầu
  💡 "TDP Master" — Tối ưu hóa TDP trong Lab
  🏗️ "Budget Builder" — Lắp PC đủ dùng trong ngân sách 10 triệu
  🖥️ "PC Master" — Hoàn thành tất cả Lab Tasks

UI BADGE:
  - Icon SVG/PNG đẹp (custom design cho PC Master)
  - Badge unlock: animation "shine" từ grayscale → full color + flash
  - Toast popup: "🏅 Huy hiệu mới: Week Warrior!"
  - Hiện trên profile trong tab "Huy hiệu"
  - Tooltip hover: tên + điều kiện + ngày đạt được
  - Rare badges có border glow animation
```

---

### [3] BẢNG XẾP HẠNG (Leaderboard)

**File cần tạo:** `app/leaderboard/page.tsx`

```
Leaderboard đa cấp độ:

SCOPE SELECTOR: [Lớp của tôi] [Toàn trường] [Tuần này] [Tháng này] [Mọi thời đại]

TOP 3 PODIUM:
  - Hiển thị đặc biệt top 3:
    #2 (trái, thấp hơn): silver background + avatar lớn 80px
    #1 (giữa, cao nhất): gold background + crown 👑 + avatar 96px + glow animation
    #3 (phải): bronze background + avatar 80px
  - Tên + XP + Level badge

BẢNG XẾP HẠNG (rank 4 trở đi):
  Cột: Hạng | Avatar | Tên | Level | XP | Bài hoàn thành | Điểm TB thi | Xu hướng (↑↓)
  - Hàng của user hiện tại: highlight background nhẹ
  - Pagination 20/trang
  - Hạng của bạn luôn visible (sticky bottom nếu ngoài top 20)
  - "Bạn đang ở vị trí #47 · Cần thêm 320 XP để lên #40"

FILTER NÂNG CAO:
  - Theo lớp cụ thể
  - Theo chủ đề (CPU/RAM/GPU...)
  - Theo kỳ thi cụ thể

MINI LEADERBOARD WIDGET:
  - Embed vào sidebar dashboard
  - Top 5 compact (avatar + tên + XP) + "Xem đầy đủ"

ANIMATION:
  - Khi bảng load: rows stagger-fade-in từ dưới lên
  - Khi rank thay đổi (real-time): số rank slide (↑ xanh, ↓ đỏ)
```

---

### [4] DAILY CHALLENGES & STREAK SYSTEM

**File cần tạo:** `app/challenges/page.tsx` + `components/DailyStreak.tsx`

```
Thử thách hàng ngày giữ chân người dùng:

DAILY CHECK-IN:
  - Banner nhỏ trên dashboard: "🌞 Đăng nhập hôm nay để nhận +10 XP"
  - 7-day reward calendar (như game mobile):
    Ngày 1: 10 XP | Ngày 2: 15 XP | Ngày 3: 20 XP + badge
    Ngày 4: 25 XP | Ngày 5: 30 XP | Ngày 6: 40 XP | Ngày 7: 100 XP + bonus
  - Click "Nhận thưởng" → animation xu rơi

DAILY CHALLENGES (3 thử thách mỗi ngày):
  Reset lúc 00:00 mỗi ngày. Ví dụ:
  - "Hoàn thành 1 bài học hôm nay" → +30 XP [████░░ 0/1]
  - "Làm đúng 5 câu trắc nghiệm" → +50 XP [░░░░░░ 0/5]
  - "Dành 20 phút học" → +40 XP [░░░░░░ 0:00/20:00]
  
  Progress bar fill realtime khi user hoạt động.
  Hoàn thành → animation check + XP popup

STREAK TRACKER:
  - Flame icon 🔥 với số ngày trên dashboard
  - "Streak 5 ngày 🔥" → click xem calendar
  - Calendar popup: mỗi ngày học = dấu ✅ lửa
  - Streak freeze item: "Bảo vệ Streak 1 ngày" (mua bằng XP: 200 XP)
  - Streak milestone awards:
    3 ngày → badge
    7 ngày → badge + 200 XP bonus
    30 ngày → badge rare + 1000 XP + title đặc biệt
    100 ngày → badge legendary + 5000 XP + tên xuất hiện Hall of Fame

WEEKLY CHALLENGE (từ giáo viên):
  - Giáo viên tạo thử thách cả lớp
  - Ví dụ: "Tuần này: ai hoàn thành tất cả bài về RAM trước T6 được +500 XP"
  - Progress chung toàn lớp: progress bar lớp
```

---

### [5] CỬA HÀNG XP (XP STORE — Avatar Customization)

**File cần tạo:** `app/store/page.tsx`

```
Học sinh dùng XP để mua customization (không phải tiền thật):

CÁC ITEM CÓ THỂ MUA:
  
  AVATAR FRAMES (border xung quanh avatar):
    - Basic Frame: miễn phí
    - Fire Frame 🔥: 500 XP (border flame animation)
    - Circuit Frame ⚡: 800 XP (circuit board pattern)
    - Gold Frame 👑: 2000 XP (gold shimmer)
    - Rainbow Frame 🌈: 5000 XP (animated rainbow)
  
  TITLE / NICKNAME (hiện dưới tên):
    - "PC Enthusiast": 300 XP
    - "Hardware Hunter": 500 XP
    - "Build Master": 1000 XP
    - "Tech Legend": 3000 XP
  
  PROFILE BACKGROUND THEMES:
    - Dark Circuit: 400 XP
    - Neon Glow: 600 XP
    - Hologram: 1500 XP
  
  STREAK FREEZE (functional item):
    - 1x Streak Freeze: 200 XP
    - 3x Streak Freeze bundle: 500 XP

UI STORE:
  - Grid item cards với preview + XP price + Buy button
  - "Đã sở hữu" badge (disabled buy)
  - "Đang dùng" toggle
  - Current XP hiện rõ ở top: "💰 Bạn có 1,250 XP"
  - Confirm dialog trước khi mua
  - Purchase history
```

---

### [6] ACHIEVEMENT POPUP & CELEBRATION UI

**File cần tạo:** `components/AchievementToast.tsx` + `components/LevelUpModal.tsx`

```
UI ăn mừng khi đạt thành tích:

XP TOAST (nhỏ, góc phải):
  - Slide-in từ phải: "⚡ +50 XP · Hoàn thành bài học!"
  - Màu xanh neon, icon XP spinning
  - Auto dismiss sau 3 giây
  - Xếp chồng nếu nhiều toast

BADGE UNLOCK POPUP (medium, center):
  - Overlay mờ background
  - Badge icon lớn với "unlock" animation (spin + glow)
  - "Huy hiệu mới! 🏅"
  - Tên badge + mô tả ngắn
  - Confetti từ badge ra xung quanh
  - Nút [Xem huy hiệu] [Tiếp tục]

LEVEL UP MODAL (full screen, không thể dismiss ngay):
  - Background: dramatic dark + particle effects
  - "LEVEL UP! ⬆️" text với glitch animation
  - Số level cũ → số level mới (flip animation)
  - Tên level mới: "Bạn đã đạt cấp độ: PC ASSEMBLER 🛠️"
  - XP bar từ 0 đến next level
  - Rewards earned: XP bonus + unlocked items
  - Confetti + sound effect option
  - Nút "Awesome! Tiếp tục" dismiss sau 5 giây

STREAK MILESTONE:
  - Tương tự level up nhưng theme lửa (orange/red)
  - Số ngày streak lớn + flame animation
```

---

### [7] HALL OF FAME & ĐIỂM DANH DỰ

**File cần tạo:** `app/hall-of-fame/page.tsx`

```
Trang vinh danh thành tích đặc biệt:

SECTIONS:

"Học Sinh Xuất Sắc Tháng":
  - Top 3 học sinh điểm XP cao nhất tháng
  - Avatar + Tên + Level + "Điểm nổi bật: 3 lần điểm tuyệt đối"
  - Golden card với glow animation

"Kỷ Lục Streak":
  - Người giữ streak dài nhất: X ngày
  - Người có streak hiện tại dài nhất

"100 Ngày Club":
  - Grid avatar những ai đạt streak 100 ngày

"Perfect Score Club":
  - Danh sách ai từng đạt 100/100 một kỳ thi

"First Finisher":
  - Ai hoàn thành khóa học đầu tiên

UI:
  - Dark theme, luxury feeling
  - Gold/Silver/Bronze color scheme
  - Particle/sparkle effects
  - Chạy từng section có fade-in khi scroll vào viewport
```

---

### [8] ĐIỂM THƯỞNG THEO HOẠT ĐỘNG (Activity Points)

**File cần tạo:** `lib/gamification/activity-tracker.ts`

```
Tracking mọi hoạt động để tính điểm:

AUTO-TRACK CÁC SỰ KIỆN:
  - lesson:start → log timestamp
  - lesson:complete → tính XP, update progress
  - video:watch (mỗi 10 giây) → update watched_seconds
  - quiz:submit → tính điểm, trao XP
  - exam:submit → tính điểm, check badges
  - lab:complete → trao XP
  - daily:login → check streak, trao XP
  - forum:post → ghi log
  - forum:upvote_received → trao XP nhỏ

XP MULTIPLIER EVENTS (giáo viên cài):
  - "Tuần học bổ sung" → x2 XP tất cả hoạt động
  - Event đặc biệt → x1.5 XP

ANTI-CHEAT:
  - Rate limit: tối đa X XP/giờ (chống spam)
  - Detect idle: nếu video không có interaction 5 phút → pause tracking
  - Không tính XP nếu cùng bài học trong 24h (chỉ tính lần đầu)

DATABASE:
  model XPTransaction {
    id        String   @id
    userId    String
    amount    Int
    action    String
    metadata  Json?    // { lessonId, examId, etc. }
    createdAt DateTime
  }
  
API:
  GET /api/xp/history — lịch sử kiếm XP với pagination
  GET /api/xp/total — tổng XP + level hiện tại
```

---

### [9] THÁCH ĐẤU 1v1 (Duel Mode)

**File cần tạo:** `app/duel/page.tsx`

```
Tính năng thi đấu trực tiếp giữa 2 học sinh:

INVITE SYSTEM:
  - Từ trang profile học sinh khác → nút "⚔️ Thách đấu"
  - Hoặc random match với người online cùng level
  - Người nhận → notification + accept/decline trong 60 giây

DUEL ROOM (real-time, WebSocket):
  - Cả 2 vào phòng thi cùng lúc
  - 10 câu hỏi ngẫu nhiên từ ngân hàng
  - Thời gian: 10 giây/câu
  
  UI: Màn hình chia đôi (2 bên hoặc split stats):
    - Phần câu hỏi ở giữa (chung)
    - Cột trái: "Bạn" — điểm real-time, streak
    - Cột phải: "[Tên đối thủ]" — điểm real-time
    - Đồng hồ đếm ngược mỗi câu
    - Khi đối thủ trả lời: "⚡ [Tên] đã trả lời!" (không tiết lộ đúng/sai)

KẾT QUẢ:
  - "🏆 Bạn thắng! 8-6" hoặc "💀 Bạn thua. 5-8"
  - Winner +150 XP, Loser +50 XP (consolation)
  - Draw: cả 2 +80 XP
  - Win/Loss record trên profile

DUEL HISTORY:
  - Lịch sử trận đấu trên profile
  - Tỷ lệ thắng/thua
```

---

### [10] MINI GAMES GIÁO DỤC (Educational Games)

**File cần tạo:** `app/games/page.tsx`

```
Game nhỏ để ôn luyện kiến thức vui hơn:

GAME 1 — "PC BUILDER CHALLENGE":
  - Cho sẵn danh sách linh kiện ngẫu nhiên + ngân sách
  - Thời gian: 3 phút
  - Mục tiêu: lắp PC đạt điểm hiệu năng cao nhất
  - Tính điểm: hiệu năng / giá tiền ratio
  - Leaderboard riêng cho game này

GAME 2 — "COMPONENT MATCH" (Memory Card Game):
  - Lật bài tìm cặp: [Tên linh kiện] ↔ [Ảnh linh kiện]
  - Hoặc: [Tên] ↔ [Chức năng]
  - 16 cards (8 cặp), thời gian: 2 phút
  - Score theo thời gian hoàn thành

GAME 3 — "TRIVIA BLITZ":
  - Quiz 20 câu, mỗi câu 5 giây
  - Random từ ngân hàng
  - Không có pause
  - Score multiplier cho streak đúng liên tiếp

GAME 4 — "SPEC GUESSER":
  - Hiện spec của 1 linh kiện (CPU/GPU) → đoán giá tiền
  - Nearest wins
  - Fun fact sau mỗi câu

UI GAMES PAGE:
  - Grid 4 game card với preview image và best score
  - Daily best score reset
  - Weekly tournament (giáo viên tổ chức)
```

---

**📦 DEPENDENCIES CẦN CÀI:**
```bash
npm install canvas-confetti
npm install framer-motion
npm install socket.io socket.io-client  # duel real-time
npm install lottie-react  # animation files
```

---

# ═══════════════════════════════════════════
# MEGA PROMPT #6 — UX/UI NÂNG CAO, MOBILE-FIRST, PERFORMANCE & PWA
# ═══════════════════════════════════════════

## 🎯 MỤC TIÊU SPRINT NÀY
Đưa trải nghiệm người dùng lên đẳng cấp production với thiết kế mobile-first, dark/light mode, animation mượt mà, PWA offline, tối ưu performance, và tất cả những chi tiết nhỏ tạo nên sự "smooth & professional" mà LMS360 có.

---

## 📋 10 THAY ĐỔI CHI TIẾT

### [1] DARK MODE / LIGHT MODE TOGGLE

**File cần sửa:** `app/layout.tsx` + `tailwind.config.ts` + `components/ThemeToggle.tsx`

```
Hệ thống theme đầy đủ:

CSS VARIABLES (globals.css):
  :root {
    /* Light mode */
    --bg-primary: #ffffff;
    --bg-secondary: #f8fafc;
    --bg-card: #ffffff;
    --text-primary: #0f172a;
    --text-secondary: #64748b;
    --border: #e2e8f0;
    --brand: #6366f1;  /* giữ màu brand */
  }
  
  [data-theme="dark"] {
    /* Dark mode — giữ cảm giác như web hiện tại */
    --bg-primary: #0f0f1a;
    --bg-secondary: #1a1a2e;
    --bg-card: #16213e;
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --border: #1e293b;
    --brand: #818cf8;
  }

TOGGLE BUTTON:
  - Sun/Moon icon với rotation animation khi toggle
  - Vị trí: Navbar góc phải
  - Lưu preference vào localStorage + cookie (SSR-safe)
  - Default: theo OS preference (prefers-color-scheme)

TRANSITION:
  - Khi đổi theme: transition tất cả màu sắc trong 200ms
  - Không flash trắng khi load (set theme trước hydration)
  - Tailwind darkMode: 'class' config

TOAST: "🌙 Đã bật chế độ tối" / "☀️ Đã bật chế độ sáng"
```

---

### [2] MOBILE-FIRST REDESIGN — BOTTOM NAVIGATION

**File cần tạo:** `components/BottomNav.tsx`

```
Navigation mobile thân thiện (dưới màn hình, kiểu app native):

Hiện ONLY trên mobile (<768px), ẩn trên desktop:

BOTTOM NAV BAR:
  Fixed bottom: 0, full width, height: 60px
  Background: glassmorphism (backdrop-blur + semi-transparent)
  Border-top: 1px solid border color
  
  5 icons (tùy role):
  
  Học sinh:
  [🏠 Trang chủ] [📚 Bài học] [⚔️ Thi] [🏆 Xếp hạng] [👤 Tôi]
  
  Giáo viên:
  [📊 Dashboard] [📚 Bài học] [📝 Đề thi] [👥 Lớp] [👤 Tôi]
  
  Active indicator:
  - Icon active: filled + màu brand + scale(1.1)
  - Label active: hiện (label ẩn khi không active)
  - Animated indicator: dot hoặc pill dưới icon
  
  Micro-interaction khi tap:
  - scale(0.9) → scale(1.1) → scale(1.0) trong 200ms
  - Haptic feedback (navigator.vibrate(10))

SAFE AREA:
  padding-bottom: env(safe-area-inset-bottom) — iPhone notch support
```

---

### [3] PAGE TRANSITIONS & LOADING STATES

**File cần tạo:** `components/PageTransition.tsx` + `components/Skeleton.tsx`

```
Transition mượt mà giữa các trang:

PAGE TRANSITION:
  - Dùng Framer Motion AnimatePresence hoặc Next.js View Transitions API
  - Fade-in + slight slide-up (translateY: 20→0) khi navigate
  - Duration: 200ms ease-out
  - Không áp dụng cho /builder (đã có animation riêng)

SKELETON LOADING (thay thế spinner):
  Các component chính có skeleton khi loading:
  
  CourseCard Skeleton:
    - Rectangle thumbnail 16:9 animate-pulse
    - 2 lines text placeholder
    - Progress bar placeholder
    
  LessonList Skeleton:
    - 5 items, mỗi item: circle avatar + 2 lines
    
  Dashboard Skeleton:
    - 4 stat cards rectangular
    - 2 chart placeholders
    
  LeaderboardRow Skeleton:
    - 10 rows, mỗi row: circle + 3 rectangles
    
  Skeleton style: bg-gray-200 dark:bg-gray-700 animate-pulse rounded

ERROR STATES:
  - Network error: illustration con robot buồn + "Không có kết nối" + Retry button
  - 404: illustration + "Trang không tồn tại" + nút về trang chủ
  - Empty states: illustration phù hợp + text + CTA
    (Ví dụ: Chưa có bài học nào → "Hãy bắt đầu học bài đầu tiên!" + button)
```

---

### [4] PWA — PROGRESSIVE WEB APP

**File cần tạo:** `public/manifest.json` + `public/sw.js` + config

```
Cài đặt PWA để web hoạt động như app native:

MANIFEST.JSON:
  {
    "name": "PC Master Builder LMS",
    "short_name": "PC Master",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#0f0f1a",
    "theme_color": "#6366f1",
    "icons": [
      { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
      { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
      { "src": "/icons/icon-512-maskable.png", "sizes": "512x512", "purpose": "maskable" }
    ]
  }

SERVICE WORKER (sw.js):
  Cache Strategy:
  - HTML pages: Network First (luôn lấy mới nhất, fallback cache)
  - Static assets (JS/CSS/images): Cache First (fast loading)
  - API calls: Network First with timeout 5s, fallback stale cache
  
  Offline page:
  - /offline.html: hiện khi mất kết nối
  - "Bạn đang offline. Các bài học đã cache vẫn khả dụng."
  - Danh sách bài học đã cache sẵn

INSTALL PROMPT:
  - Banner nhỏ sau 3 lần dùng web: "📱 Cài PC Master về điện thoại?"
  - Nút [Cài đặt] [Không, cảm ơn]
  - iOS: hiện hướng dẫn "Nhấn Share → Add to Home Screen"

OFFLINE CAPABILITY:
  - Bài học đã xem → tự cache
  - Ghi chú cá nhân → sync khi có lại kết nối (background sync)
  - Quiz đã làm offline → gửi kết quả khi online lại
```

---

### [5] SEARCH TOÀN CỤC (Global Search)

**File cần tạo:** `components/GlobalSearch.tsx` + `app/search/page.tsx`

```
Thanh tìm kiếm thông minh toàn trang:

TRIGGER:
  - Click vào search icon trên navbar
  - Phím tắt: Ctrl+K (Mac: Cmd+K) → mở Command Palette
  
COMMAND PALETTE (modal overlay):
  - Mở với animation scale-in
  - Input lớn ở top: "🔍 Tìm kiếm bài học, câu hỏi, giáo viên..."
  - Recent searches (localStorage)
  - Shortcut hints:
    * "/ lesson" → lọc chỉ bài học
    * "/ exam" → lọc chỉ kỳ thi
    * "/ user" → lọc người dùng (admin)
  
KẾT QUẢ TÌM KIẾM (real-time debounce 300ms):
  Nhóm kết quả:
  📚 Bài học (3 kết quả top):
    [Thumbnail nhỏ] Tên bài · Chủ đề · Highlight từ khóa
  ⚔️ Kỳ thi (2 kết quả):
    Tên kỳ thi · Ngày · Trạng thái
  👤 Giáo viên/Học sinh:
    Avatar · Tên · Vai trò
  "Xem tất cả kết quả" → /search?q=...
  
TRANG /search:
  - Full results với filter sidebar
  - Highlight từ khóa trong tên
  - Sort: Phù hợp nhất | Mới nhất | Phổ biến nhất

SEARCH ANALYTICS (admin):
  - Từ khóa tìm nhiều nhất → gợi ý thêm bài học về chủ đề đó
```

---

### [6] MICRO-INTERACTIONS & ANIMATION POLISH

**File cần sửa:** Nhiều component

```
Tất cả các interaction nhỏ tạo cảm giác "smooth":

BUTTONS:
  - Hover: scale(1.02) + shadow deepen (transition 150ms)
  - Active/Click: scale(0.98) (150ms)
  - Loading state: spinner replace text + disabled
  - Success state: checkmark animation (0.5s) rồi mới close/navigate

CARDS:
  - Hover: translateY(-4px) + box-shadow tăng (transition 200ms)
  - Focus visible: outline 2px brand color (accessibility)

INPUTS:
  - Focus: border-color → brand + subtle glow
  - Error: border-color → red + shake animation (3x) + helper text slide-down
  - Success: border-color → green + checkmark icon fade-in

MODALS:
  - Open: scale(0.95)→(1) + opacity(0)→(1) (200ms)
  - Close: ngược lại (150ms)
  - Backdrop: opacity(0)→(0.5) (200ms)
  - Click outside: close với animation

LISTS (khi load):
  - Stagger animation: mỗi item delay thêm 50ms
  - Fade + translateY(10px) → 0

PROGRESS BARS:
  - Không nhảy ngay, animate width từ 0 → value
  - Easing: ease-out

SỐ (counters):
  - Khi stat card load: count up từ 0 → giá trị (1 giây)

SCROLL:
  - Smooth scroll cho tất cả anchor links
  - Scroll-to-top button hiện sau 500px scroll
```

---

### [7] ACCESSIBILITY (A11Y) — WCAG 2.1 AA

**File cần sửa:** Toàn bộ components

```
Đảm bảo web dùng được cho mọi người:

KEYBOARD NAVIGATION:
  - Tab order logical (không skip, không loop sai)
  - Focus trap trong modals (Tab không ra ngoài)
  - Phím tắt: Esc đóng modal/dropdown, Enter confirm, Space toggle

SCREEN READER:
  - Tất cả images có alt text mô tả
  - Icon buttons có aria-label: <button aria-label="Đóng thông báo">
  - Dynamic content update: aria-live="polite" cho toast/notification
  - Form labels liên kết với input (htmlFor)
  - Error messages: aria-describedby link input → error text

COLOR CONTRAST:
  - Tất cả text đạt tỷ lệ contrast ≥ 4.5:1 (AA)
  - Không dùng màu duy nhất để truyền thông tin (kèm icon/text)
  - Focus ring visible trong cả light và dark mode

MOTION PREFERENCES:
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
  — Tôn trọng user đã tắt animation trong OS

FONT SIZE:
  - Base: 16px (không nhỏ hơn 14px cho body text)
  - Line height: 1.5 minimum
  - Không lock font-size với px cứng trong input

SEMANTIC HTML:
  - <nav>, <main>, <article>, <section>, <header>, <footer> đúng vị trí
  - Heading hierarchy: h1 → h2 → h3 (không skip)
  - Lists dùng <ul>/<ol> thực sự, không div giả

TESTING:
  npm install --save-dev @axe-core/react
  → Tự động scan A11Y issues khi development
```

---

### [8] PERFORMANCE OPTIMIZATION

**File cần sửa:** `next.config.ts` + nhiều component

```
Tối ưu tốc độ tải trang:

NEXT.JS CONFIG:
  next.config.ts:
  - images: { formats: ['image/avif', 'image/webp'] }
  - compress: true
  - poweredByHeader: false
  - experimental: { optimizeCss: true }

IMAGE OPTIMIZATION:
  - Dùng next/image cho tất cả ảnh (tự resize + lazy load + WebP)
  - Thêm width/height để tránh layout shift (CLS)
  - priority={true} cho ảnh above-the-fold (hero, avatar)
  - Thumbnail bài học: hiển thị blur placeholder khi đang load

CODE SPLITTING:
  - Dynamic import cho heavy components:
    const VideoPlayer = dynamic(() => import('./VideoPlayer'), { ssr: false })
    const PCBuilder = dynamic(() => import('./Builder'), { ssr: false, loading: () => <Skeleton /> })
    const Charts = dynamic(() => import('./Charts'), { ssr: false })
  
FONT OPTIMIZATION:
  - next/font/google với display: 'swap'
  - Preload critical fonts

BUNDLE ANALYSIS:
  npm install @next/bundle-analyzer
  → Chạy ANALYZE=true npm run build → xem bundle size

CACHING:
  - API routes: Cache-Control headers hợp lý
  - Static data (danh mục, config): revalidate: 3600
  - User data: no-cache
  - Sử dụng SWR hoặc TanStack Query cho client-side data fetching

TARGET METRICS:
  LCP (Largest Contentful Paint): < 2.5s
  FID (First Input Delay): < 100ms
  CLS (Cumulative Layout Shift): < 0.1
  → Test với Lighthouse CI trong CI/CD
```

---

### [9] TOAST & NOTIFICATION SYSTEM THỐNG NHẤT

**File cần tạo:** `components/Toast/` + `hooks/useToast.ts`

```
Hệ thống toast thông báo nhất quán toàn ứng dụng:

TOAST PROVIDER (wrap toàn app):
  Vị trí: top-right desktop, top-center mobile
  Max: 4 toasts cùng lúc (mới nhất đẩy cũ)
  Auto dismiss: 4 giây (có progress bar)
  
CÁC LOẠI TOAST:
  ✅ Success: bg-green-500 · icon checkmark · cho actions thành công
  ❌ Error: bg-red-500 · icon X · cho lỗi
  ⚠️ Warning: bg-yellow-500 · icon ! · cho cảnh báo
  ℹ️ Info: bg-blue-500 · icon i · cho thông tin
  🏆 Achievement: bg-purple-600 · icon trophy · cho badge/XP
  ⚡ XP: custom brand · icon lightning · cho XP gains

ANIMATION:
  - Slide in từ phải (desktop) / từ trên (mobile)
  - Stack với gap
  - Dismiss: slide-out + opacity-0
  - Hover: pause auto-dismiss countdown

USAGE (hook):
  const { toast } = useToast()
  toast.success("Đã lưu thành công!")
  toast.error("Không thể kết nối server")
  toast.achievement("🏅 Huy hiệu mới: Week Warrior!")
  toast.xp("+50 XP · Hoàn thành bài học!")

PERSISTENT NOTIFICATIONS (quan trọng, không auto-dismiss):
  - Thêm action buttons: [Xem] [Bỏ qua]
  - Ví dụ: "Kỳ thi của bạn sắp bắt đầu trong 10 phút" [Vào thi ngay]
```

---

### [10] ONBOARDING TOUR & HELP SYSTEM

**File cần tạo:** `components/HelpCenter.tsx` + `app/help/page.tsx`

```
Hệ thống trợ giúp tích hợp:

HELP BUTTON (floating):
  - "?" button tròn, fixed bottom-right (phía trên bottom nav mobile)
  - Click mở Help Panel (slide-in từ phải, width: 380px)
  - Overlay nhẹ background

HELP PANEL:
  Tabs: [Tìm kiếm] [Hướng dẫn] [Video] [Liên hệ]
  
  Tab Tìm kiếm:
    - Search trong tài liệu hướng dẫn
    - Kết quả: Article cards với title + snippet
    
  Tab Hướng dẫn (FAQ / Docs):
    - Accordion categories:
      * Bắt đầu sử dụng
      * Bài học và khóa học
      * Kỳ thi và kiểm tra
      * Hồ sơ và điểm số
      * Giáo viên: tạo bài, quản lý lớp
    - Mỗi item: tiêu đề + nội dung HTML rich
    
  Tab Video:
    - Playlist video tutorial ngắn (1-3 phút)
    - Thumbnail + title + duration
    
  Tab Liên hệ:
    - Form: Tiêu đề + Mô tả + Upload ảnh màn hình
    - Submit → gửi về email admin hoặc Notion

CONTEXTUAL HELP:
  - Icon "?" nhỏ cạnh các tính năng phức tạp
  - Hover → tooltip giải thích ngắn
  - Click → open Help Panel tại article liên quan

TOUR LẠI:
  - Trong Help → nút "🎯 Xem lại tour giới thiệu"
  - Reset isFirstLogin flag → chạy lại onboarding

KEYBOARD:
  - F1 → mở Help Panel
  - Esc → đóng Help Panel
```

---

**📦 DEPENDENCIES CẦN CÀI:**
```bash
npm install framer-motion
npm install next-themes
npm install @radix-ui/react-toast
npm install next-pwa
npm install workbox-webpack-plugin
npm install @axe-core/react --save-dev
npm install @next/bundle-analyzer --save-dev
npm install swr  # hoặc @tanstack/react-query
```

---

# 🗺️ LỘ TRÌNH TRIỂN KHAI GỢI Ý

```
SPRINT 1 (Tuần 1-2):  MEGA PROMPT #1 — Auth & Profile
SPRINT 2 (Tuần 3-4):  MEGA PROMPT #2 — Bài giảng & Nội dung  
SPRINT 3 (Tuần 5-6):  MEGA PROMPT #3 — Hệ thống Thi ⭐ (quan trọng nhất)
SPRINT 4 (Tuần 7-8):  MEGA PROMPT #4 — Dashboard & Analytics
SPRINT 5 (Tuần 9-10): MEGA PROMPT #5 — Gamification
SPRINT 6 (Tuần 11-12): MEGA PROMPT #6 — UX/UI & Performance
```

---

# ⚙️ DATABASE SCHEMA TỔNG HỢP (Prisma)

```prisma
// Thêm vào schema.prisma hiện tại

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  password      String?
  role          Role      @default(STUDENT)
  avatar        String?
  coverPhoto    String?
  bio           String?
  city          String?
  birthDate     DateTime?
  level         Int       @default(1)
  totalXP       Int       @default(0)
  streak        Int       @default(0)
  lastLoginAt   DateTime?
  isFirstLogin  Boolean   @default(true)
  emailVerified Boolean   @default(false)
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
  
  // Relations
  progress      LessonProgress[]
  examAttempts  ExamAttempt[]
  badges        UserBadge[]
  notes         Note[]
  bookmarks     Bookmark[]
  xpHistory     XPTransaction[]
  notifications Notification[]
}

enum Role { STUDENT TEACHER ADMIN GUEST }

model Course {
  id          String   @id @default(cuid())
  title       String
  description String
  thumbnail   String?
  category    String
  level       String   // beginner|intermediate|advanced
  order       Int
  isPublished Boolean  @default(false)
  teacherId   String
  createdAt   DateTime @default(now())
  lessons     Lesson[]
  exams       Exam[]
}

model Lesson {
  id          String   @id @default(cuid())
  courseId    String
  title       String
  content     Json     // blocks: [{type, data}]
  type        String   // video|article|lab
  videoUrl    String?
  duration    Int?     // seconds
  order       Int
  isPublished Boolean  @default(false)
  prerequisiteId String?
  createdAt   DateTime @default(now())
  progress    LessonProgress[]
}

model LessonProgress {
  id             String         @id @default(cuid())
  userId         String
  lessonId       String
  status         ProgressStatus @default(NOT_STARTED)
  watchedSeconds Int            @default(0)
  completedAt    DateTime?
  notes          Json?
  @@unique([userId, lessonId])
}

enum ProgressStatus { NOT_STARTED IN_PROGRESS COMPLETED }

model Exam {
  id            String   @id @default(cuid())
  courseId      String
  title         String
  description   String?
  timeLimit     Int      // minutes
  maxAttempts   Int      @default(1)
  passingScore  Int      @default(50) // percentage
  shuffleQ      Boolean  @default(false)
  shuffleA      Boolean  @default(false)
  showAnswers   String   @default("immediately") // immediately|after_deadline|never
  antiCheat     Boolean  @default(false)
  startAt       DateTime?
  endAt         DateTime?
  createdAt     DateTime @default(now())
  questions     ExamQuestion[]
  attempts      ExamAttempt[]
}

model Question {
  id          String   @id @default(cuid())
  type        String   // mc_single|mc_multi|true_false|fill_blank|essay
  content     String
  image       String?
  options     Json?    // [{id, text, isCorrect}]
  explanation String?
  points      Int      @default(1)
  topic       String
  difficulty  String   // easy|medium|hard
  teacherId   String
  createdAt   DateTime @default(now())
}

model ExamAttempt {
  id          String   @id @default(cuid())
  examId      String
  userId      String
  answers     Json     // [{questionId, answer}]
  score       Int
  percentage  Float
  startedAt   DateTime
  submittedAt DateTime?
  tabSwitches Int      @default(0)
  ipAddress   String?
}

model Badge {
  id          String      @id @default(cuid())
  key         String      @unique
  name        String
  description String
  icon        String
  condition   Json        // {type, value}
  rarity      String      @default("common")
  userBadges  UserBadge[]
}

model UserBadge {
  userId    String
  badgeId   String
  earnedAt  DateTime @default(now())
  @@id([userId, badgeId])
}

model XPTransaction {
  id        String   @id @default(cuid())
  userId    String
  amount    Int
  action    String
  metadata  Json?
  createdAt DateTime @default(now())
}

model Notification {
  id        String   @id @default(cuid())
  userId    String
  title     String
  body      String
  type      String
  link      String?
  isRead    Boolean  @default(false)
  createdAt DateTime @default(now())
}

model Certificate {
  id          String   @id @default(cuid())
  userId      String
  courseId    String
  code        String   @unique
  score       Int
  grade       String
  issuedAt    DateTime @default(now())
  isRevoked   Boolean  @default(false)
}
```

---

# 📝 CÁCH DÙNG CÁC MEGA PROMPT NÀY

Khi paste vào AI (Cursor, Claude, ChatGPT):
1. Đầu tiên paste phần đầu chung: "Stack: Next.js 14, TypeScript, TailwindCSS, Prisma, Supabase..."
2. Paste nguyên 1 **[số thứ tự]** của item muốn làm
3. Nói thêm context nếu cần: "File hiện tại của tôi như này: [paste code]"
4. Yêu cầu AI viết code từng bước, không skip

**Ví dụ prompt hoàn chỉnh:**
```
Stack: Next.js 14 App Router, TypeScript, TailwindCSS, Prisma ORM, Supabase (PostgreSQL + Auth), Shadcn/ui components.

[Paste nguyên mục [3] từ Mega Prompt #3 — Giao diện phòng thi]

Hiện tại app của tôi đang dùng màu brand #6366f1 (indigo), dark theme là default (#0f0f1a background). Giữ đúng màu sắc này.

Hãy viết code đầy đủ cho component ExamRoom, bao gồm:
- TypeScript types
- Component TSX với Tailwind classes
- API route handler
- Không placeholder, không TODO
```

---

*Tài liệu này được tạo cho dự án PC Master Builder LMS — AI Young Guru 2026*
*Cập nhật lần cuối: 10/05/2026*
