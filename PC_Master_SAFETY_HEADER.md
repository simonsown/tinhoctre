# 🛡️ PC MASTER LMS — SAFETY HEADER (DÁN ĐẦU MỌI PROMPT)
> Copy toàn bộ phần này và paste vào ĐẦU TIÊN của mọi prompt gửi cho AI.
> Không bỏ qua bất kỳ mục nào. Đây là "Hiến pháp" của project.

---

## ═══ PHẦN 1: THÔNG TIN DỰ ÁN (BẮT BUỘC ĐỌC TRƯỚC) ═══

```
Dự án: PC Master Builder LMS
Framework: Next.js 14 App Router (KHÔNG phải Pages Router)
Ngôn ngữ: TypeScript (strict mode)
Styling: TailwindCSS v3 (KHÔNG dùng inline style, KHÔNG dùng CSS Modules mới)
Component Library: Shadcn/ui (đã cài sẵn)
Icon Library: lucide-react (ĐÃ CÀI, KHÔNG cài thêm icon library khác)
Animation: framer-motion (nếu cần animation phức tạp)
Database ORM: Prisma + Supabase PostgreSQL
Auth: Đang xây dựng (chưa có NextAuth)
Package Manager: npm
Node version: 18+
```

---

## ═══ PHẦN 2: DESIGN SYSTEM HIỆN TẠI (TUYỆT ĐỐI GIỮ NGUYÊN) ═══

```
### MÀU SẮC (CSS Variables — KHÔNG thay đổi)
Background chính:    #0a0a0f  (dark navy, gần đen)
Background thứ 2:    #0f0f1a  (dark navy nhạt hơn chút)
Background card:     #16213e  (dark blue card)
Màu chữ chính:       #f1f5f9  (trắng ngà)
Màu chữ phụ:         #94a3b8  (xám xanh)
Màu brand/accent:    #00d2a0  (xanh ngọc — màu "mô phỏng PC thực tế")
Màu brand thứ 2:     #00b4d8  (xanh cyan)
Border color:        #1e293b  (xám tối)
Màu danger/error:    #ef4444
Màu success:         #22c55e

### FONT HIỆN TẠI (KHÔNG thay đổi)
- Heading lớn: font-serif hoặc font đang dùng (bold, white + gradient text xanh)
- Body text: font-sans (Tailwind default)
- KHÔNG tự ý thêm Google Fonts mới vào layout.tsx mà không có chỉ thị

### SPACING/SIZING
- Navbar height: 64px (h-16)
- Container max-width: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Border radius: rounded-lg (8px) hoặc rounded-xl (12px) cho card
- KHÔNG thay đổi các giá trị này
```

---

## ═══ PHẦN 3: NAVBAR — QUY TẮC CỐT LÕI (CỰC KỲ QUAN TRỌNG) ═══

### 🚨 LỖI PHỔ BIẾN NHẤT: NAVBAR BỊ VỠ — ĐỌC KỸ PHẦN NÀY

Lỗi trong ảnh: navbar item xếp dọc bên trái, icon hiện ký tự □.

**NGUYÊN NHÂN THƯỜNG GẶP VÀ CÁCH TRÁNH:**

```
❌ TUYỆT ĐỐI KHÔNG làm:

1. KHÔNG thêm className="flex-col" vào nav container
2. KHÔNG thêm "flex-wrap" vào nav mà không test
3. KHÔNG dùng <div> thay <nav> rồi quên display flex
4. KHÔNG import icon từ package khác ngoài lucide-react
   VD SAI: import { FaHome } from 'react-icons/fa'   ← KHÔNG DÙNG
   VD ĐÚNG: import { Home } from 'lucide-react'       ← LUÔN DÙNG CÁI NÀY
5. KHÔNG xóa className hiện có của Navbar và viết lại từ đầu
   trừ khi được yêu cầu rõ ràng "redesign toàn bộ navbar"
6. KHÔNG thêm <div> bọc bên ngoài <nav> mà làm thay đổi display context
7. KHÔNG thêm CSS global mới trong globals.css mà có thể ảnh hưởng flex/grid
8. KHÔNG dùng position: absolute/fixed sai cách cho nav items
9. KHÔNG import font theo cách ghi đè font hiện có
10. KHÔNG thêm style={{ display: 'block' }} vào nav container

✅ LUÔN LUÔN phải:

1. Navbar desktop: flex flex-row items-center justify-between
2. Nav links group: flex flex-row items-center gap-X (gap cụ thể, không để mặc định)
3. Icon trong nav: LUÔN dùng lucide-react, size cụ thể: <Icon size={20} />
4. Responsive: dùng hidden md:flex cho desktop nav, flex md:hidden cho mobile
5. Navbar phải là position: sticky top-0 z-50 (hoặc fixed)
6. Khi sửa Navbar, paste lại TOÀN BỘ component, không chỉ paste đoạn thay đổi
```

