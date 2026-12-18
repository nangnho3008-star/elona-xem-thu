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
  // ----- TIẾNG HÀN -----
  { ma: 'KOR-INTRO', ngonNgu: 'han', ten: 'Tiếng Hàn Nhập môn', capDo: 'Bảng chữ cái & Phát âm', chungChi: 'Nền tảng', trangThai: 'locked',
    moTa: 'Hangul, phân biệt phụ âm thường – căng – bật hơi, patchim và nối âm cơ bản.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'KOR-TOPIK1-L1', ngonNgu: 'han', ten: 'Tiếng Hàn Sơ cấp', capDo: 'TOPIK I: Cấp 1–2', chungChi: 'TOPIK I', trangThai: 'unlocked',
    moTa: 'Giao tiếp cơ bản: chào hỏi, giới thiệu, mua sắm, sinh hoạt hằng ngày; làm quen đề TOPIK I.',
    ghiChu: 'Giáo án 24 buổi đang được giáo viên duyệt.' },
  { ma: 'KOR-TOPIK2-L3', ngonNgu: 'han', ten: 'Tiếng Hàn Trung cấp', capDo: 'TOPIK II: Cấp 3–4', chungChi: 'TOPIK II', trangThai: 'locked',
    moTa: 'Ngữ pháp trung cấp, đọc văn bản dài hơn và viết đoạn văn theo dạng TOPIK II.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'KOR-TOPIK2-L5', ngonNgu: 'han', ten: 'Tiếng Hàn Cao cấp', capDo: 'TOPIK II: Cấp 5–6', chungChi: 'TOPIK II', trangThai: 'locked',
    moTa: 'Đọc – nghe văn bản học thuật, xã hội và viết bài nghị luận theo dạng TOPIK II.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'KOR-1V1', ngonNgu: 'han', ten: 'Tiếng Hàn Giao tiếp 1:1 qua Zoom', capDo: 'GV Bản ngữ', chungChi: 'Giao tiếp', trangThai: 'locked',
    moTa: 'Học trực tuyến 1 kèm 1, chủ đề và tốc độ theo nhu cầu của người học.',
    ghiChu: 'Nội dung sẽ cập nhật.' },

  // ----- TIẾNG VIỆT -----
  { ma: 'VIE-KIDS', ngonNgu: 'viet', ten: 'Tiếng Việt cho trẻ em', capDo: 'Cơ bản A1 – Trung cấp B2', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'locked',
    moTa: 'Đọc, viết và giao tiếp tiếng Việt cho trẻ qua truyện, trò chơi và chủ đề quen thuộc.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'VIE-LV-1', ngonNgu: 'viet', ten: 'Tiếng Việt cho người nước ngoài – Bậc 1', capDo: 'A1', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'unlocked',
    moTa: 'Bảng chữ cái, 6 thanh điệu và giao tiếp trong sinh hoạt hằng ngày.',
    ghiChu: 'Bài giảng và bài tập đang được biên soạn.' },
  { ma: 'VIE-LV-2', ngonNgu: 'viet', ten: 'Tiếng Việt cho người nước ngoài – Bậc 2', capDo: 'A2', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'locked',
    moTa: 'Đọc – viết văn bản thông dụng, giao tiếp trong môi trường làm việc.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'VIE-LV-3', ngonNgu: 'viet', ten: 'Tiếng Việt cho người nước ngoài – Bậc 3', capDo: 'B1–B2', chungChi: 'Khung năng lực tiếng Việt', trangThai: 'locked',
    moTa: 'Diễn đạt ý kiến, đọc báo và văn bản công việc, thuyết trình ngắn.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'VIE-1V1', ngonNgu: 'viet', ten: 'Tiếng Việt Giao tiếp thực tế & Trực tuyến 1:1', capDo: 'Người lớn · Sơ – Cao cấp', chungChi: 'Giao tiếp', trangThai: 'locked',
    moTa: 'Học 1 kèm 1 theo tình huống thực tế: công việc, đời sống, hành chính.',
    ghiChu: 'Nội dung sẽ cập nhật.' },

  // ----- TIẾNG ANH -----
  { ma: 'ENG-KIDS-12', ngonNgu: 'anh', ten: 'Tiếng Anh Tiểu học Lớp 1–2', capDo: 'CEFR A1', chungChi: 'CEFR', trangThai: 'locked',
    moTa: 'Phonics, từ vựng và mẫu câu quen thuộc qua bài hát, trò chơi và truyện tranh.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'ENG-KIDS-35', ngonNgu: 'anh', ten: 'Tiếng Anh Tiểu học Lớp 3–5', capDo: 'CEFR A2', chungChi: 'CEFR', trangThai: 'locked',
    moTa: 'Đọc truyện ngắn, viết câu đơn giản và giao tiếp theo chủ đề trường lớp.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'ENG-FOUND-A1', ngonNgu: 'anh', ten: 'Tiếng Anh Nền tảng', capDo: 'Foundation / CEFR A1', chungChi: 'CEFR', trangThai: 'unlocked',
    moTa: 'Phát âm, từ vựng và mẫu câu giao tiếp hằng ngày cho người bắt đầu.',
    ghiChu: 'Bài giảng và bài tập đang được biên soạn.' },
  { ma: 'ENG-IELTS-B1', ngonNgu: 'anh', ten: 'Tiếng Anh Luyện thi IELTS', capDo: 'Band 5.0–6.0', chungChi: 'IELTS', trangThai: 'locked',
    moTa: 'Luyện 4 kỹ năng theo dạng bài IELTS, chữa bài Viết và Nói theo tiêu chí chấm.',
    ghiChu: 'Đề luyện và bài mẫu sẽ cập nhật.' },
  { ma: 'ENG-IELTS-B2', ngonNgu: 'anh', ten: 'Tiếng Anh Luyện thi IELTS', capDo: 'Band 6.5+', chungChi: 'IELTS', trangThai: 'locked',
    moTa: 'Nâng cao chiến thuật làm bài và độ chính xác ngôn ngữ cho người đã có nền tảng.',
    ghiChu: 'Đề luyện và bài mẫu sẽ cập nhật.' },
  { ma: 'ENG-1V1', ngonNgu: 'anh', ten: 'Tiếng Anh Trực tuyến 1:1', capDo: 'Theo yêu cầu', chungChi: 'Lộ trình cá nhân hóa', trangThai: 'locked',
    moTa: 'Học 1 kèm 1 với trọng tâm tự chọn: giao tiếp, công việc hoặc luyện thi.',
    ghiChu: 'Nội dung sẽ cập nhật.' },

  // ----- TIẾNG TRUNG -----
  { ma: 'CHN-HSK-1', ngonNgu: 'trung', ten: 'Tiếng Trung Sơ cấp', capDo: 'HSK 1–2', chungChi: 'HSK', trangThai: 'unlocked',
    moTa: 'Pinyin, thanh điệu, chữ Hán cơ bản và hội thoại đơn giản; luyện nghe – đọc theo dạng HSK 1–2.',
    ghiChu: 'Bài giảng và bài tập đang được biên soạn.' },
  { ma: 'CHN-HSK-3', ngonNgu: 'trung', ten: 'Tiếng Trung Trung cấp', capDo: 'HSK 3–4', chungChi: 'HSK', trangThai: 'locked',
    moTa: 'Câu phức, bổ ngữ, câu chữ 把 / 被; đọc đoạn văn và viết câu theo dạng HSK 3–4.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'CHN-HSK-5', ngonNgu: 'trung', ten: 'Tiếng Trung Cao cấp', capDo: 'HSK 5–6', chungChi: 'HSK', trangThai: 'locked',
    moTa: 'Từ gần nghĩa, đọc văn bản dài, viết tóm tắt và đoạn văn theo dạng HSK 5–6.',
    ghiChu: 'Nội dung sẽ cập nhật.' },
  { ma: 'CHN-COMM', ngonNgu: 'trung', ten: 'Tiếng Trung Cơ bản & Giao tiếp thực tế', capDo: 'Phản xạ giao tiếp', chungChi: 'Giao tiếp', trangThai: 'locked',
    moTa: 'Mẫu câu theo tình huống: làm quen, mua sắm, ăn uống, đi lại và công việc.',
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
  han:   { ten: 'Tiếng Hàn', chuongTrinh: 'Tiếng Hàn',  ma: 'KR', mau: 'var(--teal)',  nen: 'var(--teal-bg)',  chu: '#0E7C7A' },
  viet:  { ten: 'Tiếng Việt', chuongTrinh: 'Tiếng Việt', ma: 'VN', mau: 'var(--gold)',  nen: 'var(--gold-bg)',  chu: 'var(--gold-ink)' },
  anh:   { ten: 'Tiếng Anh', chuongTrinh: 'Tiếng Anh',  ma: 'EN', mau: 'var(--brand)', nen: 'var(--brand-bg)', chu: 'var(--brand)' },
  trung: { ten: 'Tiếng Trung', chuongTrinh: 'Tiếng Trung', ma: 'CN', mau: 'var(--rose)',  nen: 'var(--rose-bg)',  chu: '#BE123C' },
};
window.CHU = {
  daMo: 'Đã mở khóa', chuaMo: 'Chưa mở khóa',
  vaoHoc: 'Vào khu vực học', dangKy: 'Đăng ký',
  thongBaoKhoa: 'Nội dung khóa học sẽ được mở sau khi đăng ký.',
  sapCapNhat: 'Sắp cập nhật',
};
