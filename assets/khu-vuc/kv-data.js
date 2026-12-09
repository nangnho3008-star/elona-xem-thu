/* =====================================================================
   KHU VỰC HỌC VIÊN – DỮ LIỆU KHÓA HỌC (SỬA CHỮ Ở ĐÂY)
   ---------------------------------------------------------------------
   Tệp này được trang khu-vuc-hoc-vien.html đọc. Sửa xong chỉ cần lưu lại,
   tải lại trang là thấy thay đổi (không cần chạy lại công cụ nào).

   Mỗi khóa học là một khối { … }. Ý nghĩa từng dòng:
     ma        : mã khóa học, không trùng nhau (VD 'KOR-TOPIK1-L1')
     ngonNgu   : chỉ được ghi 1 trong 4 chữ: 'anh', 'han', 'trung', 'viet'
     ten       : tên khóa học hiển thị
     capDo     : cấp độ (VD 'Sơ cấp 1', 'A1')
     chungChi  : chứng chỉ định hướng (VD 'TOPIK I')
     trangThai : 'unlocked' = Đã mở khóa · 'locked' = Chưa mở khóa
                 (hiện là DỮ LIỆU MẪU – chưa có đăng nhập thật)
     moTa      : mô tả ngắn 1–2 câu
     ghiChu    : ghi chú cho phần "chỗ chờ" (nội dung sắp cập nhật)
   Thêm khóa mới: chép nguyên một khối { … }, dán xuống dưới và sửa chữ.
   Chỉ sửa chữ nằm giữa hai dấu nháy '…'. Nhớ giữ dấu phẩy "," sau mỗi khối.
   ===================================================================== */
