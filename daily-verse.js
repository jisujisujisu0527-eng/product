/* dailybible.uk — daily verse engine and verse card (step 1)
   - picks one verse per calendar day from window.DAILY_VERSES (verses.js)
   - renders the verse, reflection and prayer on the page
   - draws a 1080x1350 PNG verse card on <canvas> and saves / shares it
   No dependencies; runs as a classic script so it works on any page that includes
   verses.js + daily-verse.js. */
(function () {
    'use strict';

    var SITE = 'https://dailybible.uk';
    var STEP = 37;          // day-to-day step through the verse list; 37 is coprime with 60,
    var MISSION_STEP = 5;    // so every verse comes up before any verse repeats
    var CARD_W = 1080;
    var CARD_H = 1350;

    var SERIF = '"EB Garamond","Noto Serif KR","Nanum Myeongjo",Georgia,serif';
    var SANS = 'Inter,"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",Arial,sans-serif';

    var $ = function (id) { return document.getElementById(id); };
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    var startOfToday = function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
    var sameDay = function (a, b) { return iso(a) === iso(b); };

    function langNow() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        var dict = window.BDB_I18N && window.BDB_I18N[langNow()];
        return (dict && dict[key]) || fallback || key;
    }

    function verseList() { return Array.isArray(window.DAILY_VERSES) ? window.DAILY_VERSES : []; }
    function missionList() { return Array.isArray(window.VERSE_MISSIONS) ? window.VERSE_MISSIONS : []; }

    // Continuous day count since a fixed epoch, so the rotation runs on without a
    // reset at new year (a day-of-year basis repeats verses across the turn of the year).
    function dayNumber(date) {
        var utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
        return Math.round((utc - Date.UTC(2020, 0, 1)) / 86400000);
    }

    function pick(date, length, step) {
        if (!length) return 0;
        var raw = (dayNumber(date) * step) % length;
        return raw < 0 ? raw + length : raw;
    }

    var state = { date: startOfToday(), mode: 'daily', mood: null, moodVerse: null, verse: null, pinned: false };
    var cardCache = { key: '', blob: null, canvas: null };
    var toastTimer = null;

    /* ---------- dates ---------- */

    function parseRequestedDate() {
        try {
            var q = new URLSearchParams(window.location.search).get('v');
            if (!q || !/^\d{4}-\d{2}-\d{2}$/.test(q)) return null;
            var parts = q.split('-').map(Number);
            var d = new Date(parts[0], parts[1] - 1, parts[2]);
            if (d.getFullYear() !== parts[0] || d.getMonth() !== parts[1] - 1 || d.getDate() !== parts[2]) return null;
            if (d.getTime() > startOfToday().getTime() + 86400000) return null;
            return d;
        } catch (e) { return null; }
    }

    function formatDate(date, lang) {
        try {
            return lang === 'ko'
                ? date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })
                : date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        } catch (e) { return iso(date); }
    }

    function shareUrl() {
        return sameDay(state.date, startOfToday()) ? SITE + '/' : SITE + '/?v=' + iso(state.date);
    }

    /* ---------- rendering ---------- */

    function currentVerse() {
        if (state.mode === 'mood' && state.moodVerse) return state.moodVerse;
        var list = verseList();
        return list[pick(state.date, list.length, STEP)] || null;
    }

    function verseText(v, lang) {
        return lang === 'ko' ? (v.textKo || v.text) : v.text;
    }

    // The static page for a verse lives at /verse/{slug}; scripts/build_verses.py
    // writes those pages with the same rule, so the two never drift apart.
    function verseSlug(ref) {
        return String(ref).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }

    function updateStructuredData(v, lang) {
        var el = $('verse-jsonld');
        if (!el) return;
        try {
            el.textContent = JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Quotation',
                name: "Today's Verse",
                text: verseText(v, lang),
                citation: lang === 'ko' ? (v.refKo || v.ref) : v.ref,
                inLanguage: lang === 'ko' ? 'ko' : 'en',
                datePublished: iso(state.date),
                publisher: { '@type': 'Organization', name: 'British Daily Bible', url: SITE }
            });
        } catch (e) { /* structured data is optional */ }
    }

    function render() {
        var v = currentVerse();
        if (!v) return;
        state.verse = v;

        var lang = langNow();
        var dateEl = $('verse-date');
        var textEl = $('verse-text');
        var refEl = $('verse-ref');
        var reflEl = $('verse-reflection');
        var prayerEl = $('todayPrayer');
        var missionEl = $('todayMission');

        if (dateEl) dateEl.textContent = formatDate(state.date, lang);
        if (textEl) textEl.textContent = verseText(v, lang);
        if (refEl) refEl.textContent = lang === 'ko' ? (v.refKo || v.ref) : v.ref;
        var permalink = $('versePermalink');
        if (permalink) permalink.setAttribute('href', '/verse/' + verseSlug(v.ref));
        if (reflEl) reflEl.textContent = lang === 'ko' ? (v.reflectionKo || v.reflection) : v.reflection;
        if (prayerEl) prayerEl.textContent = lang === 'ko' ? (v.prayerKo || v.prayer) : v.prayer;

        var missions = missionList();
        if (missionEl && missions.length) {
            var m = missions[pick(state.date, missions.length, MISSION_STEP)];
            missionEl.textContent = lang === 'ko' ? m.ko : m.en;
        }

        var notice = $('verse-notice');
        var noticeText = $('verse-notice-text');
        var message = '';
        if (state.mode === 'mood') {
            var key = 'verseMood' + state.mood.charAt(0).toUpperCase() + state.mood.slice(1);
            message = t(key, 'A verse chosen for how you feel.');
        } else if (!sameDay(state.date, startOfToday())) {
            message = t('versePastNotice', 'You are viewing the verse for {date}.').replace('{date}', formatDate(state.date, lang));
        }
        if (notice) notice.hidden = !message;
        if (noticeText) noticeText.textContent = message;

        document.querySelectorAll('.mood-btn').forEach(function (btn) {
            btn.classList.toggle('is-active', state.mode === 'mood' && btn.dataset.mood === state.mood);
        });

        updateStructuredData(v, lang);

        // Warm the card image so a share tap can open the share sheet straight away.
        setTimeout(function () { ensureCard(v, state.date, lang).catch(function () {}); }, 250);
    }

    function toast(message) {
        var el = $('dv-toast');
        if (!el) return;
        el.textContent = message;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
    }

    /* ---------- card drawing ---------- */

    function setSpacing(ctx, px) {
        try { ctx.letterSpacing = px + 'px'; } catch (e) { /* older browsers */ }
    }

    function wrapLines(ctx, text, maxWidth) {
        var words = String(text).replace(/\s+/g, ' ').trim().split(' ');
        var lines = [];
        var line = '';
        for (var i = 0; i < words.length; i++) {
            var test = line ? line + ' ' + words[i] : words[i];
            if (!line || ctx.measureText(test).width <= maxWidth) {
                line = test;
            } else {
                lines.push(line);
                line = words[i];
            }
        }
        if (line) lines.push(line);
        return lines;
    }

    function fitVerse(ctx, text, maxWidth, maxHeight) {
        var sizes = [62, 58, 54, 50, 46, 42, 38, 34, 30];
        for (var i = 0; i < sizes.length; i++) {
            var size = sizes[i];
            ctx.font = '600 ' + size + 'px ' + SERIF;
            var lines = wrapLines(ctx, text, maxWidth);
            var lineHeight = size * 1.42;
            if (lines.length * lineHeight <= maxHeight) {
                return { size: size, lines: lines, lineHeight: lineHeight };
            }
        }
        var fallback = 30;
        ctx.font = '600 ' + fallback + 'px ' + SERIF;
        return { size: fallback, lines: wrapLines(ctx, text, maxWidth), lineHeight: fallback * 1.42 };
    }

    function drawCard(canvas, verse, date, lang) {
        canvas.width = CARD_W;
        canvas.height = CARD_H;
        var ctx = canvas.getContext('2d');

        var bg = ctx.createLinearGradient(0, 0, 0, CARD_H);
        bg.addColorStop(0, '#182A42');
        bg.addColorStop(0.55, '#111F33');
        bg.addColorStop(1, '#0A1421');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CARD_W, CARD_H);

        var glow = ctx.createRadialGradient(CARD_W * 0.5, 300, 30, CARD_W * 0.5, 300, CARD_W * 0.8);
        glow.addColorStop(0, 'rgba(214,178,124,0.22)');
        glow.addColorStop(0.55, 'rgba(214,178,124,0.06)');
        glow.addColorStop(1, 'rgba(214,178,124,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, CARD_W, CARD_H);

        for (var i = 0; i < 1200; i++) {
            ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.025).toFixed(3) + ')';
            ctx.fillRect(Math.random() * CARD_W, Math.random() * CARD_H, 1.6, 1.6);
        }

        ctx.strokeStyle = 'rgba(201,169,110,0.55)';
        ctx.lineWidth = 2;
        ctx.strokeRect(54, 54, CARD_W - 108, CARD_H - 108);
        ctx.strokeStyle = 'rgba(201,169,110,0.18)';
        ctx.lineWidth = 1;
        ctx.strokeRect(70, 70, CARD_W - 140, CARD_H - 140);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';

        ctx.fillStyle = 'rgba(201,169,110,0.95)';
        ctx.font = '600 25px ' + SANS;
        setSpacing(ctx, lang === 'ko' ? 1.5 : 5);
        ctx.fillText(formatDate(date, lang).toUpperCase(), CARD_W / 2, 200);
        setSpacing(ctx, 0);

        ctx.strokeStyle = 'rgba(201,169,110,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(CARD_W / 2 - 96, 246);
        ctx.lineTo(CARD_W / 2 - 16, 246);
        ctx.moveTo(CARD_W / 2 + 16, 246);
        ctx.lineTo(CARD_W / 2 + 96, 246);
        ctx.stroke();
        ctx.fillStyle = 'rgba(201,169,110,0.75)';
        ctx.save();
        ctx.translate(CARD_W / 2, 246);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-4, -4, 8, 8);
        ctx.restore();

        var top = 320;
        var height = 560;
        var fit = fitVerse(ctx, verseText(verse, lang), 800, height);
        var blockHeight = fit.lines.length * fit.lineHeight;
        var y = top + (height - blockHeight) / 2 + fit.size * 0.82;
        ctx.fillStyle = '#F7F2E8';
        ctx.font = '600 ' + fit.size + 'px ' + SERIF;
        for (var j = 0; j < fit.lines.length; j++) {
            ctx.fillText(fit.lines[j], CARD_W / 2, y);
            y += fit.lineHeight;
        }

        ctx.fillStyle = '#C9A96E';
        ctx.font = (lang === 'ko' ? '600 34px ' : 'italic 600 34px ') + SERIF;
        var refY = Math.max(900, y + 70);
        ctx.fillText(lang === 'ko' ? (verse.refKo || verse.ref) : verse.ref, CARD_W / 2, refY);

        var reflection = lang === 'ko' ? (verse.reflectionKo || verse.reflection) : verse.reflection;
        if (reflection) {
            ctx.font = '400 27px ' + SANS;
            ctx.fillStyle = 'rgba(247,242,232,0.72)';
            var lines = wrapLines(ctx, reflection, 760);
            if (lines.length > 2) {
                lines = lines.slice(0, 2);
                lines[1] = lines[1].replace(/[,;:\u2014-]$/, '') + '\u2026';
            }
            var ry = refY + 58;
            for (var k = 0; k < lines.length; k++) {
                ctx.fillText(lines[k], CARD_W / 2, ry);
                ry += 40;
            }
        }

        ctx.strokeStyle = 'rgba(201,169,110,0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(CARD_W / 2 - 120, 1120);
        ctx.lineTo(CARD_W / 2 + 120, 1120);
        ctx.stroke();

        ctx.fillStyle = 'rgba(201,169,110,0.95)';
        ctx.font = '600 27px ' + SANS;
        setSpacing(ctx, 4);
        ctx.fillText('dailybible.uk', CARD_W / 2, 1174);
        setSpacing(ctx, 0);

        ctx.fillStyle = 'rgba(247,242,232,0.4)';
        ctx.font = '400 18px ' + SANS;
        ctx.fillText(lang === 'ko'
            ? '개역한글판 (퍼블릭 도메인)'
            : 'World English Bible, British Edition', CARD_W / 2, 1212);

        return canvas;
    }

    function fontsReady() {
        if (!document.fonts || !document.fonts.load) return Promise.resolve();
        var loads = [
            document.fonts.load('600 60px "EB Garamond"'),
            document.fonts.load('italic 600 34px "EB Garamond"'),
            document.fonts.load('600 26px Inter'),
            document.fonts.load('400 22px Inter')
        ];
        return Promise.all(loads.map(function (p) { return p.catch(function () {}); }))
            .then(function () { return document.fonts.ready; })
            .catch(function () {});
    }

    function makeCard(verse, date, lang) {
        return fontsReady().then(function () {
            return new Promise(function (resolve) {
                var canvas = document.createElement('canvas');
                drawCard(canvas, verse, date, lang);
                if (canvas.toBlob) {
                    canvas.toBlob(function (blob) { resolve({ blob: blob, canvas: canvas }); }, 'image/png');
                } else {
                    resolve({ blob: null, canvas: canvas });
                }
            });
        });
    }

    function ensureCard(verse, date, lang, force) {
        var key = iso(date) + '|' + verse.ref + '|' + lang;
        if (!force && cardCache.key === key && (cardCache.blob || cardCache.canvas)) {
            return Promise.resolve(cardCache);
        }
        return makeCard(verse, date, lang).then(function (made) {
            cardCache = { key: key, blob: made.blob, canvas: made.canvas };
            return cardCache;
        });
    }

    /* ---------- save / share ---------- */

    function triggerDownload(href, name) {
        var a = document.createElement('a');
        a.href = href;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    function saveCard() {
        var v = state.verse || currentVerse();
        if (!v) return;
        var btn = $('saveCardBtn');
        var label = btn ? btn.querySelector('span') : null;
        var original = label ? label.textContent : '';
        if (btn) btn.disabled = true;
        if (label) label.textContent = t('toastWorking', 'Preparing…');

        var name = 'dailybible-verse-' + iso(state.date) + '.png';
        return ensureCard(v, state.date, langNow()).then(function (made) {
            if (made.blob && URL.createObjectURL) {
                var url = URL.createObjectURL(made.blob);
                triggerDownload(url, name);
                setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
            } else {
                triggerDownload(made.canvas.toDataURL('image/png'), name);
            }
            toast(t('toastSaved', 'Verse card saved as an image.'));
        }).catch(function (err) {
            console.error('Card save failed:', err);
            toast(t('toastError', 'Something went wrong. Please try again.'));
        }).then(function () {
            if (btn) btn.disabled = false;
            if (label) label.textContent = original;
        });
    }

    function copyLink(url) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(url).then(function () { return true; }).catch(function () { return legacyCopy(url); });
        }
        return Promise.resolve(legacyCopy(url));
    }

    function legacyCopy(text) {
        try {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.top = '-1000px';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand('copy');
            ta.remove();
            return ok;
        } catch (e) { return false; }
    }

    function shareCard() {
        var v = state.verse || currentVerse();
        if (!v) return;
        var lang = langNow();
        var url = shareUrl();
        var text = '"' + verseText(v, lang) + '" \u2014 ' + (lang === 'ko' ? (v.refKo || v.ref) : v.ref);
        var key = iso(state.date) + '|' + v.ref + '|' + lang;

        if (cardCache.key === key && cardCache.blob && navigator.canShare && navigator.share) {
            var file = new File([cardCache.blob], 'dailybible-verse-' + iso(state.date) + '.png', { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
                return navigator.share({ files: [file], title: (lang === 'ko' ? (v.refKo || v.ref) : v.ref) + ' \u00b7 dailybible.uk', text: text })
                    .catch(function (err) {
                        if (!err || err.name !== 'AbortError') console.warn('Share failed:', err);
                    });
            }
        }

        return copyLink(url).then(function (ok) {
            toast(ok
                ? t('toastLinkCopiedShare', 'Link copied. Use Save Card to keep the picture.')
                : t('toastError', 'Something went wrong. Please try again.'));
        });
    }

    /* ---------- mood verses ---------- */

    function showMood(mood) {
        var list = verseList().filter(function (v) {
            return Array.isArray(v.moods) && v.moods.indexOf(mood) !== -1;
        });
        if (!list.length) return;
        state.mode = 'mood';
        state.mood = mood;
        state.moodVerse = list[pick(state.date, list.length, STEP)];
        render();
        var hero = document.querySelector('.verse-hero');
        if (hero && hero.scrollIntoView) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function backToDaily() {
        state.mode = 'daily';
        state.mood = null;
        state.moodVerse = null;
        state.pinned = false;
        render();
        try { history.replaceState(null, '', window.location.pathname); } catch (e) {}
    }

    /* ---------- init ---------- */

    function init() {
        var requested = parseRequestedDate();
        state.date = requested || startOfToday();
        state.pinned = !!requested;
        render();

        var saveBtn = $('saveCardBtn');
        if (saveBtn) saveBtn.addEventListener('click', function (e) { e.preventDefault(); saveCard(); });

        var shareBtn = $('shareCardBtn');
        if (shareBtn) shareBtn.addEventListener('click', function (e) { e.preventDefault(); shareCard(); });

        var copyBtn = $('copyLinkBtn');
        if (copyBtn) copyBtn.addEventListener('click', function () {
            copyLink(shareUrl()).then(function (ok) {
                toast(ok ? t('toastCopied', 'Link copied.') : t('toastError', 'Something went wrong. Please try again.'));
            });
        });

        var backBtn = $('verse-back-today');
        if (backBtn) backBtn.addEventListener('click', backToDaily);

        document.querySelectorAll('.mood-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var mood = btn.dataset.mood;
                if (state.mode === 'mood' && state.mood === mood) backToDaily();
                else showMood(mood);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.DailyVerse = {
        render: render,
        showMood: showMood,
        backToDaily: backToDaily,
        saveCard: saveCard,
        shareCard: shareCard,
        state: state
    };
    window.renderDailyVerse = render;
})();
