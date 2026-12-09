// dailybible.uk — shared UI language (English-first, Korean on request)
// One dictionary for every page. The daily verse itself lives in verses.js + daily-verse.js.

const translations = {
  ko: {
    // 1) Navigation
    navHome: "홈", navCommunity: "커뮤니티", navPaulAI: "바울 AI", navBlog: "블로그",
    navQuiz: "성경 퀴즈", navPeople: "인물 도감", navDisciples: "제자 테스트",
    navSundaySchool: "공과 나눔터",
    site_logo: "영국 데일리 바이블",

    // 2) Home — today's verse
    verseHeroTitle: "오늘의 말씀",
    verseHeroSub: "매일 새로운 말씀을 만나고, 그 말씀 안에서 쉬고, 나눠 보세요.",
    verseReflection: "오늘의 묵상",
    verseSave: "카드 저장",
    verseShare: "공유",
    verseCopy: "링크 복사",
    verseSource: "성경 본문: 개역한글판 (퍼블릭 도메인)",
    verseSourceDaily: "성경 본문: 개역한글판 (퍼블릭 도메인)",
    verseBackToday: "오늘 말씀으로 돌아가기",
    versePastNotice: "{date}의 말씀을 보고 있습니다.",
    verseMoodAnxious: "불안한 마음을 위한 말씀",
    verseMoodGrateful: "감사의 마음으로 읽는 말씀",
    verseMoodJoyful: "기쁨으로 읽는 말씀",

    // 2-1) 큰 글씨 · 말씀 듣기 (어르신 접근성)
    navLargeText: "큰 글씨",
    aLargeOn: "큰 글씨 모드 끄기", aLargeOff: "큰 글씨 모드 켜기",
    navDarkMode: "다크 모드",
    aDarkOn: "라이트 모드로 바꾸기", aDarkOff: "다크 모드로 바꾸기",
    aMainNav: "주요 메뉴", aSelectLang: "언어 선택", aFooterNav: "바닥글 메뉴",
    aBibleChannels: "함께하는 성경 채널", aCloseDialog: "닫기",
    verseListen: "말씀 듣기", verseStop: "멈춤",
    verseListenUnavailable: "이 브라우저에서는 음성 듣기를 지원하지 않아요.",
    speakVerseIntro: "오늘의 말씀입니다.",
    speakReflectionIntro: "오늘의 묵상입니다.",
    speakPrayerIntro: "오늘의 기도입니다.",

    moodAnxious: "😰 불안해요",
    moodGrateful: "🙏 감사해요",
    moodJoyful: "✨ 기뻐요",

    toastSaved: "말씀 카드를 이미지로 저장했습니다.",
    toastCopied: "링크를 복사했습니다.",
    toastLinkCopiedShare: "링크를 복사했습니다. 이미지는 '카드 저장'으로 받을 수 있어요.",
    toastWorking: "준비 중…",
    toastError: "문제가 생겼습니다. 잠시 후 다시 시도해 주세요.",

    mainTitle: "영적 동반자 바울 AI",
    mainSubtitle: "성경에 기반한 대화를 통해 지혜와 위로를 구하세요. 바울 AI는 당신이 말씀을 묵상하고 어떤 상황에서도 용기를 얻도록 돕습니다.",
    prayerChainTitle: "🙏 함께하는 기도 체인",
    prayerToday: "오늘 함께한 성도", prayerTotal: "누적 기도",
    prayerPeopleUnit: "명", prayerPeopleUnitOne: "명", prayerTimesUnit: "회",
    prayBtn: "지금 기도 올리기 & 참여하기", prayBtnDone: "참여 완료 (내일 다시 참여 가능)",
    prayBtnAria: "기도 체인 함께하기",
    chatSendAria: "메시지 보내기",
    aQuizSets: "문제 세트 고르기", aPeopleFilter: "성경 구분으로 찾기", aSearchPeople: "이름으로 인물 찾기",
    aSsFilter: "연령부서로 찾기",
    aSharingNumbers: "나눔 현황", aDailyBlock: "오늘의 기도와 작은 실천",
    spiritualRestTitle: "오늘의 영적 안식", moodPrompt: "오늘의 감정을 골라 보세요.",
    dailyVerseTitle: "📖 오늘의 말씀", dailyPrayerTitle: "🙏 오늘의 기도", dailyMissionTitle: "📢 오늘의 작은 실천",
    saveCardBtn: "📸 카드 저장", streakPrefix: "🔥 ", streakSuffix: "일째 동행 중",
    streakStart: "🔥 동행을 시작하세요",
    prayAlready: "오늘은 이미 기도 체인에 참여하셨습니다. 내일 다시 참여해주세요! 🙏",
    prayDone: "오늘의 기도 체인에 함께하셨습니다! 🙏",

    // 2-2) 오늘의 찬양 (오리지널 워십 CCM)
    worshipTitle: "🎵 오늘의 찬양",
    worshipSub: "저작권 걱정 없는 오리지널 워십 CCM, 매일 한 곡",
    worshipSongMeta: "오리지널 워십 CCM · 저작권 없음 · 1분 32초",
    worshipShowLyrics: "가사 보기", worshipHideLyrics: "가사 접기",
    worshipDownload: "MP3 내려받기",
    worshipLyricsLabel: "가사", worshipLyricsKoLabel: "한국어 가사 (의역)",
    worshipNoAudio: "이 브라우저에서는 오디오를 재생할 수 없습니다. 아래 가사를 읽어 보세요.",
    worshipVerseRef: "로마서 5:20 (개역개정)",
    worshipLyricsKo: "[1절]<br>어둠 속에 넘어지는 날에도<br>힘은 다하고 마음은 무거워도<br>외면하지 않으시고 내 이름 부르시네<br>내 부끄러움 한가운데 그 자비가 찾아오네<br><br>[후렴]<br>죄가 넘친 그 자리에 은혜가 더 넘치네<br>나를 더 높이 들어 올리는 그 사랑<br>넘어져도 꼭 붙드시는 주의 손<br>주의 은혜가 내 밤을 아침 빛으로 바꾸네",

    // 3) AI commentary
    aiTitle: "AI 성경 해설", aiPlaceholder: "예: 요한복음 3:16", aiBtn: "해설 보기",
    resultPlaceholder: "해설 결과가 여기에 표시됩니다.",
    aiThinking: "Paul AI가 구절을 묵상하며 분석 중입니다... ⏳",
    aiNeedVerse: "성경 구절을 입력해주세요.",
    aiError: "해설을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",

    // 4) Paul AI chat
    chatGreeting: "평안하세요! 저는 바울 AI입니다. 오늘 믿음의 길에 어떤 도움이 필요하신가요? 나누고 싶은 구절이나 마음에 걸리는 일이 있으면 말씀해 주세요.",
    chatPlaceholder: "바울 AI에게 물어보세요...",
    chatThinking: "바울 AI가 답을 준비하고 있습니다…",
    chatError: "답변을 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
    chatDisclaimer: "바울 AI는 성경 말씀을 곁에서 묵상하도록 돕는 동반자입니다. 목회자나 공동체의 돌봄을 대신하지 않습니다.",
    chatCrisisNote: "오늘 마음이 혼자 감당하기 너무 무겁다면, 곁에 있는 사람에게 먼저 말해 주세요. 영국에서는 사마리아인(Samaritans) 116 123으로 하루 언제든 무료로 통화할 수 있고, 급한 의료 상담은 NHS 111로 할 수 있어요. 한국에서는 자살예방상담 109입니다.",
    chatChipsLabel: "이런 질문으로 시작해 보세요",
    chatHeadRole: "성경 이야기를 함께 찾아보는 작은 안내 친구",
    chip1: "오늘 마음이 너무 지쳐요",
    chip2: "불안할 때 읽을 말씀",
    chip3: "기도는 어떻게 시작하나요?",
    chip4: "하나님은 왜 고난을 허락하시나요?",

    // 5) Community
    commTitle: "신앙 공동체",
    commSub: "우리는 하나 됨과 기도의 능력을 믿습니다. 함께 나누고 기도하며 영적 성장을 이뤄가세요.",
    commVision: "우리의 비전", commVisionDesc: "기술과 신앙의 간극을 메우고, 전 세계 믿음의 동역자들이 성경을 통해 교제할 수 있는 공간을 제공합니다.",
    commGlobal: "글로벌 파트너십", commGlobalDesc: "전 세계의 교회, 사역자들과 협력하여 기도로 연결된 신앙 네트워크를 구축합니다.",
    contactTitle: "문의 및 동역하기",
    commIntro: "여러분의 목소리를 기다립니다. 파트너십, 기도 요청, 간증 나눔은 아래 양식으로 보내주세요.",
    commFormCategory: "분류",
    commCatPartnership: "파트너십 문의",
    commCatIntercession: "기도 요청",
    commCatTestimony: "간증 나누기",
    commCatOther: "기타 문의",
    commFormName: "이름 / 단체",
    commFormNamePh: "이름을 적어 주세요",
    commFormEmail: "이메일 주소",
    commFormEmailPh: "example@email.com",
    commFormMessage: "남길 말씀",
    commFormMessagePh: "어떻게 도와드리거나 함께 기도하면 좋을까요?",
    btnSubmit: "커뮤니티 팀에 보내기",
    commFooterRights: "© 2026 영국 데일리 바이블. 그리스도 안에서 함께합니다.",

    // 5-1) 중보기도 나눔 (기도 벽)
    pwTitle: "🙏 중보기도 나눔",
    pwSub: "짧은 기도 제목을 남겨 주세요. 누군가 함께 기도해 주면 마음이 조금 놓입니다.",
    pwNamePh: "닉네임 (선택 · 비우면 익명)",
    pwTextPh: "예: 아픈 가족을 위해 기도해 주세요.",
    pwSubmit: "기도 제목 올리기",
    pwLoading: "기도 제목을 불러오는 중입니다... ⏳",
    pwEmpty: "아직 올라온 기도 제목이 없습니다. 첫 번째로 나눠 보세요.",
    pwErrorLoad: "기도 제목을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
    pwErrorPost: "기도 제목을 올리지 못했습니다. 잠시 후 다시 시도해 주세요.",
    pwNeedText: "기도 제목을 입력해 주세요.",
    pwPrayBtn: "🙏 함께 기도해요",
    pwPrayed: "🙏 함께 기도했어요",
    pwPrayCountLabel: "명이 함께 기도", pwPrayCountLabelOne: "명이 함께 기도",
    pwAnon: "익명의 성도",
    pwThanks: "함께 기도했습니다. 주님께서 이 마음을 붙드시기를 바랍니다.",
    pwPosted: "기도 제목을 올렸습니다. 함께 기도할게요.",

    // 6) Blog
    blogTitle: "영적 블로그",
    blogSub: "말씀 묵상, 성경 공부 가이드, 커뮤니티 소식으로 신앙의 깊이를 더하세요.",
    blogReadMore: "더 읽기 →",
    blogBack: "블로그 목록으로",
    blogNotFound: "글을 찾을 수 없습니다.",
    blogEmpty: "아직 올라온 글이 없습니다.",
    blogFooterRights: "© 2026 영국 데일리 바이블. 신앙의 걸음에 도움이 되는 이야기.",

    // 7) Guestbook
    cmtTitle: "💬 은혜 나누기 (익명 방명록)",
    cmtBtn: "등록",
    cmtLoading: "댓글을 불러오는 중입니다... ⏳",
    cmtEmpty: "첫 번째 은혜의 나눔을 적어주세요!",
    cmtNamePh: "닉네임 (선택)",
    cmtTextPh: "따뜻한 나눔을 남겨주세요.",
    cmtAnon: "익명의 성도",
    cmtNeedText: "나눌 내용을 입력해주세요!",
    cmtErrorLoad: "댓글을 불러오지 못했습니다.",
    cmtErrorPost: "전송에 실패했습니다. 잠시 후 다시 시도해주세요.",

    // 8) Footer
    footer_rights: "© 2026 영국 데일리 바이블. 더 나은 세상을 위한 함께하는 믿음.",
    footerAbout: "사이트 소개", footerPrivacy: "개인정보 처리방침", footerTerms: "이용 약관", footerContact: "문의하기",
    footerNetLabel: "함께하는 성경 채널", footerNetBlog: "성경 묵상 블로그", footerNetShorts: "성경 30초 쇼츠",

    // 9) Bible quiz & Bible people
    quizTitle: "성경 퀴즈",
    quizSub: "초등부와 새신자를 위한 짧은 성경 퀴즈입니다. 정답은 성경 말씀으로 풀어 드려요.",
    quizTodayLabel: "오늘의 퀴즈",
    quizCatToday: "오늘",
    quizPickSet: "문제 세트 골라 풀기",
    quizQuestionOf: "{n} / {total} 문제",
    quizCorrect: "정답이에요!",
    quizWrong: "아쉬워요, 정답을 볼까요?",
    quizAnswerNote: "정답은",
    quizNext: "다음 문제",
    quizBackToday: "오늘의 퀴즈로 돌아가기",
    quizStatsNone: "아직 푼 문제가 없어요.",
    quizStats: "{answered}문제 풀었어요 · {correct}개 정답",
    quizReset: "점수 초기화",
    quizTotal: "{n}문제",
    quizMoreNote: "일곱 세트에 문제가 여섯에서 열 개씩 들어 있어요. 세상의 시작, 모세와 출애굽, 왕들과 선지자, 예수님의 생애, 기적, 비유, 그리고 성경 속 동물과 자연입니다.",
    quizSource: "성경 구절은 개역한글판(퍼블릭 도메인)을 따릅니다.",
    quizTryQuiz: "성경 퀴즈 풀기",
    quizLoading: "문제를 불러오는 중…",

    // 9-b) Quiz score sharing
    quizShareScore: "내 점수 공유하기",
    quizShareText: "영국 데일리 바이블 퀴즈에서 {answered}문제 중 {correct}개를 맞혔어요! 당신은 이길 수 있을까요? {url}",
    quizShareCopied: "복사되었어요",
    quizSetSummary: "이 세트를 마쳤어요. {total}문제 중 {correct}개 정답!",

    // 10) Disciple test
    discipleEyebrow: "30초 성경 인물 테스트",
    discipleTitle: "나와 닮은 성경 인물은?",
    discipleSub: "부담 없는 여섯 가지 질문에 답하면, 당신의 마음과 닮은 제자를 만날 수 있어요. 30초면 충분합니다.",
    discipleQuestionOf: "{total}문제 중 {n}번째 질문",
    discipleProgressLabel: "테스트 진행률",
    discipleBack: "이전 질문",
    discipleResultLabel: "나와 닮은 제자",
    discipleYouAre: "당신은",
    discipleResultSub: "당신의 마음과 닮은 제자를 소개합니다.",
    discipleTraits: "당신을 닮은 말",
    discipleVerseLabel: "당신을 위한 말씀",
    discipleSaveCard: "결과 카드 저장",
    discipleShare: "공유하기",
    discipleRetake: "다시 테스트하기",
    discipleTryQuiz: "성경 퀴즈 풀기",
    discipleExplore: "성경 인물 둘러보기",
    discipleSaved: "결과 카드를 이미지로 저장했어요.",
    discipleCopied: "복사되었어요",
    disciplePreparing: "준비 중…",
    discipleShareText: "나는 {name}이에요. 당신과 닮은 제자는 누구일까요? 30초 테스트: {url}",
    discipleCardLabel: "나와 닮은 성경 인물",
    discipleCardCta: "나와 닮은 성경 인물은? 30초 테스트",

    peopleTitle: "성경 인물 도감",
    peopleSub: "성경 속 인물들을 한 장씩 만나 보세요. 이야기와 핵심 구절, 그리고 우리에게 주는 교훈이 담겨 있어요.",
    peopleToday: "오늘의 인물",
    peopleAll: "전체",
    peopleOT: "구약",
    peopleNT: "신약",
    peopleSearchPh: "이름으로 찾기 (예: 모세)",
    peopleKeyVerse: "핵심 구절",
    peopleTraits: "이 인물을 설명하는 말",
    peopleFirstRead: "여기서 읽어 보세요",
    peopleTryQuiz: "성경 퀴즈 풀러 가기",
    peopleReadStory: "이야기 읽기",
    peopleEmpty: "찾는 인물이 아직 없어요.",
    peopleClose: "닫기",
    peopleCount: "{n}명",
    peopleSource: "영문 성경 구절은 World English Bible 영국판(퍼블릭 도메인)을 따릅니다.",

    homeExploreTitle: "📚 말씀 탐험",
    homeExploreSub: "새로 더한 두 가지 — 초등부·새신자를 위한 퀴즈와, 성경 인물을 한 장씩 만나는 도감.",
    homeQuizCardTitle: "성경 퀴즈",
    homeQuizCardDesc: "매일 한 문제, 정답을 성경 말씀으로 풀어 드려요.",
    homeQuizCardBtn: "오늘의 퀴즈 풀기",
    homePeopleCardTitle: "성경 인물 도감",
    homePeopleCardDesc: "노아, 모세, 에스더… 이야기와 핵심 구절, 특징을 카드로 만나요.",
    homePeopleCardBtn: "인물 만나 보기",

    // 10) About
    aboutTitle: "영국 데일리 바이블 소개",
    aboutMission: "“매일 하나님의 말씀의 빛으로 하루를 밝히고, 함께하는 기도의 힘으로 세계의 믿는 이들을 잇습니다.”",
    aboutP1: "영국 데일리 바이블은 “영적 성장을 누구나 곁에 두고, 함께 자라게 하자”는 작은 소망에서 시작했습니다. 하루 몇 분의 묵상이 한 사람의 삶을 바꿀 수 있다고 믿습니다.",
    aboutVisionTitle: "우리의 비전",
    aboutVisionP: "어디에 있든 모든 그리스도인이 세계 교회의 든든함을 느끼는 세상을 꿈꿉니다. 오늘의 말씀, 함께하는 기도 체인, 그리고 AI 도구로 신앙의 여정을 더 깊게 하는 자료를 나눕니다.",
    aboutOfferTitle: "이런 것들을 나눕니다",
    aboutOffer1: "오늘의 말씀: 두 언어로 준비된 구절과 묵상으로 은혜롭게 하루를 시작합니다.",
    aboutOffer2: "함께하는 기도 네트워크: 짐을 나누고 서로를 위해 기도하는 자리입니다.",
    aboutOffer3: "AI 성경 도구: 바울 AI와 함께 말씀을 더 깊이 이해하도록 돕습니다.",
    aboutOffer4: "성경 탐험: 초등부와 새신자를 위한 퀴즈와 인물 도감을 제공합니다.",
    aboutContactTitle: "문의하기",
    aboutContactP: "문의, 도움 요청, 간증 나눔은 언제든 <a href=\"mailto:support@dailybible.uk\">support@dailybible.uk</a>로 보내주세요.",
    aboutCta: "오늘부터 시작하기",
    aboutFooterRights: "© 2026 영국 데일리 바이블. 함께 걷는 믿음.",

    // 11) Privacy
    privacyTitle: "개인정보 처리방침",
    privacyUpdated: "최종 수정: 2026년 2월 21일",
    privacyP1: "영국 데일리 바이블(dailybible.uk)은 방문자의 개인정보를 무엇보다 중요하게 생각합니다. 이 문서는 영국 데일리 바이블이 어떤 정보를 수집하고 기록하며, 그것을 어떻게 사용하는지 설명합니다.",
    privacyH1: "1. 로그 파일",
    privacyP2: "영국 데일리 바이블은 로그 파일을 사용하는 일반적인 방식을 따릅니다. 로그 파일은 방문자가 사이트를 찾았을 때 기록되며, IP 주소, 브라우저 종류, 인터넷 서비스 제공자, 방문 시각, 들어온 페이지와 나간 페이지, 클릭 수 등이 포함될 수 있습니다.",
    privacyH2: "2. 쿠키와 웹 비콘",
    privacyP3: "다른 웹사이트와 마찬가지로 영국 데일리 바이블은 쿠키를 사용합니다. 쿠키는 방문자의 설정과 방문한 페이지 정보를 저장하는 데 쓰이고, 브라우저 종류 등에 맞추어 화면을 더 편하게 보여주는 데 사용됩니다.",
    privacyH3: "3. Google DoubleClick DART 쿠키",
    privacyP4: "Google은 이 사이트의 제3자 광고 사업자 중 하나이며, DART 쿠키를 사용해 방문자가 방문한 페이지를 바탕으로 광고를 보여줍니다.",
    privacyH4: "4. 광고 파트너",
    privacyP5: "일부 광고 사업자는 쿠키와 웹 비콘을 사용할 수 있습니다. 광고 파트너로는 Google(AdSense)이 있으며, 각 사업자는 자체 개인정보 처리방침을 가지고 있습니다.",
    privacyH5: "5. 동의",
    privacyP6: "이 웹사이트를 이용함으로써 방문자는 이 개인정보 처리방침에 동의하는 것으로 봅니다.",
    privacyH6: "6. 영국 방문자의 권리",
    privacyP7: "영국에 계신 방문자는 UK GDPR과 2018년 데이터 보호법에 따른 권리를 가집니다. 우리가 보관한 개인정보가 무엇인지 묻고, 정정하거나 삭제해 달라고 요청하고, 특정 이용에 반대할 수 있습니다. 요청은 support@dailybible.uk로 보내 주세요. 영국 정보위원회(Information Commissioner's Office, ico.org.uk)에 민원을 넣을 권리도 있습니다.",
    privacyReturn: "홈으로 돌아가기",
    privacyFooterRights: "© 2026 영국 데일리 바이블. 신뢰를 먼저 생각합니다.",

    // 12) Terms
    termsTitle: "이용 약관",
    termsP1: "이 웹사이트에 접속하는 것은 아래 약관에 동의하는 것으로 봅니다. 모든 약관에 동의하지 않으시면 영국 데일리 바이블을 계속 이용하지 마세요.",
    termsH1: "1. 지적 재산권",
    termsP2: "직접 소유한 콘텐츠를 제외하고, 이 약관에 따라 이 웹사이트에 담긴 모든 지적 재산권과 자료는 영국 데일리 바이블과 그 라이선스 제공자에게 있습니다.",
    termsH2: "2. 이용 제한",
    termsP3: "다음 행위는 허용되지 않습니다.",
    termsR1: "출처를 밝히지 않고 사이트의 자료를 다른 매체에 게재하는 것",
    termsR2: "사이트의 자료를 판매하거나 재허락, 상업적으로 이용하는 것",
    termsR3: "사이트의 자료를 공개적으로 공연하거나 전시하는 것",
    termsH3: "3. 이용자가 올린 콘텐츠",
    termsP4: "이 약관에서 “이용자 콘텐츠”란 이용자가 이 웹사이트에 올린 음성, 영상, 글, 이미지 등 모든 자료를 뜻합니다. 이용자가 콘텐츠를 올리면 영국 데일리 바이블에 이를 사용할 수 있는 비독점적 권한을 주는 것으로 봅니다.",
    termsH4: "4. 보증의 한계",
    termsP5: "이 웹사이트는 있는 그대로 제공되며, 영국 데일리 바이블은 웹사이트와 그 자료에 대해 어떤 종류의 보증도 하지 않습니다.",
    termsAccept: "동의하고 홈으로 돌아가기",
    termsFooterRights: "© 2026 영국 데일리 바이블. 모두의 안전한 이용을 위해.",

    // 13) 404
    nfP1: "죄송합니다. 요청하신 페이지를 찾을 수 없습니다.",
    nfP2: "주소가 정확한지 확인해 주세요.",
    nfHome: "홈으로 돌아가기",

    // 14) 무료 공과 나눔터 (/sunday-school)
    ssBadge: "100% FREE · 저작권 프리 · 모든 교회",
    ssTitle: "저작권·유료 걱정 끝!<br>모든 교회가 100% 무료로 쓰고 나누는 주일학교 공과 나눔터",
    ssLead: "100% Free &amp; Copyright-Free Sunday School Lesson Hub for Every Church",
    ssShareBtn: "📲 교사 단톡방에 공유 문구 복사",
    ssBrowse: "부서별 공과 보기",
    ssPromiseFree: "💯 쓰는 데 돈 한 푼 안 받아요",
    ssPromiseCopyright: "🔓 저작권 없이 인쇄·복사·수정 가능",
    ssPromisePrint: "🖨️ 바로 인쇄 / PDF 저장",
    ssPromiseLang: "🌏 한국어 · English",
    ssStatLessons: "나눈 공과",
    ssStatUsed: "우리 교회도 썼어요",
    ssStatChurches: "함께 나눈 교회",
    ssNoteTitle: "이곳은 어떤 곳인가요?",
    ssNoteBody: "개신교 성경 말씀을 중심으로 한 건전한 주일학교 교안을 나누는 공간입니다. 성경 본문은 퍼블릭 도메인(개역한글 · World English Bible)이라 저작권 걱정 없이 인쇄하고 나눌 수 있습니다. 기본 교안 4편은 중고등부에 있고, 성락교회 공식 채널(sungrak.or.kr · @SUNGRAKCHURCH)의 주일예배 말씀을 청소년 눈높이로 풀었습니다. 유아부·초등부에는 아이들이 실제로 겪는 생활 문제를 나눔 질문으로 넣은 그림 활동지와 짧은 공과를 두었습니다. 이단·사이비 자료, 특정 교단을 공격하는 글, 정치·논쟁을 부추기는 글은 올리지 않습니다.",
    ssListTitle: "무료 공과 나눔",
    ssListSub: "부서를 고르면 그림 활동지와 교안이 그 부서에 맞게 바뀝니다. 공과를 열면 바로 인쇄하거나 PDF로 저장할 수 있습니다.",
    ssFilterAll: "전체",
    ssFilterPreschool: "유아부 (4~7세)",
    ssFilterElementary: "초등부 (8~13세)",
    ssFilterYouth: "중고등부 (14~19세)",
    ssFilterEveryone: "전 연령",
    ssFilterShared: "우리 교회가 나눈 공과",
    ssHintAll: "모든 부서의 그림 활동지와 교안을 보여 드리고 있어요.",
    ssHintPreschool: "유아부(4~7세) — 그림 활동지 3종과 유아부 공과를 보여 드려요.",
    ssHintElementary: "초등부(8~13세) — 그림 활동지 3종과 초등부 공과, 다른 교회가 나눈 공과를 보여 드려요.",
    ssHintYouth: "중고등부(14~19세) — 청소년 고민으로 쓴 텍스트 교안만 보여 드려요. 그림 활동지는 유아부·초등부에 있어요.",
    ssHintEveryone: "전 연령 — 학년에 맞게 말만 바꿔 쓰는 만능 그림 활동지예요.",
    ssHintShared: "우리 교회가 나눈 공과 — 다른 교회 선생님이 올린 교안이에요.",
    ssEveryoneNote: "전 연령 활동지는 위의 그림 활동지예요. 부서별 교안은 유아부 · 초등부 · 중고등부에서 골라 주세요.",
    ssLoading: "공과를 불러오는 중이에요… ⏳",
    ssEmpty: "이 연령에는 아직 공과가 없어요.",
    ssEmptyShared: "아직 우리 교회가 나눈 공과가 없어요. 첫 공과를 올려 주세요!",
    ssSeedBadge: "기본 공과",
    ssSharedBadge: "나눈 공과",
    ssOpen: "공과 열기",
    ssUsedBtn: "🙏 우리 교회도 썼어요",
    ssUsedBtnAria: "우리 교회도 이 공과를 썼다고 표시하기",
    ssUsedDone: "✅ 우리 교회도 썼어요",
    ssUntitled: "제목 없는 공과",
    ssMinutes: "분",
    ssFormTitle: "우리 교회 공과도 나눠 주세요",
    ssFormSub: "선생님이 만든 공과를 올리면 다른 교회 선생님들이 바로 쓸 수 있어요. 제목·연령·본문·내용만 있으면 됩니다.",
    ssFormTitleLabel: "공과 제목 *",
    ssFormTitlePh: "예: 다윗처럼 용감하게! (사무엘상 17장)",
    ssFormAge: "대상 연령 *",
    ssFormPreschool: "유아부 (4~7세)",
    ssFormElementary: "초등부 (8~13세)",
    ssFormYouth: "중고등부 (14~19세)",
    ssFormPassage: "성경 본문",
    ssFormPassagePh: "예: 사무엘상 17:1-54",
    ssFormAuthor: "작성자 (선택)",
    ssFormAuthorPh: "예: 김선생",
    ssFormChurch: "교회명 (선택)",
    ssFormChurchPh: "예: ○○교회 초등부",
    ssFormBody: "교안 내용 *",
    ssFormBodyPh: "도입 → 오늘의 말씀 → 핵심 이야기 → 활동지/미션 → 마무리 기도 순서로 적어 주세요.",
    ssFormConsent: "이 공과를 모든 교회가 무료·저작권 없이 사용하는 데 동의합니다.",
    ssFormSubmit: "공과 올리기",
    ssFormSending: "올리는 중이에요…",
    ssFormOk: "🙌 공과를 나눠 주셔서 감사합니다! 아래 목록에서 바로 보실 수 있어요.",
    ssFormErr: "올리지 못했어요. 잠시 후 다시 시도해 주세요.",
    ssNeedTitle: "공과 제목을 적어 주세요.",
    ssNeedBody: "교안 내용을 적어 주세요.",
    ssNeedConsent: "무료·저작권 없이 나누는 데 동의해 주세요.",
    ssSharedNotice: "이 공과는 다른 교회 선생님이 무료로 나눈 교안입니다. 인쇄·복사해 자유롭게 쓰세요.",
    ssClose: "닫기",
    ssPrint: "🖨️ 바로 인쇄 / PDF 저장",
    ssCopy: "📋 교안 복사",
    ssCopied: "📋 교안을 복사했어요. 카톡이나 문서에 붙여 넣으세요.",
    ssCopyFail: "복사가 안 됐어요. 교안을 길게 눌러 선택해 주세요.",
    ssPrintBrand: "dailybible.uk · 100% 무료 · 저작권 프리 주일학교 공과 나눔터",
    ssPrintNote: "모든 교회가 무료로 인쇄·복사해 사용할 수 있습니다.",
    ssPrintFoot: "dailybible.uk/sunday-school — 저작권 걱정 없는 주일학교 공과 나눔터",
    ssShareOk: "✅ 복사했어요! 교사 단톡방에 그대로 붙여 넣으면 됩니다.",
    ssShareErr: "복사가 안 됐어요. 주소창의 링크를 직접 복사해 주세요: https://dailybible.uk/sunday-school",
    ssIntro: "도입",
    ssActivity: "도입 활동",
    ssWord: "오늘의 말씀",
    ssStory: "핵심 이야기",
    ssWorksheet: "활동지 · 미션",
    ssMission: "이번 주 미션",
    ssPrayer: "마무리 기도",
    ssTips: "교사를 위한 팁",
    ssRoot: "이 공과의 말씀 뿌리",
    ssSource: "성경 본문: 개역한글(1961, 퍼블릭 도메인) · World English Bible British Edition(퍼블릭 도메인). 이 페이지의 공과는 어떤 교회든 자유롭게 인쇄·복사·수정해 사용할 수 있습니다.",

    // 15) 그림 활동지 (어느 본문에나)
    ssWsCta: "🖍️ 그림 활동지 바로 인쇄",
    ssWsTitle: "🖍️ 바로 인쇄하는 그림 활동지 (저잉크 · 무료)",
    ssWsSub: "유아부·초등부 아이들이 쓰고 그리고 색칠하는 활동지예요. 흰 바탕에 선만 있어 잉크가 적게 들고, 만능 활동지 2종은 어느 설교·어느 본문에도 그대로 쓸 수 있어요. 세 번째는 이번 주 말씀(로마서 6:1~2)에 맞춰 만든 활동지입니다.",
    ssWsStoryTitle: "오늘의 말씀 그림일기형",
    ssWsStoryDesc: "큰 그림 칸에 오늘 들은 설교를 그림으로 그리고, 마음에 남은 말씀과 배운 점을 한 줄씩 적어요. 본문이 무엇이든 그대로 쓸 수 있어요.",
    ssWsPromiseTitle: "실천 열매 나무형",
    ssWsPromiseDesc: "사과 세 개에 이번 주에 실천할 일을 적고 색칠해요. 아래 칸에는 내가 꼭 지킬 한 가지와 하나님께 드리는 기도를 적어요.",
    ssWsBadgeAny: "어느 본문에나",
    ssWsBadgeInk: "저잉크",
    ssWsBadgeAge: "유아부 · 초등부",
    ssWsBadgeNewLife: "로마서 6:1~2",
    ssWsNewLifeTitle: "예수님과 함께 새로운 나로 살아요! (로마서 6:1~2)",
    ssWsNewLifeDesc: "왼쪽에는 장난감을 혼자 껴안고 토라진 얼굴, 오른쪽에는 다정하게 손 내미는 얼굴이 있어요. 아이들이 겪는 일로 이야기해 보고, 아래 두 칸에 오늘 나의 다정과 친구에게 건넬 말을 적어요.",
    ssWsStoryTip: "💡 생활 질문 팁 — 유아부: “오늘 친구와 장난감을 나눠 썼나요?”, “밤에 무서운 꿈을 꾸었나요?”를 그림으로 그려 보게 하세요. 초등부: “학교에서 친구가 나를 놀렸을 때”, “숙제 대신 계속 게임했을 때”, “잘못하고도 숨기고 싶었을 때”를 그린 뒤 그때 마음과 이제 할 일을 한 줄씩 적게 하세요.",
    ssWsNewLifeTip: "💡 나눔 질문 — ① 친구 장난감을 빼앗고 싶었던 때가 있나요? 그때 마음은 어땠어요? ② “나중에 미안하다고 하면 되지” 하고 넘긴 적 있나요, 그 뒤에 마음이 어땠어요? ③ 오늘 누구에게 먼저 다정하게 손 내밀 수 있을까요? 교사 팁: 미안하다는 말을 숙제처럼 시키지 말고, 먼저 다정하게 다가가는 것도 회개라는 걸 알려 주세요. 로마서 6:2를 아이들 말로 “이제 그렇게는 안 살래요”라고 읽어 주세요.",
    ssWsPromiseTip: "💡 생활 질문 팁 — 유아부: 사과에 “동생에게 장난감 빌려 주기”, “엄마 아빠께 짜증 내지 않기”, “밤에 무서우면 기도하기”를 적어 주세요. 초등부: “놀린 친구에게 먼저 말 걸기”, “게임 30분만 하고 숙제하기”, “잘못은 숨기지 않고 말하기”를 적고, 해낼 때마다 색칠하게 하세요.",
    ssWsPrint: "🖨️ 인쇄하기",
    ssWsSave: "⬇️ 이미지 저장",
    ssWsHint: "A4 한 장에 딱 맞게 인쇄되고, 흑백 프린터로도 선이 또렷하게 나와요. 모든 교회·선생님이 저작권 걱정 없이 자유롭게 인쇄·복사해 쓰실 수 있습니다."
  },
  en: {
    // 1) Navigation
    navHome: "Home", navCommunity: "Community", navPaulAI: "Paul AI", navBlog: "Blog",
    navQuiz: "Quiz", navPeople: "People", navDisciples: "Disciple Test",
    navSundaySchool: "Sunday School",
    site_logo: "British Daily Bible",

    // 2) Home — today's verse
    verseHeroTitle: "Today's Verse",
    verseHeroSub: "A new verse from Scripture every day. Read it, rest in it, and pass it on.",
    verseReflection: "Reflection",
    verseSave: "Save Card",
    verseShare: "Share",
    verseCopy: "Copy Link",
    verseSource: "Scripture: World English Bible, British Edition (public domain)",
    verseSourceDaily: "Scripture: World English Bible, British Edition (public domain)",
    verseBackToday: "Back to today's verse",
    versePastNotice: "You are viewing the verse for {date}.",
    verseMoodAnxious: "A verse for an anxious heart",
    verseMoodGrateful: "A verse to read with thanks",
    verseMoodJoyful: "A verse to rejoice in",

    // 2-1) Large text · Listen (senior accessibility)
    navLargeText: "Large Text",
    aLargeOn: "Turn off large text", aLargeOff: "Turn on large text",
    navDarkMode: "Dark Mode",
    aDarkOn: "Switch to light mode", aDarkOff: "Switch to dark mode",
    aMainNav: "Main navigation", aSelectLang: "Select language", aFooterNav: "Footer navigation",
    aBibleChannels: "Bible channels", aCloseDialog: "Close",
    verseListen: "Listen", verseStop: "Stop",
    verseListenUnavailable: "This browser cannot read text aloud.",
    speakVerseIntro: "Today's verse.",
    speakReflectionIntro: "Reflection.",
    speakPrayerIntro: "Today's prayer.",

    moodAnxious: "😰 Anxious",
    moodGrateful: "🙏 Grateful",
    moodJoyful: "✨ Joyful",

    toastSaved: "Verse card saved as an image.",
    toastCopied: "Link copied.",
    toastLinkCopiedShare: "Link copied. Use Save Card to keep the picture.",
    toastWorking: "Preparing…",
    toastError: "Something went wrong. Please try again.",

    mainTitle: "Spiritual Companion Paul AI",
    mainSubtitle: "Seek wisdom and comfort through Bible-based conversation. Paul AI helps you reflect on Scripture and find encouragement in whatever today holds.",
    prayerChainTitle: "🙏 United Prayer Chain",
    prayerToday: "Praying Together Today", prayerTotal: "Total Prayers Offered",
    prayerPeopleUnit: "people", prayerPeopleUnitOne: "person", prayerTimesUnit: "times",
    prayBtn: "Offer Prayer & Join", prayBtnDone: "Joined (come back tomorrow)",
    prayBtnAria: "Join Prayer Chain",
    chatSendAria: "Send message",
    aQuizSets: "Choose a question set", aPeopleFilter: "Filter by part of the Bible", aSearchPeople: "Search people by name",
    aSsFilter: "Filter by age group",
    aSharingNumbers: "Sharing numbers", aDailyBlock: "Daily prayer and mission",
    spiritualRestTitle: "Today's Spiritual Rest", moodPrompt: "Choose how you feel today.",
    dailyVerseTitle: "📖 Today's Verse", dailyPrayerTitle: "🙏 Today's Prayer", dailyMissionTitle: "📢 Today's Mission",
    saveCardBtn: "📸 SAVE CARD", streakPrefix: "🔥 Day ", streakSuffix: " of walking together",
    streakStart: "🔥 Start walking with us",
    prayAlready: "You have already joined the prayer chain today. Please join again tomorrow! 🙏",
    prayDone: "You have joined today's prayer chain! 🙏",

    // 2-2) Today's Worship (original worship CCM)
    worshipTitle: "🎵 Today's Worship",
    worshipSub: "An original worship song, free of copyright, for every day",
    worshipSongMeta: "Original worship · free of copyright · 1:32",
    worshipShowLyrics: "Show lyrics", worshipHideLyrics: "Hide lyrics",
    worshipDownload: "Download MP3",
    worshipLyricsLabel: "Lyrics", worshipLyricsKoLabel: "Korean lyrics (free rendering)",
    worshipNoAudio: "This browser cannot play the audio. Please read the lyrics below.",
    worshipVerseRef: "Romans 5:20 (WEB)",
    worshipLyricsKo: "[1절]<br>어둠 속에 넘어지는 날에도<br>힘은 다하고 마음은 무거워도<br>외면하지 않으시고 내 이름 부르시네<br>내 부끄러움 한가운데 그 자비가 찾아오네<br><br>[후렴]<br>죄가 넘친 그 자리에 은혜가 더 넘치네<br>나를 더 높이 들어 올리는 그 사랑<br>넘어져도 꼭 붙드시는 주의 손<br>주의 은혜가 내 밤을 아침 빛으로 바꾸네",

    // 3) AI commentary
    aiTitle: "AI Bible Verse Commentary", aiPlaceholder: "e.g., John 3:16", aiBtn: "Get Insight",
    resultPlaceholder: "Insight will appear here.",
    aiThinking: "Paul AI is reflecting on the verse... ⏳",
    aiNeedVerse: "Please enter a Bible verse.",
    aiError: "The commentary could not be loaded. Please try again in a moment.",

    // 4) Paul AI chat
    chatGreeting: "Peace be with you. I am Paul AI, a companion for your walk of faith. Is there a verse on your mind, or something that has been weighing on you today?",
    chatPlaceholder: "Ask Paul AI...",
    chatThinking: "Paul AI is writing a reply…",
    chatError: "No reply came back. Please try again in a moment.",
    chatDisclaimer: "Paul AI is a companion for reflecting on Scripture. It does not replace the care of a pastor or a church community.",
    chatCrisisNote: "If today feels too heavy to carry alone, please tell someone nearby. In the UK you can call Samaritans free, day or night, on 116 123, or call NHS 111 for urgent medical advice. In Korea, the suicide prevention line is 109.",
    chatChipsLabel: "You might start with one of these",
    chatHeadRole: "A quiet guide for your Bible questions",
    chip1: "Feeling overwhelmed on a grey, rainy day",
    chip2: "Bible verse for loneliness",
    chip3: "How do I start praying simply?",
    chip4: "Why does God allow suffering?",

    // 5) Community
    commTitle: "Community of Faith",
    commSub: "We believe in the quiet power of shared prayer. Join us to share, to pray, and to grow together.",
    commVision: "Our Vision", commVisionDesc: "We hope to close the distance between technology and faith, and to offer a place where believers anywhere can read Scripture together.",
    commGlobal: "Global Partnership", commGlobalDesc: "We work alongside churches and ministries around the world to build a network held together by prayer.",
    contactTitle: "Get in Touch",
    commIntro: "Your voice matters. Please use the form below to write to us about partnerships, prayer requests, or your own story.",
    commFormCategory: "Category",
    commCatPartnership: "Partnership Enquiry",
    commCatIntercession: "Prayer Request",
    commCatTestimony: "Share Testimony",
    commCatOther: "Other Enquiry",
    commFormName: "Name / Organisation",
    commFormNamePh: "Your name",
    commFormEmail: "Email Address",
    commFormEmailPh: "example@email.com",
    commFormMessage: "Message",
    commFormMessagePh: "How can we help or pray for you?",
    btnSubmit: "Send to Community Team",
    commFooterRights: "© 2026 British Daily Bible. Better together, quietly, in Christ.",

    // 5-1) Prayer wall (intercession)
    pwTitle: "🙏 Prayer Wall",
    pwSub: "Leave a short prayer request. It is easier to carry when someone prays with you.",
    pwNamePh: "Nickname (optional · leave empty to stay anonymous)",
    pwTextPh: "e.g. Please pray for a family member who is ill.",
    pwSubmit: "Post prayer request",
    pwLoading: "Loading prayer requests... ⏳",
    pwEmpty: "No prayer requests yet. Be the first to share one.",
    pwErrorLoad: "Prayer requests could not be loaded. Please try again in a moment.",
    pwErrorPost: "Your prayer request could not be posted. Please try again in a moment.",
    pwNeedText: "Please write a short prayer request.",
    pwPrayBtn: "🙏 Pray Together",
    pwPrayed: "🙏 Prayed together",
    pwPrayCountLabel: "people prayed with this", pwPrayCountLabelOne: "person prayed with this",
    pwAnon: "Anonymous",
    pwThanks: "Thank you for praying. May the Lord hold this heart.",
    pwPosted: "Your prayer request is posted. We will pray with you.",

    // 6) Blog
    blogTitle: "Spiritual Blog",
    blogSub: "Deepen your faith with our curated reflections, Bible study guides, and community testimonies.",
    blogReadMore: "Read more →",
    blogBack: "Back to all posts",
    blogNotFound: "Post not found.",
    blogEmpty: "No posts yet.",
    blogFooterRights: "© 2026 British Daily Bible. Insights for your spiritual walk.",

    // 7) Guestbook
    cmtTitle: "💬 Fellowship (Anonymous Guestbook)",
    cmtBtn: "Post",
    cmtLoading: "Loading comments... ⏳",
    cmtEmpty: "Be the first to leave a word of encouragement.",
    cmtNamePh: "Name (optional)",
    cmtTextPh: "Leave a warm message here.",
    cmtAnon: "Anonymous",
    cmtNeedText: "Please write a message.",
    cmtErrorLoad: "Comments could not be loaded.",
    cmtErrorPost: "Failed to post. Please try again.",

    // 8) Footer
    footer_rights: "© 2026 British Daily Bible. Quiet faith for ordinary days.",
    footerAbout: "About Us", footerPrivacy: "Privacy Policy", footerTerms: "Terms & Conditions", footerContact: "Contact Us",
    footerNetLabel: "Our Bible channels", footerNetBlog: "Bible Reflections", footerNetShorts: "30s Bible Shorts",

    // 9) Bible quiz & Bible people
    quizTitle: "Bible Quiz",
    quizSub: "Short questions for children and new believers — and every answer explained from Scripture.",
    quizTodayLabel: "Today's question",
    quizCatToday: "Today",
    quizPickSet: "Pick a question set",
    quizQuestionOf: "Question {n} of {total}",
    quizCorrect: "That's right.",
    quizWrong: "Not quite — here's the answer.",
    quizAnswerNote: "The answer is",
    quizNext: "Next question",
    quizBackToday: "Back to today's question",
    quizStatsNone: "No questions answered yet on this device.",
    quizStats: "{answered} answered · {correct} correct",
    quizReset: "Reset my score",
    quizTotal: "{n} questions",
    quizMoreNote: "Seven sets with six to ten questions each: the beginning of the world, Moses and the exodus, kings and prophets, the life of Jesus, his miracles, his parables, and the animals and plants of the Bible.",
    quizSource: "Scripture references follow the World English Bible, British Edition (public domain).",
    quizTryQuiz: "Play the Bible quiz",
    quizLoading: "Loading the question…",

    // 9-b) Quiz score sharing
    quizShareScore: "Share Score",
    quizShareText: "I scored {correct}/{answered} on the British Daily Bible quiz. Can you beat that? {url}",
    quizShareCopied: "Copied.",
    quizSetSummary: "You finished this set: {correct} of {total} correct.",

    // 10) Disciple test
    discipleEyebrow: "A 30-second Bible test",
    discipleTitle: "Which disciple are you?",
    discipleSub: "Six gentle questions, and you will meet the disciple whose heart looks a little like yours. It takes about thirty seconds.",
    discipleQuestionOf: "Question {n} of {total}",
    discipleProgressLabel: "Test progress",
    discipleBack: "Previous question",
    discipleResultLabel: "Your disciple",
    discipleYouAre: "You are",
    discipleResultSub: "Here is the disciple whose heart beats a little like yours.",
    discipleTraits: "Words that describe you",
    discipleVerseLabel: "A verse for you",
    discipleSaveCard: "Save Result Card",
    discipleShare: "Share",
    discipleRetake: "Take the test again",
    discipleTryQuiz: "Try Bible Quiz",
    discipleExplore: "Explore Bible People",
    discipleSaved: "Result card saved as an image.",
    discipleCopied: "Copied.",
    disciplePreparing: "Preparing…",
    discipleShareText: "I'm {name} — which disciple are you? Take the 30-second test: {url}",
    discipleCardLabel: "WHICH DISCIPLE ARE YOU?",
    discipleCardCta: "Which disciple are you? Take the 30-second test.",

    peopleTitle: "Bible People",
    peopleSub: "Meet the men and women of Scripture, one card at a time — their story, their key verse and what they teach us.",
    peopleToday: "Person of the day",
    peopleAll: "All",
    peopleOT: "Old Testament",
    peopleNT: "New Testament",
    peopleSearchPh: "Search by name (e.g. Moses)",
    peopleKeyVerse: "Key verse",
    peopleTraits: "Words that describe them",
    peopleFirstRead: "Start reading",
    peopleTryQuiz: "Try the Bible quiz",
    peopleReadStory: "Read the story",
    peopleEmpty: "No one matches that search yet.",
    peopleClose: "Close",
    peopleCount: "{n} people",
    peopleSource: "English quotations follow the World English Bible, British Edition (public domain).",

    homeExploreTitle: "📚 Explore Scripture",
    homeExploreSub: "Two new ways to grow — a quiz for children and new believers, and a card for every person you meet in the Bible.",
    homeQuizCardTitle: "Bible Quiz",
    homeQuizCardDesc: "One question a day, with the answer explained from the Bible.",
    homeQuizCardBtn: "Play today's quiz",
    homePeopleCardTitle: "Bible People",
    homePeopleCardDesc: "Meet Noah, Moses, Esther and more — story, key verse and traits on one card.",
    homePeopleCardBtn: "Meet the people",

    // 10) About
    aboutTitle: "About British Daily Bible",
    aboutMission: "\"To illuminate every day with the light of God's Word and connect believers across the globe through the power of shared prayer.\"",
    aboutP1: "British Daily Bible began with a simple hope: that a few quiet minutes with Scripture each day should be within everyone's reach. We believe that is enough to change a life.",
    aboutVisionTitle: "Our Vision",
    aboutVisionP: "We envision a world where every Christian, wherever they are, can feel the strength of a global church. Through our Daily Verse, United Prayer Chain and AI tools, we share resources that deepen the journey of faith.",
    aboutOfferTitle: "What we offer",
    aboutOffer1: "Daily Scripture: a verse and a reflection in two languages, to start the day with grace.",
    aboutOffer2: "United Prayer Network: a place to share burdens and lift one another up in prayer.",
    aboutOffer3: "AI Bible tools: Paul AI helps you understand the Word more deeply.",
    aboutOffer4: "Explore Scripture: a quiz and a people card collection for children and new believers.",
    aboutContactTitle: "Contact Us",
    aboutContactP: "For enquiries, support, or to share your testimony, write to us any time at <a href=\"mailto:support@dailybible.uk\">support@dailybible.uk</a>.",
    aboutCta: "Start your journey today",
    aboutFooterRights: "© 2026 British Daily Bible. Walking in faith, together.",

    // 11) Privacy
    privacyTitle: "Privacy Policy",
    privacyUpdated: "Last updated: 7 December 2026",
    privacyP1: "At British Daily Bible (accessible from dailybible.uk), one of our main priorities is the privacy of our visitors. This Privacy Policy explains what information British Daily Bible collects and records, and how we use it.",
    privacyH1: "1. Log Files",
    privacyP2: "British Daily Bible follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes internet protocol (IP) addresses, browser type, internet service provider, date and time stamp, referring and exit pages, and possibly the number of clicks.",
    privacyH2: "2. Cookies and Web Beacons",
    privacyP3: "Like any other website, British Daily Bible uses cookies. These cookies store information including visitors' preferences and the pages the visitor accessed, and are used to optimise the experience by tailoring our content to the visitor's browser type and other information.",
    privacyH3: "3. Google DoubleClick DART Cookie",
    privacyP4: "Google is one of the third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our visitors based on their visit to this site and other sites on the internet.",
    privacyH4: "4. Our Advertising Partners",
    privacyP5: "Some advertisers on our site may use cookies and web beacons. Our advertising partner is Google (AdSense), and each partner has its own privacy policy for its use of user data.",
    privacyH5: "5. Consent",
    privacyP6: "By using our website, you consent to our Privacy Policy and agree to its terms.",
    privacyH6: "6. Your rights in the UK",
    privacyP7: "If you are in the United Kingdom, you have rights under the UK GDPR and the Data Protection Act 2018, including the right to ask what personal data we hold about you, to have it corrected or erased, and to object to certain uses. To make a request, write to support@dailybible.uk. You also have the right to complain to the Information Commissioner's Office (ico.org.uk).",
    privacyReturn: "Return to Home",
    privacyFooterRights: "© 2026 British Daily Bible. Your trust is our priority.",

    // 12) Terms
    termsTitle: "Terms & Conditions",
    termsP1: "By accessing this website, we assume you accept these terms and conditions. Do not continue to use British Daily Bible if you do not agree to all of the terms stated on this page.",
    termsH1: "1. Intellectual Property Rights",
    termsP2: "Other than the content you own, under these Terms British Daily Bible and/or its licensors own all the intellectual property rights and materials contained in this website.",
    termsH2: "2. Restrictions",
    termsP3: "You are specifically restricted from all of the following:",
    termsR1: "Publishing any website material in any other media without credit.",
    termsR2: "Selling, sublicensing and/or otherwise commercialising any website material.",
    termsR3: "Publicly performing and/or showing any website material.",
    termsH3: "3. Your Content",
    termsP4: "In these Terms, \"Your Content\" means any audio, video, text, image or other material you choose to display on this website. By displaying Your Content, you grant British Daily Bible a non-exclusive licence to use it.",
    termsH4: "4. No Warranties",
    termsP5: "This website is provided \"as is\", with all faults, and British Daily Bible makes no representations or warranties of any kind relating to this website or the materials on it.",
    termsAccept: "Accept and Return Home",
    termsFooterRights: "© 2026 British Daily Bible. Safe and fair for everyone.",

    // 13) 404
    nfP1: "Sorry, the page you asked for could not be found.",
    nfP2: "Please check that the address is correct.",
    nfHome: "Back to the home page",

    // 14) Free Sunday school lesson hub (/sunday-school)
    ssBadge: "100% FREE · NO COPYRIGHT · EVERY CHURCH",
    ssTitle: "No copyright or fees. Ever.<br>A Sunday school lesson hub every church uses and shares for free",
    ssLead: "100% Free &amp; Copyright-Free Sunday School Lesson Hub for Every Church",
    ssShareBtn: "📲 Copy a message for your teachers’ chat",
    ssBrowse: "See the lessons for your department",
    ssPromiseFree: "💯 Not a penny to use it",
    ssPromiseCopyright: "🔓 Print, copy and adapt freely",
    ssPromisePrint: "🖨️ Print or save as PDF",
    ssPromiseLang: "🌏 English · 한국어",
    ssStatLessons: "Lessons shared",
    ssStatUsed: "Churches used this",
    ssStatChurches: "Churches sharing",
    ssNoteTitle: "What is this place?",
    ssNoteBody: "A place to share sound Sunday school lessons built on Protestant Scripture. Every verse here is public domain (개역한글 · World English Bible), so you may print and pass it on without a copyright worry. The four starter lessons are in the youth section, unpacking recent Sunday messages from Sungrak Church’s official channel (sungrak.or.kr · @SUNGRAKCHURCH) for young people. Preschool and primary have picture worksheets and short lessons whose discussion questions are the situations children actually face. We do not host cult or occult material, attacks on any denomination, or political and divisive writing.",
    ssListTitle: "Free lesson sharing",
    ssListSub: "Pick a department and the picture worksheets and lessons change to suit it. Open a lesson to print it or save it as a PDF straight away.",
    ssFilterAll: "All",
    ssFilterPreschool: "Preschool (4–7)",
    ssFilterElementary: "Primary (8–13)",
    ssFilterYouth: "Youth (14–19)",
    ssFilterEveryone: "All ages",
    ssFilterShared: "Shared by churches",
    ssHintAll: "Picture worksheets and lessons for every department are showing.",
    ssHintPreschool: "Preschool (ages 4–7) — the three picture worksheets and the preschool lessons are showing.",
    ssHintElementary: "Primary (ages 8–13) — the three picture worksheets and the primary lessons, including the ones other churches shared, are showing.",
    ssHintYouth: "Youth (ages 14–19) — only the text lessons written around teenagers’ own worries are showing. The picture worksheets are in the preschool and primary sections.",
    ssHintEveryone: "All ages — generic picture worksheets you can adapt with a word for any year group.",
    ssHintShared: "Shared by churches — lessons uploaded by teachers from other churches.",
    ssEveryoneNote: "The all-ages resources are the picture worksheets above. For department lessons, choose Preschool, Primary or Youth.",
    ssLoading: "Loading the lessons… ⏳",
    ssEmpty: "No lesson for this age group yet.",
    ssEmptyShared: "No church has shared a lesson yet. Be the first!",
    ssSeedBadge: "Starter lesson",
    ssSharedBadge: "Shared lesson",
    ssOpen: "Open the lesson",
    ssUsedBtn: "🙏 Our church used this",
    ssUsedBtnAria: "Mark that our church used this lesson",
    ssUsedDone: "✅ Our church used this",
    ssUntitled: "Untitled lesson",
    ssMinutes: " min",
    ssFormTitle: "Share a lesson from your church",
    ssFormSub: "Post a lesson you have written and teachers in other churches can use it today. All you need is a title, an age group, a passage and the outline.",
    ssFormTitleLabel: "Lesson title *",
    ssFormTitlePh: "e.g. Brave like David (1 Samuel 17)",
    ssFormAge: "Age group *",
    ssFormPreschool: "Preschool (4–7)",
    ssFormElementary: "Primary (8–13)",
    ssFormYouth: "Youth (14–19)",
    ssFormPassage: "Bible passage",
    ssFormPassagePh: "e.g. 1 Samuel 17:1-54",
    ssFormAuthor: "Your name (optional)",
    ssFormAuthorPh: "e.g. Teacher Kim",
    ssFormChurch: "Church (optional)",
    ssFormChurchPh: "e.g. Grace Church, primary class",
    ssFormBody: "Lesson outline *",
    ssFormBodyPh: "Opening → today’s word → the story → worksheet and mission → closing prayer.",
    ssFormConsent: "I agree that every church may use this lesson for free, with no copyright.",
    ssFormSubmit: "Share this lesson",
    ssFormSending: "Sharing…",
    ssFormOk: "🙌 Thank you for sharing! Your lesson is in the list below.",
    ssFormErr: "It could not be shared. Please try again in a moment.",
    ssNeedTitle: "Please add a lesson title.",
    ssNeedBody: "Please add the lesson outline.",
    ssNeedConsent: "Please agree to share it free of copyright.",
    ssSharedNotice: "Another church shared this lesson for free. Print it, copy it, use it freely.",
    ssClose: "Close",
    ssPrint: "🖨️ Print / save as PDF",
    ssCopy: "📋 Copy the lesson",
    ssCopied: "📋 Lesson copied. Paste it into your chat or document.",
    ssCopyFail: "Copying did not work. Press and hold the lesson to select it.",
    ssPrintBrand: "dailybible.uk · 100% free · Copyright-free Sunday school lesson hub",
    ssPrintNote: "Every church may print and copy this freely.",
    ssPrintFoot: "dailybible.uk/sunday-school — a Sunday school lesson hub with no copyright worries",
    ssShareOk: "✅ Copied! Paste it straight into your teachers’ chat.",
    ssShareErr: "Copying did not work. Please copy the link from the address bar: https://dailybible.uk/sunday-school",
    ssIntro: "Opening",
    ssActivity: "Opening activity",
    ssWord: "Today’s word",
    ssStory: "The story",
    ssWorksheet: "Worksheet and mission",
    ssMission: "This week’s mission",
    ssPrayer: "Closing prayer",
    ssTips: "Notes for the teacher",
    ssRoot: "Where this lesson comes from",
    ssSource: "Scripture: 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition (public domain). Any church may print, copy and adapt the lessons on this page.",

    // 15) Picture worksheets (any passage)
    ssWsCta: "🖍️ Print a picture worksheet",
    ssWsTitle: "🖍️ Picture worksheets you can print right now (low ink · free)",
    ssWsSub: "Sheets for preschool and primary children to write, draw and colour. White background and line art only, so they are light on ink. Two are generic and fit any sermon or passage; the third is made for this week’s passage, Romans 6:1–2.",
    ssWsStoryTitle: "Today’s Word picture diary",
    ssWsStoryDesc: "Draw today’s sermon in the big frame, then write the verse that stayed with you and one line on what you learned. Fits any passage, any week.",
    ssWsPromiseTitle: "Fruit of action tree",
    ssWsPromiseDesc: "Write and colour three things to do this week on the three apples, then add the one you will keep and a prayer to God in the boxes below.",
    ssWsBadgeAny: "Any passage",
    ssWsBadgeInk: "Low ink",
    ssWsBadgeAge: "Preschool · Primary",
    ssWsBadgeNewLife: "Romans 6:1–2",
    ssWsNewLifeTitle: "Living a New Life with Jesus! (Romans 6:1-2)",
    ssWsNewLifeDesc: "On the left a boy hugs the toy to himself with a cross face; on the right he holds out his hand to share. Talk through the things children actually do, then fill the two boxes with today’s kindness and the words they will say to a friend.",
    ssWsStoryTip: "💡 Question tip — Preschool: ask them to draw “a toy I shared with a friend today” or “a dream that frightened me at night”. Primary: “when a friend at school made fun of me”, “when I kept playing instead of doing homework”, “when I wanted to hide something I had done wrong” — then one line on how it felt and one on what they will do now.",
    ssWsNewLifeTip: "💡 Questions — 1) Have you ever wanted to keep a friend’s toy all to yourself? How did you feel? 2) Have you ever thought “I will say sorry later” and let it go? How did you feel afterwards? 3) Who could you hold your hand out to first today? Teacher tip: do not turn “sorry” into homework — say that stepping towards someone kindly is itself a turning back. Read Romans 6:2 to the children in their own words: “I do not want to live that way any more.”",
    ssWsPromiseTip: "💡 Question tip — Preschool: on the apples write “lend my toy to my little brother”, “do not snap at Mum and Dad”, “pray when I am frightened at night”. Primary: “speak first to the friend I teased”, “do homework first, then thirty minutes of game”, “tell the truth instead of hiding it” — and colour one when they manage it.",
    ssWsPrint: "🖨️ Print",
    ssWsSave: "⬇️ Save image",
    ssWsHint: "Each sheet prints on one A4 page. The lines stay crisp on a black-and-white printer, and every church and teacher may print and copy them freely — no copyright, no fee. The headings printed on the sheets are in Korean, so they suit Korean-speaking and bilingual classes."
  }
};