window.KHOA_HOC = [
  // ----- TIẾNG ANH -----
  { ma: 'ENG-FOUND-A1', ngonNgu: 'anh', ten: 'Tiếng Anh Nền tảng', capDo: 'CEFR A1', chungChi: 'CEFR', trangThai: 'unlocked',
    moTa: 'Phát âm, từ vựng và mẫu câu giao tiếp hằng ngày cho người bắt đầu.',
    ghiChu: 'Bài giảng và bài tập đang được biên soạn.' },
  { ma: 'ENG-IELTS-B1', ngonNgu: 'anh', ten: 'Tiếng Anh Luyện thi IELTS', capDo: 'B1 · mục tiêu Band 5.0–6.0', chungChi: 'IELTS', trangThai: 'locked',
    moTa: 'Luyện 4 kỹ năng theo dạng bài IELTS, chữa bài Viết và Nói theo tiêu chí chấm.',
    ghiChu: 'Đề luyện và bài mẫu sẽ cập nhật.' },
  { ma: 'ENG-IELTS-B2', ngonNgu: 'anh', ten: 'Tiếng Anh Luyện thi IELTS', capDo: 'B2 · mục tiêu Band 6.5+', chungChi: 'IELTS', trangThai: 'locked',
    moTa: 'Nâng cao chiến thuật làm bài và độ chính xác ngôn ngữ cho người đã có nền tảng.',
    ghiChu: 'Đề luyện và bài mẫu sẽ cập nhật.' },

  // ----- TIẾNG HÀN -----
  { ma: 'KOR-TOPIK1-L1', ngonNgu: 'han', ten: 'Tiếng Hàn Sơ cấp 1', capDo: 'Sơ cấp 1', chungChi: 'TOPIK I', trangThai: 'unlocked',
    moTa: 'Hangul, phát âm và giao tiếp cơ bản: chào hỏi, giới thiệu, mua sắm, sinh hoạt hằng ngày.',
    ghiChu: 'Giáo án 40 buổi đang được giáo viên duyệt.' },
  { ma: 'KOR-TOPIK1-L2', ngonNgu: 'han', ten: 'Tiếng Hàn Sơ cấp 2', capDo: 'Sơ cấp 2', chungChi: 'TOPIK I', trangThai: 'locked',
    moTa: 'Mở rộng ngữ pháp và từ vựng sơ cấp, luyện đọc – nghe theo dạng TOPIK I.',
    ghiChu: 'Nội dung sẽ cập nhật sau Sơ cấp 1.' },
  { ma: 'KOR-TOPIK2-L3', ngonNgu: 'han', ten: 'Tiếng Hàn Trung cấp 3', capDo: 'Trung cấp 3', chungChi: 'TOPIK II', trangThai: 'locked',
    moTa: 'Ngữ pháp trung cấp, đọc văn bản dài hơn và viết đoạn văn theo dạng TOPIK II.',
    ghiChu: 'Nội dung sẽ cập nhật.' },

  // ----- TIẾNG TRUNG -----
  { ma: 'CHN-HSK-1', ngonNgu: 'trung', ten: 'Tiếng Trung HSK 1', capDo: 'HSK 1', chungChi: 'HSK', trangThai: 'unlocked',
    moTa: 'Pinyin, thanh điệu, chữ Hán cơ bản và hội thoại đơn giản.',
    ghiChu: 'Bài giảng và bài tập đang được biên soạn.' },
  { ma: 'CHN-HSK-2', ngonNgu: 'trung', ten: 'Tiếng Trung HSK 2', capDo: 'HSK 2', chungChi: 'HSK', trangThai: 'locked',
    moTa: 'Mở rộng từ vựng, mẫu câu và luyện nghe – đọc theo dạng HSK 2.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'CHN-HSK-3', ngonNgu: 'trung', ten: 'Tiếng Trung HSK 3', capDo: 'HSK 3', chungChi: 'HSK', trangThai: 'locked',
    moTa: 'Câu phức, đọc đoạn văn và viết câu bằng chữ Hán theo dạng HSK 3.',
    ghiChu: 'Nội dung sẽ cập nhật.' },

  // ----- TIẾNG VIỆT CHO NGƯỜI NƯỚC NGOÀI -----
  { ma: 'VIE-LV-1', ngonNgu: 'viet', ten: 'Tiếng Việt cho người nước ngoài', capDo: 'Bậc 1', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'unlocked',
    moTa: 'Bảng chữ cái, 6 thanh điệu và giao tiếp trong sinh hoạt hằng ngày.',
    ghiChu: 'Bài giảng và bài tập đang được biên soạn.' },
  { ma: 'VIE-LV-2', ngonNgu: 'viet', ten: 'Tiếng Việt cho người nước ngoài', capDo: 'Bậc 2', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'locked',
    moTa: 'Đọc – viết văn bản thông dụng, giao tiếp trong môi trường làm việc.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'VIE-LV-3', ngonNgu: 'viet', ten: 'Tiếng Việt cho người nước ngoài', capDo: 'Bậc 3', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'locked',
    moTa: 'Tiếng Việt học thuật: đọc tài liệu, viết báo cáo, thuyết trình.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
];

/* Các mục sẽ có trong khu vực học của MỖI khóa (hiện là chỗ chờ). Sửa chữ tuỳ ý. */
window.MUC_KHU_HOC = [
  { icon: '📘', ten: 'Bài giảng theo buổi' },
  { icon: '📄', ten: 'Tài liệu & từ vựng' },
  { icon: '✍️', ten: 'Bài tập về nhà' },
  { icon: '🎧', ten: 'Luyện nghe & phát âm' },
  { icon: '📈', ten: 'Lộ trình & tiến độ' },
];

/* =====================================================================
   PHẦN 2 – CHỮ TRÊN GIAO DIỆN (sửa nếu muốn đổi cách gọi)
   ===================================================================== */
/* chuongTrinh: tên chương trình gửi về Google Sheet – phải trùng tên trong form tư vấn, KHÔNG sửa.
   mau / nen / chu: màu thẻ, chip (thường không cần sửa). */
window.NGON_NGU = {
  tatca: { ten: 'Tất cả' },
  anh:   { ten: 'Tiếng Anh', chuongTrinh: 'Tiếng Anh',  ma: 'EN', mau: 'var(--brand)', nen: 'var(--brand-bg)', chu: 'var(--brand)' },
  han:   { ten: 'Tiếng Hàn', chuongTrinh: 'Tiếng Hàn',  ma: 'KR', mau: 'var(--teal)',  nen: 'var(--teal-bg)',  chu: '#0E7C7A' },
  trung: { ten: 'Tiếng Trung', chuongTrinh: 'Tiếng Trung', ma: 'CN', mau: 'var(--rose)',  nen: 'var(--rose-bg)',  chu: '#BE123C' },
  viet:  { ten: 'Tiếng Việt', chuongTrinh: 'Tiếng Việt', ma: 'VN', mau: 'var(--gold)',  nen: 'var(--gold-bg)',  chu: 'var(--gold-ink)' },
};
window.CHU = {
  daMo: 'Đã mở khóa', chuaMo: 'Chưa mở khóa',
  vaoHoc: 'Vào khu vực học', dangKy: 'Đăng ký',
  thongBaoKhoa: 'Nội dung khóa học sẽ được mở sau khi đăng ký.',
  sapCapNhat: 'Sắp cập nhật',
};
