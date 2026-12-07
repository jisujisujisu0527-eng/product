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

    // The verse, its reference, the reflection and today's prayer, in reading order.
    function buildScript() {
        var parts = [];
        var verse = document.getElementById('verse-text');
        var ref = document.getElementById('verse-ref');
        var reflection = document.getElementById('verse-reflection');
        var prayer = document.getElementById('todayPrayer');

        if (verse && verse.textContent.trim()) {
            parts.push(t('speakVerseIntro', "Today's verse."));
            parts.push(verse.textContent.trim());
        }
        if (ref && ref.textContent.trim()) parts.push(ref.textContent.trim());
        if (reflection && reflection.textContent.trim()) {
            parts.push(t('speakReflectionIntro', 'Reflection.'));
            parts.push(reflection.textContent.trim());
        }
        if (prayer && prayer.textContent.trim() && !/^Loading/i.test(prayer.textContent.trim())) {
            parts.push(t('speakPrayerIntro', "Today's prayer."));
            parts.push(prayer.textContent.trim());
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

    function pickVoice(lang) {
        if (!synth || typeof synth.getVoices !== 'function') return null;
        var voices = synth.getVoices() || [];
        var wanted = lang === 'ko' ? ['ko'] : ['en-gb', 'en-us', 'en'];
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
        var voice = pickVoice(lang);
        var index = 0;

        function finish() {
            if (mySession !== session) return;
            speaking = false;
            renderListenButton();
        }

        function speakNext() {
            if (mySession !== session) return;
            if (index >= pieces.length) { finish(); return; }

            var utterance = new window.SpeechSynthesisUtterance(pieces[index++]);
            utterance.lang = lang === 'ko' ? 'ko-KR' : 'en-GB';
            utterance.rate = 0.9;   // calm, unhurried pace for older listeners
            utterance.pitch = 1;
            if (voice) utterance.voice = voice;
            utterance.onend = speakNext;
            utterance.onerror = function (event) {
                if (event && (event.error === 'interrupted' || event.error === 'canceled')) return;
                finish();
                toast(t('verseListenUnavailable', 'This browser does not support listening.'));
            };
            try { synth.speak(utterance); } catch (e) { finish(); }
        }

        // Clear anything already queued before starting this passage.
        try { synth.cancel(); } catch (e) {}
        speakNext();
    }

    function toggleSpeaking() {
        if (speaking) stopSpeaking();
        else startSpeaking();
    }

    /* ---------------- Wiring ---------------- */

    function init() {
        renderLargeButton();
        renderListenButton();

        var largeBtn = document.getElementById('largeTextBtn');
        if (largeBtn) {
            largeBtn.addEventListener('click', function () { applyLargeText(!largeOn); });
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
        toggleText: toggleSpeaking,
        stopSpeaking: stopSpeaking
    };
})();