**TEMPLATE NAVBAR AN TOÀN (dùng làm tham chiếu):**

```tsx
// components/Navbar.tsx — CẤU TRÚC CHUẨN, KHÔNG PHÁ VỠ
import { Home, BookOpen, Trophy, Info, Search, Bell, Menu, X } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0f0f1a]/95 backdrop-blur-sm border-b border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-center justify-between h-16">
          
          {/* LOGO — bên trái */}
          <div className="flex flex-row items-center gap-2 flex-shrink-0">
            <span className="font-bold text-white">PC MASTER LMS</span>
          </div>

          {/* NAV LINKS — giữa, CHỈ HIỆN DESKTOP */}
          <div className="hidden md:flex flex-row items-center gap-6">
            <a href="/builder" className="flex flex-row items-center gap-1.5 text-sm text-slate-300 hover:text-white">
              <Home size={16} />
              <span>Thực hành</span>
            </a>
            {/* thêm links tương tự */}
          </div>

          {/* ACTIONS — bên phải */}
          <div className="flex flex-row items-center gap-3">
            <button className="text-slate-400 hover:text-white">
              <Search size={20} />
            </button>
            <button className="text-slate-400 hover:text-white">
              <Bell size={20} />
            </button>
            {/* Login button */}
            <button className="hidden md:flex flex-row items-center gap-2 bg-[#00d2a0] text-black px-4 py-2 rounded-lg text-sm font-medium">
              Đăng nhập
            </button>
            {/* Hamburger — CHỈ MOBILE */}
            <button className="md:hidden text-slate-400">
              <Menu size={22} />
            </button>
          </div>

        </div>
      </div>
    </nav>
  )
}
```

---

## ═══ PHẦN 4: DANH SÁCH 50 ĐIỀU TUYỆT ĐỐI KHÔNG LÀM ═══

### 🔴 NHÓM A — LAYOUT & STRUCTURE

```
A1. KHÔNG xóa hoặc thay đổi file layout.tsx gốc trừ khi được yêu cầu rõ ràng
A2. KHÔNG thêm <body> tag mới (đã có trong layout.tsx)
A3. KHÔNG thêm <html> tag mới
A4. KHÔNG thêm ThemeProvider/Providers mới vào layout mà không wrap đúng cách
A5. KHÔNG dùng CSS Grid cho navbar (dùng Flexbox)
A6. KHÔNG thêm overflow: hidden vào <body> hoặc <html> (gây mất scroll)
A7. KHÔNG dùng vw/vh units cho width/height của fixed elements mà không test mobile
A8. KHÔNG hardcode height bằng px cho sections chứa dynamic content
A9. KHÔNG thêm margin-top âm trên element nếu không chắc chắn
A10. KHÔNG thêm position: fixed cho element mà không set z-index phù hợp
```

### 🔴 NHÓM B — ICON & FONT

```
B1. KHÔNG import icon từ react-icons, @heroicons, @fortawesome hay bất kỳ lib nào NGOÀI lucide-react
B2. KHÔNG dùng emoji làm icon chính trong UI (chỉ dùng trong text content)
B3. KHÔNG tự ý thêm <link rel="stylesheet"> cho icon font (Font Awesome CDN, etc.)
B4. KHÔNG thêm @import url() trong globals.css cho font mới khi không có chỉ thị
B5. KHÔNG thay đổi font-family trong tailwind.config.ts mà không báo trước
B6. Khi dùng icon lucide-react: LUÔN chỉ rõ size và className:
    ĐÚNG: <Search size={20} className="text-slate-400" />
    SAI:  <Search /> (thiếu size → icon có thể to/nhỏ bất thường)
B7. KHÔNG dùng icon SVG inline dài >20 dòng, thay vào đó dùng lucide hoặc tách ra file riêng
B8. KHÔNG thêm Google Fonts bằng cách sửa <head> trong layout.tsx trực tiếp,
    phải dùng next/font/google đúng cách
```

