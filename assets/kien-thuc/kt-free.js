/* =====================================================================
   ELONA – Nội dung MIỄN PHÍ của trang Kiến thức học viên (ai cũng xem được)
   Mỗi ngôn ngữ: từ vựng · mẫu câu (bài học thử) · mẹo học & luyện chứng chỉ · mini-quiz.
   Sửa / thêm nội dung trực tiếp tại đây. Không đưa vào đây nội dung thuộc khóa trả phí.
   Nguyên tắc: không số liệu giả định, không hứa hẹn điểm số / tỷ lệ đậu.
   ===================================================================== */
window.ELONA_KT_FREE = {
  English: {
    name: 'Tiếng Anh', code: 'EN', cert: 'IELTS · CEFR', chip: 'bg-brand-50 text-brand', lang: 'en',
    intro: 'Từ vựng thông dụng, mẫu câu nói lịch sự và vài nguyên tắc cơ bản khi luyện IELTS.',
    vocab: [
      ['schedule', 'lịch trình', 'Could you send me the class schedule?'],
      ['improve', 'cải thiện', 'I want to improve my speaking skills.'],
      ['deadline', 'hạn chót', 'The deadline for the essay is Friday.'],
      ['confident', 'tự tin', 'She feels more confident when she speaks.'],
      ['opinion', 'ý kiến', 'In my opinion, reading every day helps a lot.']
    ],
    patterns: [
      ["I'd like to + V", 'Tôi muốn … (lịch sự hơn "I want")', "I'd like to book a placement test."],
      ['Could you …, please?', 'Bạn có thể … được không?', 'Could you repeat that, please?'],
      ['In my opinion, … because …', 'Theo tôi … vì … (nêu ý kiến kèm lý do)', 'In my opinion, online classes are useful because they save time.']
    ],
    tips: [
      'IELTS đánh giá 4 kỹ năng: Listening, Reading, Writing và Speaking.',
      'Writing Task 1 yêu cầu tối thiểu 150 từ, Task 2 tối thiểu 250 từ. Viết thiếu số từ sẽ bị trừ điểm.',
      'Khi luyện Speaking, trả lời bằng ý chính + lý do + ví dụ thay vì chỉ "Yes / No".',
      'Học từ theo cụm (collocation) như make a decision, take a break để dùng tự nhiên hơn.'
    ],
    quiz: [
      { q: 'Chọn câu lịch sự nhất để nhờ người khác nhắc lại:', o: ['Repeat.', 'Could you repeat that, please?', 'You repeat now.'], a: 1,
        e: '"Could you …, please?" là cách nhờ vả lịch sự, dùng được cả trong lớp học lẫn công việc.' },
      { q: '"Deadline" nghĩa là gì?', o: ['Hạn chót', 'Lịch trình', 'Ý kiến'], a: 0, e: 'Deadline = thời hạn cuối cùng phải hoàn thành việc gì đó.' },
      { q: 'IELTS Writing Task 2 yêu cầu tối thiểu bao nhiêu từ?', o: ['150 từ', '200 từ', '250 từ'], a: 2,
        e: 'Task 2 tối thiểu 250 từ; Task 1 tối thiểu 150 từ.' }
    ]
  },
  Korean: {
    name: 'Tiếng Hàn', code: 'KR', cert: 'TOPIK', chip: 'bg-teal-50 text-teal', lang: 'ko',
    intro: 'Câu chào cơ bản, 3 mẫu câu đầu tiên và cấu trúc kỳ thi TOPIK.',
    vocab: [
      ['안녕하세요', 'xin chào', '안녕하세요. 저는 민수예요.'],
      ['감사합니다', 'cảm ơn', '도와주셔서 감사합니다.'],
      ['학생', 'học sinh, sinh viên', '저는 학생이에요.'],
      ['학교', 'trường học', '학교에 가요.'],
      ['물', 'nước', '물 주세요.']
    ],
    patterns: [
      ['N은/는 N이에요/예요', 'N là N (giới thiệu bản thân)', '저는 학생이에요.'],
      ['N이/가 있어요', 'Có N', '시간이 있어요.'],
      ['V-고 싶어요', 'Muốn làm V', '한국어를 배우고 싶어요.']
    ],
    tips: [
      'Học thuộc bảng chữ Hangeul (nguyên âm, phụ âm, patchim) trước khi học từ vựng.',
      'TOPIK I (cấp 1–2) gồm Nghe và Đọc. TOPIK II (cấp 3–6) gồm Nghe, Viết và Đọc.',
      'Học tiểu từ (은/는, 이/가, 을/를) đi kèm câu ví dụ, không học riêng lẻ.',
      'Luyện nghe với tốc độ nói tự nhiên ngay từ sớm, dù lúc đầu chỉ nghe được ý chính.'
    ],
    quiz: [
      { q: '"감사합니다" nghĩa là gì?', o: ['Xin chào', 'Cảm ơn', 'Tạm biệt'], a: 1, e: '감사합니다 = cảm ơn (trang trọng).' },
      { q: 'Điền vào chỗ trống: 저___ 학생이에요.', o: ['는', '를', '에'], a: 0, e: '저 kết thúc bằng nguyên âm nên dùng tiểu từ chủ đề 는.' },
      { q: 'Phần thi nào chỉ có ở TOPIK II?', o: ['Nghe', 'Đọc', 'Viết'], a: 2, e: 'TOPIK I gồm Nghe và Đọc; TOPIK II có thêm Viết.' }
    ]
  },
  Chinese: {
    name: 'Tiếng Trung', code: 'CN', cert: 'HSK', chip: 'bg-rose-50 text-rose-600', lang: 'zh-Hans',
    intro: 'Từ vựng nhập môn kèm pinyin, 3 mẫu câu cơ bản và cách học chữ Hán hiệu quả.',
    vocab: [
      ['你好 · nǐ hǎo', 'xin chào', '你好，我是安。'],
      ['谢谢 · xièxie', 'cảm ơn', '谢谢老师！'],
      ['老师 · lǎoshī', 'giáo viên', '她是我的老师。'],
      ['学生 · xuésheng', 'học sinh', '我是学生。'],
      ['学习 · xuéxí', 'học tập', '我想学习汉语。']
    ],
    patterns: [
      ['A 是 B', 'A là B', '我是越南人。'],
      ['…吗？', 'Câu hỏi có / không: thêm 吗 cuối câu', '你是老师吗？'],
      ['我想 + V', 'Tôi muốn làm V', '我想学汉语。']
    ],
    tips: [
      'Tiếng phổ thông có 4 thanh điệu và thanh nhẹ. Học từ mới luôn kèm pinyin có dấu thanh.',
      'Học chữ Hán theo bộ thủ giúp đoán nghĩa và nhớ mặt chữ lâu hơn.',
      'Luyện viết chữ đúng thứ tự nét ngay từ đầu để viết nhanh và đẹp về sau.',
      'Trước khi đăng ký thi HSK, nên xem đề mẫu của đúng cấp độ để làm quen dạng câu hỏi.'
    ],
    quiz: [
      { q: '"谢谢" đọc là gì?', o: ['nǐ hǎo', 'xièxie', 'lǎoshī'], a: 1, e: '谢谢 (xièxie) = cảm ơn.' },
      { q: 'Muốn hỏi "Bạn là giáo viên phải không?", câu nào đúng?', o: ['你是老师吗？', '你老师是吗？', '吗你是老师？'], a: 0,
        e: 'Câu hỏi có/không: giữ nguyên câu khẳng định và thêm 吗 ở cuối.' },
      { q: 'Tiếng phổ thông có mấy thanh điệu chính (không tính thanh nhẹ)?', o: ['3', '4', '6'], a: 1, e: 'Có 4 thanh điệu chính và thanh nhẹ.' }
    ]
  },
  Vietnamese: {
    name: 'Tiếng Việt', code: 'VN', cert: 'Khung 6 bậc', chip: 'bg-gold-50 text-amber-700', lang: 'vi',
    intro: 'For foreign learners: everyday phrases, 3 basic patterns and the 6 Vietnamese tones.',
    vocab: [
      ['Xin chào', 'Hello', 'Xin chào, tôi là Anna.'],
      ['Cảm ơn', 'Thank you', 'Cảm ơn bạn nhiều.'],
      ['Bao nhiêu tiền?', 'How much is it?', 'Cái này bao nhiêu tiền?'],
      ['Tôi tên là …', 'My name is …', 'Tôi tên là Minh.'],
      ['Không sao', "It's okay / No problem", 'Không sao đâu.']
    ],
    patterns: [
      ['Tôi muốn + V', 'I want to …', 'Tôi muốn học tiếng Việt.'],
      ['… ở đâu?', 'Where is …?', 'Nhà vệ sinh ở đâu?'],
      ['… có … không?', 'Yes / no question', 'Bạn có khỏe không?']
    ],
    tips: [
      'Vietnamese has 6 tones: ngang, huyền, sắc, hỏi, ngã, nặng. Tone marks change the meaning: ma, má, mà, mả, mã, mạ.',
      'Learn new words together with their tone marks from day one.',
      'The Vietnamese proficiency framework for foreigners has 6 levels (Bậc 1–6).',
      'Practise short daily dialogues: greeting, ordering food, asking for directions.'
    ],
    quiz: [
      { q: 'How do you say "Thank you" in Vietnamese?', o: ['Xin chào', 'Cảm ơn', 'Không sao'], a: 1, e: 'Cảm ơn = Thank you.' },
      { q: 'How many tones does Vietnamese have?', o: ['4', '5', '6'], a: 2, e: '6 tones: ngang, huyền, sắc, hỏi, ngã, nặng.' },
      { q: 'Which sentence asks "Where is the school?"', o: ['Trường học ở đâu?', 'Trường học có không?', 'Tôi muốn trường học.'], a: 0,
        e: '"… ở đâu?" = "Where is …?"' }
    ]
  }
};
