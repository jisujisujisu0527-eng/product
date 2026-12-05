// dailybible.uk — shared UI language (English-first, Korean on request)
// One dictionary for every page. The daily verse itself lives in verses.js + daily-verse.js.

const translations = {
  ko: {
    // 1) Navigation
    navHome: "홈", navDisciples: "AI 제자상", navCheck: "신앙 점검",
    navCommunity: "커뮤니티", navPaulAI: "바울 AI", navBlog: "블로그",
    site_logo: "영국 데일리 바이블",

    // 2) Home — today's verse
    verseHeroTitle: "오늘의 말씀",
    verseHeroSub: "매일 새로운 말씀을 만나고, 그 말씀 안에서 쉬고, 나눠 보세요.",
    verseReflection: "오늘의 묵상",
    verseSave: "카드 저장",
    verseShare: "공유",
    verseCopy: "링크 복사",
    verseSource: "성경 본문: World English Bible 영국판 (퍼블릭 도메인)",
    verseBackToday: "오늘 말씀으로 돌아가기",
    versePastNotice: "{date}의 말씀을 보고 있습니다.",
    verseMoodAnxious: "불안한 마음을 위한 말씀",
    verseMoodGrateful: "감사의 마음으로 읽는 말씀",
    verseMoodJoyful: "기쁨으로 읽는 말씀",

    toastSaved: "말씀 카드를 이미지로 저장했습니다.",
    toastCopied: "링크를 복사했습니다.",
    toastLinkCopiedShare: "링크를 복사했습니다. 이미지는 '카드 저장'으로 받을 수 있어요.",
    toastWorking: "준비 중…",
    toastError: "문제가 생겼습니다. 잠시 후 다시 시도해 주세요.",

    mainTitle: "영적 동반자 바울 AI",
    mainSubtitle: "성경에 기반한 대화를 통해 지혜와 위로를 구하세요. 바울 AI는 당신이 말씀을 묵상하고 어떤 상황에서도 용기를 얻도록 돕습니다.",
    prayerChainTitle: "🙏 함께하는 기도 체인",
    prayerToday: "오늘 함께한 성도", prayerTotal: "누적 기도",
    prayerPeopleUnit: "명", prayerTimesUnit: "회",
    prayBtn: "지금 기도 올리기 & 참여하기", prayBtnDone: "참여 완료 (내일 다시 참여 가능)",
    spiritualRestTitle: "오늘의 영적 안식", moodPrompt: "오늘의 감정을 골라 보세요.",
    dailyVerseTitle: "📖 오늘의 말씀", dailyPrayerTitle: "🙏 오늘의 기도", dailyMissionTitle: "📢 오늘의 작은 실천",
    saveCardBtn: "📸 카드 저장", streakPrefix: "🔥 ", streakSuffix: "일째 동행 중",
    streakStart: "🔥 동행을 시작하세요",

    // 3) AI commentary & Paul AI
    aiTitle: "AI 성경 해설", aiPlaceholder: "예: 요한복음 3:16", aiBtn: "해설 보기",
    resultPlaceholder: "해설 결과가 여기에 표시됩니다.",

    // 4) Community
    commTitle: "신앙 공동체",
    commSub: "우리는 하나 됨과 기도의 능력을 믿습니다. 함께 나누고 기도하며 영적 성장을 이뤄가세요.",
    commVision: "우리의 비전", commVisionDesc: "기술과 신앙의 간극을 메우고, 전 세계 믿음의 동역자들이 성경을 통해 교제할 수 있는 공간을 제공합니다.",
    commGlobal: "글로벌 파트너십", commGlobalDesc: "전 세계의 교회, 사역자들과 협력하여 기도로 연결된 신앙 네트워크를 구축합니다.",
    contactTitle: "문의 및 동역하기", btnSubmit: "제출하기",

    // 5) Blog
    blogTitle: "영적 블로그",
    blogSub: "말씀 묵상, 성경 공부 가이드, 커뮤니티 소식으로 신앙의 깊이를 더하세요.",

    // 6) Faith check
    checkTitle: "주간 신앙 자가진단",
    checkSub: "매주 자신의 신앙 상태를 점검하고 하나님과의 관계를 돌아보세요.",
    checkBtn: "신앙 점검 시작하기",

    // 7) Discipleship
    discipleTitle: "AI 제자상 분석기",
    discipleSub: "신앙 속 어떤 제자의 형상을 닮았는지 분석합니다.",
    uploadBtn: "클릭하여 얼굴 사진 업로드",

    // 8) Guestbook
    cmtTitle: "💬 은혜 나누기 (익명 방명록)",
    cmtBtn: "등록",
    cmtLoading: "댓글을 불러오는 중입니다... ⏳",
    cmtEmpty: "첫 번째 은혜의 나눔을 적어주세요!",
    cmtNamePh: "닉네임 (선택)",
    cmtTextPh: "따뜻한 나눔을 남겨주세요.",

    // 9) Footer
    footer_rights: "© 2026 영국 데일리 바이블. Shared Faith for a Better World.",
    footerAbout: "사이트 소개", footerPrivacy: "개인정보 처리방침", footerTerms: "이용 약관", footerContact: "문의하기"
  },
  en: {
    // 1) Navigation
    navHome: "Home", navDisciples: "AI Test", navCheck: "Check",
    navCommunity: "Community", navPaulAI: "Paul AI", navBlog: "Blog",
    site_logo: "British Daily Bible",

    // 2) Home — today's verse
    verseHeroTitle: "Today's Verse",
    verseHeroSub: "A new verse from Scripture every day. Read it, rest in it, and pass it on.",
    verseReflection: "Reflection",
    verseSave: "Save Card",
    verseShare: "Share",
    verseCopy: "Copy Link",
    verseSource: "Scripture: World English Bible, British Edition (public domain)",
    verseBackToday: "Back to today's verse",
    versePastNotice: "You are viewing the verse for {date}.",
    verseMoodAnxious: "A verse for an anxious heart",
    verseMoodGrateful: "A verse to read with thanks",
    verseMoodJoyful: "A verse to rejoice in",

    toastSaved: "Verse card saved as an image.",
    toastCopied: "Link copied.",
    toastLinkCopiedShare: "Link copied. Use Save Card to keep the picture.",
    toastWorking: "Preparing…",
    toastError: "Something went wrong. Please try again.",

    mainTitle: "Spiritual Companion Paul AI",
    mainSubtitle: "Seek wisdom and comfort through bible-based conversations. Paul AI helps you reflect on scripture and find encouragement in every situation.",
    prayerChainTitle: "🙏 United Prayer Chain",
    prayerToday: "Praying Together Today", prayerTotal: "Total Prayers Offered",
    prayerPeopleUnit: "people", prayerTimesUnit: "times",
    prayBtn: "Offer Prayer & Join", prayBtnDone: "Joined (come back tomorrow)",
    spiritualRestTitle: "Today's Spiritual Rest", moodPrompt: "Choose how you feel today.",
    dailyVerseTitle: "📖 Today's Verse", dailyPrayerTitle: "🙏 Today's Prayer", dailyMissionTitle: "📢 Today's Mission",
    saveCardBtn: "📸 SAVE CARD", streakPrefix: "🔥 Day ", streakSuffix: " of walking together",
    streakStart: "🔥 Start walking with us",

    // 3) AI commentary & Paul AI
    aiTitle: "AI Bible Verse Commentary", aiPlaceholder: "e.g., John 3:16", aiBtn: "Get Insight",
    resultPlaceholder: "Insight will appear here.",

    // 4) Community
    commTitle: "Community of Faith",
    commSub: "We believe in the power of unity and shared prayer. Join us to share, pray, and grow spiritually together.",
    commVision: "Our Vision", commVisionDesc: "We aim to bridge the gap between technology and faith, providing a space where believers worldwide can fellowship through scripture.",
    commGlobal: "Global Partnership", commGlobalDesc: "We collaborate with churches and ministries globally to build a prayer-connected network of faith.",
    contactTitle: "Get in Touch", btnSubmit: "Send Message",

    // 5) Blog
    blogTitle: "Spiritual Blog",
    blogSub: "Deepen your faith with our curated reflections, Bible study guides, and community testimonies.",

    // 6) Faith check
    checkTitle: "Weekly Faith Self-Check",
    checkSub: "Examine your spiritual state weekly and reflect on your relationship with God.",
    checkBtn: "Start Faith Check",

    // 7) Discipleship
    discipleTitle: "AI Discipleship Analyzer",
    discipleSub: "Analyze which biblical disciple's image reflects your faith journey.",
    uploadBtn: "Click to upload face photo",

    // 8) Guestbook
    cmtTitle: "💬 Fellowship (Anonymous Guestbook)",
    cmtBtn: "Post",
    cmtLoading: "Loading comments... ⏳",
    cmtEmpty: "Be the first to share your grace!",
    cmtNamePh: "Name (Optional)",
    cmtTextPh: "Leave a warm message here.",

    // 9) Footer
    footer_rights: "© 2026 British Daily Bible. Shared Faith for a Better World.",
    footerAbout: "About Us", footerPrivacy: "Privacy Policy", footerTerms: "Terms of Service", footerContact: "Contact Us"
  }
};

// --- [2. 화면 적용 로직] ---
function applyLanguage(lang) {
  if (!translations[lang]) lang = 'en';
  try { localStorage.setItem('userLang', lang); } catch (e) {}
  document.documentElement.lang = lang;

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
}

// 다른 스크립트(daily-verse.js)도 같은 문구를 쓸 수 있게 열어 둡니다.
window.BDB_I18N = translations;
window.applyLanguage = applyLanguage;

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