### 🔴 NHÓM C — TAILWIND CSS

```
C1. KHÔNG dùng arbitrary values quá mức: hạn chế dùng w-[347px], thay bằng w-80 hay w-full
C2. KHÔNG dùng !important trong Tailwind class (ví dụ: !text-red-500)
    trừ khi reset style bên thứ 3
C3. KHÔNG @apply các class Tailwind trong globals.css cho component cụ thể
    (gây khó debug, dùng className trực tiếp trong JSX)
C4. KHÔNG thêm custom Tailwind plugin mà không cài npm install trước
C5. KHÔNG dùng cùng lúc className và style={{ }} cho cùng một thuộc tính
C6. KHÔNG dùng group/peer Tailwind mà không có parent có class "group"/"peer"
C7. KHÔNG thêm màu mới vào tailwind.config.ts mà không dùng đến
C8. KHÔNG xóa màu đã khai báo trong tailwind.config.ts extend.colors
C9. Responsive breakpoints PHẢI theo thứ tự: mobile-first
    ĐÚNG: className="flex-col md:flex-row"
    SAI:  className="flex-row sm:flex-col" (ngược)
C10. KHÔNG dùng container class của Tailwind thay cho max-w-7xl mx-auto
     (container behavior thay đổi theo config, không nhất quán)
```

### 🔴 NHÓM D — NEXT.JS & REACT

```
D1. KHÔNG thêm "use client" vào file layout.tsx gốc
D2. KHÔNG dùng useEffect để set className trên body/html (gây hydration mismatch)
D3. KHÔNG import component Server Component vào Client Component mà không
    convert sang client hoặc pass as children
D4. KHÔNG dùng <img> tag thông thường cho ảnh quan trọng, phải dùng next/image
    (trừ ảnh dynamic từ URL ngoài chưa config)
D5. KHÔNG hardcode URL trong <Link href="..."> bằng full URL (http://localhost:3000/...)
    phải dùng relative path: href="/builder"
D6. KHÔNG dùng router.push() trong Server Component
D7. KHÔNG để async function trong useEffect, phải wrap trong function riêng:
    SAI:  useEffect(async () => { await fetchData() })
    ĐÚNG: useEffect(() => { const load = async () => { await fetchData() }; load() })
D8. KHÔNG export default component với tên khác với tên file:
    File: Navbar.tsx → export default function Navbar() ← ĐÚNG
    File: Navbar.tsx → export default function NavComponent() ← GÂY NHẦM LẪN
D9. KHÔNG dùng index.tsx trong app/ directory (App Router không dùng)
D10. KHÔNG dùng getServerSideProps hay getStaticProps (đó là Pages Router)
```

### 🔴 NHÓM E — RESPONSIVE & MOBILE

```
E1. KHÔNG test chỉ trên desktop rồi submit — LUÔN kiểm tra breakpoint md (768px)
E2. KHÔNG dùng justify-between mà thiếu flex hoặc flex-row:
    SAI:  <div className="justify-between"> ← justify-between không hoạt động nếu không có flex
    ĐÚNG: <div className="flex flex-row items-center justify-between">
E3. KHÔNG để text tràn container trên mobile — luôn thêm truncate hoặc break-words
E4. KHÔNG dùng fixed width cho button trên mobile (dễ bị tràn):
    SAI:  className="w-48"
    ĐÚNG: className="w-full sm:w-48"
E5. KHÔNG quên padding bottom cho mobile khi có bottom navigation
E6. KHÔNG dùng hover: class mà không có tương đương cho touch/focus
E7. KHÔNG dùng cursor-pointer trên mobile (không có cursor trên phone)
E8. Touch targets PHẢI tối thiểu 44×44px (min-h-[44px] min-w-[44px])
E9. KHÔNG dùng text quá nhỏ trên mobile: minimum text-sm (14px)
E10. KHÔNG để modal/dialog overflow màn hình mobile:
     luôn thêm max-h-[90vh] overflow-y-auto cho modal content
```

### 🔴 NHÓM F — FILES & IMPORTS

