/* dailybible.uk — the one-minute verse puzzle (/puzzle)
   ------------------------------------------------------------------
   A verse is broken into word cards and shuffled. Tap the cards in order to
   rebuild the verse; a minute is on the clock, and the reflection line from the
   verse page is kept underneath when it is finished.

   The verse is today's own (the same rotation as daily-verse.js: dayNumber * 37)
   when a minute can actually hold it — six to eighteen cards, checked in both
   languages. On days when today's verse runs longer than that (Romans 6:4 is
   twenty-eight words), the day's place in a fair rotation brings a verse that a
   minute can hold, so the puzzle is solvable before the clock runs out and the
   cards are never a cut-off half of a sentence.

   No dependencies. Reads verses.js (window.DAILY_VERSES) and lang.js
   (window.BDB_I18N) when present, and falls back to the English text otherwise.
   ES5 on purpose, like the rest of the site's scripts. */
(function () {
    'use strict';

    var SITE = 'https://dailybible.uk';
    var STEP = 37;            // same step as daily-verse.js, so today's verse is the first pick
    var SECONDS = 60;         // "a one-minute puzzle"
    var MIN_WORDS = 6;        // fewer cards than this and there is nothing to solve
    var MAX_WORDS_KO = 18;    // more than this and the minute is a lie (어절)
    var MAX_WORDS_EN = 20;    // the same ceiling, counted in English words
    var STORE_KEY = 'pzDone';

    var $ = function (id) { return document.getElementById(id); };
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };

    function langNow() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        var dict = window.BDB_I18N && window.BDB_I18N[langNow()];
        return (dict && dict[key]) || fallback || key;
    }

    function isoToday() {
        var d = new Date();
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function dayNumber(date) {
        var utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
        return Math.round((utc - Date.UTC(2020, 0, 1)) / 86400000);
    }

    function verseSlug(ref) {
        return String(ref).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }

    var verses = function () {
        return Array.isArray(window.DAILY_VERSES) ? window.DAILY_VERSES : [];
    };

    function todayIndex() {
        var list = verses();
        if (!list.length) return 0;
        var raw = (dayNumber(new Date()) * STEP) % list.length;
        return raw < 0 ? raw + list.length : raw;
    }

    /* ---------- small deterministic shuffle, so a refresh keeps the same cards ---------- */

    function seedFrom(text) {
        var h = 2166136261;
        for (var i = 0; i < text.length; i++) {
            h ^= text.charCodeAt(i);
            h = (h * 16777619) >>> 0;
        }
        return h >>> 0;
    }

    function rng(seed) {
        var s = seed >>> 0;
        return function () {
            s = (s + 0x6D2B79F5) >>> 0;
            var x = s;
            x = Math.imul(x ^ (x >>> 15), x | 1);
            x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
            return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
        };
    }

    function shuffled(n, seed) {
        var arr = [];
        for (var i = 0; i < n; i++) arr.push(i);
        var rand = rng(seed);
        for (var j = n - 1; j > 0; j--) {
            var k = Math.floor(rand() * (j + 1));
            var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
        }
        return arr;
    }

    /* ---------- state ---------- */

    var state = {
        offset: 0,
        verse: null,
        tokens: [],
        order: [],       // shuffled token ids, the order the cards sit in the bank
        placed: [],      // token ids in the order the reader has tapped them
        showWrong: false,
        startedAt: 0,
        timer: null,
        finished: false,
        result: null     // 'done' | 'timeout'
    };

    function textOf(v) {
        return langNow() === 'ko' ? (v.textKo || v.text) : v.text;
    }

    function refOf(v) {
        return langNow() === 'ko' ? (v.refKo || v.ref) : v.ref;
    }

    function reflectOf(v) {
        return langNow() === 'ko' ? (v.reflectionKo || v.reflection) : v.reflection;
    }

    function tokensOf(v) {
        return String(textOf(v)).trim().split(/\s+/).filter(function (w) { return w.length; });
    }

    function wordCount(v, lang) {
        var text = lang === 'ko' ? (v.textKo || v.text) : v.text;
        return String(text || '').trim().split(/\s+/)
            .filter(function (w) { return w.length; }).length;
    }

    /* A verse a minute can hold. The cards are tapped one at a time, so a verse
       of twenty-eight words is not a one-minute game however good the verse is.
       The count is checked in both languages, so English and Korean readers are
       handed the same verse and neither reading is given an unfair one. */
    function holdsInAMinute(v) {
        if (!v) return false;
        var ko = wordCount(v, 'ko');
        var en = wordCount(v, 'en');
        return ko >= MIN_WORDS && ko <= MAX_WORDS_KO && en >= MIN_WORDS && en <= MAX_WORDS_EN;
    }

    function fairIndexes() {
        var list = verses();
        var out = [];
        for (var i = 0; i < list.length; i++) {
            if (holdsInAMinute(list[i])) out.push(i);
        }
        return out;
    }

    /* Today's own verse when a minute holds it; otherwise the day's place in the
       fair rotation, which brings a different verse every day. "Another verse"
       walks the same rotation, so it is always one a minute can hold too. */
    function pickVerse(offset) {
        var list = verses();
        if (!list.length) return null;
        offset = offset || 0;
        var fair = fairIndexes();
        if (!fair.length) {
            return list[(todayIndex() + offset + list.length * 99) % list.length];
        }
        var base = fair.indexOf(todayIndex());
        if (base === -1) base = (dayNumber(new Date()) * STEP) % fair.length;
        var pos = ((base + offset) % fair.length + fair.length) % fair.length;
        return list[fair[pos]];
    }

    /* ---------- rendering ---------- */

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function renderSlots() {
        var box = $('pz-slots');
        if (!box) return;
        box.innerHTML = '';
        state.tokens.forEach(function (word, i) {
            var id = state.placed[i];
            if (id === undefined) {
                var slot = el('span', 'pz-slot', '\u00a0');
                slot.setAttribute('aria-hidden', 'true');
                box.appendChild(slot);
                return;
            }
            var card = el('button', 'pz-card pz-placed', state.tokens[id]);
            card.type = 'button';
            card.setAttribute('aria-label', t('pzRemoveAria', 'Take this word back') + ': ' + state.tokens[id]);
            if ((state.finished || state.showWrong) && id !== i) card.className += ' is-bad';
            card.addEventListener('click', function () {
                if (state.finished) return;
                state.showWrong = false;
                state.placed.splice(i, 1);
                renderAll();
                setStatus('pzStart', 'The minute starts with your first tap.');
            });
            box.appendChild(card);
        });
    }

    function renderBank() {
        var box = $('pz-bank');
        if (!box) return;
        box.innerHTML = '';
        state.order.forEach(function (id) {
            if (state.placed.indexOf(id) !== -1) return;
            var card = el('button', 'pz-card', state.tokens[id]);
            card.type = 'button';
            card.setAttribute('aria-label', t('pzPlaceAria', 'Place this word') + ': ' + state.tokens[id]);
            card.addEventListener('click', function () { place(id); });
            box.appendChild(card);
        });
    }

    function renderCount() {
        var count = $('pz-count');
        if (!count) return;
        var template = t('pzCount', '{done} / {total} words');
        count.textContent = template.replace('{done}', state.placed.length).replace('{total}', state.tokens.length);
    }

    function renderAll() {
        renderSlots();
        renderBank();
        renderCount();
    }

    function setStatus(key, fallback, cls) {
        var status = $('pz-status');
        if (!status) return;
        status.textContent = t(key, fallback);
        status.className = 'pz-status' + (cls ? ' ' + cls : '');
    }

    /* ---------- timer ---------- */

    function formatLeft(ms) {
        var left = Math.max(0, Math.ceil(ms / 1000));
        return Math.floor(left / 60) + ':' + pad(left % 60);
    }

    function startTimer() {
        if (state.timer || state.finished) return;
        state.startedAt = Date.now();
        tick();
        state.timer = setInterval(tick, 250);
    }

    function tick() {
        var left = SECONDS * 1000 - (Date.now() - state.startedAt);
        var label = $('pz-timer');
        if (label) {
            label.textContent = '⏱ ' + formatLeft(left);
            label.className = 'pz-timer' + (left <= 10000 ? ' is-low' : '');
        }
        if (left <= 0) timeUp();
    }

    function stopTimer() {
        if (state.timer) { clearInterval(state.timer); state.timer = null; }
    }

    /* ---------- play ---------- */

    function place(id) {
        if (state.finished) return;
        if (state.placed.length === 0 && !state.timer) state.showWrong = false;
        startTimer();
        state.placed.push(id);
        renderAll();
        if (state.placed.length === state.tokens.length) check();
    }

    function check() {
        var ok = state.placed.every(function (id, i) { return id === i; });
        if (ok) {
            finish('done');
        } else {
            state.showWrong = true;
            renderAll();
            setStatus('pzWrong', 'Not quite in order. Tap a red card to take it back.', 'is-wrong');
        }
    }

    function timeUp() {
        if (state.finished) return;
        finish('timeout');
    }

    function finish(result) {
        state.finished = true;
        state.result = result;
        stopTimer();
        var used = result === 'done' ? Math.max(1, Math.round((Date.now() - state.startedAt) / 1000)) : SECONDS;

        var label = $('pz-result-label');
        var timeLine = $('pz-result-time');
        if (label) label.textContent = result === 'done' ? t('pzDone', 'Completed') : t('pzTimeUpLabel', 'The minute is up');
        if (timeLine) {
            timeLine.textContent = result === 'done'
                ? t('pzTime', 'Done in {n} seconds.').replace('{n}', used)
                : '';
        }
        var verseEl = $('pz-result-verse');
        if (verseEl) verseEl.textContent = '“' + textOf(state.verse) + '”';
        var refEl = $('pz-result-ref');
        if (refEl) refEl.textContent = refOf(state.verse);
        var reflectEl = $('pz-result-reflect');
        if (reflectEl) reflectEl.textContent = reflectOf(state.verse);
        var page = $('pz-page');
        if (page) page.href = SITE + '/verse/' + verseSlug(state.verse.ref);

        var resultBox = $('pz-result');
        if (resultBox) {
            resultBox.hidden = false;
            resultBox.className = 'card pz-result' + (result === 'done' ? ' is-done' : ' is-timeout');
        }

        var timerLabel = $('pz-timer');
        if (timerLabel) timerLabel.textContent = result === 'done' ? '✓' : '⏱ 0:00';
        setStatus(result === 'done' ? 'pzCorrect' : 'pzTimeout',
            result === 'done'
                ? 'That is it — today’s verse is back together.'
                : 'The minute is up. Read the verse slowly instead.', result === 'done' ? 'is-good' : 'is-wrong');

        if (result === 'done' && !state.offset) remember(used);
        if (result === 'done') postFinish(used);
        renderAll();
        if (resultBox && resultBox.scrollIntoView) {
            try { resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { resultBox.scrollIntoView(); }
        }
    }

    function remember(seconds) {
        try { localStorage.setItem(STORE_KEY, JSON.stringify({ date: isoToday(), seconds: seconds })); } catch (e) {}
        showStreak();
    }

    /* ---------- the puzzle table (how today is going, one line after) ---------- */

    var finishId = null;

    function todayLine(today) {
        if (!today) return '';
        var template = t('pzTableLine', langNow() === 'ko'
            ? '오늘 {n}번째 완주 · 평균 {m}초'
            : 'Today: {n} finished · average {m} seconds');
        return template.replace('{n}', today.count).replace('{m}', today.avg);
    }

    function paintTable(data) {
        var stats = $('pzTableStats');
        if (stats) {
            stats.textContent = '';
            if (data && data.today) {
                var strong = document.createElement('strong');
                strong.textContent = todayLine(data.today);
                stats.appendChild(strong);
            }
        }

        var grid = $('pzNotes');
        if (!grid) return;
        grid.textContent = '';
        var notes = (data && Array.isArray(data.notes)) ? data.notes : [];
        if (!notes.length) {
            var empty = document.createElement('p');
            empty.className = 'wm-empty';
            empty.textContent = t('pzBoardEmpty', 'No lines yet. Yours could be the first today.');
            grid.appendChild(empty);
            return;
        }
        notes.forEach(function (item) {
            var card = document.createElement('article');
            card.className = 'wm-card';
            var quote = document.createElement('p');
            quote.className = 'wm-card-quote';
            if (window.BDBWarm) {
                window.BDBWarm.bilingual(quote, item, { context: 'a one-line note after finishing a one-minute Bible verse puzzle' });
            } else {
                quote.textContent = item[langNow()] || item.en || item.ko || '';
            }
            var meta = document.createElement('div');
            meta.className = 'wm-card-meta';
            if (item.name) {
                var who = document.createElement('span');
                who.className = 'wm-place';
                who.textContent = item.name;
                meta.appendChild(who);
            }
            var when = document.createElement('span');
            when.textContent = window.BDBWarm ? window.BDBWarm.timeAgo(item.ts) : '';
            meta.appendChild(when);
            if (item.seconds) {
                var secs = document.createElement('span');
                secs.textContent = '⏱ ' + item.seconds + 's';
                meta.appendChild(secs);
            }
            card.appendChild(quote);
            card.appendChild(meta);
            grid.appendChild(card);
        });
    }

    function loadTable() {
        if (!$('pzTable')) return;
        fetch('/api/puzzle', { cache: 'no-store' })
            .then(function (res) { return res.json(); })
            .then(function (data) { paintTable(data); })
            .catch(function () { paintTable(null); });
    }

    // One finish, counted once. The line comes later, if they feel like it.
    function postFinish(seconds) {
        if (!window.BDBWarm || finishId) return;
        window.BDBWarm.post('/api/puzzle', { seconds: seconds, verse: state.verse ? state.verse.ref : '' })
            .then(function (out) {
                if (out.ok && out.data && out.data.id) finishId = out.data.id;
                paintTable(out.data || null);
            })
            .catch(function () { loadTable(); });
    }

    function bindTable() {
        var btn = $('pzNoteBtn');
        var input = $('pzNoteInput');
        var nameEl = $('pzNoteName');
        var status = $('pzNoteStatus');
        if (!btn || !input) return;
        btn.addEventListener('click', function () {
            var note = input.value.trim();
            if (!note) { input.focus(); return; }
            if (!window.BDBWarm) return;
            btn.disabled = true;
            var name = nameEl ? nameEl.value.trim() : '';
            /* A line can be left before the puzzle, or after a timeout, as well as
               after the minute. A line on its own is not a finish, so it goes up
               with no time beside it and today's count stays about real finishes. */
            var payload = finishId
                ? { id: finishId, note: note, name: name }
                : { note: note, name: name, verse: state.verse ? state.verse.ref : '' };
            window.BDBWarm.post('/api/puzzle', payload).then(function (out) {
                btn.disabled = false;
                if (!out.ok) { if (status) status.textContent = t('pzCopyFail', 'Copying did not work; copy the address bar instead.'); return; }
                if (out.data && out.data.id) finishId = out.data.id;
                input.value = '';
                if (status) status.textContent = t('pzNoteThanks', 'Thank you — your line is on the table.');
                paintTable(out.data || null);
            }).catch(function () {
                btn.disabled = false;
                if (status) status.textContent = t('pzCopyFail', 'Copying did not work; copy the address bar instead.');
            });
        });
    }

    function showStreak() {
        var box = $('pz-streak');
        if (!box) return;
        var saved = null;
        try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { saved = null; }
        if (!saved || saved.date !== isoToday() || !saved.seconds) { box.hidden = true; return; }
        box.hidden = false;
        box.textContent = t('pzDoneToday', 'You already finished today’s puzzle — {n}s.').replace('{n}', saved.seconds);
    }

    /* ---------- start / restart ---------- */

    function init(offset, keepResult) {
        stopTimer();
        var verse = pickVerse(offset);
        state.offset = offset;
        state.verse = verse;
        state.tokens = verse ? tokensOf(verse) : [];
        state.order = shuffled(state.tokens.length, seedFrom(isoToday() + '|' + langNow() + '|' + offset));
        state.placed = [];
        state.startedAt = 0;
        state.finished = false;
        state.result = null;

        var resultBox = $('pz-result');
        if (resultBox && !keepResult) resultBox.hidden = true;

        var timerLabel = $('pz-timer');
        if (timerLabel) { timerLabel.textContent = '⏱ ' + formatLeft(SECONDS * 1000); timerLabel.className = 'pz-timer'; }
        var refEl = $('pz-ref');
        if (refEl && verse) refEl.textContent = refOf(verse);

        /* On a day whose own verse is too long for the minute, say plainly that
           the puzzle is a shorter verse, so nobody thinks the wrong verse came up. */
        var why = $('pz-why');
        if (why) {
            why.hidden = !(verse && !offset && !holdsInAMinute(verses()[todayIndex()]));
        }
        /* The note says a shorter verse was used — give it somewhere to go, so the
           reader can step from here to the whole of today's verse page. */
        var whyLink = $('pz-why-link');
        var todayVerse = verses()[todayIndex()];
        if (whyLink) {
            whyLink.setAttribute('href', todayVerse ? '/verse/' + verseSlug(todayVerse.ref) : '/');
        }

        renderAll();
        if (!verse) {
            setStatus('pzEmpty', 'The verse could not be loaded just now. Please try again in a moment.', 'is-wrong');
            return;
        }
        setStatus('pzStart', 'The minute starts with your first tap.');
        showStreak();
    }

    function toast(key, fallback) {
        var box = $('dv-toast');
        if (!box) return;
        box.textContent = t(key, fallback);
        box.classList.add('show');
        setTimeout(function () { box.classList.remove('show'); }, 2600);
    }

    function shareText() {
        var n = state.result === 'done' ? Math.max(1, Math.round((Date.now() - state.startedAt) / 1000)) : null;
        if (langNow() === 'ko') {
            return (n ? '오늘의 말씀(' + refOf(state.verse) + ')을 ' + n + '초 만에 맞췄어요. ' : '오늘의 말씀 ' + refOf(state.verse) + ' — ')
                + '1분 말씀 퍼즐도 해 보세요: ' + SITE + '/puzzle';
        }
        return (n ? 'I put today’s verse (' + refOf(state.verse) + ') back together in ' + n + 's. ' : 'Today’s verse: ' + refOf(state.verse) + '. ')
            + 'Try the one-minute verse puzzle: ' + SITE + '/puzzle';
    }

    function verseCopyText() {
        return '“' + textOf(state.verse) + '” — ' + refOf(state.verse) + '\n' + SITE + '/verse/' + verseSlug(state.verse.ref);
    }

    function bind() {
        var undo = $('pz-undo');
        if (undo) undo.addEventListener('click', function () {
            if (state.finished || !state.placed.length) return;
            state.placed.pop();
            renderAll();
            setStatus('pzStart', 'The minute starts with your first tap.');
        });

        var shuffle = $('pz-shuffle');
        if (shuffle) shuffle.addEventListener('click', function () {
            if (state.finished) return;
            state.order = shuffled(state.tokens.length, (Math.random() * 4294967296) >>> 0);
            renderBank();
        });

        var hint = $('pz-hint');
        if (hint) hint.addEventListener('click', function () {
            if (state.finished) return;
            if (state.placed.length && state.placed[0] === 0) {
                toast('pzHintDone', 'The first word is already in place.');
                return;
            }
            state.placed = [0];
            startTimer();
            renderAll();
            setStatus('pzHintDone', 'The first word is placed — the rest is yours.');
        });

        var share = $('pz-share');
        if (share) share.addEventListener('click', function () {
            var text = shareText();
            if (navigator.share) {
                navigator.share({ title: t('pzShareTitle', 'The 1-Minute Verse Puzzle'), text: text, url: SITE + '/puzzle' })
                    .catch(function () {});
            } else if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () {
                    toast('pzCopied', 'Copied — paste it into your chat.');
                }).catch(function () { toast('pzCopyFail', 'Copying did not work; copy the address bar instead.'); });
            } else {
                toast('pzCopyFail', 'Copying did not work; copy the address bar instead.');
            }
        });

        var copy = $('pz-copy');
        if (copy) copy.addEventListener('click', function () {
            var text = verseCopyText();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () {
                    toast('pzCopied', 'Copied — paste it into your chat.');
                }).catch(function () { toast('pzCopyFail', 'Copying did not work; copy the address bar instead.'); });
            } else {
                toast('pzCopyFail', 'Copying did not work; copy the address bar instead.');
            }
        });

        var again = $('pz-again');
        if (again) again.addEventListener('click', function () {
            init((state.offset || 0) + 1, false);
            var card = $('pz-slots');
            if (card && card.scrollIntoView) {
                try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
            }
        });

        var retry = $('pz-retry');
        if (retry) retry.addEventListener('click', function () { init(state.offset || 0, false); });

        document.addEventListener('bdb:langchange', function () {
            init(state.offset || 0, false);
            loadTable();
        });
    }

    function boot() {
        if (!$('pz-bank')) return;
        bind();
        bindTable();
        loadTable();
        if (!verses().length) {
            setStatus('pzEmpty', 'The verse could not be loaded just now. Please try again in a moment.', 'is-wrong');
            return;
        }
        init(0, false);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
