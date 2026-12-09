// Elona Design System v1.0 – hành vi component (không phụ thuộc thư viện)
// .e-nav (menu mobile, dropdown) · .e-lang[data-demo] · form.e-form[data-validate] · .ds-scale · điều khiển wireframe
(() => {
  const LANG = (document.documentElement.lang || 'vi').slice(0, 2);
  const MSG = {
    vi: { required: 'Vui lòng nhập {f}.', phone: 'Số điện thoại chưa hợp lệ. Ví dụ: 0901 234 567 hoặc +82 10 1234 5678.',
          email: 'Email chưa đúng định dạng (ví dụ: ten@gmail.com). Có thể để trống ô này.',
          summary: 'Vui lòng kiểm tra {n} ô được đánh dấu bên dưới.',
          ok: 'Đã nhận thông tin. Đội ngũ Elona sẽ liên hệ trong khung giờ hành chính để sắp xếp buổi tư vấn 1:1.',
          okTitle: 'Gửi đăng ký thành công', errTitle: 'Chưa gửi được đăng ký' },
    en: { required: 'Please enter {f}.', phone: 'Please enter a valid phone number, e.g. +1 416 555 0100.',
          email: 'Please check the email format (e.g. name@example.com), or leave it blank.',
          summary: 'Please review the {n} highlighted field(s).',
          ok: 'Thank you. An Elona advisor will contact you during office hours to arrange a 1:1 consultation.',
          okTitle: 'Request received', errTitle: 'Your request has not been sent yet' },
    ko: { required: '{f}을(를) 입력해 주십시오.', phone: '올바른 전화번호를 입력해 주십시오. 예: +82 10 1234 5678',
          email: '이메일 형식을 확인해 주십시오 (예: name@example.com). 비워 두셔도 됩니다.',
          summary: '표시된 {n}개 항목을 확인해 주십시오.',
          ok: '신청해 주셔서 감사합니다. 운영 시간 내에 1:1 상담 일정을 위해 연락드리겠습니다.',
          okTitle: '신청이 접수되었습니다', errTitle: '아직 신청되지 않았습니다' }
  }[LANG] || null;
  const M = MSG || { required: '{f}', phone: '', email: '', summary: '', ok: '', okTitle: '', errTitle: '' };

  // ---------------------------------------------------------------- Thanh điều hướng
  document.querySelectorAll('.e-nav').forEach(nav => {
    const burger = nav.querySelector('.e-nav__burger');
    const panel = nav.querySelector('.e-nav__mobile');
    const setOpen = open => {
      if (!burger || !panel) return;
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? burger.dataset.labelClose : burger.dataset.labelOpen);
      panel.hidden = !open;
    };
    burger && burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    panel && panel.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) setOpen(false); });
    // Dropdown desktop: mở bằng bấm/Enter, đóng khi bấm ra ngoài hoặc Esc
    nav.querySelectorAll('.e-nav__drop').forEach(btn => {
      const dd = document.getElementById(btn.getAttribute('aria-controls'));
      const toggle = open => { btn.setAttribute('aria-expanded', String(open)); dd.classList.toggle('is-open', open); };
      btn.addEventListener('click', () => toggle(btn.getAttribute('aria-expanded') !== 'true'));
      document.addEventListener('click', e => { if (!btn.parentElement.contains(e.target)) toggle(false); });
      btn.parentElement.addEventListener('focusout', e => { if (!btn.parentElement.contains(e.relatedTarget)) toggle(false); });
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      nav.querySelectorAll('.e-nav__drop[aria-expanded="true"]').forEach(b => { b.click(); b.focus(); });
      if (burger && burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
    });
  });

  // ---------------------------------------------------------------- Bộ chuyển ngôn ngữ (chế độ demo: không rời trang)
  document.querySelectorAll('.e-lang[data-demo]').forEach(sw => sw.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    sw.querySelectorAll('a').forEach(x => x.setAttribute('aria-current', String(x === a)));
    const out = document.getElementById(sw.dataset.demo);
    if (out) out.textContent = `Đang chọn: ${a.textContent.trim()} · lang="${a.getAttribute('hreflang')}" → ${a.dataset.target || a.getAttribute('href')}`;
  }));

  // ---------------------------------------------------------------- Form: kiểm tra theo từng ô + trạng thái phản hồi
  const phoneOk = v => { const p = v.replace(/[\s.()-]/g, ''); return /^\+\d{8,15}$/.test(p) || /^(0|\+84)\d{9,10}$/.test(p); };
  const emailOk = v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function check(field) {
    const v = field.value.trim();
    const name = (field.dataset.name || field.labels?.[0]?.textContent || '').replace('*', '').trim().toLowerCase();
    let err = '';
    if (field.required && !v) err = M.required.replace('{f}', name);
    else if (field.type === 'tel' && v && !phoneOk(v)) err = M.phone;
    else if (field.type === 'email' && !emailOk(v)) err = M.email;
    const box = document.getElementById(field.id + '-error');
    field.setAttribute('aria-invalid', String(!!err));
    field.classList.toggle('is-valid', !err && !!v && field.tagName === 'INPUT');
    if (box) { box.textContent = err; box.hidden = !err; }
    return !err;
  }
  document.querySelectorAll('form.e-form[data-validate]').forEach(form => {
    const fields = [...form.querySelectorAll('input[required], input[type=tel], input[type=email]')];
    const status = form.querySelector('[data-form-status]');
    const btn = form.querySelector('[type=submit]');
    fields.forEach(f => {
      f.addEventListener('blur', () => { if (f.value.trim() || f.getAttribute('aria-invalid') === 'true') check(f); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = fields.filter(f => !check(f));
      if (bad.length) {
        status.className = 'e-alert e-alert--error';
        status.innerHTML = `<span class="e-alert__icon" aria-hidden="true">!</span><div><p class="e-alert__title">${M.errTitle}</p><p>${M.summary.replace('{n}', bad.length)}</p></div>`;
        status.hidden = false; bad[0].focus(); return;
      }
      // Mô phỏng gửi (prototype – chưa nối backend)
      btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true'); status.hidden = true;
      setTimeout(() => {
        btn.classList.remove('is-loading'); btn.removeAttribute('aria-busy');
        status.className = 'e-alert e-alert--success';
        status.innerHTML = `<span class="e-alert__icon" aria-hidden="true">✓</span><div><p class="e-alert__title">${M.okTitle}</p><p>${M.ok}</p></div>`;
        status.hidden = false;
        const prog = form.querySelector('select'); const keep = prog && prog.value;
        form.reset(); if (prog) prog.value = keep;
        fields.forEach(f => { f.classList.remove('is-valid'); f.removeAttribute('aria-invalid'); });
      }, 900);
    });
  });

  // ---------------------------------------------------------------- Khung xem thu nhỏ (trang design system)
  const fit = el => {
    const inner = el.firstElementChild; const w = +el.dataset.width || 1280;
    const s = Math.min(1, el.clientWidth / w);
    inner.style.width = w + 'px'; inner.style.transform = `scale(${s})`; inner.style.transformOrigin = '0 0';
    el.style.height = inner.offsetHeight * s + 'px';
  };
  document.querySelectorAll('.ds-scale').forEach(el => {
    const ro = new ResizeObserver(() => fit(el)); ro.observe(el); ro.observe(el.firstElementChild);
  });

  // ---------------------------------------------------------------- Wireframe: bật/tắt chú thích, nhận lệnh từ trang xem thử
  const root = document.documentElement;
  if (root.dataset.wireframe !== undefined) {
    const q = new URLSearchParams(location.search);
    root.classList.toggle('wf-on', q.get('notes') !== '0');
    window.addEventListener('message', e => {
      const d = e.data || {};
      if (d.type === 'wf-notes') root.classList.toggle('wf-on', !!d.on);
      if (d.type === 'wf-goto') { const t = document.getElementById(d.id); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  }
})();