```
F1. KHÔNG xóa file mà không được yêu cầu xóa
F2. KHÔNG đổi tên file/folder mà không cập nhật tất cả import liên quan
F3. KHÔNG sửa package.json scripts mà không có lý do
F4. KHÔNG thêm dependency vào package.json thủ công (dùng npm install)
F5. KHÔNG import circular (A import B, B import A)
F6. KHÔNG để console.log trong production code (dùng comment // TODO: remove)
F7. KHÔNG để hardcode API key/secret trong code:
    SAI:  const key = "sk-abc123"
    ĐÚNG: const key = process.env.NEXT_PUBLIC_API_KEY
F8. KHÔNG import từ đường dẫn tuyệt đối không tồn tại:
    kiểm tra file có thực sự tồn tại trước khi import
F9. KHÔNG dùng require() trong TypeScript file, dùng import
F10. Khi tạo file mới, LUÔN hỏi: "File này có cần 'use client' không?"
     → Nếu có useState/useEffect/onClick → CẦN 'use client'
     → Nếu chỉ render UI tĩnh/fetch data → KHÔNG cần
```

---

## ═══ PHẦN 5: CHECKLIST TRƯỚC KHI SUBMIT CODE ═══

AI phải tự kiểm tra TẤT CẢ các mục này trước khi đưa code:

```
□ 1.  Navbar vẫn nằm ngang (flex-row) trên desktop (≥768px)?
□ 2.  Icon dùng lucide-react với size được chỉ định?
□ 3.  Không có component nào mất 'use client' khi cần?
□ 4.  Không có component nào có 'use client' khi không cần (Server Component)?
□ 5.  Responsive: mobile (base) → tablet (md:) → desktop (lg:) đúng thứ tự?
□ 6.  Màu sắc giữ đúng: background #0f0f1a, accent #00d2a0?
□ 7.  Không có import nào từ package chưa được cài?
□ 8.  Không có hardcode URL (localhost:3000) trong Link/fetch?
□ 9.  Không có async trực tiếp trong useEffect?
□ 10. Font/typography không bị thay đổi so với hiện tại?
□ 11. Không thêm overflow:hidden trên body/html?
□ 12. z-index của navbar (z-50) vẫn cao hơn content (z-10)?
□ 13. Không có circular import?
□ 14. Tất cả env variables dùng process.env.TÊN_BIẾN?
□ 15. Không xóa className hiện có của component khi chỉ cần thêm tính năng?
□ 16. Khi sửa file layout.tsx: không thêm 'use client'?
□ 17. Tất cả Button có type="button" (tránh submit form ngoài ý muốn)?
□ 18. Image dùng next/image với width và height được chỉ định?
□ 19. Link dùng next/link thay <a> cho internal navigation?
□ 20. Không có TypeScript error (any type chưa được xử lý)?
```

---

## ═══ PHẦN 6: QUY TẮC KHI CHỈNH SỬA FILE HIỆN CÓ ═══

```
### NGUYÊN TẮC "SURGICAL EDIT" — CHỈ CHẠM VÀO CÁI CẦN CHẠM

Khi được yêu cầu "thêm tính năng X vào component Y":

PHƯƠNG PHÁP ĐÚNG:
  1. Đọc toàn bộ component hiện tại trước (AI phải yêu cầu xem file)
  2. Chỉ thêm/sửa ĐÚNG phần cần thiết
  3. Giữ nguyên tất cả className, style, structure phần không liên quan
  4. Xuất ra TOÀN BỘ component (không xuất "... giữ nguyên phần còn lại")
  5. Giải thích ngắn: "Tôi đã thêm X tại dòng Y, không thay đổi gì khác"

PHƯƠNG PHÁP SAI:
  ❌ "Đây là phiên bản cải tiến của component:" → rồi viết lại hoàn toàn khác
  ❌ Xóa className cũ rồi thêm className mới hoàn toàn khác
  ❌ Đổi cấu trúc HTML (div → section, nav → div) mà không báo
  ❌ Tự ý "cải thiện" design khi chỉ được yêu cầu thêm chức năng
  ❌ Bỏ qua các handler/state hiện có (onClick, useState) khi rewrite

KHI CẦN VIẾT LẠI HOÀN TOÀN:
  → Phải có câu: "Lưu ý: Tôi đang viết lại toàn bộ component này,
    design sẽ thay đổi đáng kể. Xác nhận trước khi apply?"
```

---

## ═══ PHẦN 7: XỬ LÝ CÁC TÌNH HUỐNG LỖI PHỔ BIẾN ═══

