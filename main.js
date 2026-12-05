// dailybible.uk — shared page logic (loader, theme, streak, AI commentary helper)
// Kept small and defensive: every step is optional, nothing here blocks the page.

window.addEventListener('unhandledrejection', function (event) {
    console.warn('Unhandled promise rejection:', event.reason);
});

function hideLoader() {
    var loader = document.getElementById('main-loader');
    var content = document.getElementById('app-content');
    if (!loader || loader.style.display === 'none') {
        if (content) content.style.display = 'block';
        return;
    }
    loader.style.opacity = '0';
    setTimeout(function () {
        loader.style.display = 'none';
        if (content) content.style.display = 'block';
    }, 500);
}

function streakText(count) {
    var lang = 'en';
    try { lang = localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) {}
    var dict = (window.BDB_I18N && window.BDB_I18N[lang]) || {};
    var prefix = dict.streakPrefix || (lang === 'ko' ? '🔥 ' : '🔥 Day ');
    var suffix = dict.streakSuffix || (lang === 'ko' ? '일째 동행 중' : ' of walking together');
    return prefix + count + suffix;
}

function showStreak(attempt) {
    attempt = attempt || 0;
    var badge = document.getElementById('streakBadge');
    if (badge && typeof window.updateStreak === 'function') {
        Promise.resolve(window.updateStreak())
            .then(function (count) {
                if (badge && typeof count === 'number' && count > 0) {
                    badge.textContent = streakText(count);
                    badge.dataset.count = String(count);
                    badge.dataset.live = '1';
                }
            })
            .catch(function () {});
        return;
    }
    if (attempt < 12) setTimeout(function () { showStreak(attempt + 1); }, 800);
}

document.addEventListener('DOMContentLoaded', function () {
    // Loading screen (fallback timers in case a module fails to load)
    hideLoader();
    setTimeout(hideLoader, 2500);

    // Theme
    try {
        if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
    } catch (e) {}

    // Language: English unless the visitor picked Korean
    if (window.applyLanguage) {
        var lang = 'en';
        try { lang = localStorage.getItem('userLang') || 'en'; } catch (e) {}
        window.applyLanguage(lang);
    }

    showStreak(0);
});

// Keep the verse of the day current if the page stays open past midnight.
setInterval(function () {
    if (window.DailyVerse && window.DailyVerse.state) {
        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        var shown = window.DailyVerse.state.date;
        if (shown && shown.toDateString() !== today.toDateString() && window.DailyVerse.state.mode === 'daily') {
            window.DailyVerse.state.date = today;
            window.DailyVerse.render();
        }
    }
}, 60 * 1000);

/**
 * AI 성경 구절 해설 (호환용). 홈에서는 index.html의 버튼이 직접 호출합니다.
 */
window.getExplanation = function () {
    var input = document.getElementById('verseInput');
    var box = document.getElementById('resultBox');
    if (!input || !box) return;
    var verse = input.value.trim();
    if (!verse) {
        box.innerText = 'Please enter a Bible verse.';
        return;
    }
    var select = document.getElementById('langSelect');
    var lang = select ? select.value : 'en';
    box.innerText = lang === 'ko' ? 'Paul AI가 묵상 중입니다... ⏳' : 'Paul AI is reflecting on the scripture... ⏳';
    fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verse: verse, lang: lang })
    })
        .then(function (res) { return res.json(); })
        .then(function (data) {
            box.innerText = data.explanation || ('Error: ' + (data.error || 'Unknown issue'));
        })
        .catch(function () {
            box.innerText = lang === 'ko'
                ? 'Paul AI와 연결하는 중 오류가 발생했습니다. 나중에 다시 시도해주세요.'
                : 'An error occurred while connecting to Paul AI. Please try again later.';
        });
};
