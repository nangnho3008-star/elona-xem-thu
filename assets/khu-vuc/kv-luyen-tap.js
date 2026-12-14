/* Khu vực học viên – BÀI TẬP TỰ CHẤM theo buổi (thường không cần sửa).
   Dữ liệu câu hỏi do _tools/gen_cau_hoi.py tạo từ file Excel ngân hàng câu hỏi:
     assets/khu-vuc/cau-hoi/danh-sach.js   → khóa nào có bài tập (tải cùng trang)
     assets/khu-vuc/cau-hoi/<MÃ-KHÓA>.js   → câu hỏi của khóa (chỉ tải khi học viên mở khóa đó)
   Kết quả làm bài lưu trên trình duyệt của học viên (localStorage). Nếu học viên nhập họ tên + SĐT/Zalo và tick đồng ý,
   kết quả từng buổi được gửi về Google Sheet (trang tính "Kết quả bài tập") qua cùng Apps Script với form đăng ký:
   ELONA_SITE.form.appsScriptUrl + formToken (assets/elona-config.js) · mã nhận: _tools/integrations/elona-leads-webhook.gs.
   Gửi tự động khi làm xong mọi câu tự chấm của buổi, hoặc bấm "Gửi kết quả buổi này". Mất mạng → lưu hàng chờ, tự gửi lại. */