### LỖI 1: Icon hiển thị ký tự □ hoặc chữ lạ
```
NGUYÊN NHÂN: Import sai icon library hoặc icon không tồn tại trong lucide-react
CÁCH FIX:
  1. Kiểm tra lucide-react version: cat package.json | grep lucide
  2. Tìm đúng tên icon tại: https://lucide.dev/icons/
  3. Import đúng: import { IconName } from 'lucide-react'
  4. KHÔNG dùng: import IconName from 'lucide-react/dist/esm/icons/icon-name'
```

### LỖI 2: Navbar items xếp dọc thay vì ngang
```
NGUYÊN NHÂN: Thiếu flex hoặc flex-row, hoặc có flex-col không mong muốn
CÁCH FIX:
  1. Tìm container chứa nav items
  2. Đảm bảo có: className="flex flex-row items-center gap-X"
  3. Kiểm tra không có className="flex-col" ẩn trong parent
  4. Kiểm tra CSS global trong globals.css không override flex
```

### LỖI 3: Layout bị vỡ khi thêm component mới
```
NGUYÊN NHÂN: Component mới có display:block hoặc width:100% sai chỗ
CÁCH FIX:
  1. Wrap component mới trong div có flex-shrink-0 hoặc min-w-0
  2. Kiểm tra component mới không có margin âm
  3. Kiểm tra component mới không có position:absolute trốn trong flow
```

### LỖI 4: Hydration mismatch error
```
NGUYÊN NHÂN: Server render khác client render (thường do window/document access)
CÁCH FIX:
  1. Thêm 'use client' vào component
  2. Dùng useEffect + useState để delay render phần client-only
  3. Dùng dynamic import với ssr: false cho component dùng browser API
```

### LỖI 5: CSS không áp dụng (class Tailwind không có tác dụng)
```
NGUYÊN NHÂN: Class được tạo động (string concatenation) không được Tailwind scan
SAI:  className={`text-${color}-500`}  ← Tailwind không scan được
ĐÚNG: const colorMap = { red: 'text-red-500', green: 'text-green-500' }
      className={colorMap[color]}
HOẶC: dùng style={{ color: dynamicColor }} cho giá trị thực sự dynamic
```

### LỖI 6: Mobile layout bị phá vỡ trên điện thoại
```
NGUYÊN NHÂN: Quên test breakpoint, hoặc dùng fixed width quá lớn
KIỂM TRA:
  1. Chrome DevTools → Toggle device toolbar → iPhone SE (375px)
  2. Tìm element có w-[X] > 375px → thay bằng w-full
  3. Tìm text không wrap → thêm break-words hoặc truncate
  4. Tìm flex container không wrap → thêm flex-wrap hoặc đổi layout
```

---

## ═══ PHẦN 8: DANH SÁCH FILE CỐT LÕI — KHÔNG XÓA, KHÔNG ĐỔI TÊN ═══

```
🔒 CÁC FILE SAU TUYỆT ĐỐI KHÔNG XÓA/ĐỔI TÊN/MOVE:
   app/layout.tsx              ← Root layout, xương sống app
   app/page.tsx                ← Landing page (trang chủ)
   app/builder/page.tsx        ← PC Lab 2D (tính năng cốt lõi)
   app/globals.css             ← Global styles
   tailwind.config.ts          ← Config Tailwind
   next.config.ts              ← Config Next.js
   tsconfig.json               ← TypeScript config
   components/Navbar.tsx       ← Navbar (nếu đã có)
   public/logo.png             ← Logo brand

🟡 CÁC FILE CÓ THỂ SỬA NHƯNG PHẢI BÁO TRƯỚC:
   app/globals.css             ← Chỉ THÊM ở cuối file, không sửa phần trên
   tailwind.config.ts          ← Chỉ THÊM vào extend, không xóa config cũ
   next.config.ts              ← Chỉ thêm config mới, giữ config cũ

🟢 CÁC FILE TỰ DO TẠO MỚI:
   app/*/page.tsx              ← Trang mới
   components/*.tsx            ← Component mới  
   lib/*.ts                    ← Utilities mới
   hooks/*.ts                  ← Custom hooks mới
   app/api/*/route.ts          ← API routes mới
```

---

## ═══ PHẦN 9: QUY TẮC VIẾT CODE CHẤT LƯỢNG ═══