// --- [2. 화면 적용 로직] ---
function applyLanguage(lang) {
  if (!translations[lang]) lang = 'en';
  try { localStorage.setItem('userLang', lang); } catch (e) {}
  // en-GB so browsers, spell-check and screen readers treat the English pages as British.
  document.documentElement.lang = lang === 'ko' ? 'ko' : 'en-GB';

  // 1. 일반 텍스트 변경 (data-i18n 태그 찾아서 적용)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    // 페이지 <title>은 검색 결과에 그대로 쓰이므로 건드리지 않습니다.
    if (el.tagName === 'TITLE') return;
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // 2. Placeholder(입력창 힌트 글씨) 번역
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });

  // 2-1. 화면 읽기 프로그램이 읽는 이름(aria-label)도 같은 언어로
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (translations[lang][key]) {
      el.setAttribute('aria-label', translations[lang][key]);
      if (el.hasAttribute('title')) el.setAttribute('title', translations[lang][key]);
    }
  });

  // 3. 입력창 placeholder 변경 (기존 호환성 유지)
  const verseInput = document.getElementById('verseInput');
  if (verseInput && translations[lang].aiPlaceholder) verseInput.placeholder = translations[lang].aiPlaceholder;

  // 4. 셀렉트 박스 동기화
  document.querySelectorAll('.lang-selector').forEach(select => {
    select.value = lang;
  });

  // 5. 동행일수
  const streakBadge = document.getElementById('streakBadge');
  if (streakBadge) {
    const streakCount = parseInt(streakBadge.dataset.count || '0', 10);
    streakBadge.textContent = streakCount > 0
      ? translations[lang].streakPrefix + streakCount + translations[lang].streakSuffix
      : translations[lang].streakStart;
  }

  // 6. 오늘의 말씀 · 기도 · 묵상 (verses.js / daily-verse.js)
  if (window.renderDailyVerse) window.renderDailyVerse();

  // 7. 2단계 탐험 페이지(퀴즈 · 인물 도감) 문구를 같은 언어로 다시 그립니다.
  if (typeof window.renderBibleExplore === 'function') {
    try { window.renderBibleExplore(); } catch (e) {}
  }

  // 8. 다른 스크립트도 언어 변경을 알 수 있게 합니다.
  try {
    document.dispatchEvent(new CustomEvent('bdb:langchange', { detail: { lang: lang } }));
  } catch (e) {}
}

// 다른 스크립트(daily-verse.js, 각 페이지)도 같은 문구를 쓸 수 있게 열어 둡니다.
window.BDB_I18N = translations;
window.applyLanguage = applyLanguage;
window.bdbLang = function () {
  try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
};
window.bdbT = function (key, fallback) {
  const dict = translations[window.bdbLang()];
  return (dict && dict[key]) || fallback || key;
};

// --- [3. 초기화] : 영어가 기본, 한국어는 방문자가 고를 때만 ---
document.addEventListener('DOMContentLoaded', () => {
  let savedLang = 'en';
  try { savedLang = localStorage.getItem('userLang') || 'en'; } catch (e) {}
  if (!translations[savedLang]) savedLang = 'en';

  applyLanguage(savedLang);

  document.querySelectorAll('.lang-selector').forEach(select => {
    select.addEventListener('change', (e) => applyLanguage(e.target.value));
  });
});
