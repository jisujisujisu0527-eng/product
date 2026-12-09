// dailybible.uk — senior-friendly accessibility
// 1) Large text mode: a nav toggle that remembers the choice between pages.
// 2) Listen: reads today's verse, reflection and prayer aloud with the browser's
//    built-in speech engine (no audio files, works offline once the page is cached).
(function () {
    'use strict';

    var LARGE_KEY = 'bdbLargeText';
    var synth = window.speechSynthesis || null;

    function t(key, fallback) {
        try {
            if (typeof window.bdbT === 'function') return window.bdbT(key, fallback);
            var dict = window.BDB_I18N && window.BDB_I18N[currentLang()];
            return (dict && dict[key]) || fallback || key;
        } catch (e) { return fallback || key; }
    }

    function currentLang() {
        try { return window.bdbLang ? window.bdbLang() : 'en'; } catch (e) { return 'en'; }
    }

    /* ---------------- Large text ---------------- */

    var largeOn = false;
    try { largeOn = localStorage.getItem(LARGE_KEY) === '1'; } catch (e) {}

    function renderLargeButton() {
        var btn = document.getElementById('largeTextBtn');
        if (!btn) return;
        btn.setAttribute('aria-pressed', largeOn ? 'true' : 'false');
        btn.setAttribute('aria-label', t(largeOn ? 'aLargeOn' : 'aLargeOff',
            largeOn ? 'Turn off large text' : 'Turn on large text'));
        btn.setAttribute('title', btn.getAttribute('aria-label'));
        var aa = btn.querySelector('.a11y-aa');
        if (aa) aa.textContent = currentLang() === 'ko' ? '가+' : 'Aa+';
        var label = btn.querySelector('.a11y-label');
        if (label) label.setAttribute('data-i18n', 'navLargeText');
    }

    function applyLargeText(on) {
        largeOn = !!on;
        document.documentElement.classList.toggle('large-text', largeOn);
        try { localStorage.setItem(LARGE_KEY, largeOn ? '1' : '0'); } catch (e) {}
        renderLargeButton();
    }

    // Apply before the page paints so a returning reader never sees the small text first.
    document.documentElement.classList.toggle('large-text', largeOn);

    /* ---------------- Dark mode ---------------- */

    var DARK_KEY = 'theme';
    var darkOn = false;
    try { darkOn = localStorage.getItem(DARK_KEY) === 'dark'; } catch (e) {}

    function renderDarkButton() {
        var btn = document.getElementById('themeBtn');
        if (!btn) return;
        btn.setAttribute('aria-pressed', darkOn ? 'true' : 'false');
        btn.setAttribute('aria-label', t(darkOn ? 'aDarkOn' : 'aDarkOff',
            darkOn ? 'Switch to light mode' : 'Switch to dark mode'));
        btn.setAttribute('title', btn.getAttribute('aria-label'));
        var icon = btn.querySelector('.theme-icon');
        if (icon) icon.textContent = darkOn ? '☀' : '🌙';
        var label = btn.querySelector('.a11y-label');
        if (label) {
            label.setAttribute('data-i18n', 'navDarkMode');
            label.textContent = t('navDarkMode', 'Dark Mode');
        }
    }

    function applyDark(on) {
        darkOn = !!on;
        document.body.classList.toggle('dark-mode', darkOn);
        try { localStorage.setItem(DARK_KEY, darkOn ? 'dark' : 'light'); } catch (e) {}
        renderDarkButton();
    }

    // Who reads in the evening keeps the choice, and the page must not flash
    // white before the toggle exists.
    try {
        if (document.body) document.body.classList.toggle('dark-mode', darkOn);
    } catch (e) {}

    /* ---------------- Listen (speech synthesis) ---------------- */

    var speaking = false;
    var session = 0;

    function speechSupported() {
        return !!(synth && typeof window.SpeechSynthesisUtterance === 'function');
    }

    function toast(message) {
        var el = document.getElementById('dv-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'a11y-toast';
            el.className = 'toast';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            document.body.appendChild(el);
        }
        el.textContent = message;
        el.classList.add('show');
        clearTimeout(el._a11yTimer);
        el._a11yTimer = setTimeout(function () { el.classList.remove('show'); }, 3600);
    }

    function renderListenButton() {
        var btn = document.getElementById('listenVerseBtn');
        if (!btn) return;
        btn.setAttribute('aria-pressed', speaking ? 'true' : 'false');
        btn.classList.toggle('is-speaking', speaking);
        var icon = btn.querySelector('.listen-icon');
        var label = btn.querySelector('.listen-label');
        if (icon) icon.textContent = speaking ? '⏹' : '🔊';
        if (label) {
            label.setAttribute('data-i18n', speaking ? 'verseStop' : 'verseListen');
            label.textContent = speaking
                ? t('verseStop', 'Stop')
                : t('verseListen', 'Listen');
        }
    }

    // A reference like "시편 23:1" is read aloud as "시편 23장 1절" so the Korean
    // voice says it the way a reader would, instead of spelling out the colon.
    function spokenRef(text, lang) {
        if (lang !== 'ko') return text;
        return text.replace(/(\d+)\s*:\s*(\d+)(?:\s*-\s*(\d+))?/, function (all, ch, v1, v2) {
            return ch + '장 ' + v1 + '절' + (v2 ? '에서 ' + v2 + '절' : '');
        });
    }

    // The verse, its reference, the reflection and today's prayer, in reading order.
    // On the verse pages both languages sit in the same element, so only the one
    // the reader is looking at is read aloud.
    function readable(el) {
        if (!el) return '';
        var picked = el.querySelector('.i18n-' + currentLang());
        return (picked || el).textContent.trim();
    }

    function buildScript() {
        var parts = [];
        var verse = document.getElementById('verse-text');
        var ref = document.getElementById('verse-ref');
        var reflection = document.getElementById('verse-reflection');
        var prayer = document.getElementById('todayPrayer');
        var lang = currentLang();

        var verseText = readable(verse);
        var refText = readable(ref);
        var reflectionText = readable(reflection);
        var prayerText = readable(prayer);

        if (verseText) {
            parts.push(t('speakVerseIntro', "Today's verse."));
            parts.push(verseText);
        }
        if (refText) parts.push(spokenRef(refText, lang));
        if (reflectionText) {
            parts.push(t('speakReflectionIntro', 'Reflection.'));
            parts.push(reflectionText);
        }
        if (prayerText && !/^Loading/i.test(prayerText)) {
            parts.push(t('speakPrayerIntro', "Today's prayer."));
            parts.push(prayerText);
        }
        return parts.join(' ').replace(/\s+/g, ' ').trim();
    }

    // Short pieces keep the speech clear and avoid engines that stop on very long input.
    function chunk(text) {
        var sentences = text.match(/[^.!?。？！\n]+[.!?。？！]*/g) || [text];
        var pieces = [];
        var buffer = '';
        sentences.forEach(function (sentence) {
            var s = sentence.trim();
            if (!s) return;
            if (buffer && (buffer + ' ' + s).length > 160) {
                pieces.push(buffer);
                buffer = s;
            } else {
                buffer = buffer ? buffer + ' ' + s : s;
            }
        });
        if (buffer) pieces.push(buffer);
        return pieces.length ? pieces : [text];
    }

    // Korean page, English Scripture: each piece is read with a voice for the
    // language it is actually written in.
    function langForText(text, fallback) {
        if (/[\uAC00-\uD7A3\u1100-\u11FF\u3130-\u318F]/.test(text)) return 'ko-KR';
        if (/[A-Za-z]/.test(text)) return 'en-GB';
        return fallback === 'ko' ? 'ko-KR' : 'en-GB';
    }

    function pickVoice(code) {
        if (!synth || typeof synth.getVoices !== 'function') return null;
        var voices = synth.getVoices() || [];
        var wanted = code.indexOf('ko') === 0 ? ['ko'] : ['en-gb', 'en-us', 'en'];
        for (var i = 0; i < wanted.length; i++) {
            for (var j = 0; j < voices.length; j++) {
                var v = voices[j];
                var tag = (v.lang || '').toLowerCase().replace('_', '-');
                if (tag.indexOf(wanted[i]) === 0) return v;
            }
        }
        return null;
    }

    function stopSpeaking() {
        session++;
        speaking = false;
        if (synth) {
            try { synth.cancel(); } catch (e) {}
        }
        renderListenButton();
    }

    function startSpeaking() {
        if (!speechSupported()) {
            toast(t('verseListenUnavailable', 'This browser does not support listening.'));
            return;
        }
        var lang = currentLang();
        var text = buildScript();
        if (!text) {
            toast(t('verseListenUnavailable', 'This browser does not support listening.'));
            return;
        }

        var mySession = ++session;
        speaking = true;
        renderListenButton();

        var pieces = chunk(text);
        var index = 0;

        function finish() {
            if (mySession !== session) return;
            speaking = false;
            renderListenButton();
        }

        function fail() {
            if (mySession !== session) return;
            speaking = false;
            try { synth.cancel(); } catch (e) {}
            renderListenButton();
            toast(t('verseListenUnavailable', 'This browser does not support listening.'));
        }

        function speakNext() {
            if (mySession !== session) return;
            if (index >= pieces.length) { finish(); return; }

            var piece = pieces[index++];
            var code = langForText(piece, lang);
            var voice = pickVoice(code);
            var started = false;

            var utterance = new window.SpeechSynthesisUtterance(piece);
            utterance.lang = code;
            utterance.rate = 0.9;   // calm, unhurried pace for older listeners
            utterance.pitch = 1;
            if (voice) utterance.voice = voice;

            // A browser can have the API but no voice to speak with: then no
            // start or end event ever arrives, so the button must not stay stuck.
            var startGuard = setTimeout(function () {
                if (mySession === session && !started) fail();
            }, 4000);

            var lingerGuard = setTimeout(function () {
                if (mySession !== session) return;
                try { synth.cancel(); } catch (e) {}
                finish();
            }, 20000 + piece.length * 260);

            function clearGuards() {
                clearTimeout(startGuard);
                clearTimeout(lingerGuard);
            }

            utterance.onstart = function () { started = true; clearTimeout(startGuard); };
            utterance.onend = function () { clearGuards(); speakNext(); };
            utterance.onerror = function (event) {
                clearGuards();
                if (event && (event.error === 'interrupted' || event.error === 'canceled')) return;
                if (!started) { fail(); return; }
                finish();
            };

            try { synth.speak(utterance); } catch (e) { clearGuards(); fail(); }
        }

        // Clear anything already queued before starting this passage.
        try { synth.cancel(); } catch (e) {}
        // Chrome needs a beat after cancel() before it accepts a new utterance.
        setTimeout(speakNext, 60);
    }

    function toggleSpeaking() {
        if (speaking) stopSpeaking();
        else startSpeaking();
    }

    /* ---------------- Wiring ---------------- */

    function init() {
        renderLargeButton();
        renderDarkButton();
        renderListenButton();

        var largeBtn = document.getElementById('largeTextBtn');
        if (largeBtn) {
            largeBtn.addEventListener('click', function () { applyLargeText(!largeOn); });
        }

        var themeBtn = document.getElementById('themeBtn');
        if (themeBtn) {
            themeBtn.addEventListener('click', function () { applyDark(!darkOn); });
        }

        var listenBtn = document.getElementById('listenVerseBtn');
        if (listenBtn) {
            listenBtn.addEventListener('click', function (event) {
                event.preventDefault();
                toggleSpeaking();
            });
        }

        // Leaving the page ends the reading; a language switch restarts the labels.
        window.addEventListener('pagehide', function () { if (synth) { try { synth.cancel(); } catch (e) {} } });

        document.addEventListener('bdb:langchange', function () {
            if (speaking) stopSpeaking();
            renderLargeButton();
            renderDarkButton();
            renderListenButton();
        });

        if (synth && typeof synth.addEventListener === 'function') {
            // Voices can arrive after first paint on some browsers.
            synth.addEventListener('voiceschanged', function () {});
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.BDBA11y = {
        applyLargeText: applyLargeText,
        isLargeText: function () { return largeOn; },
        applyDark: applyDark,
        isDark: function () { return darkOn; },
        toggleText: toggleSpeaking,
        stopSpeaking: stopSpeaking
    };
})();