```typescript
// ✅ PATTERN CHUẨN CHO MỌI COMPONENT MỚI

'use client'  // Chỉ khi CẦN (có hooks/events)

import { useState, useEffect } from 'react'
import { IconName } from 'lucide-react'
import { cn } from '@/lib/utils'  // helper merge className

// 1. TypeScript interface ĐẦY ĐỦ cho props
interface ComponentNameProps {
  title: string
  count?: number  // optional dùng ?
  onAction: () => void
  className?: string  // LUÔN cho phép override className
}

// 2. Tên component PHẢI khớp tên file
export default function ComponentName({ 
  title, 
  count = 0,  // default value rõ ràng
  onAction,
  className 
}: ComponentNameProps) {

  // 3. State declarations
  const [isLoading, setIsLoading] = useState(false)
  
  // 4. Effects với cleanup
  useEffect(() => {
    // logic
    return () => {
      // cleanup (nếu có)
    }
  }, []) // dependency array LUÔN có

  // 5. Handler functions
  const handleClick = async () => {
    setIsLoading(true)
    try {
      await onAction()
    } catch (error) {
      console.error('ComponentName error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // 6. Render với className merge pattern
  return (
    <div className={cn(
      // Base classes (layout)
      "flex flex-row items-center",
      // Appearance
      "bg-[#16213e] rounded-lg border border-[#1e293b]",
      // Spacing  
      "p-4 gap-3",
      // Override từ parent
      className
    )}>
      <IconName size={20} className="text-[#00d2a0]" />
      <span className="text-white font-medium">{title}</span>
      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
        className="ml-auto px-3 py-1.5 bg-[#00d2a0] text-black rounded-md text-sm font-medium
                   hover:bg-[#00b4d8] disabled:opacity-50 disabled:cursor-not-allowed
                   transition-colors duration-150"
      >
        {isLoading ? 'Đang xử lý...' : 'Hành động'}
      </button>
    </div>
  )
}
```

---

## ═══ PHẦN 10: HƯỚNG DẪN DÙNG SAFETY HEADER NÀY ═══

```
CÁCH DÙNG:
═══════════

1. COPY toàn bộ nội dung file này

2. MỞ chat với AI (Cursor, Claude, ChatGPT, v.v.)

3. PASTE vào ĐẦU TIÊN của prompt, TRƯỚC khi nói yêu cầu

4. THÊM yêu cầu cụ thể của bạn SAU phần này:

Ví dụ prompt hoàn chỉnh:
─────────────────────────
[PASTE TOÀN BỘ SAFETY HEADER Ở ĐÂY]

---

## YÊU CẦU CỤ THỂ:

Tôi muốn thêm tính năng [X] vào file [Y].
File hiện tại:
\```tsx
[PASTE CODE HIỆN TẠI CỦA FILE Y]
\```

Yêu cầu chi tiết: [mô tả]
─────────────────────────

5. KHI AI TRẢ LỜI: Kiểm tra checklist 20 mục ở Phần 5 trước khi apply code

6. NẾU VẪN BỊ LỖI: Paste phần "LỖI X" tương ứng trong Phần 7 vào chat
   và nói: "Tôi gặp lỗi này, fix theo hướng dẫn trong safety header"
```

---

## ═══ PHẦN 11: TEMPLATE PROMPT HOÀN CHỈNH ĐỂ DÙNG NGAY ═══

```
[COPY VÀ ĐIỀN VÀO CHỖ TRỐNG]

Dự án: PC Master Builder LMS (Next.js 14 App Router, TypeScript, TailwindCSS)
Brand colors: background #0f0f1a, accent #00d2a0, text #f1f5f9
Icon library: CHỈ lucide-react
KHÔNG thay đổi: Navbar layout, màu sắc brand, font chữ hiện tại, file layout.tsx

---

YÊU CẦU: Tôi muốn thêm [MÔ TẢ TÍNH NĂNG]

File cần sửa/tạo: [TÊN FILE]

Code hiện tại của file đó:
\```tsx
[PASTE CODE Ở ĐÂY — nếu không có thì ghi "file mới"]
\```

Lưu ý đặc biệt:
- [Điều kiện 1 nếu có]
- [Điều kiện 2 nếu có]
- Giữ nguyên tất cả className và structure không liên quan đến yêu cầu này
- Xuất ra TOÀN BỘ file đã sửa, không dùng "// ... giữ nguyên"
- Kiểm tra checklist 20 mục trước khi xuất code
```

---

*Tài liệu này được tạo cho PC Master Builder LMS — Cập nhật: 10/05/2026*
*Phiên bản: 1.0 — Lưu lại và cập nhật khi phát sinh lỗi mới*
