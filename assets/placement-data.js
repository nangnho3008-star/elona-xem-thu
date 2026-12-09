/* =====================================================================
   ELONA CENTRE — DỮ LIỆU CÔNG CỤ KIỂM TRA TRÌNH ĐỘ & GỢI Ý LỘ TRÌNH
   ---------------------------------------------------------------------
   Tệp này CHỈ chứa dữ liệu, có thể sửa trực tiếp mà không cần đụng tới mã xử lý
   (assets/placement.js). Sau khi sửa, mở bai-test.html để kiểm tra.

   1) questionsData  – bộ câu hỏi theo từng chế độ
      Câu trắc nghiệm:  { id, tier, skill, prompt, options:[…4 đáp án…], answer:<vị trí đáp án đúng, đếm từ 0> }
        · tier   : 1, 2, 3 – nhóm năng lực (xem mảng `tiers` của từng bài)
        · pinyin : (tuỳ chọn, Tiếng Trung) phiên âm cho câu hỏi; đáp án có thể ghi { text, pinyin }
        · note   : (tuỳ chọn) giải thích ngắn, hiện khi người học xem lại đáp án
      Câu khảo sát:     { id, prompt, hint?, options:[{ value, label }] }

   2) resultRules    – quy tắc phân loại & nội dung gợi ý lộ trình
      Bài test: duyệt mảng `levels` từ trên xuống, mức đầu tiên thoả `when` được chọn.
        when: { minScore, minTier: { <tier>: <số câu đúng tối thiểu> } }   ({} = luôn đúng)
      Khảo sát: duyệt mảng `survey` từ trên xuống, nhóm đầu tiên khớp mọi điều kiện được chọn.
        when: { <id câu hỏi>: [<giá trị chấp nhận>, …] }                    ({} = luôn đúng)

   3) placementConfig – cấu hình chung (địa chỉ nhận form, tên chương trình…)

   NGUYÊN TẮC NỘI DUNG: kết quả chỉ mang tính tham chiếu; không đưa số liệu giả định,
   không cam kết điểm số, cấp độ chứng chỉ hay kết quả xét duyệt visa.
   Bộ câu hỏi dưới đây là BỘ MẪU CHUẨN để vận hành ngay — đội học thuật Elona thay dần.
   ===================================================================== */

/* ---------------------------------------------------------------- Tên chương trình
   PHẢI trùng với các lựa chọn trong ô "Chương trình quan tâm" của form (bảng chuẩn website). */
const PROGRAM = {
  en: 'Tiếng Anh', kr: 'Tiếng Hàn', cn: 'Tiếng Trung', vn: 'Tiếng Việt',
  tsc: 'THPT Canada – TSC High School (OSSD)',
  visa: 'Tư vấn & Làm hồ sơ Visa Du học',
  general: 'Tư vấn tổng hợp'
};

const placementConfig = {
  // Địa chỉ nhận dữ liệu form (POST JSON). Để trống = chế độ mô phỏng, chưa gửi đi đâu.
  // [CẦN XÁC NHẬN] Elona cung cấp endpoint (Google Apps Script / CRM / email service…).
  storageKey: 'elona-placement-v1',      // lưu tạm bài đang làm dở trong phiên trình duyệt
  disclaimer: 'Kết quả mang tính tham chiếu ban đầu, dựa trên phần ngữ pháp – từ vựng – đọc hiểu của bài test trực tuyến. Trình độ chính thức (gồm cả nghe và nói) được xác định trong buổi đánh giá đầu vào cùng giảng viên Elona.'
};

/* =====================================================================
   1. BỘ CÂU HỎI
   ===================================================================== */
