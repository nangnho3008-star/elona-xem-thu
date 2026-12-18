/* =====================================================================
   ELONA – Giao diện trang Kiến thức học viên
   Phụ thuộc: kt-data.js (ELONA_KT_DATA) · kt-free.js (ELONA_KT_FREE) · kt-access.js (ElonaAccess)
   - Khu vực 1: nội dung miễn phí (luôn hiển thị, lọc theo ngôn ngữ)
   - Khu vực 2: khóa học của học viên. Nội dung chi tiết khóa (assets/kien-thuc/courses/<id>.js)
     CHỈ được tải khi getCourseAccessState(...).canViewContent === true.
   Trạng thái trên URL để chia sẻ / kiểm thử: ?hv=STU-0001&ngon-ngu=English
   ===================================================================== */
(function () {
  'use strict';
  var DATA = window.ELONA_KT_DATA, FREE = window.ELONA_KT_FREE, ACCESS = window.ElonaAccess;
  if (!DATA || !FREE || !ACCESS) return;

  var LANGS = ['Korean', 'Vietnamese', 'English', 'Chinese'];
  var PROGRAM_OF = { English: 'Tiếng Anh', Korean: 'Tiếng Hàn', Chinese: 'Tiếng Trung', Vietnamese: 'Tiếng Việt' };
  var TEST_HASH = { English: 'test-en', Korean: 'test-kr', Chinese: 'test-cn', Vietnamese: 'test-vn' };
  var TODAY = (function () {                                   // ?today=YYYY-MM-DD chỉ để kiểm thử
    var t = new URLSearchParams(location.search).get('today');
    return /^\d{4}-\d{2}-\d{2}$/.test(t || '') ? t : ACCESS.todayVN();
  })();

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmtDate = function (iso) { if (!iso) return ''; var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; };
  var ICON = {
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    open: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 7.5-2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>', book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>', pen: '<path d="m15 5 4 4L8 20H4v-4z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>'
  };
  var icon = function (n, c) { return '<svg class="' + (c || 'h-4 w-4') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; };

  /* ------------------------------------------------------------ trạng thái */
  var q = new URLSearchParams(location.search);
  var state = {
    lang: LANGS.indexOf(q.get('ngon-ngu')) > -1 ? q.get('ngon-ngu') : 'all',
    student: DATA.students.some(function (s) { return s.student_id === q.get('hv'); }) ? q.get('hv') : ''
  };
  var langMatch = function (l) { return state.lang === 'all' || state.lang === l; };
  var studentOf = function (id) { for (var i = 0; i < DATA.students.length; i++) if (DATA.students[i].student_id === id) return DATA.students[i]; return null; };
  var courseOf = function (id) { for (var i = 0; i < DATA.courses.length; i++) if (DATA.courses[i].course_id === id) return DATA.courses[i]; return null; };

  function syncUrl() {
    var u = new URL(location.href);
    state.student ? u.searchParams.set('hv', state.student) : u.searchParams.delete('hv');
    state.lang !== 'all' ? u.searchParams.set('ngon-ngu', state.lang) : u.searchParams.delete('ngon-ngu');
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  }

  /* ============================================================ KHU VỰC 1 – MIỄN PHÍ */
  function freeCard(key) {
    var L = FREE[key], id = 'kt-' + L.code.toLowerCase();
    var tabs = [['vocab', 'Từ vựng'], ['patterns', 'Mẫu câu'], ['tips', 'Mẹo luyện thi'], ['quiz', 'Mini-quiz']];
    var tl = tabs.map(function (t, i) {
      return '<button type="button" role="tab" id="' + id + '-t-' + t[0] + '" aria-controls="' + id + '-p-' + t[0] + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" class="kt-tab">' + t[1] + '</button>';
    }).join('');
    var vocab = '<ul class="kt-vocab">' + L.vocab.map(function (v) {
      return '<li><span class="kt-word" lang="' + L.lang + '">' + esc(v[0]) + '</span><span class="kt-mean">' + esc(v[1]) + '</span><span class="kt-ex" lang="' + L.lang + '">' + esc(v[2]) + '</span></li>';
    }).join('') + '</ul>';
    var pats = '<ol class="kt-pats">' + L.patterns.map(function (p, i) {
      return '<li><span class="kt-num">' + (i + 1) + '</span><div><p class="kt-pat" lang="' + L.lang + '">' + esc(p[0]) + '</p><p class="kt-mean">' + esc(p[1]) + '</p><p class="kt-ex" lang="' + L.lang + '">' + esc(p[2]) + '</p></div></li>';
    }).join('') + '</ol>';
    var tips = '<ul class="kt-tips">' + L.tips.map(function (t) { return '<li>' + icon('check', 'h-4 w-4 kt-tick') + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>';
    var quiz = '<form class="kt-quiz" data-lang-key="' + key + '" novalidate>' + L.quiz.map(function (qq, i) {
      return '<fieldset class="kt-q" data-a="' + qq.a + '"><legend><span class="kt-num">' + (i + 1) + '</span>' + esc(qq.q) + '</legend><div class="kt-opts">' +
        qq.o.map(function (o, j) {
          return '<label class="kt-opt"><input type="radio" name="' + id + '-q' + i + '" value="' + j + '" /><span lang="' + L.lang + '">' + esc(o) + '</span></label>';
        }).join('') + '</div><p class="kt-explain" hidden></p></fieldset>';
    }).join('') + '<p class="kt-score" aria-live="polite"></p></form>';
    var panels = [vocab, pats, tips, quiz].map(function (h, i) {
      return '<div role="tabpanel" id="' + id + '-p-' + tabs[i][0] + '" aria-labelledby="' + id + '-t-' + tabs[i][0] + '" class="kt-panel"' + (i ? ' hidden' : '') + ' tabindex="0">' + h + '</div>';
    }).join('');
    return '<article class="kt-card" data-lang="' + key + '">' +
      '<header class="flex items-start gap-4"><span class="font-label h-12 w-14 shrink-0 rounded-2xl ' + L.chip + ' grid place-items-center text-sm font-bold">' + L.code + '</span>' +
      '<div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><h3 class="text-xl font-bold">' + L.name + '</h3><span class="kt-cert">' + esc(L.cert) + '</span></div>' +
      '<p class="mt-1 text-sm text-slate-600 leading-relaxed">' + esc(L.intro) + '</p></div></header>' +
      '<div class="kt-tabs" role="tablist" aria-label="Nội dung miễn phí – ' + L.name + '">' + tl + '</div>' + panels +
      '<footer class="kt-card__cta"><a href="#dang-ky" class="kt-btn kt-btn--primary" data-register="' + key + '">Đăng ký khóa học</a>' +
      '<a href="bai-test.html#' + TEST_HASH[key] + '" class="kt-btn">Kiểm tra trình độ</a></footer></article>';
  }

  function renderFree() {
    var box = $('#kt-free'), keys = LANGS.filter(langMatch);
    box.className = 'mt-10 grid grid-cols-1 items-start gap-6 ' + (keys.length > 1 ? 'lg:grid-cols-2' : '');
    box.innerHTML = keys.map(freeCard).join('');
  }

  // Tab (bàn phím: ← → Home End)
  function selectTab(tab) {
    var list = tab.parentNode;
    $$('[role=tab]', list).forEach(function (t) {
      var on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  document.addEventListener('click', function (e) { var t = e.target.closest('.kt-tab'); if (t) selectTab(t); });
  document.addEventListener('keydown', function (e) {
    var t = e.target.closest && e.target.closest('.kt-tab'); if (!t) return;
    var tabs = $$('[role=tab]', t.parentNode), i = tabs.indexOf(t), n = null;
    if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') n = tabs[0]; else if (e.key === 'End') n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); selectTab(n); n.focus(); }
  });

  // Mini-quiz: chấm từng câu ngay khi chọn
  document.addEventListener('change', function (e) {
    var inp = e.target; if (!inp.closest || !inp.closest('.kt-quiz') || inp.type !== 'radio') return;
    var fs = inp.closest('.kt-q'), form = fs.closest('.kt-quiz'), L = FREE[form.dataset.langKey];
    var idx = $$('.kt-q', form).indexOf(fs), item = L.quiz[idx], right = Number(inp.value) === item.a;
    fs.dataset.done = right ? 'right' : 'wrong';
    $$('.kt-opt', fs).forEach(function (lb, j) {
      lb.classList.toggle('is-right', j === item.a); lb.classList.toggle('is-wrong', j === Number(inp.value) && !right);
    });
    var ex = $('.kt-explain', fs); ex.hidden = false;
    ex.textContent = (right ? '✓ Chính xác. ' : '✗ Chưa đúng. ') + item.e;
    var done = $$('.kt-q[data-done]', form), ok = $$('.kt-q[data-done=right]', form).length;
    if (done.length === L.quiz.length) {
      $('.kt-score', form).innerHTML = 'Bạn trả lời đúng <b>' + ok + '/' + L.quiz.length + '</b> câu. ' +
        '<a href="bai-test.html#' + TEST_HASH[form.dataset.langKey] + '" class="font-semibold text-brand underline underline-offset-2">Làm bài test đầy đủ để biết trình độ</a>';
    }
  });

  /* ============================================================ KHU VỰC 2 – HỌC VIÊN */
  var TONE_CLS = { success: 'kt-st--success', info: 'kt-st--info', warning: 'kt-st--warning', danger: 'kt-st--danger', neutral: 'kt-st--neutral' };
  function badge(a) { return '<span class="kt-st ' + TONE_CLS[a.tone] + '">' + icon(a.canViewContent ? 'open' : 'lock', 'h-3.5 w-3.5') + a.label + '</span>'; }
  function langChip(lang) { var L = FREE[lang]; return '<span class="font-label rounded-lg ' + L.chip + ' px-2 py-1 text-[11px] font-bold">' + L.code + '</span>'; }

  function courseCard(courseId) {
    var c = courseOf(courseId), a = ACCESS.getCourseAccessState(state.student, courseId, DATA, TODAY);
    var head = '<div class="flex flex-wrap items-center gap-2">' + langChip(c.language) +
      '<span class="font-label text-[11px] font-semibold uppercase tracking-wider text-slate-400">' + esc(c.level_code) + ' · ' + esc(c.target_cert) + '</span>' +
      '<span class="ml-auto">' + badge(a) + '</span></div><h3 class="mt-3 text-lg font-bold leading-snug">' + esc(c.course_name) + '</h3>';
    var body = '';
    if (a.canViewContent) {
      var left = a.daysLeft != null ? ' · còn ' + a.daysLeft + ' ngày' : '';
      body = '<div class="mt-4"><div class="flex justify-between text-sm"><span class="text-slate-600">Tiến độ</span><b>' + a.progress + '%</b></div>' +
        '<div class="kt-bar" role="progressbar" aria-label="Tiến độ ' + esc(c.course_name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + a.progress + '"><span style="--p:' + (a.progress / 100) + '"></span></div></div>' +
        '<p class="mt-3 flex items-center gap-1.5 text-xs text-slate-500">' + icon('clock', 'h-3.5 w-3.5') + 'Mở khóa ' + fmtDate(a.unlockedAt) + (a.expiresAt ? ' · Hết hạn ' + fmtDate(a.expiresAt) + left : '') + '</p>' +
        (a.expiringSoon ? '<p class="kt-alert kt-alert--warning mt-3">' + icon('alert', 'h-4 w-4 shrink-0') + '<span>Khóa học sắp hết hạn truy cập. Gia hạn trước ngày ' + fmtDate(a.expiresAt) + ' để không bị gián đoạn.</span></p>' : '') +
        '<div class="kt-actions"><button type="button" class="kt-btn kt-btn--primary" data-open="' + esc(courseId) + '" aria-expanded="false" aria-controls="khoa-' + esc(courseId) + '">' + icon('book') + a.action.label + '</button>' +
        (a.secondary ? '<a href="' + a.secondary.href + '" class="kt-btn" data-register="' + esc(c.language) + '" data-course="' + esc(courseId) + '" data-intent="Gia hạn">' + a.secondary.label + '</a>' : '') + '</div>' +
        '<div id="khoa-' + esc(courseId) + '" class="kt-detail" hidden></div>';
    } else {
      var intent = { pending: 'Kích hoạt', paused: 'Kích hoạt lại', expired: 'Gia hạn', account_inactive: 'Kích hoạt tài khoản' }[a.state] || 'Đăng ký';
      body = '<p class="mt-3 text-sm text-slate-600 leading-relaxed">' + esc(a.reason) + '</p>' +
        (a.note ? '<p class="mt-2 text-sm text-navy"><span class="text-slate-500">Ghi chú:</span> ' + esc(a.note) + '</p>' : '') +
        (a.state === 'account_inactive' && a.enrollmentStatus && ACCESS.STATES[a.enrollmentStatus] ? '<p class="mt-2 text-xs text-slate-500">Trạng thái khóa: ' + ACCESS.STATES[a.enrollmentStatus].label + (a.expiresAt ? ' (hạn ' + fmtDate(a.expiresAt) + ')' : '') + '</p>' : '') +
        (a.state === 'expired' && a.expiresAt ? '<p class="mt-2 text-xs text-slate-500">Hết hạn từ ' + fmtDate(a.expiresAt) + '</p>' : '') +
        (a.state === 'paused' && a.expiresAt ? '<p class="mt-2 text-xs text-slate-500">Thời hạn truy cập ghi nhận: ' + fmtDate(a.expiresAt) + '</p>' : '') +
        '<div class="kt-locked">' + icon('lock', 'h-5 w-5') + '<span>Bài giảng, tài liệu và bài tập được ẩn cho tới khi khóa học được mở.</span></div>' +
        '<div class="kt-actions">' + (a.action.kind === 'login'
          ? '<a href="#hoc-vien" class="kt-btn kt-btn--primary">' + a.action.label + '</a>'
          : '<a href="' + a.action.href + '" class="kt-btn kt-btn--primary" data-register="' + esc(c.language) + '" data-course="' + esc(courseId) + '" data-intent="' + intent + '">' + a.action.label + '</a>') +
        (a.secondary ? '<a href="' + a.secondary.href + '" class="kt-btn">' + a.secondary.label + '</a>' : '') + '</div>';
    }
    return '<article class="kt-course" data-state="' + a.state + '" data-course-id="' + esc(courseId) + '">' + head + body + '</article>';
  }

  function otherCourses(excludeIds) {
    var list = DATA.courses.filter(function (c) { return c.is_published !== false && langMatch(c.language) && excludeIds.indexOf(c.course_id) < 0; })
      .sort(function (x, y) { return LANGS.indexOf(x.language) - LANGS.indexOf(y.language) || x.level_order - y.level_order; });
    if (!list.length) return '';
    var row = function (c) {
      var a = ACCESS.getCourseAccessState(state.student, c.course_id, DATA, TODAY);
      return '<li class="kt-row" data-state="' + a.state + '">' + langChip(c.language) + '<div class="min-w-0"><p class="font-semibold leading-snug">' + esc(c.course_name) + '</p>' +
        '<p class="text-xs text-slate-500">' + esc(c.target_cert) + ' · ' + a.label + '</p></div>' +
        '<a href="#dang-ky" class="kt-link" data-register="' + esc(c.language) + '" data-course="' + esc(c.course_id) + '" data-intent="Đăng ký">Đăng ký</a></li>';
    };
    var groups = LANGS.map(function (L) {     // mỗi ngôn ngữ một nhóm, có tiêu đề riêng
      var items = list.filter(function (c) { return c.language === L; });
      return items.length ? '<h4 class="mt-8 text-base font-bold text-navy">Khóa học ' + FREE[L].name + ' <span class="font-label text-xs font-semibold text-slate-400">· ' + items.length + ' khóa</span></h4>' +
        '<ul class="mt-3 grid md:grid-cols-2 gap-3">' + items.map(row).join('') + '</ul>' : '';
    }).join('');
    return '<h3 class="mt-14 text-xl font-bold">' + (state.student ? 'Khóa học khác bạn có thể đăng ký' : 'Danh mục khóa học') + '</h3>' + groups;
  }

  function renderHub() {
    var box = $('#kt-hub'), s = studentOf(state.student), html = '';
    if (!s) {
      html = '<div class="kt-login">' + icon('lock', 'h-7 w-7') + '<div><h3 class="text-lg font-bold">Đăng nhập để vào khu học tập</h3>' +
        '<p class="mt-1 text-sm text-slate-600 leading-relaxed">Bài giảng, tài liệu, bài tập và tiến độ chỉ hiển thị với khóa học đã mở khóa cho tài khoản của bạn. ' +
        'Bản mô phỏng: chọn một tài khoản mẫu ở thanh phía trên.</p>' +
        '<div class="kt-actions"><button type="button" class="kt-btn kt-btn--primary" data-pick="STU-0001">Thử với tài khoản STU-0001</button>' +
        '<a href="#dang-ky" class="kt-btn" data-register="">Chưa là học viên? Đăng ký khóa học</a></div></div></div>';
      box.innerHTML = html + otherCourses([]);
      return;
    }
    var active = s.account_status === 'active';
    var mine = DATA.enrollments.filter(function (e) { return e.student_id === s.student_id; });
    var shown = mine.filter(function (e) { var c = courseOf(e.course_id); return c && langMatch(c.language); });
    html += '<div class="kt-profile"><span class="kt-avatar">' + icon('user', 'h-5 w-5') + '</span><div class="min-w-0"><p class="font-bold">' + esc(s.full_name) + '</p>' +
      '<p class="text-xs text-slate-500 font-label">' + esc(s.student_id) + ' · ' + mine.length + ' khóa đã ghi danh</p></div>' +
      '<span class="ml-auto kt-st ' + (active ? 'kt-st--success' : 'kt-st--neutral') + '">' + (active ? 'Tài khoản hoạt động' : 'Tài khoản tạm ngưng') + '</span></div>';
    if (!active) html += '<p class="kt-alert kt-alert--neutral mt-4">' + icon('alert', 'h-4 w-4 shrink-0') + '<span>Tài khoản đang tạm ngưng nên mọi khóa học tạm khóa. Liên hệ Elona để kích hoạt lại.</span></p>';
    html += '<h3 class="mt-10 text-xl font-bold">Khóa học của bạn' + (state.lang !== 'all' ? ' – ' + FREE[state.lang].name : '') + '</h3>';
    html += shown.length
      ? '<div class="mt-5 grid grid-cols-1 md:grid-cols-2 items-start gap-6">' + shown.map(function (e) { return courseCard(e.course_id); }).join('') + '</div>'
      : '<p class="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">' + (mine.length ? 'Bạn chưa có khóa ' + FREE[state.lang].name + ' nào. Chọn "Tất cả" để xem các khóa khác của bạn.' : 'Bạn chưa ghi danh khóa học nào.') + '</p>';
    box.innerHTML = html + otherCourses(mine.map(function (e) { return e.course_id; }));
  }

  /* ------------------------------------------------------------ tải nội dung khóa (sau khi kiểm tra quyền) */
  var loaded = {};
  function loadCourse(id) {
    window.ELONA_KT_COURSES = window.ELONA_KT_COURSES || {};
    if (window.ELONA_KT_COURSES[id]) return Promise.resolve(window.ELONA_KT_COURSES[id]);
    if (loaded[id]) return loaded[id];
    loaded[id] = new Promise(function (res, rej) {
      var sc = document.createElement('script');
      sc.src = 'assets/kien-thuc/courses/' + encodeURIComponent(id) + '.js'; sc.dataset.ktCourse = id;
      sc.onload = function () { window.ELONA_KT_COURSES[id] ? res(window.ELONA_KT_COURSES[id]) : rej(new Error('empty')); };
      sc.onerror = function () { delete loaded[id]; rej(new Error('load')); };
      document.body.appendChild(sc);
    });
    return loaded[id];
  }
  function forgetCourses() {   // đổi tài khoản → xoá nội dung đã tải của tài khoản trước
    window.ELONA_KT_COURSES = {}; loaded = {};
    $$('script[data-kt-course]').forEach(function (s) { s.remove(); });
  }

  function renderDetail(box, content, a) {
    var done = Math.floor(a.progress / 100 * content.lessons.length);
    box.innerHTML =
      '<h4 class="kt-h4">' + icon('book') + 'Bài giảng</h4><ol class="kt-lessons">' + content.lessons.map(function (l, i) {
        var st = i < done ? 'done' : (i === done ? 'next' : '');
        return '<li class="' + st + '"><span class="kt-dot">' + (i < done ? icon('check', 'h-3.5 w-3.5') : i + 1) + '</span><div><p class="font-semibold">' + esc(l.title) +
          (st === 'next' ? ' <span class="kt-next">Học tiếp</span>' : '') + '</p><p class="text-sm text-slate-600">' + esc(l.summary) + '</p></div></li>';
      }).join('') + '</ol>' +
      '<div class="grid sm:grid-cols-2 gap-5 mt-6"><div><h4 class="kt-h4">' + icon('doc') + 'Tài liệu</h4><ul class="kt-mini">' +
      content.materials.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
      '<div><h4 class="kt-h4">' + icon('pen') + 'Bài tập</h4><ul class="kt-mini">' +
      content.exercises.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div></div>' +
      '<p class="mt-5 text-xs text-slate-400">Nội dung minh họa – sẽ thay bằng giáo trình chính thức của Elona.</p>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    var id = b.dataset.open, box = document.getElementById('khoa-' + id);
    var a = ACCESS.getCourseAccessState(state.student, id, DATA, TODAY);   // kiểm tra lại ngay trước khi tải
    if (!a.canViewContent || !box) return;
    var open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    if (open) { box.hidden = true; return; }
    box.hidden = false; box.innerHTML = '<p class="text-sm text-slate-500">Đang tải nội dung khóa học…</p>';
    loadCourse(id).then(function (content) {
      if (ACCESS.getCourseAccessState(state.student, id, DATA, TODAY).canViewContent) renderDetail(box, content, a);
    }).catch(function () { box.innerHTML = '<p class="text-sm text-red-700">Chưa tải được nội dung. Vui lòng thử lại.</p>'; });
  });

  /* ------------------------------------------------------------ nút đăng ký / kích hoạt / gia hạn → điền sẵn form */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-register]'); if (!a) return;
    var form = $('#dang-ky form'); if (!form) return;
    var lang = a.dataset.register, c = a.dataset.course ? courseOf(a.dataset.course) : null;
    if (lang && form.elements.program) { form.elements.program.value = PROGRAM_OF[lang]; form.elements.program.dispatchEvent(new Event('change', { bubbles: true })); }
    var note = form.elements.note || form.elements.message;
    if (note && c) note.value = (a.dataset.intent || 'Đăng ký') + ' khóa: ' + c.course_name + ' (' + c.course_id + ')' + (state.student ? ' · Mã học viên: ' + state.student : '');
  });

  /* ------------------------------------------------------------ thanh lọc & tài khoản mẫu */
  function syncControls() {
    $$('.kt-chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)); });
    $$('.kt-quick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.student === state.student)); });
    $('#kt-student').value = state.student;
  }
  function announce() {
    var s = studentOf(state.student);
    $('#kt-live').textContent = 'Đang xem: ' + (state.lang === 'all' ? 'tất cả ngôn ngữ' : FREE[state.lang].name) + ' · ' + (s ? s.student_id + ' ' + s.full_name : 'khách chưa đăng nhập');
  }
  function update(opts) {
    if (opts.student !== undefined && opts.student !== state.student) { state.student = opts.student; forgetCourses(); }
    if (opts.lang !== undefined) state.lang = opts.lang;
    syncControls(); syncUrl(); announce();
    if (opts.lang !== undefined) renderFree();
    renderHub();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.kt-chip'); if (c) return update({ lang: c.dataset.lang });
    var k = e.target.closest('.kt-quick'); if (k) return update({ student: k.dataset.student });
    var p = e.target.closest('[data-pick]'); if (p) return update({ student: p.dataset.pick });
  });
  $('#kt-student').addEventListener('change', function (e) { update({ student: e.target.value }); });

  syncControls(); renderFree(); renderHub(); announce();
  window.ElonaKT = { state: state, today: TODAY };   // để kiểm thử
})();
