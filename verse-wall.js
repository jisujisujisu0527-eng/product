/* dailybible.uk — verse-wall.js
   ------------------------------------------------------------------
   The small wall under each verse page (/verse/{slug}): an "아멘 / Amen"
   and a "힘 얻었어요 / That helped me" count, and one-line notes from
   readers. Every note carries both languages, so a line left in Korean
   can be read in English and the other way round (see warmth.js).

   Markup lives in the generated page; this only fills it. ES5 on purpose. */
(function () {
    'use strict';

    var host = document.querySelector('[data-verse-wall]');
    if (!host) return;

    var slug = host.getAttribute('data-verse-wall') || '';
    if (!slug) return;

    var REACT_KEY = 'bdbVerseReactions';

    // The verse's own name, in both languages, from the page heading, so the
    // note can say where it stands without guessing it from the slug.
    function refText(which) {
        var el = document.querySelector('#verse-ref .i18n-' + which);
        return el ? el.textContent.trim() : '';
    }
    var reactionsBox = host.querySelector('.vw-reactions');
    var notesBox = host.querySelector('.vw-notes') || document.getElementById('vwNotes');
    var textEl = document.getElementById('vwText');
    var nameEl = document.getElementById('vwName');
    var btn = document.getElementById('vwBtn');
    var statusEl = document.getElementById('vwStatus');

    function t(key, fallback) {
        if (window.BDBWarm) return window.BDBWarm.t(key, fallback);
        var dict = window.BDB_I18N && window.BDB_I18N[(function () {
            try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
        })()];
        return (dict && dict[key]) || fallback || key;
    }

    function lang() {
        if (window.BDBWarm) return window.BDBWarm.lang();
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function pressed() {
        try {
            var raw = JSON.parse(localStorage.getItem(REACT_KEY) || '{}');
            return raw && typeof raw === 'object' ? raw : {};
        } catch (e) { return {}; }
    }

    function markPressed(kind) {
        var all = pressed();
        all[slug + ':' + kind] = 1;
        try { localStorage.setItem(REACT_KEY, JSON.stringify(all)); } catch (e) {}
    }

    function hasPressed(kind) {
        return !!pressed()[slug + ':' + kind];
    }

    function paintReactions(reactions) {
        if (!reactionsBox || !reactions) return;
        ['amen', 'heart'].forEach(function (kind) {
            var count = reactionsBox.querySelector('[data-count="' + kind + '"]');
            if (count) count.textContent = String(parseInt(reactions[kind], 10) || 0);
            var button = reactionsBox.querySelector('[data-reaction="' + kind + '"]');
            if (!button) return;
            var done = hasPressed(kind);
            button.setAttribute('aria-pressed', done ? 'true' : 'false');
            button.disabled = done;
        });
    }

    function paintNotes(notes) {
        if (!notesBox) return;
        notesBox.textContent = '';
        if (!notes || !notes.length) {
            var empty = document.createElement('p');
            empty.className = 'wm-empty';
            empty.textContent = t('vwEmpty', 'No lines yet. Yours could be the first under this verse.');
            notesBox.appendChild(empty);
            return;
        }
        notes.forEach(function (item) {
            var card = document.createElement('div');
            card.className = 'vw-note';

            var text = document.createElement('p');
            text.className = 'vw-note-text';
            if (window.BDBWarm) {
                window.BDBWarm.bilingual(text, item, { context: 'a one-line note under a Bible verse page' });
            } else {
                text.textContent = item[lang()] || item.en || item.ko || '';
            }
            card.appendChild(text);

            var meta = document.createElement('p');
            meta.className = 'vw-note-meta';
            var who = item.name || t('lnAnon', 'Anonymous');
            var when = window.BDBWarm ? window.BDBWarm.timeAgo(item.ts) : '';
            meta.textContent = '🕯️ ' + who + (when ? ' · ' + when : '');
            card.appendChild(meta);

            notesBox.appendChild(card);
        });
    }

    function paint(data) {
        if (!data) return;
        paintReactions(data.reactions);
        paintNotes(data.notes);
    }

    function load() {
        fetch('/api/verse-wall?verse=' + encodeURIComponent(slug), { cache: 'no-store' })
            .then(function (res) { return res.json(); })
            .then(paint)
            .catch(function () {
                if (statusEl) statusEl.textContent = t('vwLoadError', 'The wall could not be loaded just now. Please try again in a moment.');
            });
    }

    function react(kind) {
        if (hasPressed(kind)) return;
        fetch('/api/verse-wall', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ verse: slug, action: kind })
        }).then(function (res) { return res.json(); }).then(function (data) {
            if (!data || !data.ok) throw new Error('failed');
            markPressed(kind);
            paintReactions(data.reactions);
            if (statusEl) {
                statusEl.textContent = kind === 'amen'
                    ? t('vwAmenThanks', 'You have stood with them. Amen.')
                    : t('vwHeartThanks', 'May your heart be a little lighter.');
            }
        }).catch(function () {
            if (statusEl) statusEl.textContent = t('vwLoadError', 'The wall could not be loaded just now. Please try again in a moment.');
        });
    }

    if (reactionsBox) {
        Array.prototype.forEach.call(reactionsBox.querySelectorAll('[data-reaction]'), function (button) {
            button.addEventListener('click', function () { react(button.getAttribute('data-reaction')); });
        });
    }

    if (btn && textEl) {
        btn.addEventListener('click', function () {
            var note = textEl.value.trim();
            if (!note) {
                textEl.focus();
                if (statusEl) statusEl.textContent = t('vwNoteNeed', 'Write one line first.');
                return;
            }
            btn.disabled = true;
            fetch('/api/verse-wall', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    verse: slug,
                    text: note,
                    name: nameEl ? nameEl.value.trim() : '',
                    ref: refText('en'),
                    refKo: refText('ko')
                })
            }).then(function (res) { return res.json(); }).then(function (data) {
                btn.disabled = false;
                if (!data || !data.ok) throw new Error('failed');
                textEl.value = '';
                paintNotes(data.notes);
                if (statusEl) statusEl.textContent = t('vwNoteThanks', 'Thank you — your line is here.');
            }).catch(function () {
                btn.disabled = false;
                if (statusEl) statusEl.textContent = t('vwLoadError', 'The wall could not be loaded just now. Please try again in a moment.');
            });
        });
    }

    document.addEventListener('bdb:langchange', load);

    load();
})();
