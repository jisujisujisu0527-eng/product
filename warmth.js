/* dailybible.uk — warmth.js
   ------------------------------------------------------------------
   Two small things shared by every page, so the site has people in it:

   1. "함께 읽는 지금 / Reading now" — one quiet line about what is happening
      on the site right now, from /api/now (real activity plus the starter
      lines the rooms already carry), turning over every few seconds.

   2. Bilingual text for anything a visitor wrote — a lantern, a prayer, a
      postcard, a note under a verse, a teacher's word. Every one of those
      records carries `ko` and `en`. The reader sees the language they are
      reading the site in, and a small button to read the writer's own words
      in the other language, or to see the original if a translation is what is
      on screen.

   No dependencies. Reads lang.js (window.BDB_I18N) when present. ES5 on
   purpose, like the rest of the site's scripts. */
(function () {
    'use strict';

    var FEED_TIMEOUT = 9000;      // never leave the bar empty for longer than this
    var ROTATE_MS = 7000;

    function lang() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        var dict = window.BDB_I18N && window.BDB_I18N[lang()];
        return (dict && dict[key]) || fallback || key;
    }

    var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // Anything older than a day shows the day it was written — "12월 21일" /
    // "21 Dec" — so a note from the 21st still reads as the 21st tomorrow.
    function dayLabel(ts, which) {
        var d = new Date(ts);
        if (!d.getTime()) return '';
        var ko = (which || lang()) === 'ko';
        var sameYear = d.getFullYear() === new Date().getFullYear();
        if (ko) {
            return (sameYear ? '' : d.getFullYear() + '년 ') + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
        }
        return d.getDate() + ' ' + MONTHS_EN[d.getMonth()] + (sameYear ? '' : ' ' + d.getFullYear());
    }

    function timeAgo(ts, which) {
        var then = new Date(ts).getTime();
        if (!then) return '';
        var diff = Math.max(0, Date.now() - then) / 60000;
        var ko = (which || lang()) === 'ko';
        if (diff < 2) return ko ? '방금' : 'just now';
        if (diff < 60) {
            var m = Math.round(diff);
            return ko ? m + '분 전' : m + (m === 1 ? ' minute ago' : ' minutes ago');
        }
        if (diff < 1440) {
            var h = Math.round(diff / 60);
            return ko ? h + '시간 전' : h + (h === 1 ? ' hour ago' : ' hours ago');
        }
        return dayLabel(ts, which);
    }

    function side(item, which) {
        if (!item) return '';
        var value = which === 'ko' ? item.ko : item.en;
        return String(value || '').trim();
    }

    function sourceLang(item) {
        if (!item) return 'en';
        if (item.lang === 'ko' || item.lang === 'en') return item.lang;
        // Fall back to looking at the text itself.
        return /[\uAC00-\uD7A3]/.test(String(item.text || item.ko || '')) ? 'ko' : 'en';
    }

    function askTranslation(item, context) {
        return fetch('/api/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: String(item.text || item.ko || item.en || '').slice(0, 1200), context: context || '' })
        }).then(function (res) {
            return res.json().then(function (data) {
                if (!res.ok || !data || !data.ok) throw new Error('translate_failed');
                if (data.ko) item.ko = data.ko;
                if (data.en) item.en = data.en;
                item.lang = item.lang || data.lang;
                return item;
            });
        });
    }

    /* ------------------------------------------------------------------
       Bilingual line
       mountBilingual(el, item, {context, fixed})
       ------------------------------------------------------------------ */

    function mountBilingual(el, item, opts) {
        if (!el || !item) return null;
        var options = opts || {};
        var current = null;          // which language is on screen
        var busy = false;

        el.textContent = '';
        el.className = (el.className ? el.className + ' ' : '') + 'wm-bi';

        var textEl = document.createElement('span');
        textEl.className = 'wm-bi-text';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wm-toggle';

        function preferred() {
            return options.fixed || lang();
        }

        function paint() {
            var source = sourceLang(item);
            var want = current || preferred();
            var text = side(item, want);
            if (!text) {
                want = want === 'ko' ? 'en' : 'ko';
                text = side(item, want);
            }
            if (!text) {
                want = source;
                text = String(item.text || '').trim();
            }

            textEl.textContent = text;
            textEl.setAttribute('lang', want);
            current = want;

            var other = want === 'ko' ? 'en' : 'ko';
            var hasOther = !!side(item, other);

            if (want === source && hasOther) {
                btn.hidden = false;
                btn.disabled = false;
                btn.removeAttribute('aria-busy');
                btn.setAttribute('aria-pressed', 'false');
                btn.textContent = other === 'en' ? t('wmToEn', 'Read in English') : t('wmToKo', '한국어로 보기');
                btn.setAttribute('aria-label', (other === 'en'
                    ? t('wmToEnAria', 'Read this line in English')
                    : t('wmToKoAria', 'Read this line in Korean')));
            } else if (want !== source && hasOther) {
                btn.hidden = false;
                btn.disabled = false;
                btn.removeAttribute('aria-busy');
                btn.setAttribute('aria-pressed', 'true');
                btn.textContent = t('wmOriginal', 'Show original');
                btn.setAttribute('aria-label', t('wmOriginalAria', 'Show the words the writer used'));
            } else if (!hasOther && preferred() !== source && !options.noFetch) {
                // Only one language was stored (older record, or a translation
                // that did not come through). Offer to fetch it.
                btn.hidden = false;
                btn.disabled = busy;
                btn.setAttribute('aria-pressed', 'false');
                btn.textContent = busy ? t('wmTranslating', 'Translating…') : t('wmTranslate', 'Show translation');
                btn.setAttribute('aria-label', t('wmTranslateAria', 'Show this line in the other language'));
                if (busy) btn.setAttribute('aria-busy', 'true');
            } else {
                btn.hidden = true;
            }
        }

        btn.addEventListener('click', function (event) {
            // A card around this line may open itself when tapped; the language
            // button is not a reason to open it.
            if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
            if (busy) return;
            var source = sourceLang(item);
            var want = current || preferred();
            var other = want === 'ko' ? 'en' : 'ko';

            if (side(item, other)) {
                current = want === source ? other : source;
                paint();
                return;
            }

            busy = true;
            paint();
            askTranslation(item, options.context).then(function () {
                busy = false;
                current = side(item, other) ? other : source;
                paint();
                try {
                    document.dispatchEvent(new CustomEvent('bdb:translated', { detail: { item: item } }));
                } catch (e) {}
            }).catch(function () {
                busy = false;
                paint();
            });
        });

        el.appendChild(textEl);
        el.appendChild(btn);
        paint();

        return {
            paint: function () { current = null; paint(); },
            set: function (next) { item = next; current = null; paint(); }
        };
    }

    /* ------------------------------------------------------------------
       "함께 읽는 지금" bar
       ------------------------------------------------------------------ */

    var feedItems = [];
    var feedIndex = 0;
    var feedTimer = null;

    function paintFeed(lineEl, labelEl) {
        if (!feedItems.length) {
            if (labelEl) labelEl.hidden = true;
            lineEl.textContent = t('wmFeedQuiet', 'It is quiet here just now.');
            lineEl.classList.add('is-quiet');
            return;
        }
        var item = feedItems[feedIndex % feedItems.length];
        var which = lang();
        lineEl.classList.remove('is-quiet');
        lineEl.classList.remove('is-in');
        // Force a reflow so the fade runs again on each turn.
        void lineEl.offsetWidth;
        lineEl.textContent = item[which] || item.en || item.ko || '';
        lineEl.setAttribute('lang', which);
        lineEl.classList.add('is-in');
        if (labelEl) labelEl.hidden = false;
    }

    function startRotation(lineEl, labelEl) {
        if (feedTimer) clearInterval(feedTimer);
        if (feedItems.length < 2) return;
        feedTimer = setInterval(function () {
            if (document.hidden) return;
            feedIndex = (feedIndex + 1) % feedItems.length;
            paintFeed(lineEl, labelEl);
        }, ROTATE_MS);
    }

    function loadFeed(el) {
        if (!el || el.getAttribute('data-wm-ready')) return;
        el.setAttribute('data-wm-ready', '1');
        el.classList.add('wm-feed');

        var dot = document.createElement('span');
        dot.className = 'wm-feed-dot';
        dot.setAttribute('aria-hidden', 'true');

        var label = document.createElement('span');
        label.className = 'wm-feed-label';
        label.textContent = t('wmFeedLabel', 'Reading now');

        var line = document.createElement('span');
        line.className = 'wm-feed-line';
        line.setAttribute('aria-live', 'polite');
        line.textContent = '';

        el.appendChild(dot);
        el.appendChild(label);
        el.appendChild(line);

        var settled = false;
        var fallback = setTimeout(function () {
            if (!settled) {
                settled = true;
                paintFeed(line, label);
            }
        }, FEED_TIMEOUT);

        fetch('/api/now', { cache: 'no-store' }).then(function (res) {
            return res.json();
        }).then(function (data) {
            settled = true;
            clearTimeout(fallback);
            feedItems = (data && Array.isArray(data.items)) ? data.items.filter(function (i) { return i && (i.ko || i.en); }) : [];
            feedIndex = 0;
            paintFeed(line, label);
            startRotation(line, label);
        }).catch(function () {
            settled = true;
            clearTimeout(fallback);
            feedItems = [];
            paintFeed(line, label);
        });

        document.addEventListener('bdb:langchange', function () {
            label.textContent = t('wmFeedLabel', 'Reading now');
            paintFeed(line, label);
        });
    }

    /* ------------------------------------------------------------------
       small helpers the rooms share
       ------------------------------------------------------------------ */

    function post(path, body) {
        return fetch(path, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body || {})
        }).then(function (res) {
            return res.json().then(function (data) {
                return { ok: res.ok && data && data.ok !== false, status: res.status, data: data || {} };
            });
        });
    }

    function get(path) {
        return fetch(path, { cache: 'no-store' }).then(function (res) {
            return res.json().then(function (data) {
                return { ok: res.ok && data && data.ok !== false, status: res.status, data: data || {} };
            });
        });
    }

    function toast(message) {
        var el = document.getElementById('dv-toast');
        if (!el) return;
        el.textContent = message;
        el.classList.add('show');
        clearTimeout(toast._t);
        toast._t = setTimeout(function () { el.classList.remove('show'); }, 2800);
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    /* ------------------------------------------------------------------
       start
       ------------------------------------------------------------------ */

    function start() {
        var feeds = document.querySelectorAll('[data-live-feed]');
        for (var i = 0; i < feeds.length; i++) loadFeed(feeds[i]);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }

    window.BDBWarm = {
        lang: lang,
        t: t,
        timeAgo: timeAgo,
        dayLabel: dayLabel,
        sourceLang: sourceLang,
        side: side,
        bilingual: mountBilingual,
        post: post,
        get: get,
        toast: toast,
        el: el,
        refreshFeeds: start
    };
})();
