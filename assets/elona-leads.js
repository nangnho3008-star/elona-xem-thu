/* =====================================================================
   ELONA CENTRE — KẾT NỐI FORM, ĐẶT LỊCH TƯ VẤN 1:1 & LƯU DỮ LIỆU KHÁCH (elona-leads.js)
   ---------------------------------------------------------------------
   • Tự gắn vào MỌI form có class "lead-form" trên website (VI · EN · KR), kể cả form ở màn hình
     kết quả bài test (bai-test.html) – không cần sửa từng trang.
   • Bổ sung vào form: Kênh liên hệ ưu tiên · Lịch tư vấn mong muốn (hình thức, ngày, khung giờ) ·
     Ghi chú (nếu form chưa có) · Ô đồng ý liên hệ · Bẫy chống spam.
   • Gửi dữ liệu chuẩn hoá (JSON, schema "elona.lead.v1") tới Google Apps Script → Google Sheets
     (và/hoặc webhook dự phòng Make/Zapier/CRM), có Đang gửi / Thành công / Báo lỗi, chống gửi trùng,
     tự lưu tạm trên máy khi mất mạng và tự gửi lại sau.
   • Sau khi gửi: màn hình xác nhận + nút liên hệ nhanh Zalo / KakaoTalk / WeChat / Gọi điện / Email.

   ➜ CHỈ CẦN SỬA KHỐI CONFIG NGAY BÊN DƯỚI. Hướng dẫn đầy đủ:
     _handover_week2/06-ket-noi-form-dat-lich-luu-du-lieu.md
     Mã Google Apps Script mẫu: _tools/integrations/elona-leads-webhook.gs
   ===================================================================== */

// Thông tin liên hệ + URL Apps Script lấy từ cấu hình chung assets/elona-config.js (ELONA_SITE).
// Trang nào thiếu tệp đó thì coi như chưa có thông tin (không lỗi, không dữ liệu giả).
var ELONA_SITE_CFG = (typeof window !== 'undefined' && window.ELONA_SITE) ||
  (typeof require === 'function' ? (function () { try { return require('./elona-config.js'); } catch (e) { return {}; } })() : {});

var ELONA_LEADS_CONFIG = {
  schema: 'elona.lead.v1',

  /* ------------------------------------------------------------ 1. NƠI NHẬN DỮ LIỆU  (sửa tại assets/elona-config.js › form)
     Gửi lần lượt theo thứ tự; nơi đầu tiên nhận thành công là xong. url trống = bỏ qua.
     • format 'text' – JSON dạng text/plain (BẮT BUỘC với Google Apps Script để tránh lỗi CORS)
     • format 'json' – application/json (Make, Zapier, CRM có hỗ trợ CORS) */
  endpoints: [
    { name: 'google-sheets', url: ((ELONA_SITE_CFG.form || {}).appsScriptUrl || '').trim(), format: 'text' },
    { name: 'backup-webhook', url: ((ELONA_SITE_CFG.form || {}).backupWebhookUrl || '').trim(), format: 'json' }
  ],
  formToken: (ELONA_SITE_CFG.form || {}).formToken || 'elona-web',
  timeoutMs: 15000,            // quá thời gian này coi như lỗi mạng
  retries: 1,                  // số lần thử lại cho mỗi nơi nhận khi lỗi mạng
  // Khi CHƯA có URL: trên máy dev (file://, localhost) → mô phỏng gửi thành công, có dòng "Chế độ thử nghiệm".
  // Trên tên miền thật → báo rõ "hệ thống nhận đăng ký đang hoàn thiện" + lưu tạm + kênh liên hệ trực tiếp.
  demoOnLocal: true,

  /* ------------------------------------------------------------ 2. KÊNH LIÊN HỆ CỦA TRUNG TÂM  (sửa tại assets/elona-config.js › contact)
     Ô trống thì nút tương ứng tự ẩn. */
  center: Object.assign({ name: 'Elona Centre', hotline: '', zalo: '', kakao: '', wechat: '', wechatQr: '', email: '', address: '', mapUrl: '', hours: '', facebook: '' },
    ELONA_SITE_CFG.contact || {}),

  /* ------------------------------------------------------------ 3. ĐẶT LỊCH TƯ VẤN 1:1 */
  booking: {
    enabled: true,
    // Link lịch hẹn ngoài (Google Calendar – Appointment schedule, Calendly, Zoho Bookings…).
    // Có link → form hiện thêm "tự chọn giờ trống trên lịch hẹn" và nút mở lịch ở màn hình xác nhận.
    externalUrl: '',
    timezone: 'Asia/Ho_Chi_Minh',
    daysAhead: 14,               // số ngày hiển thị để chọn
    startOffsetDays: 1,          // bắt đầu từ ngày mai
    closedWeekdays: [0],         // 0 = Chủ nhật … 6 = Thứ 7  (giờ làm việc: Thứ 2 – Thứ 6: 9:00 – 21:00 · Thứ 7: 9:00 – 17:00)
    modes: [
      { value: 'online', vi: 'Online (Zoom / Google Meet)', en: 'Online (Zoom / Google Meet)', ko: '온라인 (Zoom / Google Meet)', zh: '线上（Zoom / Google Meet）' },
      { value: 'center', vi: 'Tại trung tâm', en: 'At the centre', ko: '센터 방문', zh: '到中心面谈' },
      { value: 'phone',  vi: 'Gọi điện thoại', en: 'Phone call', ko: '전화 상담', zh: '电话' }
    ],
    // Khung giờ (giờ Việt Nam). weekdays: chỉ hiện vào các thứ này (bỏ trống = mọi ngày mở cửa).
    // Nằm trong giờ làm việc (T2–T6 đến 21:00, T7 đến 17:00); nghỉ trưa 12:00 – 13:30 (đã xác nhận 12/2026).
    slots: [
      { value: '09:00-10:30' },
      { value: '10:30-12:00' },
      { value: '13:30-15:00' },
      { value: '15:00-16:30' },
      { value: '16:30-18:00', weekdays: [1, 2, 3, 4, 5] },   // Thứ 7 đóng cửa lúc 17:00
      { value: '18:00-19:30', weekdays: [1, 2, 3, 4, 5] },
      { value: '19:30-21:00', weekdays: [1, 2, 3, 4, 5] }
    ]
  },

  /* ------------------------------------------------------------ 4. KÊNH LIÊN HỆ ƯU TIÊN CỦA KHÁCH */
  channels: [
    { value: 'zalo',   label: 'Zalo' },
    { value: 'kakao',  label: 'KakaoTalk', needsId: true },
    { value: 'wechat', label: 'WeChat', needsId: true },
    { value: 'email',  label: { vi: 'Email', en: 'Email', ko: '이메일', zh: '电子邮箱' }, needsEmail: true },
    { value: 'phone',  label: { vi: 'Gọi điện', en: 'Phone call', ko: '전화', zh: '电话' } }
  ],
  defaultChannel: { vi: 'zalo', en: 'email', ko: 'kakao', zh: 'wechat' },

  /* ------------------------------------------------------------ 5. CHƯƠNG TRÌNH → MÃ CHUẨN
     Mọi nhãn hiển thị (VI/EN/KR/ZH) quy về 1 mã + tên chuẩn tiếng Việt để lọc trên Google Sheets. */
  programs: [
    { code: 'en',      vi: 'Tiếng Anh',   aliases: ['English', '영어', '자녀 영어 과정', '英语课程', '英语'] },
    { code: 'kr',      vi: 'Tiếng Hàn',   aliases: ['Korean', '한국어', '韩语课程', '韩语'] },
    { code: 'cn',      vi: 'Tiếng Trung', aliases: ['Chinese', '중국어', '中文'] },
    { code: 'vn',      vi: 'Tiếng Việt',  aliases: ['Vietnamese', '베트남어', '한국인을 위한 베트남어 과정', '자녀 베트남어 과정', '越南语课程', '越南语'] },
    { code: 'tsc',     vi: 'THPT Canada – TSC High School (OSSD)', aliases: ['TSC High School Online Secondary Program (OSSD)', '캐나다 고등학교 연계 과정 – TSC High School (OSSD)', 'TSC High School 加拿大高中课程（OSSD）', 'TSC High School 加拿大高中线上课程（OSSD）'] },
    { code: 'visa',    vi: 'Tư vấn & Làm hồ sơ Visa Du học', aliases: ['Study Abroad & Student Visa Application Support', '유학 비자 서류 상담 및 준비 지원', '留学与学生签证申请材料咨询'] },
    { code: 'general', vi: 'Tư vấn tổng hợp', aliases: ['General Consultation', '종합 상담', '综合咨询'] }
  ],

  /* ------------------------------------------------------------ 6. CỘT DỮ LIỆU (thứ tự cột trên Google Sheets)
     [mã trường, tiêu đề cột]. Apps Script tự tạo cột mới khi gặp mã trường chưa có,
     nên có thể thêm/bớt/đổi tiêu đề tại đây mà không phải sửa Apps Script. */
  fields: [
    ['submitted_at', 'Thời điểm gửi'],
    ['lead_id', 'Mã đăng ký'],
    ['status', 'Trạng thái xử lý'],
    ['name', 'Họ tên'],
    ['phone', 'SĐT / Zalo'],
    ['channel', 'Kênh liên hệ ưu tiên'],
    ['channel_id', 'ID KakaoTalk / WeChat'],
    ['email', 'Email'],
    ['program', 'Chương trình quan tâm'],
    ['program_code', 'Mã chương trình'],
    ['note', 'Mục tiêu / ghi chú'],
    ['extra', 'Thông tin thêm'],
    ['booking_mode', 'Hình thức tư vấn'],
    ['booking_date', 'Ngày mong muốn'],
    ['booking_slot', 'Khung giờ mong muốn'],
    ['assessment_type', 'Bài test / khảo sát'],
    ['assessment_score', 'Điểm'],
    ['assessment_level', 'Mức đánh giá / nhóm gợi ý'],
    ['assessment_path', 'Lộ trình gợi ý'],
    ['assessment_detail', 'Chi tiết kết quả'],
    ['site_lang', 'Ngôn ngữ trang'],
    ['page', 'Trang gửi'],
    ['source', 'Nguồn form'],
    ['utm', 'UTM / chiến dịch'],
    ['referrer', 'Trang giới thiệu'],
    ['consent', 'Đồng ý liên hệ'],
    ['raw_json', 'Dữ liệu gốc (JSON)']
  ],
  initialStatus: 'Mới',

  /* ------------------------------------------------------------ 7. LƯU TẠM TRÊN MÁY KHÁCH (chống mất dữ liệu) */
  storage: { outboxKey: 'elona-leads-outbox', utmKey: 'elona-utm', maxItems: 20, maxAgeDays: 14 },

  /* ------------------------------------------------------------ 8. CHÍNH SÁCH BẢO MẬT (liên kết ở ô đồng ý; đường dẫn tính từ gốc website) */
  privacyUrl: { vi: 'chinh-sach-bao-mat.html', en: 'en/privacy-policy.html', ko: 'ko/privacy-policy.html', zh: 'zh/privacy-policy.html' }
};
if (typeof module !== 'undefined') module.exports = ELONA_LEADS_CONFIG;   // cho công cụ build/kiểm tra (Node)


