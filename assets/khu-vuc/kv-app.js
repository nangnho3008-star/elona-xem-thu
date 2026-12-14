/* Khu vực học viên & Khóa học – phần xử lý (thường không cần sửa).
   Dữ liệu và chữ nằm ở assets/khu-vuc/kv-data.js.
   Form đăng ký trong hộp thoại là form.lead-form → dùng chung hệ thống assets/elona-leads.js
   (kiểm tra hợp lệ, gửi về Google Sheet + email báo, lưu tạm khi mất mạng). */
(function () {
  'use strict';
  var KHOA_HOC = window.KHOA_HOC || [], MUC = window.MUC_KHU_HOC || [], NN = window.NGON_NGU || {}, CHU = window.CHU || {};
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var state = { lang: 'tatca', mode: 'data' };
  if (!$('#kv-grid')) return;

  // Trạng thái hiển thị: theo dữ liệu mẫu, hoặc ép tất cả "mở"/"khóa" để xem thử giao diện
  function isOpen(k) { return state.mode === 'unlocked' ? true : state.mode === 'locked' ? false : k.trangThai === 'unlocked'; }

  var LOCK = function (s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'; };
  var TICK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>';
  var item = function (m) { return '<li><span class="kv-ico" aria-hidden="true">' + m.icon + '</span>' + esc(m.ten) + '<span class="kv-soon">' + esc(CHU.sapCapNhat) + '</span></li>'; };

  /* ---------- Bộ lọc ngôn ngữ ---------- */
  function renderFilter() {
    $('#kv-filter').innerHTML = Object.keys(NN).map(function (key) {
      var n = NN[key];
      var code = n.ma ? '<span class="kv-code" style="background:' + n.nen + ';color:' + n.chu + '">' + n.ma + '</span>' : '';
      return '<button type="button" class="kv-chip" data-lang="' + key + '" aria-pressed="' + (key === state.lang) + '">' + code + esc(n.ten) + '</button>';
    }).join('');
  }

  /* ---------- Thẻ khóa học ---------- */
  function card(k) {
    var n = NN[k.ngonNgu] || NN.anh, open = isOpen(k);
    var body = open
      ? '<div class="kv-ph"><p class="kv-ph__title">Nội dung khóa học</p><ul class="kv-list">' + MUC.slice(0, 3).map(item).join('') + '</ul>' +
        '<p class="kv-hint mt-2.5">' + esc(k.ghiChu) + '</p></div>'
      // Khóa CHƯA MỞ: không hiện danh mục nội dung, chỉ hiện khung chờ chung
      : '<div class="kv-ph kv-lock"><span class="kv-lock__circle">' + LOCK(20) + '</span><p><strong>' + esc(CHU.thongBaoKhoa) + '</strong></p>' +
        '<div class="kv-skel" aria-hidden="true"><span style="width:90%"></span><span style="width:70%"></span><span style="width:80%"></span></div></div>';
    var btn = open
      ? '<button type="button" class="kv-btn kv-btn--primary" data-learn="' + esc(k.ma) + '">' + esc(CHU.vaoHoc) + ' →</button>'
      : '<button type="button" class="kv-btn kv-btn--gold" data-register="' + esc(k.ma) + '">' + esc(CHU.dangKy) + '</button>';
    return '<article class="kv-card" aria-label="' + esc(k.ten + ' – ' + k.capDo + ' – ' + (open ? CHU.daMo : CHU.chuaMo)) + '">' +
      '<div class="kv-card__top" style="background:' + n.mau + '"></div><div class="kv-card__body">' +
      '<div class="kv-card__head"><span class="kv-tag" style="background:' + n.nen + ';color:' + n.chu + '">' + n.ma + ' · ' + esc(n.ten) + '</span>' +
      '<span class="kv-status ' + (open ? 'kv-status--open' : 'kv-status--locked') + '">' + (open ? TICK : LOCK(14)) + esc(open ? CHU.daMo : CHU.chuaMo) + '</span></div>' +
      '<h3>' + esc(k.ten) + '</h3><ul class="kv-meta"><li>' + esc(k.capDo) + '</li><li>' + esc(k.chungChi) + '</li></ul>' +
      '<p class="kv-desc">' + esc(k.moTa) + '</p>' + body + '<div class="mt-auto pt-1">' + btn + '</div></div></article>';
  }

  function render() {
    var list = KHOA_HOC.filter(function (k) { return state.lang === 'tatca' || k.ngonNgu === state.lang; });
    $('#kv-grid').innerHTML = list.map(card).join('');
    $('#kv-empty').hidden = list.length > 0;
    var opened = list.filter(isOpen).length;
    $('#kv-result').textContent = list.length + ' khóa học · ' + opened + ' đã mở khóa · ' + (list.length - opened) + ' chưa mở khóa';
  }

  /* ---------- Hộp thoại ---------- */
  var lastFocus = null;
  function openDialog(d) { lastFocus = document.activeElement; d.showModal(); }
  Array.prototype.forEach.call(document.querySelectorAll('.kv-dlg'), function (d) {
    d.addEventListener('close', function () { if (lastFocus && lastFocus.isConnected) lastFocus.focus(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });   // bấm ra ngoài để đóng
    d.addEventListener('click', function (e) { if (e.target.closest('[data-kv-close]')) d.close(); });
  });

  function openLearn(ma) {
    var k = KHOA_HOC.find(function (x) { return x.ma === ma; });
    if (!k || !isOpen(k)) return;                       // kiểm tra lại: khóa chưa mở thì không mở khu học
    $('#kv-learn-title').textContent = k.ten;
    $('#kv-learn-sub').textContent = k.capDo + ' · ' + k.chungChi;
    $('#kv-learn-list').innerHTML = MUC.map(item).join('');
    // Bài tập tự chấm (nếu khóa đã có dữ liệu – xem kv-luyen-tap.js)
    var coBT = window.KVLuyenTap && window.KVLuyenTap.co(k.ma);
    $('#kv-dlg-learn').classList.toggle('kv-dlg--wide', !!coBT);
    $('#kv-learn-more').hidden = !coBT;
    if (window.KVLuyenTap) window.KVLuyenTap.mo(k.ma, $('#kv-lt'));
    openDialog($('#kv-dlg-learn'));
  }

  /* ---------- Form đăng ký (dùng chung elona-leads.js → Google Sheet) ---------- */
  var form = $('#kv-form'), courseSel = $('#course'), progSel = $('#program');
  courseSel.innerHTML = '<option value="">Chưa chắc – cần tư vấn</option>' + Object.keys(NN).filter(function (key) { return key !== 'tatca'; }).map(function (key) {
    var ks = KHOA_HOC.filter(function (k) { return k.ngonNgu === key; });
    return ks.length ? '<optgroup label="' + esc(NN[key].ten) + '">' + ks.map(function (k) {
      return '<option value="' + esc(k.ten + ' – ' + k.capDo + ' (' + k.ma + ')') + '" data-lang="' + key + '">' + esc(k.ten + ' – ' + k.capDo) + '</option>';
    }).join('') + '</optgroup>' : '';
  }).join('');
  // Chọn khóa → tự chọn đúng ngôn ngữ (chương trình) gửi về Sheet
  courseSel.addEventListener('change', function () {
    var o = courseSel.selectedOptions[0], key = o && o.dataset.lang;
    progSel.value = key && NN[key].chuongTrinh ? NN[key].chuongTrinh : 'Tư vấn tổng hợp';
  });

  function openRegister(ma) {
    var k = KHOA_HOC.find(function (x) { return x.ma === ma; });
    if (window.ElonaLeads) window.ElonaLeads.reset(form, true);      // xoá thông báo/kết quả lần trước
    courseSel.value = k ? k.ten + ' – ' + k.capDo + ' (' + k.ma + ')' : '';
    courseSel.dispatchEvent(new Event('change'));
    $('#kv-reg-sub').textContent = k ? 'Khóa quan tâm: ' + k.ten + ' – ' + k.capDo : 'Để lại thông tin, Elona sẽ liên hệ tư vấn lịch học và học phí.';
    openDialog($('#kv-dlg-register'));
    setTimeout(function () { $('#name').focus(); }, 50);
  }

  /* ---------- Sự kiện ---------- */
  $('#kv-filter').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]'); if (!b) return;
    state.lang = b.dataset.lang; renderFilter(); render();
  });
  $('#kv-mode').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]'); if (!b) return;
    state.mode = b.dataset.mode;
    Array.prototype.forEach.call(document.querySelectorAll('#kv-mode [data-mode]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    render();
  });
  $('#kv-grid').addEventListener('click', function (e) {
    var l = e.target.closest('[data-learn]'); if (l) return openLearn(l.dataset.learn);
    var r = e.target.closest('[data-register]'); if (r) return openRegister(r.dataset.register);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-kv-register]'), function (b) {
    b.addEventListener('click', function () { openRegister(''); });
  });

  // Nút "Đăng ký tư vấn" ở menu (#dang-ky) → mở luôn hộp thoại đăng ký
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#dang-ky"]'); if (!a) return;
    e.preventDefault(); openRegister('');
  });
  if (location.hash === '#dang-ky') setTimeout(function () { openRegister(''); }, 0);

  function ready() {
    if (window.ElonaLeads) window.ElonaLeads.setContext(form, { source: 'khu-vuc-hoc-vien' });
  }
  renderFilter(); render();
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ready) : ready();
})();
