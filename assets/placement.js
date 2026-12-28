/* =====================================================================
   ELONA CENTRE — CÔNG CỤ KIỂM TRA TRÌNH ĐỘ & GỢI Ý LỘ TRÌNH (Vanilla JS)
   Dữ liệu & quy tắc: assets/placement-data.js (window.ELONA_PLACEMENT)
   Luồng: Chọn chế độ → Làm bài từng câu → Kết quả + Form đặt lịch tư vấn 1:1
   Liên kết trực tiếp: #test-en · #test-kr · #test-cn · #test-vn · #khao-sat · #dang-ky
   ===================================================================== */
(() => {
  const DATA = window.ELONA_PLACEMENT;
  const root = document.getElementById('placement');
  if (!DATA || !root) return;
  const { questionsData: Q, resultRules: R, placementConfig: CFG, PROGRAM } = DATA;

  // ------------------------------------------------------------------ chuỗi giao diện theo ngôn ngữ trang (<html lang>)
  // Nội dung bài test/khảo sát được dịch trong assets/placement-i18n.js (nạp trước tệp này trên trang /en/, /ko/, /zh/).
  const PAGE_LANG = (document.documentElement.lang || 'vi').slice(0, 2);
  const UI = {
    vi: {
      blank: '(chỗ trống)', meta: (n, m) => `${n} câu · khoảng ${m} phút`, resume: 'Tiếp tục bài đang làm', startSurvey: 'Bắt đầu khảo sát', startTest: 'Bắt đầu bài test',
      qOf: (i, n) => `Câu ${i}/${n}`, doing: (i, n) => `đang làm câu ${i}/${n}`, contactOnly: 'Chỉ muốn đặt lịch tư vấn 1:1 – không làm bài',
      justDone: t => `Bạn vừa hoàn thành ${t}.`, kept: 'Kết quả vẫn được giữ trong phiên này.', viewResult: 'Xem lại kết quả',
      change: 'Đổi bài', changeSuffix: ' test', progress: 'Tiến độ bài làm', prev: 'Câu trước',
      tip: t => `Mẹo: bấm phím ${t ? '<kbd>A</kbd>–<kbd>D</kbd> (hoặc <kbd>1</kbd>–<kbd>4</kbd>)' : 'số <kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd>…'} để chọn, <kbd>Enter</kbd> để sang câu tiếp theo.`,
      metaTest: n => `${n} câu trắc nghiệm · mỗi câu đúng 1 điểm`, metaSurvey: n => `${n} câu · chọn phương án phù hợp nhất`,
      qLabel: (i, n) => `Câu ${i} <span class="font-normal text-slate-500">/ ${n}</span>`, answered: (a, n) => `Đã trả lời ${a}/${n}`, answeredAria: (a, n) => `Đã trả lời ${a} trên ${n} câu`,
      surveyQ: i => `Khảo sát · câu ${i}`, seeResult: 'Xem kết quả', finishTest: 'Hoàn thành & xem kết quả', finishSurvey: 'Xem gợi ý lộ trình', next: 'Câu tiếp theo',
      pick: 'Vui lòng chọn một đáp án để tiếp tục.', division: n => `Phân ban ${n}`, startHere: 'Bắt đầu từ đây',
      book: 'Đặt lịch tư vấn 1:1 miễn phí', other: 'Chọn bài test / khảo sát khác', copy: 'Sao chép tóm tắt kết quả', copied: 'Đã sao chép ✓',
      copyFail: 'Chưa sao chép được – vui lòng chụp màn hình kết quả',
      strong: s => `Điểm mạnh: ${s}.`, weak: s => `Nên ưu tiên củng cố: ${s}.`, reviewN: n => `Xem lại ${n} câu chưa đúng`, qSkill: (i, s) => `Câu ${i} · ${s}`,
      chosen: 'Bạn chọn: ', correct: 'Đáp án: ', allRight: 'Bạn trả lời đúng tất cả các câu.',
      sumScore: (t, s, n) => `${t}: ${s}/${n} câu đúng`, sumLevel: 'Mức tham chiếu: ', sumPath: 'Lộ trình gợi ý: ',
      refHead: t => `Kết quả tham chiếu · ${t}`, correctWord: 'câu đúng', skills: 'Tóm tắt năng lực', pathHead: 'Lộ trình đề xuất tại Elona Centre',
      divLink: n => `Xem chi tiết Phân ban ${n}`, againTest: 'Làm lại bài test', againSurvey: 'Làm lại khảo sát',
      profile: { role: 'Người trả lời', grade: 'Khối lớp / độ tuổi', goal: 'Mục tiêu', targetLang: 'Ngoại ngữ', langLevel: 'Trình độ', timeline: 'Thời điểm', docs: 'Hồ sơ học tập', priority: 'Ưu tiên' },
      surveySum: t => `Khảo sát định hướng – Nhóm gợi ý: ${t}`, surveyTitle: 'Khảo sát định hướng du học & TSC',
      surveyHead: 'Gợi ý lộ trình · Khảo sát định hướng', why: 'Vì sao gợi ý hướng này',
      surveyDisclaimer: 'Gợi ý dựa trên thông tin bạn cung cấp. Lộ trình chính thức được thống nhất sau buổi tư vấn 1:1 và đánh giá hồ sơ thực tế; kết quả xét duyệt hồ sơ du học do cơ quan có thẩm quyền quyết định.',
      cEyebrow: 'Tư vấn 1:1', cTitle: 'Đặt lịch tư vấn 1:1 cùng Elona',
      cText: 'Bạn có thể đặt lịch ngay. Nếu có thời gian, làm trước một bài test (khoảng 6–8 phút) hoặc khảo sát định hướng (khoảng 3 phút) giúp buổi tư vấn đi thẳng vào trọng tâm.',
      cSteps: [['Gửi thông tin liên hệ', 'Chọn kênh liên hệ bạn thuận tiện nhất.'], ['Elona liên hệ sắp xếp lịch', 'Trong khung giờ hành chính, qua kênh bạn đã chọn.'], ['Tư vấn 1:1 & đánh giá đầu vào', 'Trao đổi mục tiêu, đánh giá trình độ và đề xuất lộ trình.']],
      cFirst: 'Làm bài test hoặc khảo sát trước',
      fTitleResult: 'Lưu kết quả & đặt lịch tư vấn 1:1', fTitleContact: 'Thông tin đặt lịch tư vấn',
      fSubResult: 'Kết quả của bạn được gửi kèm để tư vấn viên chuẩn bị trước buổi trao đổi.', fSubContact: 'Chỉ cần họ tên và số điện thoại / Zalo – các ô còn lại có thể để trống.'
    },
    en: {
      blank: '(blank)', meta: (n, m) => `${n} questions · about ${m} min`, resume: 'Continue where you left off', startSurvey: 'Start the survey', startTest: 'Start the test',
      qOf: (i, n) => `Question ${i}/${n}`, doing: (i, n) => `in progress, question ${i}/${n}`, contactOnly: 'Just book a 1:1 consultation – skip the test',
      justDone: t => `You have just completed the ${t}.`, kept: 'Your result is kept for this session.', viewResult: 'View your result',
      change: 'Change', changeSuffix: ' test', progress: 'Progress', prev: 'Previous',
      tip: t => `Tip: press ${t ? '<kbd>A</kbd>–<kbd>D</kbd> (or <kbd>1</kbd>–<kbd>4</kbd>)' : '<kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd>…'} to choose and <kbd>Enter</kbd> to go to the next question.`,
      metaTest: n => `${n} multiple-choice questions · 1 point each`, metaSurvey: n => `${n} questions · choose the option that fits best`,
      qLabel: (i, n) => `Question ${i} <span class="font-normal text-slate-500">/ ${n}</span>`, answered: (a, n) => `Answered ${a}/${n}`, answeredAria: (a, n) => `${a} of ${n} questions answered`,
      surveyQ: i => `Survey · question ${i}`, seeResult: 'See result', finishTest: 'Finish & see result', finishSurvey: 'See suggested pathway', next: 'Next question',
      pick: 'Please choose an answer to continue.', division: n => `${n} Division`, startHere: 'Start here',
      book: 'Book a free 1:1 consultation', other: 'Choose another test / survey', copy: 'Copy result summary', copied: 'Copied ✓',
      copyFail: 'Could not copy – please take a screenshot of your result',
      strong: s => `Strengths: ${s}.`, weak: s => `Focus on strengthening: ${s}.`, reviewN: n => `Review ${n} incorrect ${n === 1 ? 'answer' : 'answers'}`, qSkill: (i, s) => `Question ${i} · ${s}`,
      chosen: 'Your answer: ', correct: 'Correct answer: ', allRight: 'You answered every question correctly.',
      sumScore: (t, s, n) => `${t}: ${s}/${n} correct`, sumLevel: 'Reference level: ', sumPath: 'Suggested pathway: ',
      refHead: t => `Reference result · ${t}`, correctWord: 'correct', skills: 'Skills summary', pathHead: 'Suggested pathway at Elona Centre',
      divLink: n => `See the ${n} Division`, againTest: 'Retake the test', againSurvey: 'Retake the survey',
      profile: { role: 'Respondent', grade: 'Grade / age', goal: 'Goal', targetLang: 'Language', langLevel: 'Level', timeline: 'Timing', docs: 'Academic documents', priority: 'Priority' },
      surveySum: t => `Pathway survey – suggested group: ${t}`, surveyTitle: 'Study-abroad & TSC High School survey',
      surveyHead: 'Suggested pathway · Pathway survey', why: 'Why this direction is suggested',
      surveyDisclaimer: 'This suggestion is based on the information you provided. The actual pathway is agreed after a 1:1 consultation and a review of real documents; decisions on study-abroad applications are made by the competent authorities.',
      cEyebrow: '1:1 Consultation', cTitle: 'Book a 1:1 consultation with Elona',
      cText: 'You can book right away. If you have time, taking a test first (about 6–8 minutes) or the pathway survey (about 3 minutes) helps the consultation focus on what matters.',
      cSteps: [['Send your contact details', 'Choose the contact channel that suits you best.'], ['Elona contacts you to arrange a time', 'During office hours, through the channel you chose.'], ['1:1 consultation & placement', 'Discuss your goals, assess your level and receive a suggested pathway.']],
      cFirst: 'Take a test or the survey first',
      fTitleResult: 'Save your result & book a 1:1 consultation', fTitleContact: 'Book a consultation',
      fSubResult: 'Your result is attached so the advisor can prepare before the session.', fSubContact: 'Only your name and phone number are required – the other fields are optional.'
    },
    ko: {
      blank: '(빈칸)', meta: (n, m) => `${n}문항 · 약 ${m}분`, resume: '이어서 풀기', startSurvey: '설문 시작하기', startTest: '테스트 시작하기',
      qOf: (i, n) => `${i}/${n}번`, doing: (i, n) => `${i}/${n}번 진행 중`, contactOnly: '테스트 없이 1:1 상담만 예약하기',
      justDone: t => `완료한 항목: ${t}.`, kept: '결과는 이번 세션 동안 유지됩니다.', viewResult: '결과 다시 보기',
      change: '테스트 변경', changeSuffix: '', progress: '진행 상황', prev: '이전 문항',
      tip: t => `팁: ${t ? '<kbd>A</kbd>–<kbd>D</kbd>(또는 <kbd>1</kbd>–<kbd>4</kbd>)' : '숫자 <kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd>…'} 키로 선택하고 <kbd>Enter</kbd> 키로 다음 문항으로 이동합니다.`,
      metaTest: n => `객관식 ${n}문항 · 문항당 1점`, metaSurvey: n => `${n}문항 · 가장 알맞은 항목을 선택하세요`,
      qLabel: (i, n) => `${i}번 <span class="font-normal text-slate-500">/ ${n}</span>`, answered: (a, n) => `${a}/${n} 응답`, answeredAria: (a, n) => `${n}문항 중 ${a}문항 응답`,
      surveyQ: i => `설문 · ${i}번`, seeResult: '결과 보기', finishTest: '완료하고 결과 보기', finishSurvey: '추천 로드맵 보기', next: '다음 문항',
      pick: '다음으로 넘어가려면 답을 하나 선택해 주십시오.', division: n => `${n} 분과`, startHere: '여기서 시작',
      book: '무료 1:1 상담 예약', other: '다른 테스트 / 설문 선택', copy: '결과 요약 복사', copied: '복사했습니다 ✓',
      copyFail: '복사하지 못했습니다. 결과 화면을 캡처해 주십시오.',
      strong: s => `강점: ${s}.`, weak: s => `우선 보강할 부분: ${s}.`, reviewN: n => `틀린 ${n}문항 다시 보기`, qSkill: (i, s) => `${i}번 · ${s}`,
      chosen: '선택한 답: ', correct: '정답: ', allRight: '모든 문항을 맞히셨습니다.',
      sumScore: (t, s, n) => `${t}: ${n}문항 중 ${s}문항 정답`, sumLevel: '참고 수준: ', sumPath: '추천 로드맵: ',
      refHead: t => `참고 결과 · ${t}`, correctWord: '정답', skills: '역량 요약', pathHead: 'Elona Centre 추천 로드맵',
      divLink: n => `${n} 분과 자세히 보기`, againTest: '테스트 다시 하기', againSurvey: '설문 다시 하기',
      profile: { role: '응답자', grade: '학년 / 연령', goal: '목표', targetLang: '외국어', langLevel: '수준', timeline: '시기', docs: '학업 서류', priority: '우선순위' },
      surveySum: t => `진로 설문 – 추천 그룹: ${t}`, surveyTitle: '유학·TSC High School 진로 설문',
      surveyHead: '추천 로드맵 · 진로 설문', why: '이 방향을 추천하는 이유',
      surveyDisclaimer: '입력하신 정보를 바탕으로 한 제안입니다. 실제 로드맵은 1:1 상담과 서류 검토 후 확정되며, 유학 서류 심사 결과는 관계 기관이 결정합니다.',
      cEyebrow: '1:1 상담', cTitle: 'Elona 1:1 상담 예약',
      cText: '지금 바로 예약하실 수 있습니다. 시간이 있으시다면 테스트(약 6~8분)나 진로 설문(약 3분)을 먼저 해 보시면 상담이 핵심에 더 집중될 수 있습니다.',
      cSteps: [['연락처 보내기', '가장 편한 연락 방법을 선택해 주십시오.'], ['Elona가 연락하여 일정 조율', '운영 시간 내에 선택하신 연락 방법으로 연락드립니다.'], ['1:1 상담 및 레벨 진단', '목표를 확인하고 수준을 진단하여 로드맵을 제안해 드립니다.']],
      cFirst: '테스트나 설문 먼저 하기',
      fTitleResult: '결과 저장 및 1:1 상담 예약', fTitleContact: '상담 예약 정보',
      fSubResult: '상담 담당자가 미리 준비할 수 있도록 결과가 함께 전송됩니다.', fSubContact: '성함과 연락처만 입력하시면 됩니다. 나머지 항목은 비워 두셔도 됩니다.'
    },
    zh: {
      blank: '（空格）', meta: (n, m) => `${n} 题 · 约 ${m} 分钟`, resume: '继续未完成的测试', startSurvey: '开始问卷', startTest: '开始测试',
      qOf: (i, n) => `第 ${i}/${n} 题`, doing: (i, n) => `正在做第 ${i}/${n} 题`, contactOnly: '只想预约 1:1 咨询——不做测试',
      justDone: t => `您刚刚完成了${t}。`, kept: '结果在本次会话中保留。', viewResult: '查看结果',
      change: '更换测试', changeSuffix: '', progress: '答题进度', prev: '上一题',
      tip: t => `提示：按 ${t ? '<kbd>A</kbd>–<kbd>D</kbd>（或 <kbd>1</kbd>–<kbd>4</kbd>）' : '数字 <kbd>1</kbd>、<kbd>2</kbd>、<kbd>3</kbd>…'} 选择，按 <kbd>Enter</kbd> 进入下一题。`,
      metaTest: n => `${n} 道选择题 · 每题 1 分`, metaSurvey: n => `${n} 题 · 选择最符合的选项`,
      qLabel: (i, n) => `第 ${i} 题 <span class="font-normal text-slate-500">/ ${n}</span>`, answered: (a, n) => `已答 ${a}/${n}`, answeredAria: (a, n) => `共 ${n} 题，已答 ${a} 题`,
      surveyQ: i => `问卷 · 第 ${i} 题`, seeResult: '查看结果', finishTest: '完成并查看结果', finishSurvey: '查看建议路径', next: '下一题',
      pick: '请选择一个答案后继续。', division: n => `${n}部`, startHere: '从这里开始',
      book: '预约免费 1:1 咨询', other: '选择其他测试 / 问卷', copy: '复制结果摘要', copied: '已复制 ✓',
      copyFail: '未能复制——请截图保存结果',
      strong: s => `优势：${s}。`, weak: s => `建议优先加强：${s}。`, reviewN: n => `查看 ${n} 道答错的题`, qSkill: (i, s) => `第 ${i} 题 · ${s}`,
      chosen: '您的答案：', correct: '正确答案：', allRight: '您全部答对了。',
      sumScore: (t, s, n) => `${t}：答对 ${s}/${n} 题`, sumLevel: '参考水平：', sumPath: '建议路径：',
      refHead: t => `参考结果 · ${t}`, correctWord: '题正确', skills: '能力概要', pathHead: 'Elona Centre 建议学习路径',
      divLink: n => `查看${n}部详情`, againTest: '重新测试', againSurvey: '重新填写问卷',
      profile: { role: '填写人', grade: '年级 / 年龄', goal: '目标', targetLang: '语言', langLevel: '水平', timeline: '时间', docs: '学业材料', priority: '优先事项' },
      surveySum: t => `方向问卷——建议类别：${t}`, surveyTitle: '留学与 TSC High School 方向问卷',
      surveyHead: '建议路径 · 方向问卷', why: '为什么建议这个方向',
      surveyDisclaimer: '建议基于您提供的信息。正式路径在 1:1 咨询和实际材料评估后商定；留学申请的审批结果由主管机关决定。',
      cEyebrow: '1:1 咨询', cTitle: '预约 Elona 1:1 咨询',
      cText: '您可以直接预约。如果有时间，先做一项测试（约 6–8 分钟）或方向问卷（约 3 分钟），咨询时可以直接谈重点。我们以中文文字回复；面谈以越南语或英语进行。',
      cSteps: [['发送联系方式', '选择您最方便的联系渠道。'], ['Elona 联系您安排时间', '在办公时间内，通过您选择的渠道联系。'], ['1:1 咨询与入学评估', '沟通目标、评估水平并建议学习路径。']],
      cFirst: '先做测试或问卷',
      fTitleResult: '保存结果并预约 1:1 咨询', fTitleContact: '预约咨询信息',
      fSubResult: '您的结果会一并发送，方便顾问在咨询前做好准备。', fSubContact: '只需填写姓名和电话 / Zalo，其他项可以留空。'
    }
  };
  const T = UI[PAGE_LANG] || UI.vi;

  // ------------------------------------------------------------------ tiện ích
  const $ = (sel, el = root) => el.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Văn bản câu hỏi: giữ xuống dòng, hiển thị "___" thành ô trống
  const rich = s => esc(s).replace(/\n/g, '<br>').replace(/_{3,}/g, '<span class="pl-blank"><span class="sr-only">${T.blank}</span></span>');
  const optText = o => (typeof o === 'string' ? o : o.text);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ARROW = '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const BACK = '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
  const CHECK = '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>';
  const CROSS = '<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  // Màu nhận diện từng chế độ (chuỗi class đầy đủ để Tailwind nhận diện)
  const ACCENT = {
    brand: { chip: 'bg-brand-50 text-brand-700', solid: 'bg-brand text-white', bar: 'bg-brand' },
    teal:  { chip: 'bg-teal-50 text-teal-700',   solid: 'bg-teal text-white',  bar: 'bg-teal' },
    rose:  { chip: 'bg-rose-50 text-rose-700',   solid: 'bg-rose-600 text-white', bar: 'bg-rose-500' },
    gold:  { chip: 'bg-gold-50 text-gold-800',   solid: 'bg-gold text-navy',   bar: 'bg-gold' },
    navy:  { chip: 'bg-navy text-white',         solid: 'bg-navy text-gold',   bar: 'bg-navy' }
  };
  const accent = m => ACCENT[Q[m].accent] || ACCENT.brand;
  const LANG_KEYS = ['en', 'kr', 'cn', 'vn'];
  // Thẻ bài test hiển thị (thứ tự) và mục "Lựa chọn khác": đọc từ data-modes / data-more của #placement
  const list = (v, d) => (v || d).split(',').map(x => x.trim()).filter(m => Q[m]);
  const MODES = list(root.dataset.modes, 'en,kr,cn,survey'), MORE = list(root.dataset.more, 'vn');

  // ------------------------------------------------------------------ trạng thái (lưu tạm trong phiên)
  let state = load() || { mode: null, idx: 0, answers: [], done: false };
  let lastResult = null, summaryText = '', currentProgram = PROGRAM.general;
  function load() {
    try {
      const s = JSON.parse(sessionStorage.getItem(CFG.storageKey));
      // bỏ dữ liệu cũ nếu bộ câu hỏi đã thay đổi số câu
      return s && Q[s.mode] && Array.isArray(s.answers) && s.answers.length === Q[s.mode].questions.length ? s : null;
    } catch { return null; }
  }
  function save() { try { sessionStorage.setItem(CFG.storageKey, JSON.stringify(state)); } catch { /* chế độ riêng tư */ } }

  const stages = { select: $('[data-stage="select"]'), quiz: $('[data-stage="quiz"]'), result: $('[data-stage="result"]') };
  function show(name, focusEl, scroll = true) {
    Object.entries(stages).forEach(([k, el]) => { el.hidden = k !== name; });
    root.dataset.state = name;
    const top = root.getBoundingClientRect().top;
    if (scroll && (top < 0 || top > innerHeight * 0.4)) root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (focusEl) focusEl.focus({ preventScroll: true });
  }

  // ================================================================== 1. MÀN HÌNH CHỌN CHẾ ĐỘ
  function renderSelect() {
    const card = m => {
      const d = Q[m], a = accent(m), featured = d.type === 'survey';
      const inProgress = state.mode === m && !state.done && state.answers.some(x => x != null);
      return `
        <button type="button" class="pl-mode group ${featured ? 'pl-mode--featured' : ''}" data-mode="${m}" aria-describedby="pl-mode-${m}-d">
          <span class="flex items-center justify-between gap-3">
            <span class="font-label inline-grid place-items-center h-9 min-w-[3rem] px-2.5 rounded-xl text-[11px] font-bold tracking-wide ${a.chip}">${esc(d.code)}</span>
            <span class="font-label text-xs ${featured ? 'text-slate-300' : 'text-slate-500'}">${T.meta(d.questions.length, esc(d.minutes))}</span>
          </span>
          <span class="mt-4 block font-display text-lg sm:text-xl font-bold leading-snug ${featured ? 'text-white' : 'text-navy'}">${esc(d.title)}</span>
          <span id="pl-mode-${m}-d" class="mt-2 block text-sm leading-relaxed ${featured ? 'text-slate-200' : 'text-slate-600'}">${esc(d.blurb)}</span>
          <span class="mt-4 flex flex-wrap gap-1.5">${d.chips.map(c => `<span class="rounded-full px-2.5 py-1 text-xs font-medium ${featured ? 'bg-white/10 text-slate-100' : 'bg-slate-100 text-slate-600'}">${esc(c)}</span>`).join('')}</span>
          <span class="mt-auto pt-5 flex items-center justify-between gap-3">
            <span class="inline-flex items-center gap-1.5 text-sm font-semibold ${featured ? 'text-gold' : 'text-brand'}">${inProgress ? T.resume : (featured ? T.startSurvey : T.startTest)} <span class="transition-transform group-hover:translate-x-1">${ARROW}</span></span>
            ${inProgress ? `<span class="font-label rounded-full bg-gold-50 text-gold-800 px-2.5 py-1 text-[11px] font-semibold">${T.qOf(state.idx + 1, d.questions.length)}</span>` : ''}
          </span>
        </button>`;
    };
    $('#pl-modes').innerHTML = MODES.map(card).join('');
    const chip = m => {
      const live = state.mode === m && !state.done && state.answers.some(x => x != null);
      return `
      <button type="button" class="pl-chip-btn" data-mode="${m}">
        <span class="font-label inline-grid place-items-center h-7 px-2 rounded-lg text-[10px] font-bold ${accent(m).chip}">${esc(Q[m].code)}</span>
        ${esc(Q[m].title)}${live ? ` <span class="text-gold-800">· ${T.doing(state.idx + 1, Q[m].questions.length)}</span>` : ''}
      </button>`;
    };
    $('#pl-more').innerHTML = MORE.map(chip).join('') + `
      <button type="button" class="pl-chip-btn" data-contact>
        <svg class="h-4 w-4 text-teal-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>
        ${T.contactOnly}
      </button>`;
    // Kết quả gần nhất trong phiên
    const last = state.done && state.mode;
    $('#pl-resume').hidden = !last;
    if (last) $('#pl-resume').innerHTML = `
      <p class="text-sm"><b>${esc(T.justDone(Q[last].title))}</b> <span class="text-slate-600">${T.kept}</span></p>
      <button type="button" class="pl-link" data-show-result>${T.viewResult} ${ARROW}</button>`;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-mode]'); if (b && stages.select.contains(b)) start(b.dataset.mode);
    if (e.target.closest('[data-contact]')) openContact();
    if (e.target.closest('[data-show-result]')) showResult();
  });

  // ================================================================== 2. LÀM BÀI TỪNG BƯỚC
  function start(mode, fresh = false) {
    if (!Q[mode]) return;
    if (fresh || state.mode !== mode || state.done || state.answers.length !== Q[mode].questions.length) state = { mode, idx: 0, answers: Array(Q[mode].questions.length).fill(null), done: false };
    save(); renderQuizShell(); renderQuestion(true);
    show('quiz', $('#pl-q'));
  }

  function renderQuizShell() {
    const d = Q[state.mode], a = accent(state.mode);
    stages.quiz.innerHTML = `
      <div class="pl-card mx-auto max-w-3xl">
        <div class="px-5 sm:px-8 pt-5 sm:pt-7">
          <div class="flex items-center gap-3">
            <span class="font-label inline-grid place-items-center h-10 min-w-[3rem] px-2.5 rounded-xl text-[11px] font-bold ${a.chip}">${esc(d.code)}</span>
            <div class="min-w-0">
              <p class="font-display font-bold leading-snug">${esc(d.title)}</p>
              <p class="hidden sm:block text-xs text-slate-500" id="pl-meta"></p>
            </div>
            <button type="button" class="ml-auto shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand" data-act="exit">${T.change}<span class="hidden sm:inline">${T.changeSuffix}</span></button>
          </div>
          <div class="mt-6 flex items-baseline justify-between gap-3 text-sm">
            <p id="pl-count" class="font-semibold" aria-live="polite"></p>
            <p id="pl-pct" class="font-label text-xs text-slate-500"></p>
          </div>
          <div class="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-label="${T.progress}" aria-valuemin="0" aria-valuemax="${d.questions.length}" id="pl-progress">
            <div class="pl-bar h-full rounded-full bg-gradient-to-r from-brand to-teal"></div>
          </div>
        </div>
        <form id="pl-qform" class="px-5 sm:px-8 pt-6 pb-4" novalidate>
          <fieldset class="pl-fieldset">
            <legend class="w-full">
              <span id="pl-tier" class="font-label text-[11px] font-semibold uppercase tracking-wider text-teal-700"></span>
              <span id="pl-q" tabindex="-1" class="pl-q mt-2 block font-display text-lg sm:text-[1.35rem] font-bold leading-snug text-navy outline-none"></span>
              <span id="pl-pinyin" class="mt-2 block text-sm sm:text-base text-slate-500" lang="zh-Latn-pinyin" hidden></span>
            </legend>
            <div id="pl-options" class="mt-5 grid gap-3"></div>
          </fieldset>
          <p id="pl-qnote" class="pl-note mt-4" hidden></p>
          <p id="pl-hint" class="pl-hint mt-4" role="alert" hidden></p>
        </form>
        <div class="pl-nav">
          <button type="button" class="pl-btn pl-btn--ghost" data-act="prev">${BACK}<span>${T.prev}</span></button>
          <button type="submit" form="pl-qform" class="pl-btn pl-btn--primary" data-act="next"></button>
        </div>
      </div>
      <p class="pl-kbd mt-4 text-center text-xs text-slate-500">${T.tip(d.type === 'test')}</p>`;
  }

  function renderQuestion(first = false) {
    const d = Q[state.mode], q = d.questions[state.idx], n = d.questions.length, i = state.idx;
    const isTest = d.type === 'test', lang = isTest ? d.lang : PAGE_LANG;
    const answered = state.answers.filter(x => x != null).length;
    $('#pl-meta').textContent = isTest ? T.metaTest(n) : T.metaSurvey(n);
    $('#pl-count').innerHTML = T.qLabel(i + 1, n);
    $('#pl-pct').textContent = T.answered(answered, n);
    const prog = $('#pl-progress'); prog.setAttribute('aria-valuenow', answered); prog.setAttribute('aria-valuetext', T.answeredAria(answered, n));
    $('.pl-bar', stages.quiz).style.setProperty('--pl-progress', Math.max(answered / n, .02));
    $('#pl-tier').textContent = isTest ? `${d.tiers[q.tier - 1]} · ${q.skill}` : T.surveyQ(i + 1);
    const qEl = $('#pl-q'); qEl.innerHTML = rich(q.prompt); qEl.lang = lang;
    const py = $('#pl-pinyin'); py.hidden = !q.pinyin; py.innerHTML = q.pinyin ? rich(q.pinyin) : '';
    // Đáp án
    const opts = isTest ? q.options.map((o, k) => ({ v: k, text: optText(o), pinyin: o.pinyin })) : q.options.map(o => ({ v: o.value, text: o.label }));
    const cur = state.answers[i];
    $('#pl-options').className = `mt-5 grid gap-3 ${isTest && opts.every(o => o.text.length <= 24) ? 'sm:grid-cols-2' : ''}`;
    $('#pl-options').innerHTML = opts.map((o, k) => `
      <label class="pl-opt">
        <input type="radio" name="pl-answer" value="${esc(o.v)}"${String(cur) === String(o.v) ? ' checked' : ''} />
        <span class="pl-opt__box">
          <span class="pl-opt__key font-label" aria-hidden="true">${isTest ? 'ABCD'[k] : k + 1}</span>
          <span class="min-w-0"><span class="block" lang="${lang}">${esc(o.text)}</span>${o.pinyin ? `<span class="block text-xs text-slate-500 mt-0.5" lang="zh-Latn-pinyin">${esc(o.pinyin)}</span>` : ''}</span>
        </span>
      </label>`).join('');
    $('#pl-hint').hidden = true;
    const note = $('#pl-qnote'); note.hidden = !q.hint; note.textContent = q.hint || '';
    // Điều hướng
    const prev = $('[data-act="prev"]', stages.quiz); prev.disabled = i === 0;
    const next = $('[data-act="next"]', stages.quiz);
    next.innerHTML = i === n - 1 ? `<span class="sm:hidden">${T.seeResult}</span><span class="hidden sm:inline">${isTest ? T.finishTest : T.finishSurvey}</span>${ARROW}` : `<span>${T.next}</span>${ARROW}`;
    updateNext();
    if (!first && !reduceMotion) { const f = $('.pl-fieldset', stages.quiz); f.classList.remove('pl-enter'); void f.offsetWidth; f.classList.add('pl-enter'); }
  }
  const updateNext = () => $('[data-act="next"]', stages.quiz).setAttribute('aria-disabled', String(state.answers[state.idx] == null));

  function choose(value) {
    const d = Q[state.mode];
    state.answers[state.idx] = d.type === 'test' ? Number(value) : value;
    save(); updateNext();
    $('#pl-hint').hidden = true;
    const n = d.questions.length, answered = state.answers.filter(x => x != null).length;
    $('#pl-pct').textContent = T.answered(answered, n);
    $('#pl-progress').setAttribute('aria-valuenow', answered);
    $('.pl-bar', stages.quiz).style.setProperty('--pl-progress', Math.max(answered / n, .02));
  }
  function go(step) {
    const n = Q[state.mode].questions.length;
    if (step > 0 && state.answers[state.idx] == null) {   // chặn chuyển tiếp khi chưa chọn
      const h = $('#pl-hint');
      h.textContent = T.pick; h.hidden = false;
      if (!reduceMotion) { const o = $('#pl-options'); o.classList.remove('pl-shake'); void o.offsetWidth; o.classList.add('pl-shake'); }
      $('#pl-options input').focus();
      return;
    }
    if (step > 0 && state.idx === n - 1) { finish(); return; }
    state.idx = Math.min(Math.max(state.idx + step, 0), n - 1); save();
    renderQuestion(); $('#pl-q').focus({ preventScroll: true });
    const top = stages.quiz.getBoundingClientRect().top; if (top < 0) stages.quiz.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  stages.quiz.addEventListener('change', e => { if (e.target.name === 'pl-answer') choose(e.target.value); });
  stages.quiz.addEventListener('submit', e => { e.preventDefault(); go(1); });
  stages.quiz.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'prev') go(-1);
    if (act === 'exit') { renderSelect(); show('select', $('#pl-title')); }
  });
  // Phím tắt: A–D / 1–4 chọn đáp án
  document.addEventListener('keydown', e => {
    if (root.dataset.state !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('input[type=text], input[type=tel], input[type=email], textarea, select')) return;
    const k = e.key.toLowerCase(), map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };
    if (!(k in map)) return;
    const input = stages.quiz.querySelectorAll('input[name="pl-answer"]')[map[k]];
    if (input) { e.preventDefault(); input.checked = true; input.focus(); choose(input.value); }
  });

  // ================================================================== 3. CHẤM ĐIỂM & PHÂN LOẠI
  const matchTest = (w, r) => (w.minScore == null || r.score >= w.minScore) &&
    Object.entries(w.minTier || {}).every(([t, min]) => (r.tiers[t]?.correct || 0) >= min);
  const matchSurvey = (w, ans) => Object.entries(w).every(([k, vals]) => vals.includes(ans[k]));

  function scoreTest(mode, answers) {
    const qs = Q[mode].questions, tiers = {};
    let score = 0; const review = [];
    qs.forEach((q, i) => {
      const ok = answers[i] === q.answer;
      tiers[q.tier] = tiers[q.tier] || { correct: 0, total: 0 };
      tiers[q.tier].total++; if (ok) { tiers[q.tier].correct++; score++; } else review.push({ q, i, chosen: answers[i] });
    });
    const r = { score, total: qs.length, tiers, review };
    r.level = R.levels[mode].find(l => matchTest(l.when || {}, r)) || R.levels[mode][R.levels[mode].length - 1];
    return r;
  }
  const feedback = (c, t) => R.tierFeedback.find(f => c / t >= f.min);

  function classifySurvey(answers) {
    const qs = Q.survey.questions, ans = {};
    qs.forEach((q, i) => { ans[q.id] = answers[i]; });
    const rule = R.survey.find(s => matchSurvey(s.when || {}, ans)) || R.survey[R.survey.length - 1];
    const lk = ans.targetLang && ans.targetLang !== 'unsure' ? ans.targetLang : (R.langByGoal[ans.goal] || 'en');
    const fill = s => String(s).replace(/\{lang\}/g, T.division(Q[lk].name)).replace(/\{langPage\}/g, Q[lk].page).replace(/\{langProgram\}/g, PROGRAM[lk]);
    const label = id => { const q = qs.find(x => x.id === id); return q?.options.find(o => o.value === ans[id])?.label || ''; };
    return {
      ans, label, rule,
      program: fill(rule.program),
      path: rule.path.map(p => ({ ...p, title: fill(p.title), text: fill(p.text) })),
      links: (rule.links || []).map(l => ({ label: fill(l.label), href: fill(l.href) })),
      notes: R.surveyNotes.filter(n => matchSurvey(n.when, ans)).map(n => n.text)
    };
  }

  function finish() { state.done = true; state.idx = 0; save(); showResult(); }

  // ================================================================== 4. KẾT QUẢ + FORM
  const steps = path => `<ol class="pl-steps">${path.map((p, k) => `
      <li class="pl-step${p.current ? ' is-current' : ''}">
        <span class="pl-step__num font-label">${String(k + 1).padStart(2, '0')}</span>
        <div class="min-w-0"><p class="font-semibold text-navy leading-snug">${esc(p.title)}${p.current ? ` <span class="pl-now">${T.startHere}</span>` : ''}</p><p class="mt-1 text-sm text-slate-600 leading-relaxed">${esc(p.text)}</p></div>
      </li>`).join('')}</ol>`;
  const actions = (again) => `
    <div class="flex flex-col sm:flex-row gap-3">
      <button type="button" class="pl-btn pl-btn--gold sm:flex-1" data-book>${T.book} ${ARROW}</button>
      <button type="button" class="pl-btn pl-btn--outline" data-again>${again}</button>
    </div>
    <div class="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
      <button type="button" class="pl-link" data-other>${T.other}</button>
      <button type="button" class="pl-link pl-link--muted" data-copy>${T.copy}</button>
    </div>`;

  function showResult() {
    if (!state.mode || !state.done) { renderSelect(); show('select'); return; }
    const d = Q[state.mode];
    const html = d.type === 'test' ? resultTest(d) : resultSurvey(d);
    $('#pl-result').innerHTML = html;
    setFormContext(true);
    show('result', $('#pl-result-title'));
  }

  function resultTest(d) {
    const r = scoreTest(state.mode, state.answers), L = r.level;
    const tierRows = Object.entries(r.tiers).map(([t, v]) => {
      const f = feedback(v.correct, v.total), pct = Math.round(v.correct / v.total * 100);
      return `<li class="pl-tier">
          <div class="flex items-center justify-between gap-3 text-sm"><span class="font-semibold text-navy">${esc(d.tiers[t - 1])}</span>
            <span class="flex items-center gap-2"><span class="font-label text-slate-500">${v.correct}/${v.total}</span><span class="pl-tag pl-tag--${f.tone}">${esc(f.label)}</span></span></div>
          <div class="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full pl-tone-${f.tone}" style="width:${Math.max(pct, 3)}%"></div></div>
        </li>`;
    }).join('');
    const strong = Object.entries(r.tiers).filter(([, v]) => v.correct / v.total >= 0.75).map(([t]) => d.tiers[t - 1]);
    const weak = Object.entries(r.tiers).filter(([, v]) => v.correct / v.total < 0.5).map(([t]) => d.tiers[t - 1]);
    const insight = [strong.length ? T.strong(strong.join(', ')) : '', weak.length ? T.weak(weak.join(', ')) : ''].filter(Boolean).join(' ');
    const review = r.review.length ? `
      <details class="pl-review">
        <summary>${T.reviewN(r.review.length)}</summary>
        <ol class="mt-3 space-y-3">${r.review.map(({ q, i, chosen }) => `
          <li class="rounded-xl bg-slate-50 p-4 text-sm">
            <p class="font-label text-[11px] font-semibold uppercase tracking-wider text-slate-500">${T.qSkill(i + 1, esc(q.skill))}</p>
            <p class="mt-1 font-semibold text-navy" lang="${d.lang}">${rich(q.prompt)}</p>
            <p class="mt-2 flex gap-2 text-red-700"><span class="pl-ico pl-ico--bad">${CROSS}</span><span>${T.chosen}<span lang="${d.lang}">${esc(optText(q.options[chosen]))}</span></span></p>
            <p class="mt-1 flex gap-2 text-teal-700"><span class="pl-ico pl-ico--ok">${CHECK}</span><span>${T.correct}<b lang="${d.lang}">${esc(optText(q.options[q.answer]))}</b></span></p>
            ${q.note ? `<p class="mt-2 text-slate-600">${esc(q.note)}</p>` : ''}
          </li>`).join('')}</ol>
      </details>` : `<p class="text-sm text-teal-700 font-semibold">${T.allRight}</p>`;

    summaryText = [T.sumScore(d.title, r.score, r.total), `${T.sumLevel}${L.title}${L.ref ? ` (${L.ref})` : ''}`,
      ...Object.entries(r.tiers).map(([t, v]) => `- ${d.tiers[t - 1]}: ${v.correct}/${v.total}`),
      `${T.sumPath}${(L.path.find(p => p.current) || L.path[0]).title}`].join('\n');
    setProgram(L.program);
    // Dữ liệu kết quả gửi kèm form (chuẩn "assessment" của elona-leads.js)
    lastResult = { type: state.mode, title: d.title, score: r.score, total: r.total, level: L.title, ref: L.ref || '',
      path: (L.path.find(p => p.current) || L.path[0]).title,
      detail: Object.entries(r.tiers).map(([t, v]) => `${d.tiers[t - 1]}: ${v.correct}/${v.total}`).join(' | '), tiers: r.tiers };

    return `
      <article class="pl-result">
        <header class="pl-result__head">
          <p class="font-label text-[11px] font-semibold uppercase tracking-wider text-gold">${esc(T.refHead(d.title))}</p>
          <div class="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
            <p class="font-display font-extrabold leading-none"><span class="text-5xl sm:text-6xl">${r.score}</span><span class="text-xl text-slate-300">/${r.total}</span><span class="block mt-2 font-label text-xs font-medium text-slate-300 tracking-wide">${T.correctWord}</span></p>
            <div class="min-w-0 pb-1">
              <h3 id="pl-result-title" tabindex="-1" class="font-display text-xl sm:text-2xl font-bold leading-snug outline-none">${esc(L.title)}</h3>
              ${L.ref ? `<p class="mt-1 text-sm text-teal-100">${esc(L.ref)}</p>` : ''}
            </div>
          </div>
          <div class="mt-5 h-2 rounded-full bg-white/15 overflow-hidden" aria-hidden="true"><div class="h-full rounded-full bg-gradient-to-r from-teal to-gold" style="width:${Math.max(r.score / r.total * 100, 3)}%"></div></div>
        </header>
        <div class="p-5 sm:p-8 space-y-8">
          <section aria-labelledby="pl-sum-h">
            <h4 id="pl-sum-h" class="pl-h">${T.skills}</h4>
            <p class="mt-2 text-slate-700 leading-relaxed">${esc(L.summary)}</p>
            ${insight ? `<p class="mt-2 text-sm text-slate-600">${esc(insight)}</p>` : ''}
            <ul class="mt-4 space-y-3.5">${tierRows}</ul>
          </section>
          <section aria-labelledby="pl-path-h">
            <h4 id="pl-path-h" class="pl-h">${T.pathHead}</h4>
            ${steps(L.path)}
            ${d.page ? `<a href="${esc(d.page)}" class="pl-link mt-3">${esc(T.divLink(d.name))} ${ARROW}</a>` : ''}
          </section>
          ${actions(T.againTest)}
          ${review}
          <p class="pl-disclaimer">${esc(CFG.disclaimer)}</p>
        </div>
      </article>`;
  }

  function resultSurvey(d) {
    const s = classifySurvey(state.answers), r = s.rule;
    const P = T.profile, ALL = ['role', 'grade', 'goal', 'targetLang', 'langLevel', 'timeline', 'docs', 'priority'];
    const profile = ['grade', 'goal', 'targetLang', 'langLevel', 'timeline', 'docs']
      .map(id => `<li><span class="text-slate-300">${P[id]}:</span> ${esc(s.label(id))}</li>`).join('');
    summaryText = [T.surveySum(r.title), ...ALL.map(id => `- ${P[id]}: ${s.label(id)}`)].join('\n');
    setProgram(s.program);
    lastResult = { type: 'survey', title: T.surveyTitle, group: r.id, level: r.title, ref: '',
      path: (s.path.find(p => p.current) || s.path[0]).title,
      detail: ALL.map(id => `${P[id]}: ${s.label(id)}`).join(' | '),
      answers: s.ans };
    return `
      <article class="pl-result">
        <header class="pl-result__head">
          <p class="font-label text-[11px] font-semibold uppercase tracking-wider text-gold">${T.surveyHead}</p>
          <span class="mt-4 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-100">${esc(r.tag)}</span>
          <h3 id="pl-result-title" tabindex="-1" class="mt-3 font-display text-2xl sm:text-[1.7rem] font-bold leading-snug outline-none">${esc(r.title)}</h3>
          <ul class="pl-profile mt-5">${profile}</ul>
        </header>
        <div class="p-5 sm:p-8 space-y-8">
          <section aria-labelledby="pl-sum-h">
            <h4 id="pl-sum-h" class="pl-h">${T.why}</h4>
            <p class="mt-2 text-slate-700 leading-relaxed">${esc(r.summary)}</p>
            ${s.notes.map(n => `<p class="pl-note mt-3">${esc(n)}</p>`).join('')}
          </section>
          <section aria-labelledby="pl-path-h">
            <h4 id="pl-path-h" class="pl-h">${T.pathHead}</h4>
            ${steps(s.path)}
            <div class="mt-3 flex flex-wrap gap-x-5 gap-y-2">${s.links.map(l => `<a href="${esc(l.href)}" class="pl-link">${esc(l.label)} ${ARROW}</a>`).join('')}</div>
          </section>
          ${actions(T.againSurvey)}
          <p class="pl-disclaimer">${T.surveyDisclaimer}</p>
        </div>
      </article>`;
  }

  stages.result.addEventListener('click', e => {
    if (e.target.closest('[data-book]')) { const f = document.getElementById('consult-form'); f.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); f.elements.name.focus({ preventScroll: true }); }
    if (e.target.closest('[data-again]')) start(state.mode, true);
    if (e.target.closest('[data-other]')) { renderSelect(); show('select', $('#pl-title')); }
    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const done = () => { cp.textContent = T.copied; setTimeout(() => { cp.textContent = T.copy; }, 2000); };
      (navigator.clipboard?.writeText(summaryText) || Promise.reject()).then(done, () => { cp.textContent = T.copyFail; });
    }
  });

  // ------------------------------------------------------------------ chỉ đặt lịch (không làm bài)
  function openContact() {
    $('#pl-result').innerHTML = `
      <div class="pl-result p-6 sm:p-8">
        <p class="font-label text-[11px] font-semibold uppercase tracking-wider text-teal-700">${T.cEyebrow}</p>
        <h3 id="pl-result-title" tabindex="-1" class="mt-2 font-display text-2xl font-bold leading-snug outline-none">${T.cTitle}</h3>
        <p class="mt-3 text-slate-700 leading-relaxed">${T.cText}</p>
        ${steps(T.cSteps.map(([title, text], k) => ({ title, text, current: k === 0 })))}
        <button type="button" class="pl-link mt-5" data-other>${T.cFirst} ${ARROW}</button>
      </div>`;
    summaryText = ''; lastResult = null; setFormContext(false);
    show('result', $('#pl-result-title'));
  }

  // ================================================================== 5. FORM THU NHẬN THÔNG TIN
  // Kiểm tra, gửi dữ liệu, đặt lịch, lưu tạm khi lỗi mạng… do assets/elona-leads.js đảm nhận (dùng chung toàn site).
  // Ở đây chỉ gắn ngữ cảnh: chương trình gợi ý + kết quả bài test/khảo sát để gửi kèm.
  const form = document.getElementById('consult-form');
  const setProgram = p => { currentProgram = p; const sel = form.elements.program; if ([...sel.options].some(o => o.value === p)) sel.value = p; };
  function setFormContext(hasResult) {
    if (window.ElonaLeads) ElonaLeads.reset(form);
    $('#pl-form-title').textContent = hasResult ? T.fTitleResult : T.fTitleContact;
    $('#pl-form-sub').textContent = hasResult ? T.fSubResult : T.fSubContact;
    const box = document.getElementById('summary-wrap'); box.hidden = !hasResult;
    document.getElementById('summary').value = summaryText;
    setProgram(hasResult ? currentProgram : PROGRAM.general);
    const ctx = { source: hasResult ? `placement-${lastResult.type}` : 'placement-contact', assessment: hasResult ? lastResult : null };
    if (window.ElonaLeads) ElonaLeads.setContext(form, ctx); else form._elContext = ctx;
  }
  // Sau khi gửi thành công, "Gửi đăng ký khác" vẫn giữ chương trình gợi ý
  form.addEventListener('elona:lead-sent', () => setProgram(currentProgram));

  // ================================================================== 6. KHỞI ĐỘNG + LIÊN KẾT TRỰC TIẾP
  const HASH = { '#test-en': 'en', '#test-kr': 'kr', '#test-cn': 'cn', '#test-vn': 'vn', '#khao-sat': 'survey', '#survey': 'survey' };
  function route(initial = false) {
    const h = location.hash;
    // Tải lại trang ngay sau khi hoàn thành → hiện lại kết quả thay vì xoá bài
    if (HASH[h] && initial && state.mode === HASH[h] && state.done) { showResult(); return true; }
    if (HASH[h]) { start(HASH[h]); return true; }
    if (h === '#dang-ky' || h === '#consult') { openContact(); return true; }
    return false;
  }
  renderSelect();
  if (!route(true)) show('select', null, false);
  addEventListener('hashchange', () => route());
  root.classList.add('is-ready');
})();
