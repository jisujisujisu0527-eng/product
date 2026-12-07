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

// Consecutive days this browser has visited, so the badge still means something
// when Firebase is unavailable.
function localStreak() {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var day = 86400000;
    var last = 0;
    var count = 0;
    try {
        last = parseInt(localStorage.getItem('bdbLastVisit') || '0', 10) || 0;
        count = parseInt(localStorage.getItem('bdbStreak') || '0', 10) || 0;
    } catch (e) {}

    if (!last) count = 1;
    else if (last === today) count = count || 1;
    else if (today - last === day) count = count + 1;
    else if (today - last > day) count = 1;

    try {
        localStorage.setItem('bdbLastVisit', String(today));
        localStorage.setItem('bdbStreak', String(count));
    } catch (e) {}
    return count;
}

function paintStreak(count) {
    var badge = document.getElementById('streakBadge');
    if (!badge || !(count > 0)) return;
    badge.textContent = streakText(count);
    badge.dataset.count = String(count);
}

function showStreak(attempt) {
    attempt = attempt || 0;
    if (typeof window.updateStreak === 'function') {
        Promise.resolve(window.updateStreak())
            .then(function (count) {
                var badgeEl = document.getElementById('streakBadge');
                var local = badgeEl && badgeEl.dataset ? parseInt(badgeEl.dataset.count || '0', 10) || 0 : 0;
                paintStreak(Math.max(typeof count === 'number' ? count : 0, local));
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
    paintStreak(localStreak());
});

// Keep the verse of the day current if the page stays open past midnight.
setInterval(function () {
    if (window.DailyVerse && window.DailyVerse.state) {
        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        var shown = window.DailyVerse.state.date;
        if (shown && !window.DailyVerse.state.pinned && window.DailyVerse.state.mode === 'daily'
            && shown.toDateString() !== today.toDateString()) {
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
    var t = function (key, fallback) {
        return window.bdbT ? window.bdbT(key, fallback) : fallback;
    };
    var verse = input.value.trim();
    if (!verse) {
        box.innerText = t('aiNeedVerse', 'Please enter a bible verse.');
        return;
    }
    var lang = window.bdbLang ? window.bdbLang() : 'en';
    box.innerText = t('aiThinking', 'Paul AI is reflecting on the scripture... ⏳');
    fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verse: verse, lang: lang })
    })
        .then(function (res) { return res.json(); })
        .then(function (data) {
            box.innerText = data.explanation || t('aiError', 'The commentary could not be loaded. Please try again in a moment.');
        })
        .catch(function () {
            box.innerText = t('aiError', 'The commentary could not be loaded. Please try again in a moment.');
        });
};
