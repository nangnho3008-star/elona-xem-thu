/* =====================================================================
   ELONA CENTRE — BẢN DỊCH NỘI DUNG BÀI TEST & KHẢO SÁT (tiếng Anh, tiếng Hàn)
   ---------------------------------------------------------------------
   Nạp SAU assets/placement-data.js và TRƯỚC assets/placement.js, chỉ trên en/placement-test.html
   và ko/placement-test.html. Tệp tự nhận ngôn ngữ trang (<html lang="en|ko">) rồi thay phần chữ
   trong window.ELONA_PLACEMENT; câu hỏi và đáp án giữ nguyên (đó là nội dung bài thi).

   Ghép theo mã (id), không theo thứ tự:
     modes     – tên, mô tả, nhóm năng lực, trang phân ban của từng bài
     skills    – tên kỹ năng (khoá = tên tiếng Việt trong placement-data.js)
     notes     – giải thích đáp án (khoá = id câu)
     survey    – câu hỏi khảo sát (khoá = id câu; options: value → nhãn)
     levels    – mức kết quả (khoá = id mức; path theo đúng thứ tự bước)
     rules     – nhóm gợi ý khảo sát (khoá = id nhóm)
     surveyNotes, tierFeedback – theo thứ tự trong placement-data.js
   Khi thêm câu / mức / nhóm mới ở placement-data.js, thêm bản dịch tương ứng ở đây
   (_tools/audit.py báo lỗi nếu thiếu).
   NGUYÊN TẮC NỘI DUNG: giữ đúng tinh thần bản tiếng Việt — chỉ là mức tham chiếu, không cam kết
   điểm số, cấp độ chứng chỉ hay kết quả xét duyệt.
   ===================================================================== */