(function () {
  'use strict';
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var KEY = 'elona-luyen-tap:';
  var CHU = ['A', 'B', 'C', 'D'];
  var cur = { khoa: null, buoi: null, el: null };

  /* ---------- Lưu kết quả trên máy học viên ---------- */
  function store(khoa) {
    try { return JSON.parse(localStorage.getItem(KEY + khoa)) || {}; } catch (e) { return {}; }
  }
  function save(khoa, ma, v) {
    var s = store(khoa);
    if (v === null) delete s[ma]; else s[ma] = v;
    try { localStorage.setItem(KEY + khoa, JSON.stringify(s)); } catch (e) { /* chế độ ẩn danh: bỏ qua */ }
  }

  /* ---------- Gửi kết quả về Google Sheet ---------- */
  var HV_KEY = 'elona-hoc-vien', GUI_KEY = 'elona-luyen-tap-gui:', CHO_KEY = 'elona-ket-qua-cho';
  var cfg = function () { return (window.ELONA_SITE && window.ELONA_SITE.form) || {}; };
  var coGui = function () { return !!cfg().appsScriptUrl; };
  function lsGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  function hocVien() { var h = lsGet(HV_KEY, null); return h && h.ten && h.sdt && h.dongY ? h : null; }
  function daGui(khoa) { return lsGet(GUI_KEY + khoa, {}); }
  function ghiDaGui(khoa, b, v) { var g = daGui(khoa); if (v == null) delete g[b]; else g[b] = v; lsSet(GUI_KEY + khoa, g); }
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function gio(t) { var d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ' ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1); }
  function maGui() {
    var d = new Date(), r = '', A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (var i = 0; i < 6; i++) r += A[Math.floor(Math.random() * A.length)];
    return 'KQ-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + r;
  }
  function goiKetQua(data, b, hv) {
    var s = store(data.khoa), t = thongKe(data, b);
    var qs = data.cauHoi.filter(function (q) { return q.buoi === b && tuCham(q); });
    var traLoi = function (q, v) { return q.kieu === 'tracNghiem' ? CHU[v] : '"' + v + '"'; };
    var dapAn = function (q) { return q.kieu === 'tracNghiem' ? CHU[q.dapAn] : '"' + q.dapAn + '"'; };
    return {
      schema: 'elona.result.v1', token: cfg().formToken || '', website: '',
      result_id: maGui(), submitted_at: new Date().toISOString(), page: location.pathname.split('/').pop() || '',
      student: { name: hv.ten, phone: hv.sdt, class_code: hv.lop || '' }, consent: true,
      course: data.khoa, session: b, session_title: data.tenBuoi[b] || '',
      total: t.tuCham, done: t.lam, correct: t.dung, teacher_items: t.tong - t.tuCham,
      draft: qs.some(function (q) { return q.banNhap; }),
      wrong: qs.filter(function (q) { return s[q.ma] && !s[q.ma].dung; }).map(function (q) { return q.ma; }),
      detail: qs.map(function (q) {
        var d = s[q.ma];
        return q.ma + ': ' + (d ? traLoi(q, d.chon) + (d.dung ? ' ✓' : ' ✗ (đáp án ' + dapAn(q) + ')') : 'chưa làm');
      }).join('\n')
    };
  }
  function post(goi) {
    var url = cfg().appsScriptUrl;
    if (!url) return Promise.reject(new Error('not-configured'));
    var ctrl = window.AbortController ? new AbortController() : null, timer = ctrl && setTimeout(function () { ctrl.abort(); }, 15000);
    return fetch(url, { method: 'POST', body: JSON.stringify(goi), redirect: 'follow', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' } })   // text/plain: bắt buộc với Apps Script (tránh CORS preflight)
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (txt) {
        var d = null; try { d = JSON.parse(txt); } catch (e) { /* bỏ qua */ }
        if (d && d.ok === false) throw Object.assign(new Error(d.error || 'rejected'), { fatal: true });
        return d;
      })
      .finally(function () { if (timer) clearTimeout(timer); });
  }
  var hangCho = {
    all: function () { return lsGet(CHO_KEY, []).filter(function (x) { return Date.now() - x.luc < 30 * 864e5; }); },
    put: function (goi) {   // mỗi khóa + buổi chỉ giữ bản mới nhất
      var l = this.all().filter(function (x) { return !(x.goi.course === goi.course && x.goi.session === goi.session); }); 
      l.push({ goi: goi, luc: Date.now() }); lsSet(CHO_KEY, l.slice(-50));
    },
    remove: function (id) { lsSet(CHO_KEY, this.all().filter(function (x) { return x.goi.result_id !== id; })); },
    flush: function () {
      if (hangCho.dang || !coGui()) return;
      var list = hangCho.all(); if (!list.length) return;
      hangCho.dang = true;
      (function next(i) {
        if (i >= list.length) { hangCho.dang = false; return; }
        var it = list[i];
        post(it.goi).then(function () {
          hangCho.remove(it.goi.result_id);
          ghiDaGui(it.goi.course, it.goi.session, { luc: Date.now(), lam: it.goi.done, dung: it.goi.correct });
          if (cur.khoa === it.goi.course) { delete trangThai[it.goi.session]; if (cur.buoi === it.goi.session) veGui(); }
          next(i + 1);
        }, function (err) { if (err.fatal) { hangCho.remove(it.goi.result_id); next(i + 1); } else hangCho.dang = false; });
      })(0);
    }
  };
  window.addEventListener('online', function () { hangCho.flush(); });

  var trangThai = {};   // { buoi: 'dang' | 'cho' | 'loi' } – chỉ trong phiên hiện tại
  function guiBuoi(b) {
    var data = window.CAU_HOI[cur.khoa], hv = hocVien();
    if (!data || !hv || !coGui()) return;
    var goi = goiKetQua(data, b, hv);
    if (!goi.done) return;
    trangThai[b] = 'dang'; veGui();
    post(goi).then(function () {
      delete trangThai[b]; hangCho.remove(goi.result_id);
      hangCho.all().forEach(function (x) { if (x.goi.course === goi.course && x.goi.session === b) hangCho.remove(x.goi.result_id); });
      ghiDaGui(goi.course, b, { luc: Date.now(), lam: goi.done, dung: goi.correct });
      veGui();
    }, function (err) {
      if (err.fatal) trangThai[b] = 'loi'; else { hangCho.put(goi); trangThai[b] = 'cho'; }
      veGui();
    });
  }
  function canGui(data, b) {   // kết quả hiện tại khác lần gửi gần nhất?
    var t = thongKe(data, b), g = daGui(data.khoa)[b];
    return t.lam > 0 && !(g && g.lam === t.lam && g.dung === t.dung);
  }
  function guiHtml(data, b) {
    if (!coGui()) return '';
    var hv = hocVien(), g = daGui(data.khoa)[b], st = trangThai[b], t = thongKe(data, b);
    if (!hv) {
      return '<h4 class="lt-send__t">Gửi kết quả cho giáo viên</h4>' +
        '<p class="lt-send__p">Nhập thông tin một lần; từ đó kết quả mỗi buổi tự gửi khi bạn làm xong.</p>' +
        '<form class="lt-hv" data-lt-hv novalidate>' +
        '<label class="lt-field"><span>Họ và tên</span><input class="lt-input" name="ten" autocomplete="name" maxlength="80" required /></label>' +
        '<label class="lt-field"><span>SĐT / Zalo</span><input class="lt-input" name="sdt" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" required /></label>' +
        '<label class="lt-field"><span>Lớp / mã lớp <em>(nếu có)</em></span><input class="lt-input" name="lop" maxlength="40" autocomplete="off" /></label>' +
        '<label class="lt-check"><input type="checkbox" name="dongY" required /><span>Tôi đồng ý gửi họ tên, SĐT/Zalo, lớp và kết quả bài tập cho Elona để giáo viên theo dõi việc học. ' +
        'Xem <a href="chinh-sach-bao-mat.html" target="_blank" rel="noopener">Chính sách bảo mật</a>.</span></label>' +
        '<p class="lt-err" role="alert" hidden></p>' +
        '<button type="submit" class="lt-btn">Lưu & gửi kết quả</button></form>';
    }
    var msg = st === 'dang' ? 'Đang gửi…'
      : st === 'cho' ? 'Chưa gửi được (mất kết nối). Kết quả đã lưu tạm, sẽ tự gửi lại khi có mạng.'
      : st === 'loi' ? 'Hệ thống chưa nhận kết quả. Hãy báo giáo viên.'
      : g ? 'Đã gửi lúc ' + gio(g.luc) + ' (đúng ' + g.dung + '/' + t.tuCham + ').' : '';
    return '<p class="lt-send__p">Gửi kết quả với tên <strong>' + esc(hv.ten) + '</strong>' + (hv.lop ? ' · lớp ' + esc(hv.lop) : '') +
      ' · <button type="button" class="lt-link" data-lt-doi>Đổi / ngừng gửi</button></p>' +
      (msg ? '<p class="lt-send__st' + (st === 'cho' || st === 'loi' ? ' is-warn' : (g && !st ? ' is-ok' : '')) + '">' + msg + '</p>' : '') +
      (canGui(data, b) && st !== 'dang' ? '<button type="button" class="lt-btn" data-lt-gui>' + (g ? 'Gửi lại kết quả mới' : 'Gửi kết quả buổi này') + '</button>' : '');
  }
  function veGui() {
    var box = cur.el && cur.el.querySelector('.lt-send');
    if (box && cur.buoi != null) box.innerHTML = guiHtml(window.CAU_HOI[cur.khoa], cur.buoi);
  }

  /* ---------- Tải dữ liệu câu hỏi của khóa (một lần) ---------- */
  var loading = {};
  function load(khoa, cb) {
    if (window.CAU_HOI && window.CAU_HOI[khoa]) return cb(window.CAU_HOI[khoa]);
    if (!loading[khoa]) {
      loading[khoa] = [];
      var sc = document.createElement('script');
      sc.src = 'assets/khu-vuc/cau-hoi/' + encodeURIComponent(khoa) + '.js';
      sc.onload = function () { var d = window.CAU_HOI && window.CAU_HOI[khoa]; loading[khoa].forEach(function (f) { f(d || null); }); delete loading[khoa]; };
      sc.onerror = function () { loading[khoa].forEach(function (f) { f(null); }); delete loading[khoa]; };
      document.head.appendChild(sc);
    }
    loading[khoa].push(cb);
  }

  function tuCham(q) { return q.kieu !== 'gvCham'; }
  function dung(q, v) {
    if (q.kieu === 'tracNghiem') return v === q.dapAn;
    var n = function (x) { return String(x).normalize('NFC').toLowerCase().replace(/[\s.,?!:;\-–—'"“”()]/g, ''); };
    return n(v) === n(q.dapAn);
  }
  function thongKe(data, buoi) {
    var s = store(data.khoa), qs = data.cauHoi.filter(function (q) { return buoi == null || q.buoi === buoi; });
    var tc = qs.filter(tuCham), lam = 0, ok = 0;
    tc.forEach(function (q) { if (s[q.ma]) { lam++; if (s[q.ma].dung) ok++; } });
    return { tong: qs.length, tuCham: tc.length, lam: lam, dung: ok };
  }

  /* ---------- Màn 1: danh sách buổi ---------- */
  function quizMode(on) { var d = cur.el.closest('dialog'); if (d) d.classList.toggle('lt-quiz', on); }
  function renderList(data) {
    quizMode(false);
    var el = cur.el, byBuoi = {};
    data.cauHoi.forEach(function (q) { (byBuoi[q.buoi] = byBuoi[q.buoi] || []).push(q); });
    var nhap = data.cauHoi.some(function (q) { return q.banNhap; });
    var all = thongKe(data);
    var row = function (b) {
      var t = thongKe(data, b), ten = data.tenBuoi[b] || '';
      var tag = t.lam ? '<span class="lt-score' + (t.lam === t.tuCham ? ' lt-score--done' : '') + '">' + t.dung + '/' + t.tuCham + ' đúng</span>'
                      : '<span class="lt-count">' + t.tong + ' câu</span>';
      return '<li><button type="button" class="lt-row" data-lt-buoi="' + b + '"><span class="lt-row__no">' + b + '</span>' +
        '<span class="lt-row__name"><strong>Buổi ' + b + '</strong>' + (ten ? '<span>' + esc(ten) + '</span>' : '') + '</span>' + tag + '</button></li>';
    };
    var groups = data.cum && data.cum.length ? data.cum : [{ tu: 1, den: 999, ten: '' }];
    el.innerHTML = '<div class="lt-head"><p class="lt-title">Bài tập tự chấm theo buổi</p>' +
      '<p class="lt-sub">Đã làm ' + all.lam + '/' + all.tuCham + ' câu tự chấm · đúng ' + all.dung + '</p></div>' +
      (nhap ? '<p class="lt-draft" role="note"><strong>Bản nháp:</strong> câu hỏi đang chờ giáo viên duyệt, có thể còn sai sót. Gặp câu chưa đúng, hãy báo giáo viên.</p>' : '') +
      groups.map(function (g) {
        var bs = Object.keys(byBuoi).map(Number).filter(function (b) { return b >= g.tu && b <= g.den; }).sort(function (a, b) { return a - b; });
        return bs.length ? (g.ten ? '<p class="lt-group">' + esc(g.ten) + '</p>' : '') + '<ul class="lt-rows">' + bs.map(row).join('') + '</ul>' : '';
      }).join('') +
      '<p class="lt-foot">' + (coGui() && hocVien()
        ? 'Kết quả lưu trên trình duyệt và tự gửi cho giáo viên khi bạn làm xong mỗi buổi (tên: ' + esc(hocVien().ten) + ').'
        : 'Kết quả lưu trên trình duyệt của bạn' + (coGui() ? '; muốn gửi cho giáo viên, mở một buổi và nhập thông tin ở cuối bài.' : '.')) +
      ' Đây là bài tự luyện, không tính điểm chính thức.</p>';
  }

  /* ---------- Màn 2: làm bài của một buổi ---------- */
  function qHtml(q, i, s) {
    var done = s[q.ma], h = '<article class="lt-q" data-ma="' + esc(q.ma) + '"><p class="lt-q__meta"><span>Câu ' + (i + 1) + '</span>' + esc(q.kyNang) + (q.dang ? ' · ' + esc(q.dang) : '') + '</p>' +
      '<p class="lt-q__text">' + esc(q.hoi) + '</p>';
    if (q.loiThoai) {
      h += q.amThanh ? '<audio class="lt-audio" controls preload="none" src="' + esc(q.amThanh) + '"></audio>'
        : '<div class="lt-noaudio"><span>File ghi âm đang được chuẩn bị.</span> <button type="button" class="lt-link" data-lt-script aria-expanded="false">Đọc lời thoại (luyện tạm)</button>' +
          '<p class="lt-script" hidden lang="ko">' + esc(q.loiThoai) + '</p></div>';
    }
    if (q.kieu === 'tracNghiem') {
      h += '<div class="lt-opts" role="group" aria-label="Chọn đáp án câu ' + (i + 1) + '">' + q.luaChon.map(function (o, k) {
        var cls = done ? (k === q.dapAn ? ' is-right' : (done.chon === k ? ' is-wrong' : '')) : '';
        return '<button type="button" class="lt-opt' + cls + '" data-lt-opt="' + k + '"' + (done ? ' disabled' : '') + '><span class="lt-opt__k">' + CHU[k] + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
    } else if (q.kieu === 'go') {
      h += '<form class="lt-type" data-lt-type><label class="lt-sr" for="lt-in-' + esc(q.ma) + '">Đáp án câu ' + (i + 1) + '</label>' +
        '<input id="lt-in-' + esc(q.ma) + '" class="lt-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án…" value="' + esc(done ? done.chon : '') + '"' + (done ? ' disabled' : '') + ' />' +
        '<button type="submit" class="lt-btn"' + (done ? ' disabled' : '') + '>Kiểm tra</button></form>';
    } else {
      h += '<p class="lt-gv">Bài này giáo viên chấm. Làm theo yêu cầu rồi nộp theo hướng dẫn của giáo viên trên lớp.</p>' +
        (q.goiY ? '<button type="button" class="lt-link" data-lt-hint aria-expanded="false">Xem gợi ý</button><p class="lt-hint" hidden lang="ko">' + esc(q.goiY) + '</p>' : '');
    }
    h += '<div class="lt-fb" aria-live="polite">' + (done ? fbHtml(q, done) : '') + '</div></article>';
    return h;
  }
  function fbHtml(q, d) {
    var ans = q.kieu === 'tracNghiem' ? CHU[q.dapAn] + '. ' + q.luaChon[q.dapAn] : q.dapAn;
    return '<p class="lt-fb__res ' + (d.dung ? 'ok' : 'no') + '">' + (d.dung ? '✓ Đúng' : '✗ Chưa đúng · Đáp án: ' + esc(ans)) + '</p>' +
      (q.giaiThich ? '<p class="lt-fb__why">' + esc(q.giaiThich) + '</p>' : '');
  }
  function summary(data, b) {
    var t = thongKe(data, b);
    return t.lam === t.tuCham && t.tuCham
      ? '<strong>Hoàn thành: đúng ' + t.dung + '/' + t.tuCham + ' câu tự chấm.</strong> ' + (t.dung === t.tuCham ? 'Rất tốt!' : 'Xem lại giải thích các câu sai, rồi làm lại.')
      : 'Đã làm ' + t.lam + '/' + t.tuCham + ' câu tự chấm · đúng ' + t.dung + '.';
  }
  function renderQuiz(data, b) {
    var s = store(data.khoa), qs = data.cauHoi.filter(function (q) { return q.buoi === b; });
    var nhap = qs.some(function (q) { return q.banNhap; });
    quizMode(true);
    cur.el.innerHTML = '<div class="lt-bar"><button type="button" class="lt-back" data-lt-back>← Danh sách buổi</button>' +
      '<button type="button" class="lt-link" data-lt-reset>Làm lại buổi này</button></div>' +
      '<h3 class="lt-qtitle" tabindex="-1">Buổi ' + b + (data.tenBuoi[b] ? ' · ' + esc(data.tenBuoi[b]) : '') + '</h3>' +
      (nhap ? '<p class="lt-draft" role="note"><strong>Bản nháp</strong> – chờ giáo viên duyệt.</p>' : '') +
      qs.map(function (q, i) { return qHtml(q, i, s); }).join('') +
      '<p class="lt-sum" aria-live="polite">' + summary(data, b) + '</p>' +
      (coGui() ? '<div class="lt-send" aria-live="polite">' + guiHtml(data, b) + '</div>' : '');
    cur.el.querySelector('.lt-qtitle').focus({ preventScroll: true });
    cur.el.closest('.kv-dlg__body, dialog').scrollTop = 0;
  }

  function answer(art, v) {
    var data = window.CAU_HOI[cur.khoa], q = data.cauHoi.find(function (x) { return x.ma === art.dataset.ma; });
    if (!q) return;
    var d = { chon: v, dung: dung(q, v) };
    save(cur.khoa, q.ma, d);
    if (q.kieu === 'tracNghiem') {
      Array.prototype.forEach.call(art.querySelectorAll('[data-lt-opt]'), function (o) {
        var k = +o.dataset.ltOpt; o.disabled = true;
        if (k === q.dapAn) o.classList.add('is-right'); else if (k === v) o.classList.add('is-wrong');
      });
    } else {
      art.querySelector('.lt-input').disabled = true; art.querySelector('.lt-type .lt-btn').disabled = true;
    }
    art.querySelector('.lt-fb').innerHTML = fbHtml(q, d);
    cur.el.querySelector('.lt-sum').innerHTML = summary(data, cur.buoi);
    var t = thongKe(data, cur.buoi);
    if (t.lam === t.tuCham && hocVien() && canGui(data, cur.buoi)) guiBuoi(cur.buoi);   // xong buổi → tự gửi
    else veGui();
  }

  /* ---------- Sự kiện (gắn một lần vào vùng chứa) ---------- */
  function bind(el) {
    if (el.dataset.ltBound) return;
    el.dataset.ltBound = '1';
    el.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-lt-buoi]'))) { cur.buoi = +t.dataset.ltBuoi; return renderQuiz(window.CAU_HOI[cur.khoa], cur.buoi); }
      if (e.target.closest('[data-lt-back]')) { cur.buoi = null; renderList(window.CAU_HOI[cur.khoa]); var r = el.querySelector('.lt-row'); if (r) r.focus(); return; }
      if (e.target.closest('[data-lt-reset]')) {
        window.CAU_HOI[cur.khoa].cauHoi.forEach(function (q) { if (q.buoi === cur.buoi) save(cur.khoa, q.ma, null); });
        ghiDaGui(cur.khoa, cur.buoi, null); delete trangThai[cur.buoi];
        return renderQuiz(window.CAU_HOI[cur.khoa], cur.buoi);
      }
      if (e.target.closest('[data-lt-gui]')) return guiBuoi(cur.buoi);
      if (e.target.closest('[data-lt-doi]')) {
        lsSet(HV_KEY, null); veGui();
        var f0 = el.querySelector('[data-lt-hv] input'); if (f0) f0.focus();
        return;
      }
      if ((t = e.target.closest('[data-lt-opt]')) && !t.disabled) return answer(t.closest('.lt-q'), +t.dataset.ltOpt);
      if ((t = e.target.closest('[data-lt-script], [data-lt-hint]'))) {
        var p = t.nextElementSibling, open = p.hidden;
        p.hidden = !open; t.setAttribute('aria-expanded', String(open));
      }
    });
    el.addEventListener('submit', function (e) {
      var hv = e.target.closest('[data-lt-hv]');
      if (hv) {
        e.preventDefault();
        var v = function (n) { return hv.elements[n].value.replace(/\s+/g, ' ').trim(); };
        var sdt = v('sdt').replace(/[\s.\-()]/g, ''), loi = '', o = null;
        if (!v('ten')) { loi = 'Vui lòng nhập họ và tên.'; o = hv.elements.ten; }
        else if (!/^\+?\d{8,15}$/.test(sdt)) { loi = 'Số điện thoại / Zalo chưa đúng (8–15 chữ số).'; o = hv.elements.sdt; }
        else if (!hv.elements.dongY.checked) { loi = 'Vui lòng tick ô đồng ý để gửi kết quả.'; o = hv.elements.dongY; }
        var err = hv.querySelector('.lt-err');
        if (loi) { err.textContent = loi; err.hidden = false; o.focus(); return; }
        lsSet(HV_KEY, { ten: v('ten'), sdt: sdt, lop: v('lop'), dongY: true, luc: Date.now() });
        if (canGui(window.CAU_HOI[cur.khoa], cur.buoi)) guiBuoi(cur.buoi); else veGui();
        var st = el.querySelector('.lt-send');
        if (st) { st.setAttribute('tabindex', '-1'); st.focus({ preventScroll: true }); }
        return;
      }
      var f = e.target.closest('[data-lt-type]'); if (!f) return;
      e.preventDefault();
      var v = f.querySelector('.lt-input').value.trim();
      if (!v) return f.querySelector('.lt-input').focus();
      answer(f.closest('.lt-q'), v);
    });
  }

  /* ---------- Gọi từ kv-app.js khi mở "Vào khu vực học" ---------- */
  window.KVLuyenTap = {
    co: function (khoa) { return !!(window.CAU_HOI_DS && window.CAU_HOI_DS[khoa]); },
    mo: function (khoa, el) {
      cur = { khoa: khoa, buoi: null, el: el };
      bind(el); quizMode(false); hangCho.flush();
      if (!this.co(khoa)) { el.hidden = true; el.innerHTML = ''; return; }
      el.hidden = false;
      el.innerHTML = '<p class="lt-loading">Đang tải bài tập…</p>';
      load(khoa, function (data) {
        if (cur.khoa !== khoa) return;
        if (!data) { el.innerHTML = '<p class="lt-draft">Chưa tải được bài tập. Kiểm tra kết nối mạng rồi mở lại.</p>'; return; }
        renderList(data);
      });
    },
  };
})();
