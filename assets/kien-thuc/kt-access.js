/* =====================================================================
   ELONA – Kiểm tra quyền truy cập khóa học (trang Kiến thức học viên)
   ---------------------------------------------------------------------
   Hàm thuần (không đụng tới giao diện), dùng được cả trên trình duyệt và Node:
     getCourseAccessState(studentId, courseId, data, today?) → trạng thái hiển thị

   Quy tắc mở khóa: CHỈ mở khi đủ cả 4 điều kiện
     1. có student_id và tài khoản account_status === "active"
     2. có enrollment cho đúng student_id + course_id
     3. unlock_status === "unlocked"
     4. expires_at trống hoặc chưa qua ngày hôm nay (giờ Việt Nam)
   Mọi trường hợp khác → canViewContent = false, giao diện không tải nội dung khóa.

   LƯU Ý BẢO MẬT: kiểm tra trên trình duyệt chỉ để hiển thị. Khi có hệ thống đăng nhập thật,
   máy chủ phải kiểm tra lại đúng các điều kiện này trước khi trả nội dung bài giảng.
   ===================================================================== */
(function (root) {
  'use strict';

  var TZ = 'Asia/Ho_Chi_Minh';
  var EXPIRY_WARN_DAYS = 14;            // còn ≤ 14 ngày → nhắc gia hạn

  /* Đường dẫn hành động (sửa tại đây khi có trang đăng ký / thanh toán riêng) */
  var LINKS = {
    register: '#dang-ky',              // form đăng ký tư vấn trên chính trang này
    test: 'bai-test.html',             // bài test trình độ
    login: '#hoc-vien'                 // khi có đăng nhập thật → thay bằng trang đăng nhập
  };
  var TEST_HASH = { English: 'test-en', Korean: 'test-kr', Chinese: 'test-cn', Vietnamese: 'test-vn' };

  /* Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD */
  function todayVN(date) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(date || new Date());
  }
  function daysBetween(fromIso, toIso) {
    return Math.round((Date.parse(toIso + 'T00:00:00Z') - Date.parse(fromIso + 'T00:00:00Z')) / 864e5);
  }
  function clampPct(v) {
    var n = Number(v);
    if (!isFinite(n)) return 0;                                           // progress_pct theo thang 0–100
    return Math.max(0, Math.min(100, Math.round(n)));
  }
  function find(list, key, val) {
    for (var i = 0; i < (list || []).length; i++) if (list[i][key] === val) return list[i];
    return null;
  }
  function findEnrollment(data, studentId, courseId) {
    var list = data.enrollments || [];
    for (var i = 0; i < list.length; i++) if (list[i].student_id === studentId && list[i].course_id === courseId) return list[i];
    return null;
  }
  function registerHref() { return LINKS.register; }   // khóa học cụ thể được điền sẵn vào form bởi kt-app.js

  /* Bảng trạng thái → nhãn, tông màu, nút bấm */
  var STATES = {
    guest:            { label: 'Cần đăng nhập',        tone: 'neutral', action: 'Đăng nhập học viên', link: 'login' },
    no_account:       { label: 'Không tìm thấy tài khoản', tone: 'neutral', action: 'Liên hệ Elona',   link: 'register' },
    account_inactive: { label: 'Tài khoản tạm ngưng',  tone: 'neutral', action: 'Liên hệ kích hoạt',  link: 'register' },
    not_enrolled:     { label: 'Chưa đăng ký',         tone: 'neutral', action: 'Đăng ký khóa này',   link: 'register' },
    unpublished:      { label: 'Chưa mở tuyển sinh',   tone: 'neutral', action: 'Nhận thông báo',     link: 'register' },
    unlocked:         { label: 'Đã mở khóa',           tone: 'success', action: 'Vào học',            link: 'content' },
    locked:           { label: 'Chưa mở khóa',         tone: 'neutral', action: 'Đăng ký mở khóa',    link: 'register' },
    pending:          { label: 'Đang chờ xác nhận',    tone: 'info',    action: 'Kích hoạt khóa này', link: 'register' },
    paused:           { label: 'Đang bảo lưu',         tone: 'warning', action: 'Kích hoạt lại',      link: 'register' },
    expired:          { label: 'Đã hết hạn',           tone: 'danger',  action: 'Gia hạn khóa này',   link: 'register' }
  };

  var REASONS = {
    guest: 'Đăng nhập bằng tài khoản học viên để xem bài giảng, tài liệu và tiến độ của khóa đã đăng ký.',
    no_account: 'Mã học viên này không có trong hệ thống.',
    account_inactive: 'Tài khoản học viên đang tạm ngưng nên các khóa học tạm thời không truy cập được.',
    not_enrolled: 'Bạn chưa đăng ký khóa này. Nội dung miễn phí ở phía trên vẫn dùng được.',
    unpublished: 'Khóa này chưa mở tuyển sinh.',
    unlocked: 'Khóa học đã được mở khóa đầy đủ.',
    locked: 'Khóa học chưa được mở khóa cho tài khoản của bạn.',
    pending: 'Elona đã nhận đăng ký và đang xác nhận. Khóa học sẽ mở sau khi xác nhận xong.',
    paused: 'Khóa học đang được bảo lưu theo yêu cầu. Nội dung tạm khóa cho tới khi kích hoạt lại.',
    expired: 'Thời hạn truy cập khóa học đã kết thúc.'
  };

  /**
   * @param {string|null} studentId  null / '' = khách chưa đăng nhập
   * @param {string} courseId
   * @param {{students:Array, courses:Array, enrollments:Array}} data
   * @param {string} [today] YYYY-MM-DD (mặc định: hôm nay theo giờ Việt Nam)
   * @returns {{state, label, tone, reason, note, canViewContent, progress, unlockedAt, expiresAt, daysLeft,
   *            expiringSoon, action:{label, href, kind}, course, enrollment}}
   */
  function getCourseAccessState(studentId, courseId, data, today) {
    today = today || todayVN();
    data = data || {};
    var course = find(data.courses, 'course_id', courseId);
    var student = studentId ? find(data.students, 'student_id', studentId) : null;
    var enr = student ? findEnrollment(data, studentId, courseId) : null;
    var state, extra = {};

    if (!studentId) state = 'guest';
    else if (!student) state = 'no_account';
    else if (student.account_status !== 'active') state = 'account_inactive';
    else if (!enr) state = course && course.is_published === false ? 'unpublished' : 'not_enrolled';
    else {
      var st = enr.unlock_status;
      if (st === 'unlocked') {
        if (enr.expires_at && enr.expires_at < today) state = 'expired';          // quá hạn dù dữ liệu còn ghi "unlocked"
        else state = 'unlocked';
      } else if (STATES[st] && st !== 'guest') state = st;                         // locked / pending / paused / expired
      else state = 'locked';                                                       // giá trị lạ → an toàn: khóa
    }

    var cfg = STATES[state];
    var open = state === 'unlocked';
    if (enr && enr.expires_at) {
      extra.daysLeft = daysBetween(today, enr.expires_at);
      extra.expiringSoon = open && extra.daysLeft <= EXPIRY_WARN_DAYS;
    }

    var actionLabel = cfg.action, href;
    if (open && extra.expiringSoon) actionLabel = 'Vào học';
    if (cfg.link === 'content') href = '#khoa-' + courseId;
    else if (cfg.link === 'login') href = LINKS.login;
    else href = registerHref(course);
    // Khóa còn chờ điều kiện trình độ → gợi ý làm bài test trước
    var secondary = null;
    if ((state === 'locked' || state === 'not_enrolled') && course && TEST_HASH[course.language]) {
      secondary = { label: 'Kiểm tra trình độ', href: LINKS.test + '#' + TEST_HASH[course.language] };
    }
    if (open && extra.expiringSoon) secondary = { label: 'Gia hạn khóa này', href: registerHref(course) };

    return {
      state: state,
      label: cfg.label,
      tone: cfg.tone,
      reason: REASONS[state],
      note: enr && enr.note ? enr.note : '',
      enrollmentStatus: enr ? enr.unlock_status : null,   // trạng thái gốc của ghi danh (vd. tài khoản tạm ngưng + khóa đã hết hạn)
      canViewContent: open,
      // Tiến độ chỉ trả về khi được xem nội dung; trạng thái khác không lộ chi tiết học tập
      progress: open ? clampPct(enr.progress_pct) : null,
      unlockedAt: enr ? enr.unlocked_at || null : null,
      expiresAt: enr ? enr.expires_at || null : null,
      daysLeft: extra.daysLeft != null ? extra.daysLeft : null,
      expiringSoon: !!extra.expiringSoon,
      action: { label: actionLabel, href: href, kind: open ? 'open' : (cfg.link === 'login' ? 'login' : 'register') },
      secondary: secondary,
      course: course,
      enrollment: enr
    };
  }

  var api = { getCourseAccessState: getCourseAccessState, todayVN: todayVN, LINKS: LINKS, STATES: STATES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ElonaAccess = api;
})(this);