(() => {
  const I18N = {
    en: {
      PROGRAM: { en: 'English', kr: 'Korean', cn: 'Chinese', vn: 'Vietnamese',
                 tsc: 'TSC High School Online Secondary Program (OSSD)', visa: 'Study Abroad & Student Visa Application Support', general: 'General Consultation' },
      disclaimer: 'This is an initial reference result based on the grammar, vocabulary and reading sections of the online test. Your official level (including listening and speaking) is determined in a placement session with an Elona instructor.',
      modes: {
        en: { name: 'English', title: 'English test', page: 'english.html', blurb: 'From foundations and everyday communication to academic English for IELTS.',
              chips: ['Foundations', 'Communication', 'Academic / IELTS'], tiers: ['Foundations', 'Communication', 'Academic – IELTS'] },
        kr: { name: 'Korean', title: 'Korean test', page: 'korean.html', blurb: 'From beginner to intermediate, aligned with TOPIK levels.',
              chips: ['Beginner', 'Beginner – Intermediate', 'Intermediate / TOPIK'], tiers: ['Beginner (TOPIK I)', 'Beginner – Intermediate', 'Intermediate (TOPIK II)'] },
        cn: { name: 'Chinese', title: 'Chinese test', page: 'chinese.html', blurb: 'From basic to intermediate, aligned with HSK; beginner questions show simplified characters with Pinyin.',
              chips: ['Basic – HSK 1–2', 'HSK 3', 'HSK 4'], tiers: ['Basic (HSK 1–2)', 'Beginner – Intermediate (HSK 3)', 'Intermediate (HSK 4)'] },
        vn: { name: 'Vietnamese', title: 'Vietnamese test (for international learners)', page: 'vietnamese.html', blurb: 'For international learners of Vietnamese.',
              chips: ['Foundations', 'Intermediate', 'Advanced'], tiers: ['Foundations', 'Intermediate', 'Advanced'] },
        survey: { name: 'Pathway survey', title: 'Study Abroad & TSC High School Pathway Survey',
                  blurb: 'For students and parents: find the right direction between the TSC High School program (OSSD) and study in Canada, Korea, China / Taiwan or other countries.',
                  chips: ['Age / grade', 'Language goal', 'OSSD or study abroad'] }
      },
      skills: {
        'Ngữ pháp': 'Grammar', 'Giới từ': 'Prepositions', 'Thì': 'Tenses', 'Hội thoại': 'Conversation', 'Giao tiếp lịch sự': 'Polite communication',
        'Câu điều kiện': 'Conditionals', 'Mệnh đề quan hệ': 'Relative clauses', 'Từ vựng học thuật': 'Academic vocabulary', 'Liên kết ý': 'Linking ideas',
        'Diễn đạt tương đương': 'Paraphrasing', 'Đọc hiểu': 'Reading', 'Đuôi câu': 'Sentence endings', 'Tiểu từ': 'Particles', 'Kính ngữ': 'Honorifics',
        'Từ chỉ đơn vị': 'Counters', 'Ngữ pháp liên kết': 'Connective grammar', 'Nối câu': 'Joining sentences', 'Tính từ': 'Adjectives',
        'Rủ rê / đề nghị': 'Suggestions', 'Danh từ hoá': 'Nominalisation', 'Từ nối': 'Connectors', 'Nguyên nhân': 'Cause', 'Từ vựng': 'Vocabulary',
        'Lượng từ': 'Measure words', 'Phủ định': 'Negation', 'Hỏi giá': 'Asking prices', 'Liên từ': 'Conjunctions', 'Liên từ tăng tiến': 'Additive conjunctions',
        'Câu chữ 把': '把 sentences', 'Bổ ngữ trình độ': 'Degree complements', 'Từ gần nghĩa': 'Synonyms', 'Chính tả – thanh điệu': 'Spelling & tones',
        'Từ loại': 'Word forms', 'Liên kết đoạn': 'Linking sentences'
      },
      notes: {
        'en-01': 'Third-person singular subject + a habit → "goes".', 'en-02': '"two new students" is plural → "are".',
        'en-03': 'Use "on" with days of the week.', 'en-04': '"since" + a point in time, used with the present perfect.',
        'en-05': 'A natural way to accept an invitation: "I\'d love to."', 'en-06': '"Would it be possible…?" is a polite way to make a request.',
        'en-07': 'Second conditional: If + past simple, would + verb.', 'en-08': 'Refers to people and acts as the subject → "who".',
        'en-09': 'It modifies the verb "rose" → the adverb "significantly" (typical of IELTS Writing Task 1 chart descriptions).',
        'en-10': 'A clause giving a reason → "Because".', 'en-11': '"are required to" = "must"; the passive keeps the same meaning.',
        'en-12': 'Main idea: regular practice + timely error correction.',
        'kr-01': '"요즘 매일 아침" (these days, every morning) → a current habit: 공부해요.', 'kr-02': 'The place where an action happens → 에서.',
        'kr-03': 'With a teacher, use the polite ending -어요.', 'kr-04': 'Counting general objects → 개.',
        'kr-05': '-기 전에: before (it rains).', 'kr-06': '-(으)면서: two actions happening at the same time.',
        'kr-07': 'Past tense of an adjective predicate: 자세했어요.', 'kr-08': '-(으)ㄹ까요?: suggesting doing something together.',
        'kr-09': '-는 것: turns a verb into a noun.', 'kr-10': '그래야: "only then…" – a necessary condition.',
        'kr-11': '-는 바람에: a cause that leads to an unwanted result.', 'kr-12': 'Main idea: stage-based goals + reviewing mistakes.',
        'cn-01': '学习 (to study) + 汉语 (Chinese).', 'cn-02': 'The measure word for books: 本.', 'cn-03': 'The negative of 是 is 不是.',
        'cn-04': 'Spoken unit of money: 块.', 'cn-05': 'The pair 虽然……但是…… (although… but…).', 'cn-06': 'The pair 不但……而且…… (not only… but also…).',
        'cn-07': '把 + object + verb + result complement: 把作业做完了.', 'cn-08': 'Verb + 得 + 很 + adjective.', 'cn-09': '认真 ≈ 仔细 (careful, attentive).',
        'cn-10': '这样: "that way…" – introduces a consequence.', 'cn-11': '取消 (cancel) goes with activities and events.',
        'cn-12': 'Main idea: stage-based goals + reviewing mistakes.',
        'vn-02': '"cho em hỏi… ạ" shows politeness.', 'vn-03': '"dời" = to move to another time.', 'vn-05': '"Tuy… vẫn…" expresses contrast.'
      },
      survey: {
        role: { prompt: 'Who is answering this survey?', options: { student: 'Student / learner', parent: 'Parent', both: 'Student and parent together' } },
        grade: { prompt: 'What is the learner’s current age or grade?',
                 options: { g6_8: 'Middle school (grades 6–8)', g9_10: 'Grades 9–10', g11_12: 'Grades 11–12', grad: 'Finished high school', adult: 'University student or working adult' } },
        goal: { prompt: 'What is the main study goal for the next 1–3 years?',
                options: { ossd: 'Canadian high school diploma (OSSD) through TSC High School', canada: 'College / university in Canada', korea: 'Study in Korea',
                           china: 'Study in China / Taiwan', intl: 'Study in another country', undecided: 'Not decided yet – need advice' } },
        targetLang: { prompt: 'Which main language does the learner need for that goal?', options: { en: 'English', kr: 'Korean', cn: 'Chinese', unsure: 'Not sure' } },
        langLevel: { prompt: 'Current level in that language (self-assessed)?', hint: 'You can take a language test for a clearer reference level.',
                     options: { new: 'Beginner', basic: 'Basic communication', mid: 'Intermediate – reads and writes paragraphs fairly well', cert: 'Already have a certificate (IELTS / TOPIK / HSK…)' } },
        timeline: { prompt: 'When do you plan to start studying or apply?',
                    options: { m3: 'Within the next 3 months', m6: 'In 3–6 months', m12: 'In 6–12 months', later: 'After 12 months / exploring early' } },
        docs: { prompt: 'Are academic documents (school reports, transcripts, diplomas) ready?',
                options: { ready: 'Yes, all originals are available', partial: 'Partly – some need to be added', none: 'Not prepared yet' } },
        priority: { prompt: 'What matters most to your family right now?',
                    options: { plan: 'A clear pathway and close progress tracking', cost: 'A transparent process and costs', link: 'Linking academics, language and applications', time: 'Meeting the planned timeline' } }
      },
      ENTRY: ['Placement session with an instructor', 'Confirms your level across all four skills (including listening and speaking) to set the starting stage.'],
      STAGE: { s1: 'Stage 01 – Foundations & Everyday Communication', s2: 'Stage 02 – Application & Skill Expansion', s3: 'Stage 03 – Advanced Study & Learning Outcomes Alignment' },
      tierFeedback: [['Solid', 'Good grasp of this part.'], ['Fair', 'Some foundation; needs more practice.'], ['Needs work', 'Prioritise reviewing this part.']],
      levels: {
        'en-3': { title: 'Upper-intermediate – ready for exam preparation', ref: 'Broadly comparable to CEFR B1+ or above',
                  summary: 'A fairly solid grasp of grammar and reading, able to handle academic sentences and paraphrasing. Suited to the advanced stage, building academic accuracy toward certificate goals such as IELTS.',
                  path: ['ENTRY', ['s3', 'IELTS practice by skill; detailed Writing and Speaking feedback against the assessment criteria.'], ['Set a certificate goal & exam date', 'The goal is agreed based on assessment results during the course.']] },
        'en-2': { title: 'Intermediate', ref: 'Broadly comparable to CEFR A2–B1',
                  summary: 'You have core vocabulary and grammar and can communicate in familiar situations. Suited to the stage that strengthens reading, writing and clear expression of opinions before moving on to academic English.',
                  path: ['ENTRY', ['s2', 'Reading short articles, writing coherent paragraphs and emails, responding in study and work situations.'], ['s3', 'Move on to IELTS or academic English after the end-of-stage assessment.']] },
        'en-1': { title: 'Beginner / Elementary', ref: 'Broadly comparable to CEFR A1',
                  summary: 'Best to start with pronunciation, basic sentence structures, core vocabulary and simple communication to build a solid base.',
                  path: ['ENTRY', ['s1', 'IPA pronunciation, topic-based vocabulary, basic listening and speaking.'], ['s2', 'Expand reading, writing and communication for study and work.']] },
        'kr-3': { title: 'Intermediate – TOPIK II preparation', ref: 'Broadly comparable to TOPIK II levels 3–4',
                  summary: 'A good grasp of connective grammar and reading. Suited to an advanced pathway focusing on skills, upper-level reading and writing, and a TOPIK II goal.',
                  path: ['ENTRY', ['s3', 'TOPIK II practice by section; detailed correction of 쓰기 (writing).'], ['Set a TOPIK level goal & suitable exam', 'The goal is agreed based on assessment results during the course.']] },
        'kr-2': { title: 'Beginner – Intermediate', ref: 'Broadly comparable to TOPIK I level 2 – TOPIK II level 3',
                  summary: 'You know connective patterns and basic communication situations. Suited to building topic vocabulary, reading and short paragraph writing.',
                  path: ['ENTRY', ['s2', 'Connective grammar, topic-based reading, short paragraph writing and situational conversation.'], ['s3', 'Move on to TOPIK II preparation after the end-of-stage assessment.']] },
        'kr-1': { title: 'Beginner / Elementary', ref: 'Broadly comparable to TOPIK I level 1',
                  summary: 'Best to start with Hangul, pronunciation, particles, polite sentence endings and basic everyday vocabulary.',
                  path: ['ENTRY', ['s1', 'Hangul, pronunciation, particles and polite endings, everyday conversation.'], ['s2', 'Expand connective grammar and short reading and writing.']] },
        'cn-3': { title: 'Intermediate – HSK 4+ preparation', ref: 'Broadly comparable to HSK 4 or above',
                  summary: 'Fairly strong vocabulary, connective structures and reading. Suited to an advanced pathway with in-depth reading and writing and an HSK / HSKK goal.',
                  path: ['ENTRY', ['s3', 'HSK practice by section, writing and HSKK (speaking).'], ['Set an HSK level goal & suitable exam', 'The goal is agreed based on assessment results during the course.']] },
        'cn-2': { title: 'Beginner – Intermediate', ref: 'Broadly comparable to HSK 3',
                  summary: 'You know connective patterns and familiar situations. Suited to expanding topic vocabulary, reading without Pinyin and expressing ideas more coherently.',
                  path: ['ENTRY', ['s2', '把 sentences, complements and conjunctions; reading paragraphs and writing complete sentences.'], ['s3', 'Move on to HSK 4 preparation after the end-of-stage assessment.']] },
        'cn-1': { title: 'Beginner / Elementary', ref: 'Broadly comparable to HSK 1–2',
                  summary: 'Best to start with Pinyin, tones, basic characters, measure words and everyday sentence patterns.',
                  path: ['ENTRY', ['s1', 'Pinyin and tones, common characters, basic conversation patterns.'], ['s2', 'Expand grammar and gradually rely less on Pinyin when reading.']] },
        'vn-3': { title: 'Intermediate – Advanced', ref: '',
                  summary: 'Good reading, sensitivity to nuances between words and linking of ideas. Suited to in-depth expression, presenting arguments and academic or professional communication.',
                  path: ['ENTRY', ['s3', 'In-depth expression, writing and presentations on academic or work topics.'], ['A specific goal for using Vietnamese', 'Study, work or professional communication – agreed in the consultation.']] },
        'vn-2': { title: 'Lower intermediate', ref: '',
                  summary: 'You know common expressions and how to link sentences. Suited to building topic vocabulary, reading texts and communicating more naturally.',
                  path: ['ENTRY', ['s2', 'Topic-based vocabulary, linking sentences, reading everyday texts.'], ['s3', 'Move on to in-depth expression after the end-of-stage assessment.']] },
        'vn-1': { title: 'Beginner / Foundations', ref: '',
                  summary: 'Best to start with pronunciation, the six tones, everyday vocabulary and simple conversation patterns.',
                  path: ['ENTRY', ['s1', 'Pronunciation and tones, everyday vocabulary, daily conversation.'], ['s2', 'Expand vocabulary and read short texts.']] }
      },
      rules: {
        'tsc-lang-first': { tag: 'TSC High School • Strengthen English first', title: 'Strengthen English before starting TSC High School credits',
          summary: 'Courses in the TSC High School program are taught and assessed in English. At the current English level, the suitable direction is to strengthen academic English and online self-study skills first, then start earning credits once ready.',
          path: [['Assess English & current academic results', 'Take the English test and a placement session to set the starting point.'],
                 ['Strengthen academic English at Elona', 'English Division – the stage that matches your assessment, getting used to how the Canadian program teaches and assesses.'],
                 ['Start earning TSC High School credits', 'Plan courses with the family once the program’s entry requirements are met.'],
                 ['Complete the OSSD & plan the next step', 'Regular progress reviews; preparation of college / university transition applications.']],
          links: [['TSC High School program', 'tsc-high-school.html'], ['English Division', 'english.html']] },
        'tsc-pathway': { tag: 'TSC High School • OSSD', title: 'TSC High School pathway toward university',
          summary: 'Your goal and current language foundation make it worth considering the TSC High School program as guided online learning, leading to the OSSD and preparing for college / university transition.',
          path: [['Assess ability & academic results', 'Review grade, transcripts and English level to set the starting phase.'],
                 ['Plan credits by phase', 'Agree on courses, a weekly schedule and completion milestones with the family.'],
                 ['Study & regular progress reviews', 'Elona coordinates learning, adds support when needed and updates parents on progress.'],
                 ['Complete the OSSD & transition applications', 'Choose fields and institutions and prepare transition applications.']],
          links: [['TSC High School program', 'tsc-high-school.html']] },
        'lang-then-visa': { tag: 'Language first • Application later', title: 'Strengthen the language before preparing a study-abroad application',
          summary: 'Language requirements are an important part of a study-abroad application. At your current level, the suitable direction is to build the language for your target country, while listing documents and preparation milestones in parallel so time does not run short.',
          path: [['Assess language & study-abroad goals', 'Take a language test and compare the general requirements of the market and the desired intake.'],
                 ['Learn the language for the target country', '{lang} – starting from the stage that matches your assessment.'],
                 ['Document checklist & preparation', 'Prepare academic and identity documents in parallel, according to each country’s rules.'],
                 ['Study plan, interview & submission', 'Decisions are made by the competent authorities.']],
          links: [['{lang}', '{langPage}'], ['Study Abroad & Student Visa Application Support', 'study-abroad-visa.html']] },
        'visa-direct': { tag: 'Student visa', title: 'Direct study-abroad & visa pathway advice',
          summary: 'Your goal and current language foundation make it suitable to start reviewing a study-abroad application. The first step is to compare goals, timelines and the actual state of your documents, then prepare step by step according to the reviewing authority’s rules.',
          path: [['Pathway advising & suitability review', 'Compare goals, intake, language and existing documents.'],
                 ['Document checklist & preparation', 'Identity, academic, language and financial documents – according to each country’s rules.'],
                 ['Study plan & interview practice', 'Prepare a clear presentation that is consistent with your documents.'],
                 ['Submission & follow-up', 'Guidance on additional documents when requested; decisions are made by the competent authorities.']],
          links: [['Study Abroad & Student Visa Application Support', 'study-abroad-visa.html']] },
        'school-abroad-early': { tag: 'Combined pathway', title: 'Combined pathway: language + early study-abroad planning',
          summary: 'The learner is still at school and is considering study abroad. The suitable direction is to build the language for the target country now, keep academic results steady and set application milestones according to the expected intake.',
          path: [['Assess language & academic results', 'Set the starting point and the time left until the intake.'],
                 ['Learn the language for the target country', '{lang} – following Elona’s three-stage pathway.'],
                 ['Set application milestones', 'Document checklist, certificate exam timing (if needed) and a study plan.']],
          links: [['{lang}', '{langPage}'], ['Study Abroad & Student Visa Application Support', 'study-abroad-visa.html']] },
        'general': { tag: 'General consultation', title: 'General consultation to choose a suitable direction',
          summary: 'The goal is not yet clear, or there are several options. A 1:1 consultation will compare directions with your family (TSC High School, study abroad by market, learning a language first) based on actual ability and documents.',
          path: [['1:1 consultation – clarify goals', 'Discuss ability, preferred fields of study, budget and timelines.'],
                 ['Assess language & academics', 'Take a language test for a reference level.'],
                 ['Choose a pathway & plan', 'Agree on a direction and the next steps.']],
          links: [['TSC High School program', 'tsc-high-school.html'], ['Study Abroad & Student Visa Application Support', 'study-abroad-visa.html']] }
      },
      surveyNotes: [
        'At middle-school level, the suitable phase is preparation: strengthening academic English and self-study skills before starting high-school courses.',
        'The timeline is close while academic documents are incomplete: book a consultation soon to list the documents needed and re-check a feasible intake.',
        'For study in Korea, the language requirement (Korean or English) depends on the program – it will be checked specifically during the consultation.',
        'For study in China / Taiwan, the language requirement (Chinese or English) depends on the program – it will be checked specifically during the consultation.',
        'The scope of work and service fees are itemised clearly and agreed before work begins.'
      ]
    },

    ko: {
      PROGRAM: { en: '영어', kr: '한국어', cn: '중국어', vn: '한국인을 위한 베트남어 과정',
                 tsc: '캐나다 고등학교 연계 과정 – TSC High School (OSSD)', visa: '유학 비자 서류 상담 및 준비 지원', general: '종합 상담' },
      disclaimer: '온라인 테스트의 문법·어휘·독해 영역을 바탕으로 한 초기 참고 결과입니다. 공식 수준(듣기·말하기 포함)은 Elona 강사와 함께하는 레벨 진단에서 확인합니다.',
      modes: {
        en: { name: '영어', title: '영어 테스트', page: 'english-course.html', blurb: '기초와 의사소통부터 IELTS 대비 학업 영어까지 확인합니다.',
              chips: ['기초', '의사소통', '학업 / IELTS'], tiers: ['기초', '의사소통', '학업 – IELTS'] },
        kr: { name: '한국어', title: '한국어 테스트', page: 'korean-course.html', blurb: '한국어를 배우는 학습자를 위한 테스트로, 초급부터 중급까지 TOPIK 급수를 기준으로 합니다.',
              chips: ['초급', '초·중급', '중급 / TOPIK'], tiers: ['초급 (TOPIK I)', '초·중급', '중급 (TOPIK II)'] },
        cn: { name: '중국어', title: '중국어 테스트', page: 'chinese-course.html', blurb: '기초부터 중급까지 HSK를 기준으로 하며, 초급 문항은 간체자와 병음을 함께 제공합니다.',
              chips: ['기초 – HSK 1~2급', 'HSK 3급', 'HSK 4급'], tiers: ['기초 (HSK 1~2급)', '초·중급 (HSK 3급)', '중급 (HSK 4급)'] },
        vn: { name: '베트남어', title: '베트남어 테스트 (외국인 학습자용)', page: 'vietnamese-course.html', blurb: '베트남어를 배우는 외국인 학습자를 위한 테스트입니다. 문항은 베트남어로 제시됩니다.',
              chips: ['기초', '중급', '고급'], tiers: ['기초', '중급', '고급'] },
        survey: { name: '진로 설문', title: '유학·TSC High School 진로 설문',
                  blurb: '학생과 학부모님을 위한 설문입니다. TSC High School 과정(OSSD)과 캐나다, 한국, 중국·대만 또는 기타 국가 유학 중 알맞은 방향을 찾아봅니다.',
                  chips: ['연령 / 학년', '외국어 목표', 'OSSD 또는 유학'] }
      },
      skills: {
        'Ngữ pháp': '문법', 'Giới từ': '전치사', 'Thì': '시제', 'Hội thoại': '대화', 'Giao tiếp lịch sự': '공손한 표현',
        'Câu điều kiện': '조건문', 'Mệnh đề quan hệ': '관계절', 'Từ vựng học thuật': '학업 어휘', 'Liên kết ý': '논리 연결',
        'Diễn đạt tương đương': '같은 의미 표현', 'Đọc hiểu': '독해', 'Đuôi câu': '종결 어미', 'Tiểu từ': '조사', 'Kính ngữ': '높임말',
        'Từ chỉ đơn vị': '단위 명사', 'Ngữ pháp liên kết': '연결 문법', 'Nối câu': '문장 연결', 'Tính từ': '형용사',
        'Rủ rê / đề nghị': '제안·권유', 'Danh từ hoá': '명사화', 'Từ nối': '접속 표현', 'Nguyên nhân': '원인', 'Từ vựng': '어휘',
        'Lượng từ': '양사', 'Phủ định': '부정', 'Hỏi giá': '가격 묻기', 'Liên từ': '접속사', 'Liên từ tăng tiến': '점층 접속사',
        'Câu chữ 把': '把 구문', 'Bổ ngữ trình độ': '정도보어', 'Từ gần nghĩa': '유의어', 'Chính tả – thanh điệu': '철자·성조',
        'Từ loại': '품사', 'Liên kết đoạn': '문장 간 연결'
      },
      notes: {
        'en-01': '3인칭 단수 주어 + 습관 → "goes".', 'en-02': '"two new students"는 복수 → "are".',
        'en-03': '요일 앞에는 "on"을 씁니다.', 'en-04': '"since" + 시점, 현재완료와 함께 씁니다.',
        'en-05': '초대를 자연스럽게 수락하는 표현: "I\'d love to."', 'en-06': '"Would it be possible…?"는 공손하게 요청하는 표현입니다.',
        'en-07': '가정법 과거(2형식 조건문): If + 과거형, would + 동사원형.', 'en-08': '사람을 가리키며 주어 역할 → "who".',
        'en-09': '동사 "rose"를 꾸미므로 부사 "significantly" (IELTS Writing Task 1 그래프 묘사에서 자주 쓰임).',
        'en-10': '이유를 나타내는 절 → "Because".', 'en-11': '"are required to" = "must"; 수동태로 같은 의미를 유지합니다.',
        'en-12': '요지: 꾸준한 연습 + 제때 오류 수정.',
        'kr-01': '"요즘 매일 아침" → 현재의 습관: 공부해요.', 'kr-02': '행동이 일어나는 장소 → 에서.',
        'kr-03': '선생님께는 공손한 어미 -어요를 씁니다.', 'kr-04': '일반적인 물건을 셀 때 → 개.',
        'kr-05': '-기 전에: (비가 오기) 전에.', 'kr-06': '-(으)면서: 두 가지 일이 동시에 일어남.',
        'kr-07': '형용사 서술어의 과거형: 자세했어요.', 'kr-08': '-(으)ㄹ까요?: 함께 하자고 제안함.',
        'kr-09': '-는 것: 동사를 명사처럼 만듦.', 'kr-10': '그래야: "그렇게 해야…" – 필요 조건.',
        'kr-11': '-는 바람에: 원하지 않은 결과의 원인.', 'kr-12': '요지: 단계별 목표 + 오답 정리.',
        'cn-01': '学习(공부하다) + 汉语(중국어).', 'cn-02': '책의 양사: 本.', 'cn-03': '是의 부정형은 不是.',
        'cn-04': '구어에서 쓰는 화폐 단위: 块.', 'cn-05': '虽然……但是……(비록 …지만 …) 구문.', 'cn-06': '不但……而且……(…뿐만 아니라 …도) 구문.',
        'cn-07': '把 + 목적어 + 동사 + 결과보어: 把作业做完了.', 'cn-08': '동사 + 得 + 很 + 형용사.', 'cn-09': '认真 ≈ 仔细(꼼꼼하다, 성실하다).',
        'cn-10': '这样: "그렇게 하면…" – 결과를 이어 줌.', 'cn-11': '取消(취소하다)는 활동·행사와 함께 씁니다.',
        'cn-12': '요지: 단계별 목표 + 오답 정리.',
        'vn-02': '"cho em hỏi… ạ"는 공손함을 나타냅니다.', 'vn-03': '"dời" = 다른 시간으로 옮기다.', 'vn-05': '"Tuy… vẫn…"은 대조를 나타냅니다.'
      },
      survey: {
        role: { prompt: '이 설문에 누가 응답하십니까?', options: { student: '학생 / 학습자', parent: '학부모', both: '학생과 학부모가 함께' } },
        grade: { prompt: '학습자의 현재 연령 또는 학년은 어떻게 됩니까?',
                 options: { g6_8: '중학생 (6~8학년)', g9_10: '9~10학년', g11_12: '11~12학년', grad: '고등학교 졸업', adult: '대학생 또는 직장인' } },
        goal: { prompt: '앞으로 1~3년간의 주요 학업 목표는 무엇입니까?',
                options: { ossd: 'TSC High School 과정을 통한 캐나다 고등학교 졸업장(OSSD)', canada: '캐나다 칼리지 / 대학 진학', korea: '한국 유학',
                           china: '중국 / 대만 유학', intl: '기타 국가 유학', undecided: '아직 정하지 않음, 상담 필요' } },
        targetLang: { prompt: '그 목표를 위해 주로 필요한 외국어는 무엇입니까?', options: { en: '영어', kr: '한국어', cn: '중국어', unsure: '잘 모르겠음' } },
        langLevel: { prompt: '해당 외국어의 현재 수준은 어느 정도입니까? (자기 평가)', hint: '언어 테스트를 해 보시면 더 분명한 참고 수준을 확인할 수 있습니다.',
                     options: { new: '처음 시작', basic: '기본 의사소통 가능', mid: '중급 – 단락 읽기·쓰기가 비교적 가능', cert: '자격증 보유 (IELTS / TOPIK / HSK 등)' } },
        timeline: { prompt: '학습 시작 또는 서류 제출은 언제로 예정하고 계십니까?',
                    options: { m3: '3개월 이내', m6: '3~6개월 이내', m12: '6~12개월 이내', later: '12개월 이후 / 미리 알아보는 중' } },
        docs: { prompt: '학업 서류(생활기록부, 성적표, 졸업장)는 준비되어 있습니까?',
                options: { ready: '원본이 모두 있음', partial: '일부 있음, 보완 필요', none: '아직 준비하지 않음' } },
        priority: { prompt: '지금 가정에서 가장 중요하게 생각하시는 것은 무엇입니까?',
                    options: { plan: '명확한 로드맵과 꼼꼼한 진도 관리', cost: '투명한 절차와 비용', link: '학업, 외국어, 서류 준비의 연계', time: '예정한 일정에 맞추기' } }
      },
      ENTRY: ['강사와 함께하는 레벨 진단', '듣기·말하기를 포함한 4개 영역의 수준을 확인하여 시작 단계를 확정합니다.'],
      STAGE: { s1: '1단계 – 기초 및 기본 의사소통', s2: '2단계 – 활용 및 역량 확장', s3: '3단계 – 심화 및 학습 성과 정리' },
      tierFeedback: [['탄탄함', '이 부분을 잘 이해하고 있습니다.'], ['보통', '기초는 있으나 보강이 필요합니다.'], ['보강 필요', '이 부분을 우선 복습하시기를 권합니다.']],
      levels: {
        'en-3': { title: '중상급 – 자격시험 준비 가능', ref: 'CEFR B1+ 이상 수준을 기준으로 함',
                  summary: '문법과 독해 기초가 비교적 탄탄하며, 학업 문장과 같은 의미 표현을 다룰 수 있습니다. IELTS 등 자격시험 목표에 맞춰 학업 영어의 정확도를 높이는 심화 단계가 적합합니다.',
                  path: ['ENTRY', ['s3', 'IELTS 영역별 연습, 채점 기준에 따른 Writing·Speaking 상세 첨삭.'], ['자격시험 목표와 응시 시기 설정', '학습 중 평가 결과를 바탕으로 목표를 협의합니다.']] },
        'en-2': { title: '중급', ref: 'CEFR A2~B1 수준을 기준으로 함',
                  summary: '기본 어휘와 문법을 갖추고 익숙한 상황에서 소통할 수 있습니다. 학업 영어로 넘어가기 전에 읽기·쓰기와 의견 표현을 다지는 단계가 적합합니다.',
                  path: ['ENTRY', ['s2', '짧은 기사 읽기, 단락·이메일 쓰기, 학업·업무 상황 대응 연습.'], ['s3', '단계 종료 평가 후 IELTS 또는 학업 영어로 진행합니다.']] },
        'en-1': { title: '입문 / 초급', ref: 'CEFR A1 수준을 기준으로 함',
                  summary: '발음, 기본 문장 구조, 핵심 어휘와 간단한 의사소통부터 시작하여 기초를 탄탄히 다지는 것이 적합합니다.',
                  path: ['ENTRY', ['s1', 'IPA 발음, 주제별 어휘, 기본 듣기·말하기.'], ['s2', '학업·업무를 위한 읽기·쓰기와 의사소통 확장.']] },
        'kr-3': { title: '중급 – TOPIK II 준비', ref: 'TOPIK II 3~4급 수준을 기준으로 함',
                  summary: '연결 문법과 독해를 잘 이해하고 있습니다. 영역별 심화 훈련, 고급 읽기·쓰기와 TOPIK II 목표에 맞춘 과정이 적합합니다.',
                  path: ['ENTRY', ['s3', 'TOPIK II 영역별 연습, 쓰기 상세 첨삭.'], ['TOPIK 목표 급수와 응시 시기 설정', '학습 중 평가 결과를 바탕으로 목표를 협의합니다.']] },
        'kr-2': { title: '초·중급', ref: 'TOPIK I 2급 ~ TOPIK II 3급 수준을 기준으로 함',
                  summary: '연결 표현과 기본 의사소통 상황을 익혔습니다. 주제별 어휘, 독해와 짧은 단락 쓰기를 넓히는 단계가 적합합니다.',
                  path: ['ENTRY', ['s2', '연결 문법, 주제별 독해, 짧은 단락 쓰기와 상황별 회화.'], ['s3', '단계 종료 평가 후 TOPIK II 준비로 진행합니다.']] },
        'kr-1': { title: '입문 / 초급', ref: 'TOPIK I 1급 수준을 기준으로 함',
                  summary: '한글, 발음, 조사, 공손한 문장 어미와 기본 생활 어휘부터 시작하는 것이 적합합니다.',
                  path: ['ENTRY', ['s1', '한글, 발음, 조사와 공손한 어미, 일상 회화.'], ['s2', '연결 문법과 짧은 읽기·쓰기 확장.']] },
        'cn-3': { title: '중급 – HSK 4급 이상 준비', ref: 'HSK 4급 이상 수준을 기준으로 함',
                  summary: '어휘, 연결 구조, 독해가 비교적 탄탄합니다. 심화 읽기·쓰기와 HSK / HSKK 목표에 맞춘 고급 과정이 적합합니다.',
                  path: ['ENTRY', ['s3', 'HSK 영역별 연습, 쓰기와 HSKK(말하기) 연습.'], ['HSK 목표 급수와 응시 시기 설정', '학습 중 평가 결과를 바탕으로 목표를 협의합니다.']] },
        'cn-2': { title: '초·중급', ref: 'HSK 3급 수준을 기준으로 함',
                  summary: '연결 표현과 익숙한 상황의 문형을 익혔습니다. 주제별 어휘를 넓히고 병음 없이 읽으며 더 조리 있게 표현하는 단계가 적합합니다.',
                  path: ['ENTRY', ['s2', '把 구문, 보어, 접속사; 단락 읽기와 완전한 문장 쓰기.'], ['s3', '단계 종료 평가 후 HSK 4급 준비로 진행합니다.']] },
        'cn-1': { title: '입문 / 초급', ref: 'HSK 1~2급 수준을 기준으로 함',
                  summary: '병음, 성조, 기본 한자, 양사와 일상 회화 문형부터 시작하는 것이 적합합니다.',
                  path: ['ENTRY', ['s1', '병음·성조, 자주 쓰는 한자, 기본 회화 문형.'], ['s2', '문법을 넓히고 읽을 때 병음 의존도를 점차 줄입니다.']] },
        'vn-3': { title: '중급 – 고급', ref: '',
                  summary: '독해, 어휘의 뉘앙스 구분, 논리 연결이 비교적 좋습니다. 심화 표현, 논점 발표와 학업·업무 의사소통 과정이 적합합니다.',
                  path: ['ENTRY', ['s3', '학업·업무 주제의 심화 표현, 글쓰기와 발표.'], ['베트남어 활용 목표 구체화', '학업, 업무 또는 전문 분야 의사소통 – 상담에서 협의합니다.']] },
        'vn-2': { title: '초·중급', ref: '',
                  summary: '자주 쓰는 표현과 문장 연결을 익혔습니다. 주제별 어휘, 글 읽기와 더 자연스러운 의사소통을 넓히는 단계가 적합합니다.',
                  path: ['ENTRY', ['s2', '주제별 어휘, 문장 연결, 실용문 읽기.'], ['s3', '단계 종료 평가 후 심화 표현 과정으로 진행합니다.']] },
        'vn-1': { title: '입문 / 기초', ref: '',
                  summary: '발음, 6개 성조, 일상 어휘와 간단한 회화 문형부터 시작하는 것이 적합합니다.',
                  path: ['ENTRY', ['s1', '발음·성조, 생활 어휘, 일상 회화.'], ['s2', '어휘를 넓히고 짧은 글을 읽습니다.']] }
      },
      rules: {
        'tsc-lang-first': { tag: 'TSC High School • 영어 먼저 보강', title: 'TSC High School 학점 이수 전에 영어를 먼저 보강',
          summary: 'TSC High School 과정의 과목은 영어로 수업하고 평가합니다. 현재 영어 수준에서는 학업 영어와 온라인 자기주도 학습 능력을 먼저 다진 뒤, 준비가 되었을 때 학점 이수를 시작하는 방향이 적합합니다.',
          path: [['영어 및 현재 학업 성적 진단', '영어 테스트와 레벨 진단으로 출발 수준을 확인합니다.'],
                 ['Elona에서 학업 영어 보강', '영어 분과 – 진단 결과에 맞는 단계에서 캐나다 과정의 수업·평가 방식에 익숙해집니다.'],
                 ['TSC High School 학점 이수 시작', '프로그램의 입학 요건을 충족하면 가정과 함께 과목 계획을 세웁니다.'],
                 ['OSSD 이수 및 진학 준비', '정기적으로 진도를 확인하고 칼리지·대학 진학 서류를 준비합니다.']],
          links: [['TSC High School 과정', 'family-programs.html#tsc'], ['영어 분과', 'english-course.html']] },
        'tsc-pathway': { tag: 'TSC High School • OSSD', title: '대학 진학으로 이어지는 TSC High School 로드맵',
          summary: '목표와 현재 외국어 기초를 볼 때, OSSD 취득과 칼리지·대학 진학 준비를 목표로 관리형 온라인 학습인 TSC High School 과정을 검토해 볼 만합니다.',
          path: [['역량 및 학업 성적 진단', '학년, 성적표, 영어 수준을 확인하여 시작 단계를 정합니다.'],
                 ['단계별 학점 계획', '가정과 함께 과목, 주간 학습 일정, 이수 목표 시점을 협의합니다.'],
                 ['학습 및 정기 진도 확인', 'Elona가 학습을 조율하고 필요 시 보충하며 학부모님께 진도를 안내합니다.'],
                 ['OSSD 이수 및 진학 서류', '전공·학교 방향을 정하고 진학 서류를 준비합니다.']],
          links: [['TSC High School 과정', 'family-programs.html#tsc']] },
        'lang-then-visa': { tag: '외국어 먼저 • 유학 서류는 그다음', title: '유학 서류 준비 전에 외국어를 먼저 보강',
          summary: '외국어 요건은 유학 서류의 중요한 부분입니다. 현재 수준에서는 목표 국가에 맞는 외국어 기초를 쌓으면서, 서류 목록과 준비 일정을 함께 세워 시간에 쫓기지 않도록 하는 방향이 적합합니다.',
          path: [['외국어 및 유학 목표 진단', '언어 테스트를 하고 목표 국가의 일반 요건과 희망 입학 시기를 비교합니다.'],
                 ['목표 국가에 맞는 외국어 학습', '{lang} – 진단 결과에 맞는 단계에서 시작합니다.'],
                 ['서류 목록 작성 및 정리', '국가별 규정에 따라 학업·신분 서류를 함께 준비합니다.'],
                 ['학업 계획, 면접 및 서류 제출', '심사 결과는 관계 기관이 결정합니다.']],
          links: [['{lang}', '{langPage}'], ['유학 비자 서류 상담 및 준비 지원', 'index.html#visa']] },
        'visa-direct': { tag: '유학 비자', title: '유학 비자 로드맵 바로 상담',
          summary: '목표와 현재 외국어 기초를 볼 때 유학 서류 검토를 시작하기에 적합합니다. 먼저 목표, 일정, 실제 서류 상황을 확인한 뒤 심사 기관의 규정에 따라 단계별로 준비합니다.',
          path: [['진로 상담 및 적합성 검토', '목표, 입학 시기, 외국어, 현재 서류를 확인합니다.'],
                 ['서류 목록 작성 및 정리', '신분, 학업, 외국어, 재정 서류 – 국가별 규정에 따릅니다.'],
                 ['학업 계획 및 면접 연습', '서류와 일관된 내용으로 분명하게 설명할 수 있도록 준비합니다.'],
                 ['서류 제출 및 진행 확인', '보완 요청 시 안내해 드리며, 결과는 관계 기관이 결정합니다.']],
          links: [['유학 비자 서류 상담 및 준비 지원', 'index.html#visa']] },
        'school-abroad-early': { tag: '연계 로드맵', title: '연계 로드맵: 외국어 + 조기 유학 준비',
          summary: '학습자가 아직 재학 중이며 유학을 계획하고 있습니다. 지금부터 목표 국가에 맞는 외국어 기초를 쌓고, 학업 성적을 안정적으로 유지하며, 예정 입학 시기에 맞춰 서류 준비 일정을 세우는 방향이 적합합니다.',
          path: [['외국어 및 학업 성적 진단', '출발 수준과 입학까지 남은 기간을 확인합니다.'],
                 ['목표 국가에 맞는 외국어 학습', '{lang} – Elona의 3단계 과정에 따라 학습합니다.'],
                 ['서류 준비 일정 수립', '서류 목록, 자격시험 응시 시기(필요 시), 학업 계획을 정합니다.']],
          links: [['{lang}', '{langPage}'], ['유학 비자 서류 상담 및 준비 지원', 'index.html#visa']] },
        'general': { tag: '종합 상담', title: '알맞은 방향을 찾기 위한 종합 상담',
          summary: '목표가 아직 분명하지 않거나 여러 선택지가 있습니다. 1:1 상담에서 실제 역량과 서류를 바탕으로 TSC High School 과정, 국가별 유학, 외국어 우선 학습 등 여러 방향을 가정과 함께 비교합니다.',
          path: [['1:1 상담 – 목표 정리', '역량, 희망 전공, 예산, 일정에 대해 이야기합니다.'],
                 ['외국어 및 학업 진단', '언어 테스트로 참고 수준을 확인합니다.'],
                 ['로드맵 선택 및 계획 수립', '방향과 다음 단계를 함께 정합니다.']],
          links: [['TSC High School 과정', 'family-programs.html#tsc'], ['유학 비자 서류 상담 및 준비 지원', 'index.html#visa']] }
      },
      surveyNotes: [
        '중학교 단계에서는 고등학교 과목을 시작하기 전에 학업 영어와 자기주도 학습 능력을 다지는 준비 단계가 적합합니다.',
        '예정 시기가 가까운데 학업 서류가 아직 갖추어지지 않았습니다. 서둘러 상담을 예약하여 필요한 서류 목록을 정리하고 가능한 입학 시기를 다시 확인하시기를 권합니다.',
        '한국 유학의 외국어 요건(한국어 또는 영어)은 과정마다 다르며, 상담 시 구체적으로 확인해 드립니다.',
        '중국·대만 유학의 외국어 요건(중국어 또는 영어)은 과정마다 다르며, 상담 시 구체적으로 확인해 드립니다.',
        '업무 범위와 서비스 비용은 항목별로 명확히 안내하고 시작 전에 협의합니다.'
      ]
    }
  };

  // ------------------------------------------------------------------ áp bản dịch vào dữ liệu gốc
  const D = typeof window !== 'undefined' && window.ELONA_PLACEMENT;
  const lang = (typeof document !== 'undefined' && document.documentElement.lang || 'vi').slice(0, 2);
  const L = I18N[lang];
  if (typeof window !== 'undefined') window.ELONA_PLACEMENT_I18N = I18N;   // để _tools/audit.py kiểm tra đủ bản dịch
  if (!D || !L) return;
  const { questionsData: Q, resultRules: R, placementConfig: CFG, PROGRAM } = D;
  const missing = [];

  // Tên chương trình: dữ liệu gốc lưu chuỗi tiếng Việt → đổi sang tên trong form của trang EN/KO
  const progKey = {};
  Object.entries(PROGRAM).forEach(([k, v]) => { progKey[v] = k; });
  const prog = p => (progKey[p] ? L.PROGRAM[progKey[p]] : p);
  Object.assign(PROGRAM, L.PROGRAM);

  CFG.disclaimer = L.disclaimer;
  CFG.storageKey = `${CFG.storageKey}-${lang}`;   // bài làm dở của mỗi ngôn ngữ giữ riêng

  Object.entries(Q).forEach(([m, d]) => {
    Object.assign(d, L.modes[m] || {});
    d.questions.forEach(q => {
      if (d.type === 'test') {
        q.skill = L.skills[q.skill] || (missing.push(`skill "${q.skill}"`), q.skill);
        if (q.note) q.note = L.notes[q.id] || (missing.push(`note ${q.id}`), q.note);
      } else {
        const t = L.survey[q.id];
        if (!t) { missing.push(`survey ${q.id}`); return; }
        q.prompt = t.prompt;
        if (q.hint) q.hint = t.hint || q.hint;
        q.options.forEach(o => { o.label = t.options[o.value] || (missing.push(`survey ${q.id}.${o.value}`), o.label); });
      }
    });
  });

  const step = (orig, tr) => {
    if (tr === 'ENTRY') return { ...orig, title: L.ENTRY[0], text: L.ENTRY[1] };
    return { ...orig, title: L.STAGE[tr[0]] || tr[0], text: tr[1] };
  };
  Object.values(R.levels).forEach(list => list.forEach(l => {
    const t = L.levels[l.id];
    l.program = prog(l.program);
    if (!t || t.path.length !== l.path.length) { missing.push(`level ${l.id}`); return; }
    Object.assign(l, { title: t.title, ref: t.ref, summary: t.summary, path: l.path.map((p, i) => step(p, t.path[i])) });
  }));
  R.survey.forEach(r => {
    const t = L.rules[r.id];
    r.program = prog(r.program);
    if (!t || t.path.length !== r.path.length || t.links.length !== (r.links || []).length) { missing.push(`rule ${r.id}`); return; }
    Object.assign(r, { tag: t.tag, title: t.title, summary: t.summary,
      path: r.path.map((p, i) => ({ ...p, title: t.path[i][0], text: t.path[i][1] })),
      links: t.links.map(([label, href]) => ({ label, href })) });
  });
  R.surveyNotes.forEach((n, i) => { n.text = L.surveyNotes[i] || (missing.push(`surveyNote ${i}`), n.text); });
  R.tierFeedback.forEach((f, i) => { const t = L.tierFeedback[i]; if (t) { f.label = t[0]; f.text = t[1]; } else missing.push(`tierFeedback ${i}`); });

  D.i18nMissing = missing;
  if (missing.length && typeof console !== 'undefined') console.warn('[placement-i18n] thiếu bản dịch:', missing.join(', '));
})();