/* =====================================================================
   PHẦN XỬ LÝ – thường không cần sửa
   ===================================================================== */
if (typeof document !== 'undefined') (() => {
  'use strict';
  const CONFIG = merge(ELONA_LEADS_CONFIG, window.ELONA_LEADS_OVERRIDE || {});   // override dùng khi thử nghiệm
  const LANG = ({ vi: 'vi', en: 'en', ko: 'ko', zh: 'zh' })[(document.documentElement.lang || 'vi').slice(0, 2)] || 'vi';
  const SITE_LANG = { vi: 'VI', en: 'EN', ko: 'KR', zh: 'ZH' }[LANG];
  // Gốc website = thư mục cha của assets/ (tính từ chính file script này → đúng cho cả trang trong en/ ko/ zh/)
  const SITE_ROOT = (() => { try { return new URL('../', document.currentScript.src).href; } catch { return ''; } })();
  const isLocal = /^(file:|http:\/\/(localhost|127\.0\.0\.1))/.test(location.href);

  /* ------------------------------------------------------------ Văn bản giao diện (VI · EN · KR · ZH giản thể) */
  const TEXT = {
    vi: {
      channel: 'Kênh liên hệ ưu tiên', channelId: 'ID {c}', channelIdPh: 'Nếu khác số điện thoại', optional: '(không bắt buộc)',
      booking: 'Lịch tư vấn 1:1 mong muốn', mode: 'Hình thức', date: 'Ngày', slot: 'Khung giờ', flexibleDate: 'Linh hoạt', flexibleSlot: 'Giờ nào cũng được',
      tzNote: 'Theo giờ Việt Nam (GMT+7). Elona sẽ liên hệ xác nhận lại lịch hẹn.', external: 'Hoặc tự chọn giờ trống trên lịch hẹn trực tuyến', addressAt: 'Địa chỉ',
      note: 'Mục tiêu / ghi chú', notePh: 'VD: muốn thi IELTS, học sinh lớp 9 quan tâm OSSD…',
      consent: 'Tôi đồng ý để Elona sử dụng thông tin trên để liên hệ tư vấn.', policy: 'Chính sách bảo mật',
      sending: 'Đang gửi thông tin…', errSummary: 'Vui lòng kiểm tra {n} mục được đánh dấu.',
      errName: 'Vui lòng nhập họ tên.', errPhoneEmpty: 'Vui lòng nhập số điện thoại / Zalo.',
      errPhone: 'Số điện thoại chưa hợp lệ. Ví dụ: 0901 234 567, hoặc số quốc tế có mã quốc gia như +82 10 1234 5678.',
      errEmailReq: 'Bạn chọn liên hệ qua Email – vui lòng nhập email.', errEmail: 'Email chưa đúng định dạng (ví dụ: ten@gmail.com).',
      errConsent: 'Vui lòng đánh dấu đồng ý để Elona có thể liên hệ tư vấn.', errDate: 'Ngày này trung tâm nghỉ – vui lòng chọn ngày khác.',
      failTitle: 'Chưa gửi được thông tin', pendingTitle: 'Chưa gửi được đăng ký trực tuyến', pendingText: 'Hệ thống nhận đăng ký trực tuyến của Elona đang được hoàn thiện. Thông tin của bạn đã được lưu tạm trên thiết bị này và sẽ tự gửi khi hệ thống sẵn sàng.', pendingNoStore: 'Hệ thống nhận đăng ký trực tuyến của Elona đang được hoàn thiện. Vui lòng sao chép thông tin và liên hệ trực tiếp với trung tâm.', directPending: 'Để được tư vấn sớm, vui lòng liên hệ trực tiếp:', noChannel: 'Số điện thoại và email của Elona đang được cập nhật trên website.', visit: 'Đến trung tâm', failText: 'Kết nối đang gặp sự cố. Thông tin của bạn đã được lưu tạm trên thiết bị này và sẽ tự gửi lại khi có mạng.',
      failNoStore: 'Kết nối đang gặp sự cố. Vui lòng thử lại sau ít phút.', retry: 'Thử gửi lại', copy: 'Sao chép thông tin', copied: 'Đã sao chép ✓',
      directTitle: 'Liên hệ trực tiếp với Elona', urgent: 'Cần trao đổi ngay? Nhắn cho Elona:',
      okTitle: 'Đã nhận đăng ký tư vấn', okTitleBooking: 'Đã nhận yêu cầu đặt lịch tư vấn 1:1', code: 'Mã đăng ký',
      okText: 'Elona sẽ liên hệ qua {c} trong khung giờ hành chính để {what}.', okWhatBooking: 'xác nhận lịch hẹn', okWhat: 'tư vấn cho bạn',
      openCalendar: 'Chọn giờ trống trên lịch hẹn', another: 'Gửi đăng ký khác', demo: 'Chế độ thử nghiệm: chưa cấu hình nơi nhận dữ liệu – thông tin chưa được gửi đi.',
      sName: 'Họ tên', sContact: 'Liên hệ', sProgram: 'Chương trình', sBooking: 'Lịch mong muốn', sResult: 'Kết quả đính kèm', flexible: 'Linh hoạt',
      call: 'Gọi điện', wechatCopy: 'Sao chép WeChat ID', mailSubject: '[{id}] Đăng ký tư vấn – {name}'
    },
    en: {
      channel: 'Preferred contact channel', channelId: '{c} ID', channelIdPh: 'If different from your phone number', optional: '(optional)',
      booking: 'Preferred 1:1 consultation time', mode: 'Format', date: 'Date', slot: 'Time', flexibleDate: 'Flexible', flexibleSlot: 'Any time',
      tzNote: 'Vietnam time (GMT+7). Elona will contact you to confirm the appointment.', external: 'Or pick an open slot on our online calendar', addressAt: 'Address',
      note: 'Your goal or question', notePh: 'e.g. IELTS preparation, Grade 9 student considering OSSD…',
      consent: 'I agree that Elona may use this information to contact me about my enquiry.', policy: 'Privacy Policy',
      sending: 'Sending…', errSummary: 'Please review the {n} highlighted field(s).',
      errName: 'Please enter your full name.', errPhoneEmpty: 'Please enter your phone number.',
      errPhone: 'Please enter a valid phone number, ideally with country code, e.g. +1 416 555 0100.',
      errEmailReq: 'You chose Email as your contact channel – please enter your email.', errEmail: 'Please check the email format (e.g. name@example.com).',
      errConsent: 'Please tick the consent box so Elona can contact you.', errDate: 'The centre is closed on this day – please choose another date.',
      failTitle: 'Your request has not been sent yet', pendingTitle: 'Online registration is not available yet', pendingText: 'Our online registration system is being finalised. Your details are saved on this device and will be sent automatically once it is ready.', pendingNoStore: 'Our online registration system is being finalised. Please copy your details and contact the centre directly.', directPending: 'To speak with an advisor sooner, please contact us directly:', noChannel: 'Elona’s phone number and email are being updated on this website.', visit: 'Visit the centre', failText: 'There is a connection problem. Your details are saved on this device and will be sent automatically when you are back online.',
      failNoStore: 'There is a connection problem. Please try again in a few minutes.', retry: 'Try again', copy: 'Copy my details', copied: 'Copied ✓',
      directTitle: 'Contact Elona directly', urgent: 'Need to talk sooner? Message Elona:',
      okTitle: 'Request received', okTitleBooking: '1:1 consultation request received', code: 'Reference',
      okText: 'Elona will contact you via {c} during office hours to {what}.', okWhatBooking: 'confirm your appointment', okWhat: 'follow up on your enquiry',
      openCalendar: 'Pick an open slot on our calendar', another: 'Send another request', demo: 'Test mode: no data endpoint configured – nothing was sent.',
      sName: 'Name', sContact: 'Contact', sProgram: 'Program', sBooking: 'Preferred time', sResult: 'Attached result', flexible: 'Flexible',
      call: 'Call', wechatCopy: 'Copy WeChat ID', mailSubject: '[{id}] Consultation request – {name}'
    },
    ko: {
      channel: '선호 연락 방법', channelId: '{c} ID', channelIdPh: '전화번호와 다른 경우 입력', optional: '(선택)',
      booking: '희망 1:1 상담 일정', mode: '상담 방식', date: '날짜', slot: '시간', flexibleDate: '상관없음', flexibleSlot: '시간 무관',
      tzNote: '베트남 시간(GMT+7) 기준입니다. Elona가 연락드려 일정을 확정합니다.', external: '또는 온라인 예약 캘린더에서 직접 선택', addressAt: '주소',
      note: '목표 또는 문의 내용', notePh: '예: 자녀 영어 과정 문의, 베트남어 초급…',
      consent: 'Elona가 상담을 위해 위 정보를 사용하는 것에 동의합니다.', policy: '개인정보 처리방침',
      sending: '전송 중…', errSummary: '표시된 {n}개 항목을 확인해 주십시오.',
      errName: '성함을 입력해 주십시오.', errPhoneEmpty: '연락처를 입력해 주십시오.',
      errPhone: '올바른 전화번호를 입력해 주십시오. 예: +82 10 1234 5678',
      errEmailReq: '이메일로 연락을 선택하셨습니다. 이메일 주소를 입력해 주십시오.', errEmail: '이메일 형식을 확인해 주십시오 (예: name@example.com).',
      errConsent: '상담 연락을 위해 동의란에 체크해 주십시오.', errDate: '센터 휴무일입니다. 다른 날짜를 선택해 주십시오.',
      failTitle: '아직 전송되지 않았습니다', pendingTitle: '온라인 신청이 아직 접수되지 않았습니다', pendingText: '온라인 신청 시스템을 준비 중입니다. 입력하신 정보는 이 기기에 임시 저장되었으며 시스템이 준비되면 자동으로 전송됩니다.', pendingNoStore: '온라인 신청 시스템을 준비 중입니다. 입력 정보를 복사하신 후 센터로 직접 문의해 주십시오.', directPending: '빠른 상담을 원하시면 아래로 직접 문의해 주십시오:', noChannel: 'Elona 전화번호와 이메일은 웹사이트에 곧 업데이트됩니다.', visit: '센터 방문', failText: '네트워크 연결에 문제가 있습니다. 입력하신 정보는 이 기기에 임시 저장되었으며 연결되면 자동으로 전송됩니다.',
      failNoStore: '네트워크 연결에 문제가 있습니다. 잠시 후 다시 시도해 주십시오.', retry: '다시 보내기', copy: '입력 정보 복사', copied: '복사됨 ✓',
      directTitle: 'Elona에 직접 문의', urgent: '급한 문의는 아래 채널로 연락 주십시오:',
      okTitle: '상담 신청이 접수되었습니다', okTitleBooking: '1:1 상담 예약 요청이 접수되었습니다', code: '접수 번호',
      okText: '운영 시간 내에 {c}(으)로 연락드려 {what}.', okWhatBooking: '일정을 확정해 드리겠습니다', okWhat: '상담을 도와드리겠습니다',
      openCalendar: '예약 캘린더에서 시간 선택', another: '추가로 신청하기', demo: '테스트 모드: 데이터 수신처가 설정되지 않아 전송되지 않았습니다.',
      sName: '성함', sContact: '연락처', sProgram: '관심 과정', sBooking: '희망 일정', sResult: '첨부 결과', flexible: '상관없음',
      call: '전화', wechatCopy: 'WeChat ID 복사', mailSubject: '[{id}] 상담 신청 – {name}'
    },
    zh: {
      channel: '希望的联系方式', channelId: '{c} 账号', channelIdPh: '如与电话号码不同，请填写', optional: '（选填）',
      booking: '希望的一对一咨询时间', mode: '方式', date: '日期', slot: '时间段', flexibleDate: '都可以', flexibleSlot: '任何时间都可以',
      tzNote: '以越南时间（GMT+7）为准。Elona 会再与您联系确认时间。', external: '或在线上预约日历中自行选择空闲时间', addressAt: '地址',
      note: '学习目标 / 备注', notePh: '例如：零基础学越南语，希望能日常交流',
      consent: '我同意 Elona 使用以上信息与我联系咨询。', policy: '隐私政策',
      sending: '正在提交…', errSummary: '请检查已标出的 {n} 项。',
      errName: '请填写姓名。', errPhoneEmpty: '请填写电话号码。',
      errPhone: '电话号码格式不正确，请加上国家区号，例如：+86 138 0000 0000 或 +84 90 123 4567。',
      errEmailReq: '您选择了电子邮箱联系，请填写邮箱地址。', errEmail: '邮箱格式不正确（例如：name@example.com）。',
      errConsent: '请勾选同意，以便 Elona 与您联系。', errDate: '中心当天休息，请选择其他日期。',
      failTitle: '信息尚未发送', pendingTitle: '线上报名暂未开通', pendingText: 'Elona 的线上报名系统正在完善中。您的信息已暂存在本设备上，系统就绪后会自动发送。', pendingNoStore: 'Elona 的线上报名系统正在完善中。请复制您的信息，并直接联系中心。', directPending: '如需尽快咨询，请直接联系：', noChannel: 'Elona 的电话和邮箱正在网站上更新。', visit: '前往中心', failText: '网络连接出现问题。您的信息已暂存在本设备上，恢复网络后会自动重新发送。',
      failNoStore: '网络连接出现问题，请稍后再试。', retry: '重新发送', copy: '复制我的信息', copied: '已复制 ✓',
      directTitle: '直接联系 Elona', urgent: '需要尽快沟通？请给 Elona 留言：',
      okTitle: '已收到您的咨询', okTitleBooking: '已收到一对一咨询预约申请', code: '登记编号',
      okText: 'Elona 会在办公时间内通过 {c} 与您联系，{what}。', okWhatBooking: '确认预约时间', okWhat: '回复您的咨询',
      openCalendar: '在预约日历中选择时间', another: '再提交一份', demo: '测试模式：尚未设置数据接收地址，信息没有发送。',
      sName: '姓名', sContact: '联系方式', sProgram: '课程', sBooking: '希望时间', sResult: '附带结果', flexible: '都可以',
      call: '打电话', wechatCopy: '复制 WeChat 账号', mailSubject: '[{id}] 咨询登记 – {name}'
    }
  }[LANG];
  const t = (k, v = {}) => TEXT[k].replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const L = o => (typeof o === 'string' ? o : (o[LANG] || o.vi));

  /* ------------------------------------------------------------ Tiện ích */
  function merge(a, b) {
    const out = Array.isArray(a) ? [...a] : { ...a };
    Object.keys(b || {}).forEach(k => {
      out[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? merge(a[k], b[k]) : b[k];
    });
    return out;
  }
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
  };
  const ICON = {
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', chat: '<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.3A8 8 0 1 1 21 12Z"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>', copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    retry: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>', alert: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  const icon = (n, c = 'el-ico') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

  /* ------------------------------------------------------------ Nguồn truy cập (UTM) – ghi nhận lần đầu trong phiên */
  (function captureUtm() {
    const q = new URLSearchParams(location.search), keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
    const found = keys.filter(k => q.get(k)).map(k => `${k}=${q.get(k)}`).join('&');
    try { if (found && !sessionStorage.getItem(CONFIG.storage.utmKey)) sessionStorage.setItem(CONFIG.storage.utmKey, found); } catch { /* bỏ qua */ }
  })();
  const utm = () => { try { return sessionStorage.getItem(CONFIG.storage.utmKey) || ''; } catch { return ''; } };

  /* ------------------------------------------------------------ Ngày giờ theo giờ Việt Nam */
  const vnToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: CONFIG.booking.timezone }).format(new Date());   // YYYY-MM-DD
  const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const weekday = iso => new Date(iso + 'T00:00:00Z').getUTCDay();
  const dateLabel = iso => new Intl.DateTimeFormat({ vi: 'vi-VN', en: 'en-GB', ko: 'ko-KR', zh: 'zh-CN' }[LANG],
    { weekday: 'long', day: '2-digit', month: '2-digit', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
  const slotLabel = v => v.replace('-', ' – ');
  function openDates() {
    const B = CONFIG.booking, start = addDays(vnToday(), B.startOffsetDays), out = [];
    for (let i = 0; out.length < B.daysAhead && i < B.daysAhead * 2; i++) {
      const d = addDays(start, i); if (!B.closedWeekdays.includes(weekday(d))) out.push(d);
    }
    return out;
  }

  /* ------------------------------------------------------------ Liên kết kênh liên hệ của trung tâm */
  function contactLinks(lead) {
    const C = CONFIG.center, digits = s => String(s).replace(/[^\d+]/g, '');
    const summary = lead ? leadText(lead) : '';
    const out = [];
    if (C.zalo) out.push({ key: 'zalo', label: 'Zalo', href: /^https?:/.test(C.zalo) ? C.zalo : `https://zalo.me/${digits(C.zalo).replace(/^\+/, '')}`, icon: 'chat' });
    if (C.kakao) out.push({ key: 'kakao', label: 'KakaoTalk', href: C.kakao, icon: 'chat' });
    if (C.wechat) out.push({ key: 'wechat', label: 'WeChat', sub: C.wechat, copy: C.wechat, icon: 'copy', title: TEXT.wechatCopy });
    if (C.hotline) out.push({ key: 'phone', label: TEXT.call, sub: C.hotline, href: `tel:${digits(C.hotline)}`, icon: 'phone' });
    if (C.address) out.push({ key: 'map', label: TEXT.visit, sub: C.address, href: C.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.address)}`, icon: 'pin' });
    if (C.email) out.push({ key: 'email', label: 'Email', icon: 'mail',
      href: `mailto:${C.email}?subject=${encodeURIComponent(lead ? t('mailSubject', { id: lead.lead_id, name: lead.contact.name }) : C.name)}&body=${encodeURIComponent(summary)}` });
    return out;
  }
  const contactButtons = lead => {
    const links = contactLinks(lead);
    if (!links.length) return '';
    return `<div class="el-contacts">${links.map(l => l.href
      ? `<a class="el-cbtn el-cbtn--${l.key}" href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}>${icon(l.icon)}<span class="el-cbtn__txt">${esc(l.label)}${l.sub ? `<small>${esc(l.sub)}</small>` : ''}</span></a>`
      : `<button type="button" class="el-cbtn el-cbtn--${l.key}" data-el-copy="${esc(l.copy)}" title="${esc(l.title || '')}">${icon(l.icon)}<span class="el-cbtn__txt">${esc(l.label)}${l.sub ? `<small>${esc(l.sub)}</small>` : ''}</span></button>`).join('')}
      ${CONFIG.center.wechat && CONFIG.center.wechatQr ? `<img class="el-qr" src="${esc(CONFIG.center.wechatQr)}" alt="WeChat QR – ${esc(CONFIG.center.wechat)}" width="120" height="120" loading="lazy">` : ''}</div>`;
  };

  /* ------------------------------------------------------------ Gắn thêm trường vào form */
  const KNOWN = new Set(['name', 'phone', 'email', 'program', 'goal', 'message', 'note', 'channel', 'channel_id', 'booking_mode', 'booking_date', 'booking_slot', 'consent', 'website', 'summary']);
  let uid = 0;

  function enhance(form) {
    if (form.dataset.elReady) return; form.dataset.elReady = '1';
    const n = ++uid, submit = form.querySelector('[type=submit]');
    const inputCls = (form.querySelector('input[type=text], input[type=tel]') || {}).className || '';
    const labelCls = (form.querySelector('label') || {}).className || '';
    const lang = LANG;
    form.querySelectorAll('.form-msg, #form-msg').forEach(el => { el.hidden = true; el.classList.add('hidden'); });

    const parts = [];
    // 1. Kênh liên hệ ưu tiên (đặt ngay sau ô số điện thoại)
    const def = CONFIG.defaultChannel[lang] || CONFIG.channels[0].value;
    const channelHtml = (`
      <fieldset class="el-field" data-el="channel">
        <legend class="${labelCls} el-legend">${TEXT.channel}</legend>
        <div class="el-chips">${CONFIG.channels.map(c => `<label class="el-chip"><input type="radio" name="channel" value="${c.value}"${c.value === def ? ' checked' : ''}><span>${esc(L(c.label))}</span></label>`).join('')}</div>
      </fieldset>
      <div class="el-field" data-el="channel-id" hidden>
        <label class="${labelCls}" for="el-cid-${n}"><span data-el="cid-name"></span> <span class="el-opt">${TEXT.optional}</span></label>
        <input id="el-cid-${n}" name="channel_id" type="text" autocomplete="off" placeholder="${esc(TEXT.channelIdPh)}" class="${inputCls}">
      </div>`);
    // 2. Lịch tư vấn mong muốn
    if (CONFIG.booking.enabled) {
      const B = CONFIG.booking;
      parts.push(`
      <fieldset class="el-field el-booking" data-el="booking">
        <legend class="${labelCls} el-legend">${icon('cal', 'el-ico el-ico--legend')}${TEXT.booking}</legend>
        <div class="el-chips" role="radiogroup" aria-label="${esc(TEXT.mode)}">${B.modes.map((m, i) => `<label class="el-chip"><input type="radio" name="booking_mode" value="${m.value}"${i === 0 ? ' checked' : ''}><span>${esc(L(m))}</span></label>`).join('')}</div>
        <p class="el-hint" data-el="address" hidden></p>
        <div class="el-grid2">
          <div><label class="el-sublabel" for="el-date-${n}">${TEXT.date}</label>
            <select id="el-date-${n}" name="booking_date" class="${inputCls}"><option value="">${TEXT.flexibleDate}</option>${openDates().map(d => `<option value="${d}">${esc(dateLabel(d))}</option>`).join('')}</select></div>
          <div><label class="el-sublabel" for="el-slot-${n}">${TEXT.slot}</label>
            <select id="el-slot-${n}" name="booking_slot" class="${inputCls}"></select></div>
        </div>
        <p class="el-hint">${TEXT.tzNote}${B.externalUrl ? ` <a class="el-link" href="${esc(B.externalUrl)}" target="_blank" rel="noopener">${TEXT.external} ↗</a>` : ''}</p>
      </fieldset>`);
    }
    // 3. Ghi chú (chỉ khi form chưa có ô mục tiêu/ghi chú)
    if (!form.querySelector('[name=goal], [name=message], [name=note]')) {
      parts.push(`
      <div class="el-field">
        <label class="${labelCls}" for="el-note-${n}">${TEXT.note} <span class="el-opt">${TEXT.optional}</span></label>
        <textarea id="el-note-${n}" name="note" rows="2" placeholder="${esc(TEXT.notePh)}" class="${inputCls}"></textarea>
      </div>`);
    }
    // 4. Đồng ý liên hệ + bẫy spam (ô ẩn, người thật không điền)
    parts.push(`
      <div class="el-field">
        <label class="el-consent"><input id="el-consent-${n}" type="checkbox" name="consent" value="yes" required aria-describedby="el-consent-${n}-error"><span>${TEXT.consent} <a href="${esc(SITE_ROOT + L(CONFIG.privacyUrl))}" target="_blank" rel="noopener" class="el-policy">${TEXT.policy}</a></span></label>
        <p id="el-consent-${n}-error" class="el-err" hidden></p>
      </div>
      <div class="el-hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>`);

    const wrap = document.createElement('div'); wrap.className = 'el-extra'; wrap.innerHTML = parts.join('');
    submit.parentNode.insertBefore(wrap, submit);
    const chWrap = document.createElement('div'); chWrap.className = 'el-extra el-extra--channel'; chWrap.innerHTML = channelHtml;
    const phoneBox = form.elements.phone && form.elements.phone.closest('form > *');
    phoneBox ? phoneBox.insertAdjacentElement('afterend', chWrap) : wrap.insertAdjacentElement('afterbegin', chWrap);
    const status = document.createElement('div'); status.className = 'el-status'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); status.hidden = true;
    submit.insertAdjacentElement('afterend', status);
    form._el = { status, submit, n };

    // Đánh dấu "(không bắt buộc)" cho ô email nếu form chưa ghi
    const em = form.elements.email;
    if (em && em.labels[0] && !em.labels[0].querySelector('.el-req')) em.labels[0].insertAdjacentHTML('beforeend', ` <span class="el-req" hidden>*</span>`);

    // Hành vi động
    const syncSlots = () => {
      const sel = form.elements.booking_slot; if (!sel) return;
      const d = form.elements.booking_date.value, wd = d ? weekday(d) : null, cur = sel.value;
      const slots = CONFIG.booking.slots.filter(s => wd === null || !s.weekdays || s.weekdays.includes(wd));
      sel.innerHTML = `<option value="">${TEXT.flexibleSlot}</option>` + slots.map(s => `<option value="${s.value}">${esc(slotLabel(s.value))}</option>`).join('');
      if (slots.some(s => s.value === cur)) sel.value = cur;
    };
    const syncChannel = () => {
      const ch = CONFIG.channels.find(c => c.value === form.elements.channel.value) || {};
      const box = form.querySelector('[data-el="channel-id"]'); box.hidden = !ch.needsId;
      if (ch.needsId) box.querySelector('[data-el="cid-name"]').textContent = t('channelId', { c: L(ch.label) });
      if (em) {
        em.required = !!ch.needsEmail;
        const req = em.labels[0]?.querySelector('.el-req'); if (req) req.hidden = !ch.needsEmail;
        if (!ch.needsEmail && em.getAttribute('aria-invalid') === 'true') validate(form, em);
      }
    };
    const syncMode = () => {
      const p = form.querySelector('[data-el="address"]'); if (!p) return;
      const C = CONFIG.center, show = form.elements.booking_mode.value === 'center' && C.address;
      p.hidden = !show;
      if (show) p.innerHTML = `${TEXT.addressAt}: ${esc(C.address)}${C.mapUrl ? ` · <a class="el-link" href="${esc(C.mapUrl)}" target="_blank" rel="noopener">Google Maps ↗</a>` : ''}`;
    };
    form.addEventListener('change', e => {
      if (e.target.name === 'channel') syncChannel();
      if (e.target.name === 'booking_mode') syncMode();
      if (e.target.name === 'booking_date') syncSlots();
      if (e.target.name === 'consent' && e.target.checked) validate(form, e.target);
    });
    ['name', 'phone', 'email'].forEach(k => {
      const f = form.elements[k]; if (!f) return;
      f.addEventListener('blur', () => { if (f.value.trim() || f.getAttribute('aria-invalid') === 'true') validate(form, f); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validate(form, f); });
    });
    syncSlots(); syncChannel(); syncMode();
    form.addEventListener('submit', e => { e.preventDefault(); onSubmit(form); });
  }

  /* ------------------------------------------------------------ Kiểm tra dữ liệu từng ô */
  const phoneOk = v => { const p = v.replace(/[\s.()-]/g, ''); return /^\+\d{8,15}$/.test(p) || /^(0|\+84)\d{9,10}$/.test(p) || (LANG !== 'vi' && /^\d{8,15}$/.test(p)); };
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function errBox(form, f) {
    // Ưu tiên vùng báo lỗi có sẵn trong HTML (#name-error…), sau đó vùng do engine tạo – chỉ tạo 1 lần
    const own = `el-${form._el.n}-${f.name}-error`;
    let box = document.getElementById(`${f.id || f.name}-error`) || document.getElementById(own);
    if (!box) {
      box = document.createElement('p'); box.id = own; box.className = 'el-err'; box.hidden = true;
      f.insertAdjacentElement('afterend', box);
    }
    if (!(f.getAttribute('aria-describedby') || '').includes(box.id)) f.setAttribute('aria-describedby', `${f.getAttribute('aria-describedby') || ''} ${box.id}`.trim());
    return box;
  }
  function validate(form, f) {
    const v = f.type === 'checkbox' ? f.checked : f.value.trim(); let err = '';
    if (f.name === 'name' && !v) err = TEXT.errName;
    if (f.name === 'phone') err = !v ? TEXT.errPhoneEmpty : (phoneOk(v) ? '' : TEXT.errPhone);
    if (f.name === 'email') err = f.required && !v ? TEXT.errEmailReq : (v && !emailOk(v) ? TEXT.errEmail : '');
    if (f.name === 'consent' && !v) err = TEXT.errConsent;
    f.setAttribute('aria-invalid', String(!!err));
    const box = errBox(form, f); box.textContent = err; box.hidden = !err;
    return !err;
  }

  /* ------------------------------------------------------------ Chuẩn hoá dữ liệu gửi đi */
  const programInfo = label => {
    const p = CONFIG.programs.find(x => x.vi === label || (x.aliases || []).includes(label));
    return p ? { code: p.code, vi: p.vi } : { code: 'other', vi: label };
  };
  const newId = () => {
    const d = vnToday().replace(/-/g, ''), r = (crypto.getRandomValues ? [...crypto.getRandomValues(new Uint8Array(4))].map(b => b.toString(36).padStart(2, '0')).join('') : Math.random().toString(36).slice(2, 10));
    return `EL-${d}-${r.slice(0, 6).toUpperCase()}`;
  };

  function buildLead(form) {
    const E = form.elements, val = k => (E[k] && E[k].value != null ? String(E[k].value).trim() : '');
    const ctx = form._elContext || {};
    const label = el => (el.labels && el.labels[0] ? el.labels[0].textContent.replace(/[*]|\(.*?\)/g, '').trim() : el.name);
    const extra = [...form.querySelectorAll('input[name], select[name], textarea[name]')]
      .filter(el => !KNOWN.has(el.name) && el.type !== 'radio' && el.value.trim())
      .map(el => `${label(el)}: ${el.value.trim()}`).join(' | ');
    const prog = programInfo(val('program'));
    const ch = CONFIG.channels.find(c => c.value === val('channel'));
    const mode = CONFIG.booking.modes.find(m => m.value === val('booking_mode'));
    const lead = {
      schema: CONFIG.schema, token: CONFIG.formToken, lead_id: null,
      submitted_at: new Date().toISOString(), site_lang: SITE_LANG,
      page: location.pathname.replace(/^.*\/(?=[^/]*\/?[^/]*$)/, '/'), page_title: document.title, page_url: location.href.split('#')[0],
      referrer: document.referrer || '', utm: utm(), source: ctx.source || (form.id || 'lead-form'),
      contact: { name: val('name'), phone: val('phone'), email: val('email'), channel: ch ? L(ch.label) : val('channel'), channel_code: val('channel'), channel_id: val('channel_id') },
      interest: { program: prog.vi, program_label: val('program'), program_code: prog.code, note: val('note') || val('goal') || val('message'), extra },
      booking: CONFIG.booking.enabled ? { mode: mode ? mode.vi : '', mode_code: val('booking_mode'), date: val('booking_date'), slot: val('booking_slot'), timezone: CONFIG.booking.timezone } : null,
      assessment: ctx.assessment || null,
      consent: !!(E.consent && E.consent.checked), website: val('website')
    };
    return lead;
  }
  // Bản phẳng theo CONFIG.fields → mỗi mã trường = 1 cột trên Google Sheets
  function flatten(lead) {
    const a = lead.assessment || {}, b = lead.booking || {};
    const v = {
      submitted_at: lead.submitted_at, lead_id: lead.lead_id, status: CONFIG.initialStatus,
      name: lead.contact.name, phone: lead.contact.phone, channel: lead.contact.channel, channel_id: lead.contact.channel_id, email: lead.contact.email,
      program: lead.interest.program + (lead.interest.program_label && lead.interest.program_label !== lead.interest.program ? ` (${lead.interest.program_label})` : ''), program_code: lead.interest.program_code, note: lead.interest.note, extra: lead.interest.extra,
      booking_mode: b.mode || '', booking_date: b.date || (b.mode ? 'Linh hoạt' : ''), booking_slot: b.slot || (b.mode ? 'Linh hoạt' : ''),
      assessment_type: a.title || '', assessment_score: a.score != null ? `${a.score}/${a.total}` : '', assessment_level: [a.level, a.ref].filter(Boolean).join(' – '),
      assessment_path: a.path || '', assessment_detail: a.detail || '',
      site_lang: lead.site_lang, page: lead.page, source: lead.source, utm: lead.utm, referrer: lead.referrer, consent: lead.consent ? 'Có' : 'Không'
    };
    const flat = {}; CONFIG.fields.forEach(([k]) => { flat[k] = k === 'raw_json' ? '' : (v[k] ?? ''); });
    return flat;
  }
  const packet = lead => ({ ...lead, flat: flatten(lead), columns: CONFIG.fields });
  function leadText(lead) {
    const b = lead.booking, a = lead.assessment;
    return [`${TEXT.code}: ${lead.lead_id}`, `${TEXT.sName}: ${lead.contact.name}`, `${TEXT.sContact}: ${lead.contact.phone} · ${lead.contact.channel}${lead.contact.channel_id ? ` (${lead.contact.channel_id})` : ''}${lead.contact.email ? ` · ${lead.contact.email}` : ''}`,
      `${TEXT.sProgram}: ${lead.interest.program_label || lead.interest.program}`, b ? `${TEXT.sBooking}: ${bookingText(b)}` : '',
      a ? `${TEXT.sResult}: ${a.title}${a.score != null ? ` ${a.score}/${a.total}` : ''}${a.level ? ` – ${a.level}` : ''}` : '', lead.interest.note ? `${TEXT.note}: ${lead.interest.note}` : ''].filter(Boolean).join('\n');
  }
  const bookingText = b => {
    const m = CONFIG.booking.modes.find(x => x.value === b.mode_code);
    return [m ? L(m) : '', b.date ? dateLabel(b.date) : TEXT.flexible, b.slot ? `${slotLabel(b.slot)} (GMT+7)` : (b.date ? TEXT.flexibleSlot : '')].filter(Boolean).join(' · ');
  };

  /* ------------------------------------------------------------ Gửi dữ liệu (fetch + timeout + thử lại) */
  async function postOnce(ep, body) {
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), CONFIG.timeoutMs);
    try {
      const res = await fetch(ep.url, {
        method: 'POST', body, signal: ctrl.signal, redirect: 'follow', credentials: 'omit',
        headers: { 'Content-Type': ep.format === 'json' ? 'application/json' : 'text/plain;charset=utf-8' }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const txt = await res.text();
      let data = null; try { data = JSON.parse(txt); } catch { /* webhook trả text (Make: "Accepted") */ }
      if (data && data.ok === false) throw Object.assign(new Error(data.error || 'rejected'), { fatal: true });
      return { ok: true, via: ep.name, data };
    } finally { clearTimeout(timer); }
  }
  async function send(lead) {
    const eps = CONFIG.endpoints.filter(e => e.url);
    if (!eps.length) {
      if (CONFIG.demoOnLocal && isLocal) { await new Promise(r => setTimeout(r, 700)); return { ok: true, via: 'demo' }; }
      throw Object.assign(new Error('not-configured'), { notConfigured: true });
    }
    const body = JSON.stringify(packet(lead));
    let lastErr;
    for (const ep of eps) {
      for (let i = 0; i <= CONFIG.retries; i++) {
        try { return await postOnce(ep, body); }
        catch (err) { lastErr = err; if (err.fatal) break; if (i < CONFIG.retries) await new Promise(r => setTimeout(r, 800 * (i + 1))); }
      }
    }
    throw lastErr || new Error('send-failed');
  }

  /* ------------------------------------------------------------ Hộp thư chờ (outbox): lưu tạm khi lỗi, tự gửi lại */
  const outbox = {
    all() {
      const max = CONFIG.storage.maxAgeDays * 864e5;
      return store.get(CONFIG.storage.outboxKey, []).filter(x => Date.now() - x.savedAt < max);
    },
    put(lead) {
      const list = this.all().filter(x => x.lead.lead_id !== lead.lead_id);
      list.push({ lead, savedAt: Date.now() });
      return store.set(CONFIG.storage.outboxKey, list.slice(-CONFIG.storage.maxItems));
    },
    remove(id) { store.set(CONFIG.storage.outboxKey, this.all().filter(x => x.lead.lead_id !== id)); },
    async flush() {
      if (!CONFIG.endpoints.some(e => e.url) || outbox.flushing) return;
      outbox.flushing = true;
      for (const item of this.all()) {
        try { const r = await send(item.lead); if (r.ok) { this.remove(item.lead.lead_id); track('lead_resent', item.lead); } } catch { break; }   // vẫn mất mạng → để lần sau
      }
      outbox.flushing = false;
    }
  };

  /* ------------------------------------------------------------ Theo dõi chuyển đổi (GA4 / GTM) – không gửi thông tin cá nhân */
  function track(event, lead) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, lead_id: lead.lead_id, program_code: lead.interest.program_code, site_lang: lead.site_lang, lead_source: lead.source,
      booking_mode: lead.booking ? lead.booking.mode_code : '', has_assessment: !!lead.assessment });
  }

  /* ------------------------------------------------------------ Gửi form */
  async function onSubmit(form) {
    const { status, submit } = form._el;
    if (form.dataset.elBusy === '1') return;                         // chống bấm gửi nhiều lần
    const E = form.elements;
    if (E.website && E.website.value) { showConfirm(form, { ...buildLead(form), lead_id: newId() }, 'demo-hp'); return; }   // bẫy spam: giả vờ thành công
    const fields = ['name', 'phone', 'email', 'consent'].map(k => E[k]).filter(Boolean);
    const bad = fields.filter(f => !validate(form, f));
    if (bad.length) { setStatus(form, 'error', t('errSummary', { n: bad.length })); bad[0].focus(); return; }

    const lead = buildLead(form);
    // Cùng nội dung với lần gửi lỗi trước → giữ nguyên mã để máy chủ không ghi trùng
    const fp = JSON.stringify([lead.contact, lead.interest, lead.booking, lead.assessment && lead.assessment.title]);
    lead.lead_id = form.dataset.elFp === fp && form.dataset.elId ? form.dataset.elId : newId();
    form.dataset.elFp = fp; form.dataset.elId = lead.lead_id;

    form.dataset.elBusy = '1'; submit.disabled = true; submit.classList.add('el-sending'); submit.setAttribute('aria-busy', 'true');
    setStatus(form, 'sending', TEXT.sending);
    try {
      const r = await send(lead);
      outbox.remove(lead.lead_id);
      track('generate_lead', lead);
      showConfirm(form, lead, r.via);
      form.dispatchEvent(new CustomEvent('elona:lead-sent', { bubbles: true, detail: { lead, via: r.via } }));
    } catch (err) {
      const saved = !err.fatal && outbox.put(lead);
      showFailure(form, lead, saved, !!err.notConfigured);
      form.dispatchEvent(new CustomEvent('elona:lead-failed', { bubbles: true, detail: { lead, error: String(err.message || err), saved } }));
    } finally {
      form.dataset.elBusy = ''; submit.disabled = false; submit.classList.remove('el-sending'); submit.removeAttribute('aria-busy');
    }
  }

  function setStatus(form, kind, html) {
    const s = form._el.status;
    s.className = `el-status el-status--${kind}`; s.hidden = !html; s.innerHTML = html ? (kind === 'sending' ? `<span class="el-spin" aria-hidden="true"></span>${esc(html)}` : esc(html)) : '';
  }

  // pending = chưa cấu hình URL nhận dữ liệu (khác lỗi mạng): không hiện nút "Thử gửi lại" vô ích
  function showFailure(form, lead, saved, pending = false) {
    const s = form._el.status, links = contactLinks(lead);
    s.className = 'el-status el-status--fail'; s.hidden = false; s.setAttribute('role', 'alert');
    const text = pending ? (saved ? TEXT.pendingText : TEXT.pendingNoStore) : (saved ? TEXT.failText : TEXT.failNoStore);
    s.innerHTML = `
      <p class="el-fail__title">${icon('alert')}${pending ? TEXT.pendingTitle : TEXT.failTitle}</p>
      <p>${esc(text)}</p>
      <div class="el-row">
        ${pending ? '' : `<button type="button" class="el-btn el-btn--primary" data-el-retry>${icon('retry')}${TEXT.retry}</button>`}
        <button type="button" class="el-btn" data-el-copy-lead>${icon('copy')}${TEXT.copy}</button>
      </div>
      ${links.length ? `<p class="el-fail__direct">${pending ? TEXT.directPending : TEXT.directTitle}</p>${contactButtons(lead)}` : ''}
      ${links.every(l => l.key === 'map') ? `<p class="el-hint">${esc(TEXT.noChannel)}</p>` : ''}`;
    const rb = s.querySelector('[data-el-retry]');
    if (rb) rb.addEventListener('click', () => { s.removeAttribute('role'); form.requestSubmit ? form.requestSubmit() : onSubmit(form); });
    s.querySelector('[data-el-copy-lead]').addEventListener('click', e => copy(leadText(lead), e.currentTarget));
  }

  function showConfirm(form, lead, via) {
    form.hidden = true;
    form.parentNode.querySelectorAll(':scope > .el-confirm').forEach(x => x.remove());
    const b = lead.booking, a = lead.assessment, booked = !!(b && (b.date || b.slot));
    const rows = [[TEXT.sName, lead.contact.name],
      [TEXT.sContact, `${lead.contact.phone} · ${lead.contact.channel}${lead.contact.channel_id ? ` (${lead.contact.channel_id})` : ''}${lead.contact.email ? ` · ${lead.contact.email}` : ''}`],
      [TEXT.sProgram, lead.interest.program_label || lead.interest.program],
      b ? [TEXT.sBooking, bookingText(b)] : null,
      a ? [TEXT.sResult, `${a.title}${a.score != null ? ` · ${a.score}/${a.total}` : ''}${a.level ? ` · ${a.level}` : ''}`] : null].filter(Boolean);
    const box = document.createElement('div');
    // Dùng lại kiểu thẻ của form (nền trắng, bo góc, đệm) để màn hình xác nhận luôn dễ đọc trên nền tối của khối tư vấn
    box.className = ['el-confirm', ...[...form.classList].filter(c => c !== 'lead-form' && !c.startsWith('space-y-'))].join(' '); box.tabIndex = -1; box.setAttribute('role', 'status');
    box.innerHTML = `
      <span class="el-confirm__icon">${icon('check', 'el-ico el-ico--lg')}</span>
      <p class="el-confirm__title">${booked ? TEXT.okTitleBooking : TEXT.okTitle}</p>
      <p class="el-confirm__code">${TEXT.code}: <b>${esc(lead.lead_id)}</b></p>
      <dl class="el-summary">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <p class="el-confirm__text">${esc(t('okText', { c: lead.contact.channel, what: booked ? TEXT.okWhatBooking : TEXT.okWhat }))}</p>
      ${CONFIG.booking.externalUrl ? `<a class="el-btn el-btn--primary el-btn--block" href="${esc(CONFIG.booking.externalUrl)}" target="_blank" rel="noopener">${icon('cal')}${TEXT.openCalendar} ↗</a>` : ''}
      ${contactLinks(lead).length ? `<p class="el-confirm__urgent">${TEXT.urgent}</p>${contactButtons(lead)}` : ''}
      ${via === 'demo' ? `<p class="el-demo">${TEXT.demo}</p>` : ''}
      <button type="button" class="el-link el-confirm__again" data-el-again>${TEXT.another}</button>`;
    form.insertAdjacentElement('afterend', box);
    box.querySelector('[data-el-again]').addEventListener('click', () => api.reset(form, true));
    box.focus({ preventScroll: true });
    const r = box.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.6) box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }

  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); const o = btn.innerHTML; btn.innerHTML = `${icon('check')}${TEXT.copied}`; setTimeout(() => { btn.innerHTML = o; }, 2000); }
    catch { window.prompt(TEXT.copy, text); }
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-el-copy]'); if (b) copy(b.dataset.elCopy, b); });

  /* ------------------------------------------------------------ API cho trang khác (vd. bai-test.html) */
  const api = {
    config: CONFIG,
    // Gắn ngữ cảnh kết quả bài test/khảo sát vào form: { source, assessment: { type, title, score, total, level, ref, path, detail } }
    setContext(form, ctx) { form._elContext = ctx || null; },
    // Hiện lại form (ẩn màn hình xác nhận); clear = xoá dữ liệu đã nhập
    reset(form, clear = false) {
      form.parentNode.querySelectorAll(':scope > .el-confirm').forEach(x => x.remove());
      form.hidden = false; if (form._el) setStatus(form, '', '');
      if (clear) {
        const keepProgram = form.elements.program && form.elements.program.value;
        const keepSummary = form.elements.summary && form.elements.summary.value;
        form.reset(); if (keepProgram) form.elements.program.value = keepProgram; if (keepSummary) form.elements.summary.value = keepSummary;
        delete form.dataset.elFp; delete form.dataset.elId;
        form.dispatchEvent(new Event('change'));
        ['channel', 'booking_mode', 'booking_date'].forEach(n => { const el = form.querySelector(`[name="${n}"]:checked, select[name="${n}"]`); el && el.dispatchEvent(new Event('change', { bubbles: true })); });
      }
    },
    send, outbox, flatten, buildLead
  };
  window.ElonaLeads = api;

  /* ------------------------------------------------------------ Khởi động */
  if (!CONFIG.endpoints.some(e => e.url) && window.console) console.info('[Elona] Chưa cấu hình ELONA_SITE.form.appsScriptUrl (assets/elona-config.js) – form vẫn kiểm tra hợp lệ, dữ liệu được lưu tạm trên máy khách.');
  const init = () => { document.querySelectorAll('form.lead-form').forEach(enhance); outbox.flush(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
  addEventListener('online', () => outbox.flush());
})();
