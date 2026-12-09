// JavaScript dùng chung cho website Elona
document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      const open = menu.classList.toggle('hidden') === false;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  // FAQ accordion: mở 1 câu tại một thời điểm
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Bộ lọc nhóm câu hỏi (trang Về Elona)
  const filters = document.querySelectorAll('[data-faq-filter]');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const g = btn.dataset.faqFilter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('[data-faq-group]').forEach(el => {
      el.hidden = g !== 'all' && el.dataset.faqGroup !== g;
    });
  }));

  // Thông tin liên hệ ở footer (và mọi phần tử [data-contact]): đọc lại từ ELONA_SITE.contact
  // (assets/elona-config.js) → sửa 1 chỗ là đổi trên mọi trang. Ô trống giữ chữ "Đang cập nhật".
  const SITE = window.ELONA_SITE || {}, C = SITE.contact || {};
  const lang = (document.documentElement.lang || 'vi').slice(0, 2);
  const placeholder = (SITE.placeholder || {})[lang] || 'Đang cập nhật';
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hrefOf = (k, v) => {
    const digits = v.replace(/[^\d+]/g, '');
    return { hotline: `tel:${digits}`, email: `mailto:${v}`, facebook: v, address: C.mapUrl || '',
             zalo: /^https?:/.test(v) ? v : `https://zalo.me/${digits.replace(/^\+/, '')}` }[k] || '';
  };
  document.querySelectorAll('[data-contact]').forEach(el => {
    const k = el.dataset.contact;
    const raw = C[k] && typeof C[k] === 'object' ? (C[k][lang] || C[k].vi) : C[k];   // giờ làm việc có thể ghi theo ngôn ngữ
    const v = String(raw || '').trim();
    const row = el.closest('[data-contact-row]');
    if (!v) {
      if (k === 'facebook' && row) { row.hidden = true; return; }
      el.innerHTML = `<span class="italic text-slate-500" data-contact-empty>${esc(placeholder)}</span>`; return;
    }
    const href = hrefOf(k, v), ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
    el.innerHTML = href ? `<a href="${esc(href)}"${ext} class="hover:text-white break-words">${esc(v)}</a>` : esc(v);
    if (row) row.hidden = false;
  });

  // Form đăng ký (form.lead-form): kiểm tra, gửi dữ liệu, đặt lịch tư vấn 1:1, lưu tạm khi lỗi mạng
  // → xem assets/elona-leads.js (khối CONFIG ở đầu file).
});