const questionsData = {

  /* ------------------------------------------------------------ TIẾNG ANH */
  en: {
    type: 'test', code: 'EN', name: 'Tiếng Anh', title: 'Bài test Tiếng Anh',
    lang: 'en', accent: 'brand', page: 'tieng-anh.html',
    blurb: 'Từ nền tảng, giao tiếp đến tiếng Anh học thuật định hướng IELTS.',
    chips: ['Nền tảng', 'Giao tiếp', 'Học thuật / IELTS'],
    minutes: '6–8',
    tiers: ['Nền tảng', 'Giao tiếp', 'Học thuật – IELTS'],
    questions: [
      { id: 'en-01', tier: 1, skill: 'Ngữ pháp', prompt: 'She ___ to the language centre every Tuesday and Thursday.',
        options: ['go', 'goes', 'going', 'gone'], answer: 1, note: 'Chủ ngữ ngôi thứ ba số ít + thói quen → "goes".' },
      { id: 'en-02', tier: 1, skill: 'Ngữ pháp', prompt: 'There ___ two new students in our class this week.',
        options: ['is', 'be', 'are', 'am'], answer: 2, note: '"two new students" là danh từ số nhiều → "are".' },
      { id: 'en-03', tier: 1, skill: 'Giới từ', prompt: 'The new term will start ___ Monday morning.',
        options: ['on', 'in', 'at', 'by'], answer: 0, note: 'Dùng "on" với thứ trong tuần.' },
      { id: 'en-04', tier: 1, skill: 'Thì', prompt: 'I have lived in Hanoi ___ 2021.',
        options: ['for', 'from', 'during', 'since'], answer: 3, note: '"since" + mốc thời gian, dùng với thì hiện tại hoàn thành.' },

      { id: 'en-05', tier: 2, skill: 'Hội thoại', prompt: 'A: "Would you like to join our speaking club on Saturday?"\nB: "___ What time does it start?"',
        options: ['Yes, I do.', 'I\'d love to.', 'You\'re welcome.', 'No, I wouldn\'t like.'], answer: 1, note: 'Nhận lời mời một cách tự nhiên: "I\'d love to."' },
      { id: 'en-06', tier: 2, skill: 'Giao tiếp lịch sự', prompt: 'You want to move your class to Friday. Which sentence is the most polite?',
        options: ['Change my class to Friday.', 'You need to move my class to Friday.', 'Would it be possible to move my class to Friday?', 'I must have my class on Friday.'], answer: 2, note: '"Would it be possible…?" là cách đề nghị lịch sự.' },
      { id: 'en-07', tier: 2, skill: 'Câu điều kiện', prompt: 'If our schedule ___ earlier, we would join the morning review session.',
        options: ['started', 'starts', 'had started', 'will start'], answer: 0, note: 'Câu điều kiện loại 2: If + quá khứ đơn, would + V.' },
      { id: 'en-08', tier: 2, skill: 'Mệnh đề quan hệ', prompt: 'The course is designed for learners ___ want to build strong speaking habits.',
        options: ['which', 'whom', 'whose', 'who'], answer: 3, note: 'Thay cho người, làm chủ ngữ → "who".' },

      { id: 'en-09', tier: 3, skill: 'Từ vựng học thuật', prompt: 'The number of online learners rose ___ between 2020 and 2022, before levelling off.',
        options: ['significant', 'significantly', 'significance', 'signify'], answer: 1, note: 'Bổ nghĩa cho động từ "rose" → trạng từ "significantly" (dạng mô tả biểu đồ IELTS Writing Task 1).' },
      { id: 'en-10', tier: 3, skill: 'Liên kết ý', prompt: '___ the curriculum is structured in stages, beginners can progress steadily without feeling rushed.',
        options: ['Although', 'Despite', 'Because', 'Unless'], answer: 2, note: 'Mệnh đề chỉ nguyên nhân → "Because".' },
      { id: 'en-11', tier: 3, skill: 'Diễn đạt tương đương', prompt: 'Which sentence is closest in meaning to: "Applicants are required to submit their transcripts before the deadline."?',
        options: ['Applicants may submit their transcripts after the deadline.', 'Submitting transcripts is optional for applicants.', 'The deadline for transcripts has been extended.', 'Transcripts must be submitted by applicants before the deadline.'], answer: 3, note: '"are required to" = "must"; câu bị động giữ nguyên nghĩa.' },
      { id: 'en-12', tier: 3, skill: 'Đọc hiểu', prompt: 'Read: "Short daily practice with timely error correction is often more effective than cramming once a week." The statement mainly emphasizes:',
        options: ['taking exams as early as possible', 'consistent practice with regular feedback', 'studying only before important tests', 'avoiding corrections to save time'], answer: 1, note: 'Ý chính: luyện tập đều đặn + sửa lỗi kịp thời.' }
    ]
  },

  /* ------------------------------------------------------------ TIẾNG HÀN */
  kr: {
    type: 'test', code: 'KR', name: 'Tiếng Hàn', title: 'Bài test Tiếng Hàn',
    lang: 'ko', accent: 'teal', page: 'tieng-han.html',
    blurb: 'Từ sơ cấp đến trung cấp, định hướng theo các cấp TOPIK.',
    chips: ['Sơ cấp', 'Sơ – Trung cấp', 'Trung cấp / TOPIK'],
    minutes: '6–8',
    tiers: ['Sơ cấp (TOPIK I)', 'Sơ – Trung cấp', 'Trung cấp (TOPIK II)'],
    questions: [
      { id: 'kr-01', tier: 1, skill: 'Đuôi câu', prompt: '저는 요즘 매일 아침 한국어를 ___.',
        options: ['공부할까요', '공부해요', '공부하세요', '공부했어요'], answer: 1, note: '"요즘 매일 아침" (dạo này mỗi sáng) → thói quen hiện tại: 공부해요.' },
      { id: 'kr-02', tier: 1, skill: 'Tiểu từ', prompt: '도서관___ 책을 읽어요.',
        options: ['이', '을', '에서', '로서'], answer: 2, note: 'Nơi diễn ra hành động → 에서.' },
      { id: 'kr-03', tier: 1, skill: 'Kính ngữ', prompt: '선생님께 질문할 때 가장 알맞은 문장은?',
        options: ['선생님, 내일 수업이 있어?', '선생님, 내일 수업이 있니?', '선생님, 내일 수업이 있냐?', '선생님, 내일 수업이 있어요?'], answer: 3, note: 'Với giáo viên dùng đuôi lịch sự -어요.' },
      { id: 'kr-04', tier: 1, skill: 'Từ chỉ đơn vị', prompt: '사과가 다섯 ___ 있어요.',
        options: ['개', '명', '권', '장'], answer: 0, note: 'Đếm đồ vật thông thường → 개.' },

      { id: 'kr-05', tier: 2, skill: 'Ngữ pháp liên kết', prompt: '비가 오기 ___ 우산을 챙겼어요.',
        options: ['후에', '전에', '동안', '대신'], answer: 1, note: '-기 전에: trước khi (trời mưa).' },
      { id: 'kr-06', tier: 2, skill: 'Nối câu', prompt: '두 문장을 자연스럽게 연결한 것은? (한국어를 배워요. + 한국 문화를 이해해요.)',
        options: ['한국어를 배우지만 한국 문화를 이해해요.', '한국어를 배우거나 한국 문화를 이해해요.', '한국어를 배우면서 한국 문화도 이해해요.', '한국어를 배우니까 한국 문화를 몰라요.'], answer: 2, note: '-(으)면서: hai việc diễn ra song song.' },
      { id: 'kr-07', tier: 2, skill: 'Tính từ', prompt: '어제 본 상담 자료가 생각보다 ___.',
        options: ['자세했어요', '자세히 했어요', '자세하기 했어요', '자세함이에요'], answer: 0, note: 'Vị ngữ tính từ chia quá khứ: 자세했어요.' },
      { id: 'kr-08', tier: 2, skill: 'Rủ rê / đề nghị', prompt: '주말에 시간이 있으면 같이 영화를 ___?',
        options: ['봤어요', '보세요', '보겠어요', '볼까요'], answer: 3, note: '-(으)ㄹ까요?: rủ cùng làm.' },

      { id: 'kr-09', tier: 3, skill: 'Danh từ hoá', prompt: '시험 준비를 잘하려면 계획을 세우는 ___ 중요해요.',
        options: ['줄이', '것이', '척이', '리가'], answer: 1, note: '-는 것: danh từ hoá động từ.' },
      { id: 'kr-10', tier: 3, skill: 'Từ nối', prompt: '기초 발음과 문법을 탄탄히 다져야 합니다. ___ 중급에서도 실수가 줄어듭니다.',
        options: ['하지만', '반면에', '그래야', '설령'], answer: 2, note: '그래야: "có như vậy thì…" – điều kiện cần.' },
      { id: 'kr-11', tier: 3, skill: 'Nguyên nhân', prompt: '길이 많이 막히는 ___ 수업에 늦었어요.',
        options: ['바람에', '덕분에', '김에', '대신에'], answer: 0, note: '-는 바람에: nguyên nhân dẫn tới kết quả không mong muốn.' },
      { id: 'kr-12', tier: 3, skill: 'Đọc hiểu', prompt: '다음 글의 중심 내용으로 알맞은 것은?\n"학습 목표를 단계별로 나누고 틀린 부분을 바로 정리하면 실력이 꾸준히 늘 수 있습니다."',
        options: ['복습 없이 새 진도만 빨리 나가는 것이 좋다.', '단계별 목표와 오답 정리가 꾸준한 실력 향상에 도움이 된다.', '시험 직전에만 공부해도 충분하다.', '틀린 문제는 다시 볼 필요가 없다.'], answer: 1, note: 'Ý chính: chia mục tiêu theo giai đoạn + tổng hợp lỗi sai.' }
    ]
  },

  /* ------------------------------------------------------------ TIẾNG TRUNG
     Câu sơ cấp (tier 1) có Pinyin cho cả câu hỏi và đáp án. */
  cn: {
    type: 'test', code: 'CN', name: 'Tiếng Trung', title: 'Bài test Tiếng Trung',
    lang: 'zh-Hans', accent: 'rose', page: 'tieng-trung.html',
    blurb: 'Từ cơ bản đến trung cấp theo HSK; câu sơ cấp có chữ Hán giản thể kèm Pinyin.',
    chips: ['Cơ bản – HSK 1–2', 'HSK 3', 'HSK 4'],
    minutes: '6–8',
    tiers: ['Cơ bản (HSK 1–2)', 'Sơ – Trung cấp (HSK 3)', 'Trung cấp (HSK 4)'],
    questions: [
      { id: 'cn-01', tier: 1, skill: 'Từ vựng', prompt: '我每天早上去学校___汉语。', pinyin: 'Wǒ měitiān zǎoshang qù xuéxiào ___ Hànyǔ.',
        options: [{ text: '工作', pinyin: 'gōngzuò' }, { text: '休息', pinyin: 'xiūxi' }, { text: '学习', pinyin: 'xuéxí' }, { text: '运动', pinyin: 'yùndòng' }], answer: 2, note: '学习 (học) + 汉语 (tiếng Hán).' },
      { id: 'cn-02', tier: 1, skill: 'Lượng từ', prompt: '桌子上有一___书。', pinyin: 'Zhuōzi shang yǒu yì ___ shū.',
        options: [{ text: '本', pinyin: 'běn' }, { text: '张', pinyin: 'zhāng' }, { text: '把', pinyin: 'bǎ' }, { text: '件', pinyin: 'jiàn' }], answer: 0, note: 'Lượng từ của sách: 本.' },
      { id: 'cn-03', tier: 1, skill: 'Phủ định', prompt: '我___中国人，我是越南人。', pinyin: 'Wǒ ___ Zhōngguó rén, wǒ shì Yuènán rén.',
        options: [{ text: '没有', pinyin: 'méiyǒu' }, { text: '不是', pinyin: 'bú shì' }, { text: '不有', pinyin: 'bù yǒu' }, { text: '没是', pinyin: 'méi shì' }], answer: 1, note: 'Phủ định của 是 là 不是.' },
      { id: 'cn-04', tier: 1, skill: 'Hỏi giá', prompt: '苹果多少钱一斤？——五___钱。', pinyin: 'Píngguǒ duōshao qián yì jīn? — Wǔ ___ qián.',
        options: [{ text: '个', pinyin: 'gè' }, { text: '本', pinyin: 'běn' }, { text: '次', pinyin: 'cì' }, { text: '块', pinyin: 'kuài' }], answer: 3, note: 'Đơn vị tiền khẩu ngữ: 块.' },

      { id: 'cn-05', tier: 2, skill: 'Liên từ', prompt: '这个语法点虽然有点难，___多练习就能掌握。',
        options: ['但是', '因为', '所以', '如果'], answer: 0, note: 'Cặp 虽然……但是…… (tuy… nhưng…).' },
      { id: 'cn-06', tier: 2, skill: 'Liên từ tăng tiến', prompt: '我不但喜欢听中文歌，___每天练习口语。',
        options: ['但是', '而且', '所以', '因为'], answer: 1, note: 'Cặp 不但……而且…… (không những… mà còn…).' },
      { id: 'cn-07', tier: 2, skill: 'Câu chữ 把', prompt: '我已经把今天的作业___完了。',
        options: ['做着', '在做', '做', '做过'], answer: 2, note: '把 + tân ngữ + động từ + bổ ngữ kết quả: 把作业做完了.' },
      { id: 'cn-08', tier: 2, skill: 'Bổ ngữ trình độ', prompt: '他汉语说得___流利。',
        options: ['地', '的', '了', '很'], answer: 3, note: 'Động từ + 得 + 很 + tính từ.' },

      { id: 'cn-09', tier: 3, skill: 'Từ gần nghĩa', prompt: '下面哪个词和“认真”的意思最接近？',
        options: ['容易', '仔细', '突然', '简单'], answer: 1, note: '认真 ≈ 仔细 (cẩn thận, chăm chú).' },
      { id: 'cn-10', tier: 3, skill: 'Từ nối', prompt: '刚开始要打好拼音和声调的基础，___到了中级阶段，发音就不容易出错。',
        options: ['否则', '反而', '毕竟', '这样'], answer: 3, note: '这样: "như vậy thì…" – nối hệ quả.' },
      { id: 'cn-11', tier: 3, skill: 'Từ vựng', prompt: '由于天气原因，原定的户外活动被___了。',
        options: ['取消', '取得', '消失', '消费'], answer: 0, note: '取消 (huỷ bỏ) đi với hoạt động/sự kiện.' },
      { id: 'cn-12', tier: 3, skill: 'Đọc hiểu', prompt: '阅读后选择正确答案：“把学习目标分成小阶段，及时整理错题，学习效果会更稳定。”这段话主要说明：',
        options: ['不复习也能很快掌握新内容', '只在考试前学习就够了', '分阶段定目标并及时整理错题有助于稳步提高', '错题不需要整理'], answer: 2, note: 'Ý chính: chia mục tiêu theo giai đoạn + tổng hợp lỗi sai.' }
    ]
  },

  /* ------------------------------------------------------------ TIẾNG VIỆT (cho người nước ngoài) – chế độ phụ */
  vn: {
    type: 'test', code: 'VN', name: 'Tiếng Việt', title: 'Bài test Tiếng Việt (cho người nước ngoài)',
    lang: 'vi', accent: 'gold', page: 'tieng-viet.html', secondary: true,
    blurb: 'Dành cho người nước ngoài học tiếng Việt.',
    chips: ['Nền tảng', 'Trung cấp', 'Nâng cao'],
    minutes: '5–7',
    tiers: ['Nền tảng', 'Trung cấp', 'Nâng cao'],
    questions: [
      { id: 'vn-01', tier: 1, skill: 'Từ vựng', prompt: 'Mỗi buổi sáng, bạn ấy đều đến lớp đúng giờ để ___ tiếng Việt.',
        options: ['luyện tập', 'vận chuyển', 'giải trí', 'thanh toán'], answer: 0 },
      { id: 'vn-02', tier: 1, skill: 'Giao tiếp lịch sự', prompt: 'Cách hỏi nào lịch sự và tự nhiên nhất?',
        options: ['Thầy ơi, ngày mai lớp mấy giờ bắt đầu vậy?', 'Thầy ơi, ngày mai mấy giờ học đấy?', 'Thầy ơi, cho em hỏi ngày mai lớp mình bắt đầu lúc mấy giờ ạ?', 'Thầy ơi, ngày mai bắt đầu giờ nào thế?'], answer: 2, note: '"cho em hỏi… ạ" thể hiện sự lễ phép.' },
      { id: 'vn-03', tier: 1, skill: 'Chính tả – thanh điệu', prompt: 'Trời mưa to nên chúng tôi quyết định ___ buổi trao đổi sang chiều mai.',
        options: ['rời', 'đời', 'lời', 'dời'], answer: 3, note: '"dời" = chuyển sang thời điểm khác.' },
      { id: 'vn-04', tier: 1, skill: 'Từ gần nghĩa', prompt: 'Từ nào gần nghĩa nhất với "chính xác"?',
        options: ['Mơ hồ', 'Đúng đắn', 'Ngẫu nhiên', 'Tạm thời'], answer: 1 },
      { id: 'vn-05', tier: 2, skill: 'Liên từ', prompt: '___ trời nắng nóng, học viên vẫn tham gia buổi ôn tập đầy đủ.',
        options: ['Vì', 'Tuy', 'Nếu', 'Để'], answer: 1, note: '"Tuy… vẫn…" diễn tả sự tương phản.' },
      { id: 'vn-06', tier: 2, skill: 'Nối câu', prompt: 'Ghép hai ý thành câu mạch lạc: (Học từ vựng theo ngữ cảnh) + (Ghi chép lại lỗi sai thường gặp)',
        options: ['Tuy học từ vựng theo ngữ cảnh, nhưng ghi chép lại lỗi sai thường gặp sẽ giúp nhớ lâu hơn.', 'Thay vì học từ vựng theo ngữ cảnh, lại ghi chép lại lỗi sai thường gặp sẽ giúp nhớ lâu hơn.', 'Dù học từ vựng theo ngữ cảnh, vẫn ghi chép lại lỗi sai thường gặp sẽ giúp nhớ lâu hơn.', 'Vừa học từ vựng theo ngữ cảnh, vừa ghi chép lại lỗi sai thường gặp sẽ giúp nhớ lâu hơn.'], answer: 3 },
      { id: 'vn-07', tier: 2, skill: 'Từ loại', prompt: 'Bản kế hoạch học tập này được trình bày rất ___.',
        options: ['rõ ràng hóa', 'rõ ràng tính', 'rõ ràng', 'sự rõ ràng'], answer: 2 },
      { id: 'vn-08', tier: 3, skill: 'Từ nối', prompt: 'Bạn cần đọc kỹ đề bài ___ bắt đầu làm bài viết.',
        options: ['trước khi', 'mặc dù', 'do đó', 'trái lại'], answer: 0 },
      { id: 'vn-09', tier: 3, skill: 'Liên kết đoạn', prompt: 'Nắm vững phát âm và thanh điệu ngay từ đầu giúp người học giao tiếp tự tin hơn; ___, việc luyện nghe nói thường xuyên cũng rất cần thiết.',
        options: ['ngược lại', 'thay vào đó', 'tuy nhiên', 'rốt cuộc'], answer: 2 },
      { id: 'vn-10', tier: 3, skill: 'Đọc hiểu', prompt: 'Đọc và chọn ý đúng nhất: "Chia nhỏ mục tiêu theo từng tuần và sửa lỗi kịp thời giúp người học duy trì nhịp độ ổn định mà không bị quá tải."',
        options: ['Học dồn vào cuối tháng luôn hiệu quả hơn học theo tuần.', 'Chia mục tiêu theo tuần và sửa lỗi sớm giúp giữ nhịp học đều đặn.', 'Người học không cần kiểm tra lại lỗi diễn đạt sau khi nói hoặc viết.', 'Mục tiêu càng lớn, càng mơ hồ thì càng dễ hoàn thành.'], answer: 1 }
    ]
  },

  /* ------------------------------------------------------------ KHẢO SÁT ĐỊNH HƯỚNG DU HỌC & TSC HIGH SCHOOL */
  survey: {
    type: 'survey', code: 'CA · VISA', name: 'Khảo sát định hướng', title: 'Khảo sát Định hướng Du học & TSC High School',
    lang: 'vi', accent: 'navy',
    blurb: 'Dành cho học sinh và phụ huynh: xác định hướng phù hợp giữa THPT Canada (OSSD) và du học Canada, Hàn Quốc, Trung Quốc/Đài Loan hoặc quốc tế.',
    chips: ['Độ tuổi / lớp', 'Mục tiêu ngoại ngữ', 'OSSD hay du học'],
    minutes: '3',
    questions: [
      { id: 'role', prompt: 'Ai đang trả lời khảo sát này?',
        options: [{ value: 'student', label: 'Học sinh / người học' }, { value: 'parent', label: 'Phụ huynh' }, { value: 'both', label: 'Học sinh và phụ huynh cùng trả lời' }] },
      { id: 'grade', prompt: 'Độ tuổi hoặc khối lớp hiện tại của người học?',
        options: [{ value: 'g6_8', label: 'THCS (lớp 6–8)' }, { value: 'g9_10', label: 'Lớp 9–10' }, { value: 'g11_12', label: 'Lớp 11–12' },
                  { value: 'grad', label: 'Đã tốt nghiệp THPT' }, { value: 'adult', label: 'Sinh viên hoặc người đi làm' }] },
      { id: 'goal', prompt: 'Mục tiêu học tập chính trong 1–3 năm tới?',
        options: [{ value: 'ossd', label: 'Bằng THPT Canada (OSSD) qua chương trình TSC High School' },
                  { value: 'canada', label: 'Du học cao đẳng / đại học tại Canada' },
                  { value: 'korea', label: 'Du học Hàn Quốc' },
                  { value: 'china', label: 'Du học Trung Quốc / Đài Loan' },
                  { value: 'intl', label: 'Du học thị trường quốc tế khác' },
                  { value: 'undecided', label: 'Chưa xác định, cần được tư vấn' }] },
      { id: 'targetLang', prompt: 'Ngoại ngữ chính người học cần cho mục tiêu đó?',
        options: [{ value: 'en', label: 'Tiếng Anh' }, { value: 'kr', label: 'Tiếng Hàn' }, { value: 'cn', label: 'Tiếng Trung' }, { value: 'unsure', label: 'Chưa rõ' }] },
      { id: 'langLevel', prompt: 'Trình độ hiện tại ở ngoại ngữ đó (tự đánh giá)?', hint: 'Có thể làm bài test ngôn ngữ để có mức tham chiếu rõ hơn.',
        options: [{ value: 'new', label: 'Mới bắt đầu' }, { value: 'basic', label: 'Giao tiếp cơ bản' },
                  { value: 'mid', label: 'Trung cấp – đọc hiểu, viết đoạn khá tốt' }, { value: 'cert', label: 'Đã có chứng chỉ (IELTS / TOPIK / HSK…)' }] },
      { id: 'timeline', prompt: 'Dự kiến bắt đầu học hoặc nộp hồ sơ khi nào?',
        options: [{ value: 'm3', label: 'Trong 3 tháng tới' }, { value: 'm6', label: 'Trong 3–6 tháng' }, { value: 'm12', label: 'Trong 6–12 tháng' }, { value: 'later', label: 'Sau 12 tháng / đang tìm hiểu sớm' }] },
      { id: 'docs', prompt: 'Hồ sơ học tập (học bạ, bảng điểm, bằng cấp) hiện đã sẵn sàng chưa?',
        options: [{ value: 'ready', label: 'Đã có đủ bản gốc' }, { value: 'partial', label: 'Có một phần, cần bổ sung' }, { value: 'none', label: 'Chưa chuẩn bị' }] },
      { id: 'priority', prompt: 'Điều gia đình quan tâm nhất lúc này?',
        options: [{ value: 'plan', label: 'Lộ trình rõ ràng và theo sát tiến độ' }, { value: 'cost', label: 'Quy trình và chi phí minh bạch' },
                  { value: 'link', label: 'Liên kết giữa học tập, ngoại ngữ và hồ sơ' }, { value: 'time', label: 'Kịp mốc thời gian dự kiến' }] }
    ]
  }
};

