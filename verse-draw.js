/* dailybible.uk — "Draw today's verse" (home)
   ------------------------------------------------------------------
   One tap turns a card over and a verse from verses.js lands on today.
   The draw is random but never the verse already in the hero above, so the
   card always gives the reader something new, and it remembers the last card
   for the day in localStorage so a reload does not reshuffle it.

   Needs: verses.js before this file (window.DAILY_VERSES), lang.js for the
   two languages. No dependencies. */
(function () {
    'use strict';

    var SITE = 'https://dailybible.uk';
    var STEP = 37;              // the same day-to-verse step daily-verse.js uses
    var STORE_KEY = 'drawVerseCard';

    var flip = document.getElementById('drawFlip');
    if (!flip) return;

    var refEl = document.getElementById('drawRef');
    var textEl = document.getElementById('drawText');
    var actions = document.getElementById('drawActions');
    var shareBtn = document.getElementById('drawShare');
    var copyBtn = document.getElementById('drawCopy');
    var openLink = document.getElementById('drawOpen');
    var againBtn = document.getElementById('drawAgain');
    var toastEl = document.getElementById('drawToast');

    var state = { index: -1, drawn: false };
    var toastTimer = null;

    function lang() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        var dict = window.BDB_I18N && window.BDB_I18N[lang()];
        return (dict && dict[key]) || fallback || key;
    }

    function verses() {
        return Array.isArray(window.DAILY_VERSES) ? window.DAILY_VERSES : [];
    }

    function pad(n) { return String(n).padStart(2, '0'); }

    function todayIso() {
        var d = new Date();
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function dayNumber(date) {
        var utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
        return Math.round((utc - Date.UTC(2020, 0, 1)) / 86400000);
    }

    /* The verse the hero above is already showing, so the card can skip it. */
    function heroIndex() {
        var list = verses();
        if (!list.length) return -1;
        var raw = (dayNumber(new Date()) * STEP) % list.length;
        return raw < 0 ? raw + list.length : raw;
    }

    function verseSlug(ref) {
        return String(ref).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }

    function verseText(v) {
        return lang() === 'ko' ? (v.textKo || v.text) : v.text;
    }

    function verseRef(v) {
        return lang() === 'ko' ? (v.refKo || v.ref) : v.ref;
    }

    function toast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
    }

    function render() {
        var list = verses();
        var v = list[state.index];
        if (!v) return;
        if (refEl) refEl.textContent = verseRef(v);
        if (textEl) textEl.textContent = verseText(v);
        if (openLink) openLink.setAttribute('href', '/verse/' + verseSlug(v.ref));
        flip.setAttribute('aria-label', verseRef(v) + ' — ' + verseText(v));
    }

    function pick() {
        var list = verses();
        if (!list.length) return -1;
        var skip = heroIndex();
        var next = Math.floor(Math.random() * list.length);
        var guard = 0;
        // Never the hero verse, and never the same card twice in a row.
        while ((next === skip || next === state.index) && guard < 40) {
            next = Math.floor(Math.random() * list.length);
            guard += 1;
        }
        if (next === skip || next === state.index) {
            next = (next + 1) % list.length;
            if (next === skip) next = (next + 1) % list.length;
        }
        return next;
    }

    function remember() {
        var v = verses()[state.index];
        if (!v) return;
        try {
            localStorage.setItem(STORE_KEY, JSON.stringify({ date: todayIso(), ref: v.ref }));
        } catch (e) { /* storage is optional */ }
    }

    function restore() {
        try {
            var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
            if (!saved || saved.date !== todayIso() || !saved.ref) return -1;
            var list = verses();
            for (var i = 0; i < list.length; i += 1) {
                if (list[i].ref === saved.ref) return i;
            }
        } catch (e) { /* ignore a broken value */ }
        return -1;
    }

    function draw(turn) {
        var index = pick();
        if (index < 0) {
            toast(t('drawEmpty', 'The verses did not load. Please try again in a moment.'));
            return;
        }
        state.index = index;
        render();
        if (turn) {
            state.drawn = true;
            flip.classList.add('is-drawn');
            flip.setAttribute('aria-pressed', 'true');
            if (actions) actions.hidden = false;
        }
        remember();
    }

    /* -------- share / copy -------- */

    function shareText() {
        var v = verses()[state.index];
        if (!v) return SITE;
        return verseRef(v) + ' — ' + verseText(v) + '\n' + SITE + '/verse/' + verseSlug(v.ref);
    }

    function legacyCopy(text) {
        try {
            var area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.top = '-1000px';
            document.body.appendChild(area);
            area.select();
            var ok = document.execCommand('copy');
            document.body.removeChild(area);
            return ok;
        } catch (e) { return false; }
    }

    function copy(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).then(function () { return true; },
                function () { return legacyCopy(text); });
        }
        return Promise.resolve(legacyCopy(text));
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', function () {
            var v = verses()[state.index];
            if (!v) return;
            var url = SITE + '/verse/' + verseSlug(v.ref);
            if (navigator.share) {
                navigator.share({ title: verseRef(v), text: verseText(v), url: url }).catch(function () {});
                return;
            }
            copy(shareText()).then(function (ok) {
                toast(ok ? t('drawCopied', 'Copied — paste it into a chat.')
                         : t('drawCopyFail', 'Could not copy. Please copy the address bar link.'));
            });
        });
    }

    if (copyBtn) {
        copyBtn.addEventListener('click', function () {
            var v = verses()[state.index];
            if (!v) return;
            copy(SITE + '/verse/' + verseSlug(v.ref)).then(function (ok) {
                toast(ok ? t('drawCopied', 'Copied — paste it into a chat.')
                         : t('drawCopyFail', 'Could not copy. Please copy the address bar link.'));
            });
        });
    }

    if (againBtn) {
        againBtn.addEventListener('click', function () {
            // Turn the card back to its face first, then deal a new one, so the
            // reader sees a card being turned rather than the text swapping.
            flip.classList.remove('is-drawn');
            if (actions) actions.hidden = true;
            flip.setAttribute('aria-pressed', 'false');
            state.drawn = false;
            setTimeout(function () { draw(true); }, 260);
        });
    }

    flip.addEventListener('click', function () {
        if (!state.drawn) draw(true);
    });

    /* -------- start -------- */

    var saved = restore();
    if (saved >= 0) {
        state.index = saved;
        state.drawn = true;
        render();
        flip.classList.add('is-drawn');
        flip.setAttribute('aria-pressed', 'true');
        if (actions) actions.hidden = false;
    } else {
        draw(false);
    }

    document.addEventListener('bdb:langchange', function () {
        render();
        if (state.index >= 0) remember();
    });
})();
