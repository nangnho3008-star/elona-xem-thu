/* =====================================================================
   ELONA CENTRE – CẤU HÌNH CHUNG CỦA WEBSITE (assets/elona-config.js)
   Được nạp ở <head> của mọi trang. Đây là NƠI DUY NHẤT cần sửa khi có:
     1. Thông tin liên hệ / giờ làm việc  → ELONA_SITE.contact
     2. URL Google Apps Script nhận form  → ELONA_SITE.form.appsScriptUrl
   Ô để trống ('') = CHƯA CÓ THÔNG TIN:
     • Footer hiển thị "Đang cập nhật" (EN: "To be updated", KR: "업데이트 예정"), không hiện số/email mẫu.
     • Nút liên hệ nhanh (Zalo, Gọi điện, Email…) của kênh đó tự ẩn.
   Sau khi điền: trang web cập nhật ngay khi tải lại (elona.js đọc trực tiếp khối này);
   nên chạy thêm `python3 _tools/gen_pages.py` để HTML tĩnh, dữ liệu Google (JSON-LD) cũng cập nhật.
   KHÔNG điền dữ liệu mẫu / chưa xác nhận vào đây.
   ===================================================================== */
var ELONA_SITE = {
  contact: {
    address:  'Nhà số 236, Đường Hoàng Công Chất, Phường Phú Diễn, Hà Nội',
    mapUrl:   'https://www.google.com/maps/search/?api=1&query=Nh%C3%A0%20s%E1%BB%91%20236%2C%20%C4%90%C6%B0%E1%BB%9Dng%20Ho%C3%A0ng%20C%C3%B4ng%20Ch%E1%BA%A5t%2C%20Ph%C6%B0%E1%BB%9Dng%20Ph%C3%BA%20Di%E1%BB%85n%2C%20H%C3%A0%20N%E1%BB%99i',   // đang là link tìm kiếm theo địa chỉ – có thể thay bằng link ghim Google Maps chính thức
    hotline:  '0353 064 297',   // số TẠM THỜI (12/2026) – đổi tại đây khi có hotline chính thức → footer + nút "Gọi điện" (tel:)
    zalo:     '0353 064 297',   // TẠM THỜI: Zalo cá nhân của quản lý – thay bằng Zalo / Zalo OA của trung tâm khi tạo xong → nút "Zalo" (https://zalo.me/…)
    email:    'elonalanguage@gmail.com',   // → footer + nút "Email" (mailto:)
    // Giờ làm việc: ghi theo từng ngôn ngữ (thiếu ngôn ngữ nào thì dùng bản tiếng Việt).
    // Khi đổi giờ, sửa cả lịch đặt hẹn: assets/elona-leads.js › booking (closedWeekdays, slots).
    hours:    { vi: 'Thứ 2 – Thứ 6: 9:00 – 21:00 · Thứ 7: 9:00 – 17:00', en: 'Mon – Fri: 9:00 am – 9:00 pm · Sat: 9:00 am – 5:00 pm',
                ko: '월–금: 오전 9시 – 오후 9시 · 토: 오전 9시 – 오후 5시', zh: '周一至周五 9:00–21:00 · 周六 9:00–17:00' },
    kakao:    '',   // tuỳ chọn: link kênh KakaoTalk (https://pf.kakao.com/…/chat)
    wechat:   '',   // tuỳ chọn: WeChat ID
    wechatQr: '',   // tuỳ chọn: đường dẫn ảnh QR WeChat, VD 'assets/wechat-qr.png'
    facebook: ''    // tuỳ chọn: link fanpage (để trống thì footer không hiện dòng Facebook)
  },
  form: {
    // [CẦN ĐIỀN] URL Web App Google Apps Script, dạng https://script.google.com/macros/s/…/exec
    // (cách tạo: _handover_week2/06-ket-noi-form-dat-lich-luu-du-lieu.md). Để trống: form vẫn kiểm tra
    // hợp lệ, báo rõ "hệ thống nhận đăng ký đang hoàn thiện", lưu tạm trên máy khách và tự gửi khi có URL.
    appsScriptUrl: 'https://script.google.com/macros/s/AKfycbwvNhl92DUtKIj_21SRPmatnf1JEANpy_i1-WiHLU24zNUDrXlHz6Qpoi6W9EHCfegSoQ/exec',   // Sheets "Elona – Đăng ký tư vấn website" (elonalanguage@gmail.com), triển khai v1 ngày 08/12/2026
    backupWebhookUrl: '',     // tuỳ chọn: webhook Make/Zapier dự phòng (gửi JSON)
    formToken: 'elona-web'    // khớp SETTINGS.FORM_TOKEN trong Apps Script (không phải mật khẩu)
  },
  placeholder: { vi: 'Đang cập nhật', en: 'To be updated', ko: '업데이트 예정', zh: '待更新' }
};
if (typeof window !== 'undefined') window.ELONA_SITE = ELONA_SITE;
if (typeof module !== 'undefined') module.exports = ELONA_SITE;   // cho công cụ build (Node)