/* =====================================================================
   2. QUY TẮC KẾT QUẢ & GỢI Ý LỘ TRÌNH
   ===================================================================== */
// Lộ trình 3 chặng dùng chung cho các phân ban ngôn ngữ (khớp trang phân ban)
const STAGE = {
  s1: 'Chặng 01 – Nền tảng & Giao tiếp cơ bản',
  s2: 'Chặng 02 – Ứng dụng & Mở rộng kỹ năng',
  s3: 'Chặng 03 – Chuyên sâu & Chuẩn hóa đầu ra'
};
const ENTRY = { title: 'Đánh giá đầu vào cùng giảng viên', text: 'Xác nhận trình độ đủ 4 kỹ năng (gồm nghe – nói) để chốt chặng bắt đầu.' };

const resultRules = {
  // Nhận xét theo từng nhóm năng lực (tỷ lệ câu đúng trong nhóm)
  tierFeedback: [
    { min: 0.75, label: 'Vững', tone: 'good', text: 'Nắm tốt phần này.' },
    { min: 0.5, label: 'Khá', tone: 'mid', text: 'Có nền, cần củng cố thêm.' },
    { min: 0, label: 'Cần bổ sung', tone: 'low', text: 'Nên ưu tiên ôn lại phần này.' }
  ],

  levels: {
    en: [
      { id: 'en-3', when: { minScore: 9, minTier: { 3: 3 } }, title: 'Khá – Sẵn sàng luyện thi chứng chỉ', ref: 'Định hướng tương đương CEFR B1+ trở lên',
        summary: 'Nền tảng ngữ pháp và đọc hiểu khá tốt, xử lý được câu học thuật và diễn đạt tương đương. Phù hợp lộ trình chuyên sâu, rèn độ chính xác học thuật và mục tiêu chứng chỉ như IELTS.',
        path: [ENTRY, { title: STAGE.s3, text: 'Luyện đề IELTS theo từng kỹ năng; chữa Writing – Speaking chi tiết theo tiêu chí chấm.', current: true },
               { title: 'Đặt mục tiêu chứng chỉ & thời điểm thi', text: 'Thống nhất mục tiêu dựa trên kết quả các bài kiểm tra trong quá trình học.' }],
        program: PROGRAM.en },
      { id: 'en-2', when: { minScore: 5, minTier: { 1: 2 } }, title: 'Trung cấp', ref: 'Định hướng tương đương CEFR A2–B1',
        summary: 'Đã có vốn từ và ngữ pháp nền, giao tiếp được trong tình huống quen thuộc. Phù hợp chặng củng cố đọc – viết, diễn đạt ý kiến rõ ràng trước khi chuyển sang tiếng Anh học thuật.',
        path: [ENTRY, { title: STAGE.s2, text: 'Đọc hiểu bài báo ngắn, viết đoạn/email mạch lạc, phản xạ tình huống học tập – công việc.', current: true },
               { title: STAGE.s3, text: 'Chuyển sang luyện IELTS hoặc tiếng Anh học thuật sau bài kiểm tra cuối chặng.' }],
        program: PROGRAM.en },
      { id: 'en-1', when: {}, title: 'Mới bắt đầu / Sơ cấp', ref: 'Định hướng tương đương CEFR A1',
        summary: 'Phù hợp bắt đầu từ phát âm, cấu trúc câu nền tảng, từ vựng cốt lõi và phản xạ giao tiếp đơn giản để xây gốc vững.',
        path: [ENTRY, { title: STAGE.s1, text: 'Phát âm chuẩn IPA, từ vựng theo chủ đề quen thuộc, nghe – nói phản xạ cơ bản.', current: true },
               { title: STAGE.s2, text: 'Mở rộng đọc – viết và giao tiếp trong học tập, công việc.' }],
        program: PROGRAM.en }
    ],
    kr: [
      { id: 'kr-3', when: { minScore: 9, minTier: { 3: 3 } }, title: 'Trung cấp – Luyện thi TOPIK II', ref: 'Định hướng tương đương TOPIK II cấp 3–4',
        summary: 'Nắm tốt ngữ pháp liên kết và đọc hiểu văn bản. Phù hợp lộ trình luyện kỹ năng chuyên sâu, đọc – viết nâng cao và mục tiêu chứng chỉ TOPIK II.',
        path: [ENTRY, { title: STAGE.s3, text: 'Luyện đề TOPIK II theo từng phần; chữa bài viết 쓰기 chi tiết.', current: true },
               { title: 'Đặt mục tiêu cấp TOPIK & kỳ thi phù hợp', text: 'Thống nhất mục tiêu dựa trên kết quả kiểm tra trong quá trình học.' }],
        program: PROGRAM.kr },
      { id: 'kr-2', when: { minScore: 5, minTier: { 1: 2 } }, title: 'Sơ – Trung cấp', ref: 'Định hướng tương đương TOPIK I cấp 2 – TOPIK II cấp 3',
        summary: 'Đã nắm mẫu câu liên kết và tình huống giao tiếp cơ bản. Phù hợp phát triển vốn từ theo chủ đề, đọc hiểu và viết đoạn ngắn.',
        path: [ENTRY, { title: STAGE.s2, text: 'Ngữ pháp liên kết, đọc hiểu theo chủ đề, viết đoạn ngắn và giao tiếp tình huống.', current: true },
               { title: STAGE.s3, text: 'Chuyển sang luyện TOPIK II sau bài kiểm tra cuối chặng.' }],
        program: PROGRAM.kr },
      { id: 'kr-1', when: {}, title: 'Mới bắt đầu / Sơ cấp', ref: 'Định hướng tương đương TOPIK I cấp 1',
        summary: 'Phù hợp làm quen bảng chữ Hangul, phát âm, tiểu từ, đuôi câu lịch sự và từ vựng sinh hoạt cơ bản.',
        path: [ENTRY, { title: STAGE.s1, text: 'Hangul, phát âm, tiểu từ và đuôi câu lịch sự, giao tiếp hằng ngày.', current: true },
               { title: STAGE.s2, text: 'Mở rộng ngữ pháp liên kết, đọc – viết đoạn ngắn.' }],
        program: PROGRAM.kr }
    ],
    cn: [
      { id: 'cn-3', when: { minScore: 9, minTier: { 3: 3 } }, title: 'Trung cấp – Luyện thi HSK 4+', ref: 'Định hướng tương đương HSK 4 trở lên',
        summary: 'Từ vựng, cấu trúc liên kết và đọc hiểu khá tốt. Phù hợp lộ trình nâng cao, luyện đọc – viết chuyên sâu và mục tiêu chứng chỉ HSK / HSKK.',
        path: [ENTRY, { title: STAGE.s3, text: 'Luyện đề HSK theo từng phần, luyện viết và HSKK (khẩu ngữ).', current: true },
               { title: 'Đặt mục tiêu cấp HSK & kỳ thi phù hợp', text: 'Thống nhất mục tiêu dựa trên kết quả kiểm tra trong quá trình học.' }],
        program: PROGRAM.cn },
      { id: 'cn-2', when: { minScore: 5, minTier: { 1: 2 } }, title: 'Sơ – Trung cấp', ref: 'Định hướng tương đương HSK 3',
        summary: 'Đã nắm các mẫu câu liên kết và tình huống quen thuộc. Phù hợp mở rộng từ vựng theo chủ đề, đọc hiểu không cần Pinyin và diễn đạt mạch lạc hơn.',
        path: [ENTRY, { title: STAGE.s2, text: 'Câu chữ 把, bổ ngữ, liên từ; đọc hiểu đoạn văn và viết câu hoàn chỉnh.', current: true },
               { title: STAGE.s3, text: 'Chuyển sang luyện HSK 4 sau bài kiểm tra cuối chặng.' }],
        program: PROGRAM.cn },
      { id: 'cn-1', when: {}, title: 'Mới bắt đầu / Sơ cấp', ref: 'Định hướng tương đương HSK 1–2',
        summary: 'Phù hợp làm quen Pinyin, thanh điệu, chữ Hán cơ bản, lượng từ và mẫu câu giao tiếp hằng ngày.',
        path: [ENTRY, { title: STAGE.s1, text: 'Pinyin – thanh điệu, chữ Hán thông dụng, mẫu câu giao tiếp cơ bản.', current: true },
               { title: STAGE.s2, text: 'Mở rộng ngữ pháp, giảm dần phụ thuộc Pinyin khi đọc.' }],
        program: PROGRAM.cn }
    ],
    vn: [
      { id: 'vn-3', when: { minScore: 8, minTier: { 3: 2 } }, title: 'Trung cấp – Nâng cao', ref: '',
        summary: 'Đọc hiểu, phân biệt sắc thái từ ngữ và liên kết ý khá tốt. Phù hợp lộ trình diễn đạt chuyên sâu, trình bày luận điểm và giao tiếp học thuật/công việc.',
        path: [ENTRY, { title: STAGE.s3, text: 'Diễn đạt chuyên sâu, viết – thuyết trình theo chủ đề học thuật hoặc công việc.', current: true },
               { title: 'Mục tiêu sử dụng tiếng Việt cụ thể', text: 'Học tập, làm việc hoặc giao tiếp chuyên ngành – thống nhất trong buổi tư vấn.' }],
        program: PROGRAM.vn },
      { id: 'vn-2', when: { minScore: 4, minTier: { 1: 2 } }, title: 'Trung cấp cơ bản', ref: '',
        summary: 'Đã nắm cách diễn đạt phổ biến và liên kết câu. Phù hợp phát triển vốn từ theo chủ đề, đọc hiểu văn bản và giao tiếp tự nhiên hơn.',
        path: [ENTRY, { title: STAGE.s2, text: 'Từ vựng theo chủ đề, liên kết câu, đọc hiểu văn bản thông dụng.', current: true },
               { title: STAGE.s3, text: 'Chuyển sang diễn đạt chuyên sâu sau bài kiểm tra cuối chặng.' }],
        program: PROGRAM.vn },
      { id: 'vn-1', when: {}, title: 'Mới bắt đầu / Nền tảng', ref: '',
        summary: 'Phù hợp làm quen ngữ âm, 6 thanh điệu, vốn từ đời sống thường nhật và mẫu câu giao tiếp đơn giản.',
        path: [ENTRY, { title: STAGE.s1, text: 'Phát âm – thanh điệu, từ vựng đời sống, giao tiếp hằng ngày.', current: true },
               { title: STAGE.s2, text: 'Mở rộng vốn từ và đọc hiểu văn bản ngắn.' }],
        program: PROGRAM.vn }
    ]
  },

  /* Khảo sát: nhóm lộ trình (duyệt từ trên xuống, nhóm đầu tiên khớp được chọn) */
  survey: [
    { id: 'tsc-lang-first',
      when: { grade: ['g6_8', 'g9_10', 'g11_12'], goal: ['ossd', 'canada'], langLevel: ['new', 'basic'] },
      tag: 'THPT Canada • Củng cố ngoại ngữ trước',
      title: 'Củng cố tiếng Anh trước khi vào tín chỉ TSC High School',
      summary: 'Các môn của chương trình THPT Canada – TSC High School được giảng dạy và đánh giá bằng tiếng Anh. Với mức tiếng Anh hiện tại, hướng phù hợp là củng cố tiếng Anh học thuật và kỹ năng tự học trực tuyến trước, sau đó bắt đầu tích lũy tín chỉ khi đã sẵn sàng.',
      path: [
        { title: 'Đánh giá tiếng Anh & kết quả học tập hiện tại', text: 'Làm bài test tiếng Anh và buổi đánh giá đầu vào để xác định mức xuất phát.', current: true },
        { title: 'Củng cố tiếng Anh học thuật tại Elona', text: 'Phân ban Tiếng Anh – chặng phù hợp kết quả đánh giá, làm quen cách học và làm bài theo chương trình Canada.' },
        { title: 'Bắt đầu tích lũy tín chỉ TSC High School', text: 'Lập kế hoạch môn học cùng gia đình khi đã đáp ứng yêu cầu đầu vào của chương trình.' },
        { title: 'Hoàn thiện OSSD & định hướng chuyển tiếp', text: 'Theo dõi tiến độ định kỳ, chuẩn bị hồ sơ chuyển tiếp cao đẳng/đại học.' }
      ],
      program: PROGRAM.tsc, links: [{ label: 'THPT Canada – TSC High School', href: 'tsc-high-school.html' }, { label: 'Phân ban Tiếng Anh', href: 'tieng-anh.html' }] },

    { id: 'tsc-pathway',
      when: { grade: ['g6_8', 'g9_10', 'g11_12'], goal: ['ossd', 'canada'] },
      tag: 'THPT Canada • OSSD',
      title: 'Lộ trình THPT Canada – TSC High School chuyển tiếp đại học',
      summary: 'Mục tiêu và nền tảng ngoại ngữ hiện tại phù hợp để cân nhắc chương trình THPT Canada – TSC High School theo hình thức học trực tuyến có định hướng, hướng tới bằng OSSD và chuẩn bị chuyển tiếp cao đẳng/đại học.',
      path: [
        { title: 'Đánh giá năng lực & kết quả học tập', text: 'Đối chiếu khối lớp, bảng điểm và mức tiếng Anh để xác định giai đoạn bắt đầu.', current: true },
        { title: 'Lập kế hoạch tín chỉ theo giai đoạn', text: 'Thống nhất môn học, lịch học hằng tuần và mốc hoàn thành cùng gia đình.' },
        { title: 'Học & theo dõi tiến độ định kỳ', text: 'Elona điều phối học tập, bổ trợ khi cần, cập nhật tiến độ cho phụ huynh.' },
        { title: 'Hoàn thiện OSSD & hồ sơ chuyển tiếp', text: 'Định hướng ngành – trường và chuẩn bị hồ sơ chuyển tiếp.' }
      ],
      program: PROGRAM.tsc, links: [{ label: 'THPT Canada – TSC High School', href: 'tsc-high-school.html' }] },

    { id: 'lang-then-visa',
      when: { grade: ['grad', 'adult'], goal: ['canada', 'korea', 'china', 'intl'], langLevel: ['new', 'basic'] },
      tag: 'Ngoại ngữ trước • Hồ sơ du học sau',
      title: 'Củng cố ngoại ngữ trước khi chuẩn bị hồ sơ du học',
      summary: 'Yêu cầu ngoại ngữ là một phần quan trọng của hồ sơ du học. Với mức hiện tại, hướng phù hợp là xây nền ngoại ngữ theo thị trường mục tiêu, song song lập danh mục và mốc chuẩn bị hồ sơ để không bị dồn thời gian.',
      path: [
        { title: 'Đánh giá ngoại ngữ & mục tiêu du học', text: 'Làm bài test ngôn ngữ, đối chiếu yêu cầu chung của thị trường và kỳ nhập học mong muốn.', current: true },
        { title: 'Học ngoại ngữ theo thị trường mục tiêu', text: '{lang} – bắt đầu từ chặng phù hợp kết quả đánh giá.' },
        { title: 'Lập danh mục & chuẩn hóa hồ sơ', text: 'Chuẩn bị song song giấy tờ học tập, nhân thân theo quy định từng quốc gia.' },
        { title: 'Kế hoạch học tập, phỏng vấn & nộp hồ sơ', text: 'Kết quả xét duyệt do cơ quan có thẩm quyền quyết định.' }
      ],
      program: '{langProgram}', links: [{ label: '{lang}', href: '{langPage}' }, { label: 'Tư vấn & Làm hồ sơ Visa Du học', href: 'ho-so-visa.html' }] },

    { id: 'visa-direct',
      when: { grade: ['grad', 'adult'], goal: ['canada', 'korea', 'china', 'intl'] },
      tag: 'Visa du học',
      title: 'Tư vấn lộ trình Visa du học trực tiếp',
      summary: 'Mục tiêu và nền tảng ngoại ngữ hiện tại phù hợp để bắt đầu rà soát hồ sơ du học. Bước đầu là đối chiếu mục tiêu, mốc thời gian và điều kiện hồ sơ thực tế, sau đó chuẩn bị từng bước theo quy định của cơ quan xét duyệt.',
      path: [
        { title: 'Tư vấn lộ trình & đánh giá mức độ phù hợp', text: 'Đối chiếu mục tiêu, kỳ nhập học, ngoại ngữ và hồ sơ hiện có.', current: true },
        { title: 'Lập danh mục & chuẩn hóa giấy tờ', text: 'Nhân thân, học tập, ngoại ngữ, tài chính – theo quy định từng quốc gia.' },
        { title: 'Kế hoạch học tập & luyện phỏng vấn', text: 'Chuẩn bị nội dung trình bày rõ ràng, nhất quán với hồ sơ.' },
        { title: 'Nộp hồ sơ & theo dõi', text: 'Hướng dẫn bổ sung khi có yêu cầu; kết quả do cơ quan có thẩm quyền quyết định.' }
      ],
      program: PROGRAM.visa, links: [{ label: 'Tư vấn & Làm hồ sơ Visa Du học', href: 'ho-so-visa.html' }] },

    { id: 'school-abroad-early',
      when: { grade: ['g6_8', 'g9_10', 'g11_12'], goal: ['korea', 'china', 'intl'] },
      tag: 'Lộ trình kết hợp',
      title: 'Lộ trình kết hợp: ngoại ngữ + định hướng du học sớm',
      summary: 'Người học còn ở bậc phổ thông và có định hướng du học. Hướng phù hợp là xây nền ngoại ngữ theo thị trường mục tiêu ngay từ bây giờ, giữ kết quả học tập ổn định và lên các mốc chuẩn bị hồ sơ theo kỳ nhập học dự kiến.',
      path: [
        { title: 'Đánh giá ngoại ngữ & kết quả học tập', text: 'Xác định mức xuất phát và thời gian còn lại đến kỳ nhập học.', current: true },
        { title: 'Học ngoại ngữ theo thị trường mục tiêu', text: '{lang} – theo lộ trình 3 chặng của Elona.' },
        { title: 'Lên mốc chuẩn bị hồ sơ', text: 'Danh mục giấy tờ, thời điểm thi chứng chỉ (nếu cần) và kế hoạch học tập.' }
      ],
      program: PROGRAM.general, links: [{ label: '{lang}', href: '{langPage}' }, { label: 'Tư vấn & Làm hồ sơ Visa Du học', href: 'ho-so-visa.html' }] },

    { id: 'general',
      when: {},
      tag: 'Tư vấn tổng hợp',
      title: 'Tư vấn tổng hợp để chọn hướng phù hợp',
      summary: 'Mục tiêu hiện chưa rõ hoặc có nhiều lựa chọn. Buổi tư vấn 1:1 sẽ cùng gia đình so sánh các hướng (THPT Canada – TSC High School, du học theo thị trường, học ngoại ngữ trước) dựa trên năng lực và hồ sơ thực tế.',
      path: [
        { title: 'Tư vấn 1:1 – làm rõ mục tiêu', text: 'Trao đổi về năng lực, sở thích ngành học, ngân sách và mốc thời gian.', current: true },
        { title: 'Đánh giá ngoại ngữ & học tập', text: 'Làm bài test ngôn ngữ để có mức tham chiếu.' },
        { title: 'Chọn lộ trình & lập kế hoạch', text: 'Thống nhất hướng đi và các bước tiếp theo.' }
      ],
      program: PROGRAM.general, links: [{ label: 'THPT Canada – TSC High School', href: 'tsc-high-school.html' }, { label: 'Tư vấn & Làm hồ sơ Visa Du học', href: 'ho-so-visa.html' }] }
  ],

  /* Ghi chú bổ sung – hiển thị thêm khi khớp điều kiện (có thể khớp nhiều ghi chú) */
  surveyNotes: [
    { when: { grade: ['g6_8'], goal: ['ossd', 'canada'] }, text: 'Ở bậc THCS, giai đoạn phù hợp là chuẩn bị nền tảng: củng cố tiếng Anh học thuật và kỹ năng tự học trước khi bắt đầu các môn bậc THPT.' },
    { when: { timeline: ['m3'], docs: ['partial', 'none'] }, text: 'Mốc thời gian khá gần trong khi hồ sơ học tập chưa đủ: nên đặt lịch tư vấn sớm để lập danh mục giấy tờ và kiểm tra lại kỳ nhập học khả thi.' },
    { when: { goal: ['korea'], targetLang: ['en', 'unsure'] }, text: 'Với du học Hàn Quốc, yêu cầu ngoại ngữ (tiếng Hàn hoặc tiếng Anh) tuỳ chương trình – sẽ được đối chiếu cụ thể khi tư vấn.' },
    { when: { goal: ['china'], targetLang: ['en', 'unsure'] }, text: 'Với du học Trung Quốc / Đài Loan, yêu cầu ngoại ngữ (tiếng Trung hoặc tiếng Anh) tuỳ chương trình – sẽ được đối chiếu cụ thể khi tư vấn.' },
    { when: { priority: ['cost'] }, text: 'Phạm vi công việc và chi phí dịch vụ được báo rõ theo từng hạng mục và thống nhất trước khi bắt đầu.' }
  ],

  // Ngoại ngữ theo thị trường (dùng khi người học chọn "Chưa rõ" ngoại ngữ)
  langByGoal: { ossd: 'en', canada: 'en', korea: 'kr', china: 'cn', intl: 'en', undecided: 'en' }
};

window.ELONA_PLACEMENT = { questionsData, resultRules, placementConfig, PROGRAM };
