/* dailybible.uk — 2027 New Year verse draw (/new-year)
   - draws one of the 75 verses in verses.js (verses.js loads first)
   - keeps the drawn verse in the address: /new-year?v=romans-6-8
   - saves a vertical (1080x1920) or square (1080x1080) verse card PNG
   - prints 24 A4 verse cards in Korean and English (8 to a page, 3 pages each)
   No dependencies; classic script. */
(function () {
    'use strict';

    var SITE = 'https://dailybible.uk';
    var SERIF = '"EB Garamond","Noto Serif KR","Nanum Myeongjo",Georgia,serif';
    var SANS = 'Inter,"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",Arial,sans-serif';

    // The 24 verses printed on the A4 cards (same 24 in both languages).
    var CARD_SLUGS = [
        'jeremiah-29-11', 'isaiah-41-10', 'isaiah-43-2', 'joshua-1-9',
        'proverbs-3-5-6', 'philippians-4-6-7', 'matthew-6-33', 'lamentations-3-22-23',
        'psalm-118-24', 'psalm-121-1-2', 'romans-15-13', 'romans-12-2',
        '2-corinthians-5-17', 'philippians-4-13', 'psalm-37-4', 'psalm-27-1',
        'psalm-46-1', 'psalm-91-1-2', 'matthew-11-28', '1-peter-5-7',
        'zephaniah-3-17', 'revelation-21-4', 'john-14-27', 'romans-8-28'
    ];

    var state = { verse: null, drawing: false };

    function $(id) { return document.getElementById(id); }

    function langNow() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        try {
            if (window.bdbT) return window.bdbT(key, fallback || key);
        } catch (e) { /* fall through */ }
        return fallback || key;
    }

    function pad(n) { return String(n).padStart(2, '0'); }

    function isoToday() {
        var d = new Date();
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function verses() {
        return Array.isArray(window.DAILY_VERSES) ? window.DAILY_VERSES : [];
    }

    function verseSlug(ref) {
        return String(ref).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }

    function textOf(v, lg) {
        return lg === 'ko' ? (v.textKo || v.text) : v.text;
    }

    function refOf(v, lg) {
        return lg === 'ko' ? (v.refKo || v.ref) : v.ref;
    }

    function toast(message) {
        var node = $('nyToast');
        if (!node) return;
        node.textContent = message;
        clearTimeout(toast._timer);
        toast._timer = setTimeout(function () { node.textContent = ''; }, 3200);
    }

    /* ---------------- draw & render ---------------- */

    function findVerseBySlug(slug) {
        var list = verses();
        for (var i = 0; i < list.length; i++) {
            if (verseSlug(list[i].ref) === slug) return list[i];
        }
        return null;
    }

    function shareUrlFor(v) {
        var q = '?v=' + encodeURIComponent(verseSlug(v.ref));
        if (langNow() === 'ko') q += '&lang=ko';
        return SITE + '/new-year' + q;
    }

    function syncAddress(v) {
        try {
            var q = '?v=' + encodeURIComponent(verseSlug(v.ref));
            if (langNow() === 'ko') q += '&lang=ko';
            window.history.replaceState(null, '', '/new-year' + q);
        } catch (e) { /* address sync is optional */ }
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function renderCard() {
        var body = $('nyCardBody');
        if (!body) return;
        body.textContent = '';
        var v = state.verse;

        if (!v) {
            body.appendChild(el('p', 'ny-card-empty', t('nyCardEmpty', 'Press the button below to draw your verse for the new year.')));
            return;
        }

        var refEl = el('p', 'ny-card-ref');
        refEl.appendChild(el('span', 'i18n-en', v.ref));
        refEl.appendChild(el('span', 'i18n-ko', v.refKo || v.ref));
        body.appendChild(refEl);
        var en = el('p', 'ny-card-text i18n-en', '\u201C' + v.text + '\u201D');
        en.setAttribute('lang', 'en');
        var ko = el('p', 'ny-card-text i18n-ko', '\u201C' + (v.textKo || v.text) + '\u201D');
        ko.setAttribute('lang', 'ko');
        body.appendChild(en);
        body.appendChild(ko);
        body.appendChild(el('p', 'ny-card-source', 'World English Bible, British Edition · 개역한글 (public domain)'));

        var actions = el('div', 'ny-card-actions');

        var saveV = el('button', 'primary-btn', t('nySaveVertical', 'Save vertical card'));
        saveV.type = 'button';
        saveV.addEventListener('click', function () { saveCard('vertical'); });

        var saveS = el('button', 'btn-outline', t('nySaveSquare', 'Save square card'));
        saveS.type = 'button';
        saveS.addEventListener('click', function () { saveCard('square'); });

        var copy = el('button', 'btn-outline', t('nyCopyLink', 'Copy share link'));
        copy.type = 'button';
        copy.addEventListener('click', function () { copyShareLink(); });

        var open = el('a', 'btn-outline', t('nyOpenVerse', 'Verse page'));
        open.href = '/verse/' + verseSlug(v.ref);

        actions.appendChild(saveV);
        actions.appendChild(saveS);
        actions.appendChild(copy);
        actions.appendChild(open);
        body.appendChild(actions);
    }

    function showVerse(v, updateAddress) {
        state.verse = v;
        if (updateAddress) syncAddress(v);
        renderCard();
    }

    function drawVerse() {
        var list = verses();
        if (!list.length) return;
        var pick = list[0];
        if (list.length > 1) {
            var currentSlug = state.verse ? verseSlug(state.verse.ref) : '';
            for (var tries = 0; tries < 8; tries++) {
                pick = list[Math.floor(Math.random() * list.length)];
                if (verseSlug(pick.ref) !== currentSlug) break;
            }
        }
        showVerse(pick, true);
    }

    /* ---------------- share link ---------------- */

    function legacyCopy(text) {
        try {
            var area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.top = '-1000px';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            var ok = document.execCommand('copy');
            area.remove();
            return ok;
        } catch (e) { return false; }
    }

    function copyShareLink() {
        if (!state.verse) return;
        var url = shareUrlFor(state.verse);
        var done = function (ok) {
            toast(ok ? t('nyLinkCopied', 'Share link copied.') : t('nyLinkCopyFail', "Couldn't copy — please copy the link from the address bar."));
        };
        if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(legacyCopy(url)); });
        } else {
            done(legacyCopy(url));
        }
    }

    /* ---------------- verse card PNG (canvas) ---------------- */

    function setSpacing(ctx, px) {
        try { ctx.letterSpacing = px + 'px'; } catch (e) { /* older browsers */ }
    }

    function wrapLines(ctx, text, maxWidth) {
        // Korean has no spaces inside phrases, so break long words by character
        // when a single word is wider than the line.
        var words = String(text).replace(/\s+/g, ' ').trim().split(' ');
        var lines = [];
        var line = '';
        function pushBroken(word) {
            var part = '';
            for (var i = 0; i < word.length; i++) {
                var test = part + word[i];
                if (part && ctx.measureText(test).width > maxWidth) {
                    lines.push(part);
                    part = word[i];
                } else {
                    part = test;
                }
            }
            return part;
        }
        for (var w = 0; w < words.length; w++) {
            var word = words[w];
            var test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width <= maxWidth) {
                line = test;
            } else if (ctx.measureText(word).width > maxWidth) {
                if (line) { lines.push(line); line = ''; }
                line = pushBroken(word);
            } else {
                if (line) lines.push(line);
                line = word;
            }
        }
        if (line) lines.push(line);
        return lines;
    }

    function fitText(ctx, text, maxWidth, maxHeight, sizes) {
        for (var i = 0; i < sizes.length; i++) {
            var size = sizes[i];
            ctx.font = '600 ' + size + 'px ' + SERIF;
            var lines = wrapLines(ctx, text, maxWidth);
            var lineHeight = size * 1.42;
            if (lines.length * lineHeight <= maxHeight) {
                return { size: size, lines: lines, lineHeight: lineHeight };
            }
        }
        var fallback = sizes[sizes.length - 1];
        ctx.font = '600 ' + fallback + 'px ' + SERIF;
        return { size: fallback, lines: wrapLines(ctx, text, maxWidth), lineHeight: fallback * 1.42 };
    }

    function drawCard(canvas, verse, lg, shape) {
        var W = 1080;
        var H = shape === 'square' ? 1080 : 1920;
        canvas.width = W;
        canvas.height = H;
        var ctx = canvas.getContext('2d');

        // Warm paper background
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#FFFDF7');
        bg.addColorStop(0.55, '#FBF3E4');
        bg.addColorStop(1, '#F4E6D0');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Soft glow from the top
        var glow = ctx.createRadialGradient(W / 2, H * 0.18, 40, W / 2, H * 0.18, W * 0.75);
        glow.addColorStop(0, 'rgba(226, 195, 141, 0.35)');
        glow.addColorStop(0.6, 'rgba(226, 195, 141, 0.08)');
        glow.addColorStop(1, 'rgba(226, 195, 141, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        // Double border
        var m = shape === 'square' ? 52 : 60;
        ctx.strokeStyle = 'rgba(176, 137, 104, 0.75)';
        ctx.lineWidth = 3;
        ctx.strokeRect(m, m, W - m * 2, H - m * 2);
        ctx.strokeStyle = 'rgba(176, 137, 104, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(m + 16, m + 16, W - (m + 16) * 2, H - (m + 16) * 2);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';

        // Year line
        var topY = shape === 'square' ? 150 : 240;
        ctx.fillStyle = '#B08968';
        ctx.font = '600 30px ' + SANS;
        setSpacing(ctx, 8);
        ctx.fillText(lg === 'ko' ? '2027 새해 말씀' : '2027 NEW YEAR VERSE', W / 2, topY);
        setSpacing(ctx, 0);

        // Diamond divider
        ctx.strokeStyle = 'rgba(176, 137, 104, 0.55)';
        ctx.lineWidth = 1.5;
        var dy = topY + 46;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 110, dy);
        ctx.lineTo(W / 2 - 20, dy);
        ctx.moveTo(W / 2 + 20, dy);
        ctx.lineTo(W / 2 + 110, dy);
        ctx.stroke();
        ctx.fillStyle = 'rgba(176, 137, 104, 0.8)';
        ctx.save();
        ctx.translate(W / 2, dy);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-5, -5, 10, 10);
        ctx.restore();

        // Verse text
        var textTop = shape === 'square' ? 230 : 400;
        var textHeight = shape === 'square' ? 540 : 860;
        var sizes = shape === 'square' ? [78, 72, 66, 60, 54, 48, 42, 38] : [92, 84, 76, 68, 62, 56, 50, 44, 40];
        var fit = fitText(ctx, '\u201C' + textOf(verse, lg) + '\u201D', 820, textHeight, sizes);
        var blockHeight = fit.lines.length * fit.lineHeight;
        var y = textTop + (textHeight - blockHeight) / 2 + fit.size * 0.82;
        ctx.fillStyle = '#33291D';
        ctx.font = '600 ' + fit.size + 'px ' + SERIF;
        for (var i = 0; i < fit.lines.length; i++) {
            ctx.fillText(fit.lines[i], W / 2, y);
            y += fit.lineHeight;
        }

        // Reference
        var refY = Math.min(shape === 'square' ? 840 : 1360, y + 70);
        ctx.fillStyle = '#A97F52';
        ctx.font = '600 ' + (shape === 'square' ? 44 : 48) + 'px ' + SERIF;
        ctx.fillText(refOf(verse, lg), W / 2, refY);

        // Watermark
        var wmY = shape === 'square' ? 944 : 1664;
        ctx.strokeStyle = 'rgba(176, 137, 104, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 150, wmY - 62);
        ctx.lineTo(W / 2 + 150, wmY - 62);
        ctx.stroke();
        ctx.fillStyle = '#8A6A44';
        ctx.font = '600 34px ' + SANS;
        setSpacing(ctx, 5);
        ctx.fillText('dailybible.uk', W / 2, wmY);
        setSpacing(ctx, 0);
        ctx.fillStyle = 'rgba(110, 90, 66, 0.72)';
        ctx.font = '400 24px ' + SANS;
        ctx.fillText(lg === 'ko' ? '개역한글 (퍼블릭 도메인)' : 'World English Bible, British Edition', W / 2, wmY + 44);

        return canvas;
    }

    function fontsReady() {
        if (!document.fonts || !document.fonts.load) return Promise.resolve();
        var loads = [
            document.fonts.load('600 60px "EB Garamond"'),
            document.fonts.load('600 48px "Noto Serif KR"'),
            document.fonts.load('600 30px Inter'),
            document.fonts.load('400 24px Inter')
        ];
        return Promise.all(loads.map(function (p) { return p.catch(function () {}); }))
            .then(function () { return document.fonts.ready; })
            .catch(function () {});
    }

    function triggerDownload(href, name) {
        var a = document.createElement('a');
        a.href = href;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    function saveCard(shape) {
        var v = state.verse;
        if (!v || state.drawing) return;
        state.drawing = true;
        var btnLabel = t('nyWorking', 'Preparing…');
        toast(btnLabel);
        var lg = langNow();
        fontsReady().then(function () {
            return new Promise(function (resolve) {
                var canvas = document.createElement('canvas');
                drawCard(canvas, v, lg, shape);
                var name = 'dailybible-newyear-' + isoToday() + '-' + verseSlug(v.ref) + '-' + lg + (shape === 'square' ? '-square' : '') + '.png';
                if (canvas.toBlob) {
                    canvas.toBlob(function (blob) {
                        if (blob && URL.createObjectURL) {
                            var url = URL.createObjectURL(blob);
                            triggerDownload(url, name);
                            setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
                        } else {
                            triggerDownload(canvas.toDataURL('image/png'), name);
                        }
                        resolve(true);
                    }, 'image/png');
                } else {
                    triggerDownload(canvas.toDataURL('image/png'), name);
                    resolve(true);
                }
            });
        }).then(function () {
            toast(t('nySaved', 'Verse card saved.'));
        }).catch(function () {
            toast(t('nySaveFail', "Couldn't make the card. Please try again."));
        }).then(function () {
            state.drawing = false;
        });
    }

    /* ---------------- A4 print cards ---------------- */

    function cardVerseList() {
        var list = verses();
        var bySlug = {};
        for (var i = 0; i < list.length; i++) bySlug[verseSlug(list[i].ref)] = list[i];
        var out = [];
        for (var j = 0; j < CARD_SLUGS.length; j++) {
            if (bySlug[CARD_SLUGS[j]]) out.push(bySlug[CARD_SLUGS[j]]);
        }
        return out;
    }

    function buildPrintCards() {
        var area = $('nyPrintArea');
        if (!area) return;
        area.textContent = '';
        var cards = cardVerseList();
        ['ko', 'en'].forEach(function (lg) {
            for (var p = 0; p < cards.length; p += 8) {
                var page = el('div', 'ny-page');
                page.setAttribute('data-lang', lg);
                cards.slice(p, p + 8).forEach(function (v) {
                    var text = textOf(v, lg);
                    var card = el('div', 'ny-pcard');
                    card.appendChild(el('p', 'ny-pcard-top', lg === 'ko' ? '2027 새해 말씀카드' : '2027 NEW YEAR VERSE'));
                    var cls = 'ny-pcard-text';
                    if (text.length > 105) cls += ' is-long';
                    else if (text.length < 52) cls += ' is-short';
                    card.appendChild(el('p', cls, '\u201C' + text + '\u201D'));
                    card.appendChild(el('p', 'ny-pcard-ref', refOf(v, lg)));
                    card.appendChild(el('p', 'ny-pcard-foot', 'dailybible.uk · ' + (lg === 'ko' ? '개역한글' : 'World English Bible')));
                    page.appendChild(card);
                });
                area.appendChild(page);
            }
        });
    }

    function printCards() {
        var checked = document.querySelector('input[name="nyPrintLang"]:checked');
        var mode = checked ? checked.value : (langNow() === 'ko' ? 'ko' : 'en');
        Array.prototype.forEach.call(document.querySelectorAll('#nyPrintArea .ny-page'), function (page) {
            var lg = page.getAttribute('data-lang');
            page.hidden = !(mode === 'both' || mode === lg);
        });
        document.body.classList.add('ny-printing');
        var done = function () {
            document.body.classList.remove('ny-printing');
            window.removeEventListener('afterprint', done);
        };
        window.addEventListener('afterprint', done);
        window.print();
        setTimeout(done, 60000);
    }

    function buildLineup() {
        var wrap = $('nyLineup');
        if (!wrap) return;
        wrap.textContent = '';
        cardVerseList().forEach(function (v) {
            var a = el('a');
            a.href = '/new-year?v=' + verseSlug(v.ref);
            a.setAttribute('data-slug', verseSlug(v.ref));
            a.appendChild(el('strong', null, langNow() === 'ko' ? (v.refKo || v.ref) : v.ref));
            a.appendChild(document.createTextNode(refOf(v, 'en') === refOf(v, 'ko') ? '' : (langNow() === 'ko' ? v.ref : (v.refKo || v.ref))));
            a.addEventListener('click', function (event) {
                event.preventDefault();
                showVerse(v, true);
                try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
            });
            wrap.appendChild(a);
        });
    }

    /* ---------------- boot ---------------- */

    function updateAddressFromQueryLang() {
        // keep ?lang=ko in the address when the reader arrived with it
        if (!state.verse) return;
        syncAddress(state.verse);
    }

    function init() {
        var drawBtn = $('nyDraw');
        if (drawBtn) drawBtn.addEventListener('click', drawVerse);
        var printBtn = $('nyPrintBtn');
        if (printBtn) printBtn.addEventListener('click', printCards);

        var fromQuery = null;
        try {
            var qv = new URLSearchParams(window.location.search).get('v');
            if (qv) fromQuery = findVerseBySlug(qv);
        } catch (e) { fromQuery = null; }

        if (fromQuery) state.verse = fromQuery;

        // Default print language follows the page language.
        var radios = document.querySelectorAll('input[name="nyPrintLang"]');
        Array.prototype.forEach.call(radios, function (r) { r.checked = (r.value === (langNow() === 'ko' ? 'ko' : 'en')); });

        buildPrintCards();
        buildLineup();
        renderCard();

        document.addEventListener('bdb:langchange', function () {
            renderCard();
            buildLineup();
            var koRadio = document.querySelector('input[name="nyPrintLang"][value="' + (langNow() === 'ko' ? 'ko' : 'en') + '"]');
            if (koRadio) koRadio.checked = true;
            updateAddressFromQueryLang();
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