// Cấu hình Tailwind dùng chung cho toàn bộ website Elona – khớp với Design System v1.0 (assets/elona-ds.css)
// Font dự phòng: tiếng Việt → Be Vietnam Pro / Segoe UI / Roboto / Arial (đều đủ dấu);
// tiếng Hàn → "Noto Sans KR" (tải từ Google Fonts) → Apple SD Gothic Neo (iOS/macOS) → Malgun Gothic (Windows).
const ELONA_FALLBACK = ['"Noto Sans KR"', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', '"Apple SD Gothic Neo"', '"Malgun Gothic"', 'sans-serif'];
if (typeof tailwind !== 'undefined') tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans:    ['"Be Vietnam Pro"', ...ELONA_FALLBACK],                        // nội dung chính
        display: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', ...ELONA_FALLBACK], // tiêu đề
        label:   ['Inter', '"Be Vietnam Pro"', ...ELONA_FALLBACK],              // nhãn / điểm nhấn
      },
      // Thang cỡ chữ chuẩn (co giãn 390px → 1440px) – dùng: text-display, text-h1 … text-caption
      fontSize: {
        display: ['clamp(2.25rem, 1.6rem + 2.6vw, 3.75rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '800' }],
        h1:      ['clamp(2rem, 1.55rem + 1.8vw, 3rem)',       { lineHeight: '1.2',  letterSpacing: '-0.015em', fontWeight: '800' }],
        h2:      ['clamp(1.625rem, 1.35rem + 1.15vw, 2.375rem)', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '700' }],
        h3:      ['clamp(1.125rem, 1.06rem + .3vw, 1.3125rem)', { lineHeight: '1.35', fontWeight: '700' }],
        sub:     ['clamp(1.0625rem, 1rem + .3vw, 1.25rem)',   { lineHeight: '1.7' }],
        body:    ['1rem',      { lineHeight: '1.75' }],
        'body-sm': ['.9375rem', { lineHeight: '1.7' }],
        label:   ['.75rem',    { lineHeight: '1.3', letterSpacing: '0.1em', fontWeight: '600' }],
        caption: ['.8125rem',  { lineHeight: '1.6' }],
      },
      colors: {
        navy:  { DEFAULT: '#0B1F4B', 700: '#132C63', 900: '#071536' },
        brand: { DEFAULT: '#1D5FD1', 50: '#EEF4FF', 100: '#DCE8FF', 700: '#174CA8' },   // xanh dương
        teal:  { DEFAULT: '#13A3A0', 50: '#E8F8F7', 100: '#CFF1EF', 700: '#0E7C7A' },   // xanh ngọc (700: dùng cho chữ nhỏ)
        ice:   { DEFAULT: '#DCEEFF' },                                                  // xanh lam nhạt
        gold:  { DEFAULT: '#F5B83D', 50: '#FEF6E4', 800: '#8A5A00' },                   // vàng ấm
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,31,75,.04), 0 8px 24px -8px rgba(11,31,75,.10)',
        lift: '0 2px 4px rgba(11,31,75,.05), 0 20px 40px -12px rgba(11,31,75,.18)',
      },
      // Chuyển động: phản hồi nhanh, dứt khoát (180ms) với đường cong ease-out — áp cho mọi class `transition`
      transitionDuration: { DEFAULT: '180ms' },
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(.2,.7,.2,1)', out: 'cubic-bezier(.2,.7,.2,1)' },
    },
  },
};
