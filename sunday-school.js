// sunday-school.js — renders the free lesson hub, talks to /api/lessons,
// and gives every lesson a clean print sheet and a copy button.
// Every word that comes from another church is inserted as a text node.
(function () {
    'use strict';

    var t = function (key, fallback) {
        try { return window.bdbT ? window.bdbT(key, fallback) : (fallback || key); } catch (e) { return fallback || key; }
    };
    var lang = function () {
        try { return window.bdbLang ? window.bdbLang() : 'en'; } catch (e) { return 'en'; }
    };

    var SEEDS = Array.isArray(window.SUNDAY_LESSONS) ? window.SUNDAY_LESSONS : [];
    var community = [];
    var likes = {};
    var usage = {};
    var reviews = [];
    var filter = 'all';
    var current = null;      // { type:'seed'|'shared', data }

    var grid = document.getElementById('lessonGrid');
    var dialog = document.getElementById('lessonDialog');
    var article = document.getElementById('lessonArticle');
    var printSheet = document.getElementById('printSheet');
    var shareStatus = document.getElementById('ssShareStatus');

    var AGE_KEYS = {
        preschool: ['ssFilterPreschool', 'Preschool'],
        elementary: ['ssFilterElementary', 'Primary'],
        youth: ['ssFilterYouth', 'Youth']
    };

    // Each filter says, in one line, what it is showing — so a teacher knows at a
    // glance whether the picture worksheets belong to the class they picked.
    var HINTS = {
        all: ['ssHintAll', '모든 부서의 그림 활동지와 교안을 보여 드리고 있어요.'],
        preschool: ['ssHintPreschool', '유아부(4~7세) — 그림 활동지 20종과 유아부 공과를 보여 드려요.'],
        elementary: ['ssHintElementary', '초등부(8~13세) — 그림 활동지 20종과 초등부 공과, 다른 교회가 나눈 공과를 보여 드려요.'],
        youth: ['ssHintYouth', '중고등부(14~19세) — 청소년 고민으로 쓴 텍스트 교안만 보여 드려요. 그림 활동지는 유아부·초등부에 있어요.'],
        everyone: ['ssHintEveryone', '전 연령 — 학년에 맞게 말만 바꿔 쓰는 만능 그림 활동지예요.'],
        shared: ['ssHintShared', '우리 교회가 나눈 공과 — 다른 교회 선생님이 올린 교안이에요.']
    };

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function ageLabel(age) {
        var pair = AGE_KEYS[age];
        return pair ? t(pair[0], pair[1]) : '';
    }

    function lessonData(item) {
        // A seed carries both languages; a shared lesson is one text in the
        // language it was written in.
        var l = lang();
        return item[l] || item.ko || item.en || {};
    }

    function passageLabel(item) {
        return lang() === 'ko' ? (item.passageKo || item.passage || '') : (item.passage || item.passageKo || '');
    }

    function likeCount(id) {
        return parseInt(likes && likes[id], 10) || 0;
    }

    /* ---------------- list ---------------- */

    function passesFilter(age, isShared) {
        if (filter === 'all') return true;
        if (filter === 'shared') return isShared;
        // "All ages" is the shelf of generic picture worksheets, not the lesson list.
        if (filter === 'everyone') return false;
        // A department shows its own starter lessons and the lessons other churches
        // shared for that same department.
        return age === filter;
    }

    function makeCard(item, isShared) {
        var data = lessonData(item);
        var card = el('article', 'lesson-card' + (isShared ? ' is-shared' : ''));

        var head = el('div', 'lesson-card-head');
        head.appendChild(el('span', 'lesson-card-emoji', isShared ? '🤝' : (item.emoji || '📖')));
        var badges = el('div', 'lesson-badges');
        var age = isShared ? item.audience : item.age;
        if (age) badges.appendChild(el('span', 'lesson-badge', ageLabel(age)));
        badges.appendChild(el('span', 'lesson-badge' + (isShared ? ' badge-shared' : ' badge-seed'),
            isShared ? t('ssSharedBadge', '나눈 공과') : t('ssSeedBadge', '기본 공과')));
        head.appendChild(badges);

        var title = el('h3', 'lesson-card-title', (isShared ? item.title : data.title) || t('ssUntitled', '제목 없는 공과'));
        var passage = el('p', 'lesson-card-passage', passageLabel(item));
        card.appendChild(head);
        card.appendChild(title);
        card.appendChild(passage);

        if (isShared) {
            var who = [item.church, item.author].filter(Boolean).join(' · ');
            if (who) card.appendChild(el('p', 'lesson-card-meta', who));
            var preview = String(item.body || '').replace(/\s+/g, ' ').slice(0, 110);
            card.appendChild(el('p', 'lesson-card-preview', preview + (String(item.body || '').length > 110 ? '…' : '')));
        } else {
            card.appendChild(el('p', 'lesson-card-meta', data.subtitle || ''));
            var meta = data.audience || '';
            if (!meta && item.minutes) meta = item.minutes + t('ssMinutes', '분');
            if (meta) card.appendChild(el('p', 'lesson-card-meta', meta));
        }

        var actions = el('div', 'lesson-card-actions');
        var open = el('button', 'primary-btn lesson-open', t('ssOpen', '공과 열기'));
        open.type = 'button';
        open.addEventListener('click', function () { openLesson(item, isShared); });

        var like = el('button', 'lesson-like');
        like.type = 'button';
        like.setAttribute('aria-label', t('ssUsedBtnAria', '우리 교회도 썼어요'));
        like.appendChild(el('span', 'lesson-like-label', t('ssUsedBtn', '🙏 우리 교회도 썼어요')));
        like.appendChild(el('span', 'lesson-like-count', String(likeCount(item.id))));
        like.addEventListener('click', function () { sendLike(item.id, like); });

        actions.appendChild(open);
        actions.appendChild(like);
        card.appendChild(actions);

        var uses = useCount(item.id);
        if (uses > 0) {
            var count = el('span', 'wm-count');
            var strong = el('strong', null, String(uses));
            count.appendChild(strong);
            count.appendChild(document.createTextNode(' ' + t('ssUseCount', 'prints')));
            card.appendChild(count);
        }
        return card;
    }

    function render() {
        if (!grid) return;
        grid.textContent = '';

        // The picture worksheets belong to the youngest classes: they show up for
        // All, Preschool, Primary and All ages, and are taken away for Youth and
        // for the lessons other churches shared (those can be for any age).
        var shelf = document.getElementById('worksheet-list');
        var showShelf = filter === 'all' || filter === 'preschool' || filter === 'elementary' || filter === 'everyone';
        if (shelf) shelf.hidden = !showShelf;

        var hint = document.getElementById('ssFilterHint');
        var pair = HINTS[filter] || HINTS.all;
        if (hint) hint.textContent = t(pair[0], pair[1]);

        var note = document.getElementById('ssEveryoneNote');
        if (note) note.hidden = filter !== 'everyone';

        var showGrid = filter !== 'everyone';
        grid.hidden = !showGrid;

        var shown = 0;
        if (showGrid) {
            SEEDS.forEach(function (item) {
                if (!passesFilter(item.age, false)) return;
                grid.appendChild(makeCard(item, false));
                shown++;
            });
            community.forEach(function (item) {
                if (!passesFilter(item.audience, true)) return;
                grid.appendChild(makeCard(item, true));
                shown++;
            });

            if (!shown) {
                grid.appendChild(el('p', 'hub-loading', filter === 'shared'
                    ? t('ssEmptyShared', '아직 우리 교회가 나눈 공과가 없어요. 첫 공과를 올려 주세요!')
                    : t('ssEmpty', '이 연령에는 아직 공과가 없어요.')));
            }
        }

        var total = document.getElementById('statLessons');
        if (total) total.textContent = String(SEEDS.length + community.length);
    }

    /* ---------------- numbers ---------------- */

    // Two numbers only speak once they are worth showing: under 10 churches
    // the "used this" and "sharing" counters stay hidden, measure and label alike.
    function paintStat(id, value) {
        var el = document.getElementById(id);
        if (!el) return;
        var n = parseInt(value, 10) || 0;
        el.textContent = String(n);
        var block = el.closest ? el.closest('.hub-stat') : null;
        if (block) block.hidden = n < 10;
    }

    function paintStats(stats) {
        if (!stats) return;
        paintStat('statUsed', stats.used);
        paintStat('statChurches', stats.churches);
    }

    async function load() {
        try {
            var res = await fetch('/api/lessons', { cache: 'no-store' });
            var json = await res.json();
            community = Array.isArray(json && json.community) ? json.community : [];
            likes = (json && json.likes && typeof json.likes === 'object') ? json.likes : {};
            usage = (json && json.usage && typeof json.usage === 'object') ? json.usage : {};
            reviews = Array.isArray(json && json.reviews) ? json.reviews : [];
            paintStats(json && json.stats);
        } catch (e) {
            community = [];
            likes = {};
            usage = {};
            reviews = [];
        }
        render();
        paintUsage();
        paintReviews();
    }

    /* ---------------- how often each sheet is actually used ---------------- */

    // The fourteen passage picture sheets and the two all-age sheets each have a small
    // counter. It goes up when a teacher presses print or save here; the number
    // starts from the prints the hub had already had.
    var SHEET_IDS = {
        'worksheet-20-not-reign': 'ws-20-not-reign',
        'worksheet-19-once-for-all': 'ws-19-once-for-all',
        'worksheet-18-death-no-dominion': 'ws-18-death-no-dominion',
        'worksheet-17-alive-together': 'ws-17-alive-together',
        'worksheet-16-justified-free': 'ws-16-justified-free',
        'worksheet-15-no-longer-bound': 'ws-15-no-longer-bound',
        'worksheet-14-risen-with-christ': 'ws-14-risen-with-christ',
        'worksheet-13-united-with-christ': 'ws-13-united-with-christ',
        'worksheet-12-faithful-steward': 'ws-12-faithful-steward',
        'worksheet-11-nothing-can-separate': 'ws-11-nothing-can-separate',
        'worksheet-10-alive-to-god': 'ws-10-alive-to-god',
        'worksheet-9-newness-of-life': 'ws-9-newness-of-life',
        'worksheet-8-died-to-sin': 'ws-8-died-to-sin',
        'worksheet-7-overflowing-grace': 'ws-7-overflowing-grace',
        'worksheet-6-grace-gift': 'ws-6-grace-gift',
        'worksheet-5-reign-in-life': 'ws-5-reign-in-life',
        'worksheet-4-grace-step': 'ws-4-grace-step',
        'worksheet-3-new-life': 'ws-3-new-life',
        'worksheet-1-todays-word': 'ws-all-1',
        'worksheet-2-fruit-tree': 'ws-all-2'
    };

    function sheetIdFrom(path) {
        var name = String(path || '').split('/').pop().replace(/\.png$/i, '');
        return SHEET_IDS[name] || '';
    }

    function useCount(id) {
        return parseInt(usage && usage[id], 10) || 0;
    }

    function paintUsage() {
        Array.prototype.forEach.call(document.querySelectorAll('.ws-card'), function (card) {
            var printBtn = card.querySelector('[data-worksheet-print]');
            if (!printBtn) return;
            var id = sheetIdFrom(printBtn.getAttribute('data-worksheet-print'));
            var actions = card.querySelector('.ws-actions');
            if (!id || !actions) return;
            var span = actions.querySelector('.wm-count');
            if (!span) {
                span = el('span', 'wm-count');
                actions.appendChild(span);
            }
            span.textContent = '';
            var n = useCount(id);
            span.hidden = n < 1;
            var strong = el('strong', null, String(n));
            span.appendChild(strong);
            span.appendChild(document.createTextNode(' ' + t('ssUseCount', 'prints')));
        });
    }

    function bumpUse(id) {
        if (!id) return;
        fetch('/api/lessons', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'use', id: id })
        }).then(function (res) { return res.json(); }).then(function (json) {
            if (json && json.ok) {
                usage[id] = json.uses;
                paintUsage();
            }
        }).catch(function () {});
    }

    /* ---------------- a word from teachers ---------------- */

    function reviewTargets() {
        var list = [];
        // The picture sheets first, named in the reader's language from the page.
        Array.prototype.forEach.call(document.querySelectorAll('.ws-card'), function (card) {
            var printBtn = card.querySelector('[data-worksheet-print]');
            var title = card.querySelector('.ws-card-title');
            if (!printBtn) return;
            var id = sheetIdFrom(printBtn.getAttribute('data-worksheet-print'));
            if (!id) return;
            list.push({ id: id, label: '🖍️ ' + (title ? title.textContent.trim() : id) });
        });
        SEEDS.forEach(function (item) {
            var data = item.ko || item.en || {};
            list.push({ id: item.id, label: (item.emoji ? item.emoji + ' ' : '') + (data.title || t('ssUntitled', '제목 없는 공과')) });
        });
        return list;
    }

    function paintReviewOptions() {
        var select = document.getElementById('rvLesson');
        if (!select) return;
        var keep = select.value;
        select.textContent = '';
        reviewTargets().forEach(function (target) {
            var opt = document.createElement('option');
            opt.value = target.id;
            opt.textContent = String(target.label).slice(0, 70);
            select.appendChild(opt);
        });
        if (keep) select.value = keep;
    }

    function paintReviews() {
        var grid = document.getElementById('rvGrid');
        if (!grid) return;
        grid.textContent = '';
        if (!reviews.length) {
            grid.appendChild(el('p', 'wm-empty', t('ssRevEmpty', 'No notes yet.')));
            return;
        }
        reviews.slice(0, 9).forEach(function (item) {
            var card = el('article', 'rv-card');
            var who = el('div', 'rv-who');
            who.appendChild(el('strong', null, item.name || t('lnAnon', 'Anonymous')));
            who.appendChild(el('span', null, item.area || ''));
            card.appendChild(who);

            var text = el('div', 'rv-text');
            if (window.BDBWarm) {
                window.BDBWarm.bilingual(text, item, { context: "a teacher's short note about a Sunday school lesson" });
            } else {
                text.textContent = item[lang()] || item.en || item.ko || '';
            }
            card.appendChild(text);

            var meta = el('p', 'wm-card-meta');
            var when = el('span', null, window.BDBWarm ? window.BDBWarm.timeAgo(item.ts) : '');
            meta.appendChild(when);
            card.appendChild(meta);
            grid.appendChild(card);
        });

        var prints = document.getElementById('rvPrints');
        if (prints) {
            var total = Object.keys(usage).reduce(function (sum, key) { return sum + (parseInt(usage[key], 10) || 0); }, 0);
            prints.hidden = total < 1;
            prints.textContent = '';
            var strong = el('strong', null, String(total));
            prints.appendChild(strong);
            prints.appendChild(document.createTextNode(' ' + t('ssUseCount', 'prints')));
        }
    }

    function bindReviewForm() {
        var btn = document.getElementById('rvBtn');
        var text = document.getElementById('rvText');
        var status = document.getElementById('rvStatus');
        if (!btn || !text) return;
        btn.addEventListener('click', function () {
            var note = text.value.trim();
            var select = document.getElementById('rvLesson');
            if (!note) { text.focus(); return; }
            btn.disabled = true;
            fetch('/api/lessons', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'review',
                    id: select ? select.value : '',
                    text: note,
                    name: (document.getElementById('rvName') || {}).value || '',
                    area: (document.getElementById('rvArea') || {}).value || ''
                })
            }).then(function (res) { return res.json().then(function (json) { return { ok: res.ok, json: json }; }); })
                .then(function (out) {
                    btn.disabled = false;
                    if (!out.ok || !out.json || !out.json.ok) throw new Error('failed');
                    text.value = '';
                    reviews = Array.isArray(out.json.reviews) ? out.json.reviews : reviews;
                    paintReviews();
                    if (status) status.textContent = t('ssRevThanks', 'Thank you — your line is on the shelf.');
                }).catch(function () {
                    btn.disabled = false;
                    if (status) status.textContent = t('ssFormErr', '올리지 못했어요. 잠시 후 다시 시도해 주세요.');
                });
        });
    }

    async function sendLike(id, btn) {
        if (btn.disabled) return;
        btn.disabled = true;
        try {
            var res = await fetch('/api/lessons', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'like', id: id })
            });
            var json = await res.json();
            if (!res.ok || !json.ok) throw new Error('like_failed');
            likes[id] = json.likes;
            var count = btn.querySelector('.lesson-like-count');
            if (count) count.textContent = String(json.likes);
            var label = btn.querySelector('.lesson-like-label');
            if (label) label.textContent = t('ssUsedDone', '✅ 우리 교회도 썼어요');
            var stats = document.getElementById('statUsed');
            if (stats) paintStat('statUsed', (parseInt(stats.textContent, 10) || 0) + 1);
        } catch (e) {
            btn.disabled = false;
        }
    }

    /* ---------------- reader ---------------- */

    function section(heading, build) {
        var wrap = el('section', 'lesson-section');
        wrap.appendChild(el('h3', 'lesson-section-title', heading));
        build(wrap);
        return wrap;
    }

    function para(text, className) {
        return el('p', className || 'lesson-text', text);
    }

    function listOf(items) {
        var ul = el('ul', 'lesson-list');
        (items || []).forEach(function (item) {
            var li = el('li', null, item);
            if (String(item).charAt(0) === '[') li.classList.add('lesson-box-line');
            ul.appendChild(li);
        });
        return ul;
    }

    function buildSeedArticle(item) {
        var data = lessonData(item);
        var frag = document.createDocumentFragment();

        var header = el('header', 'lesson-head');
        header.appendChild(el('p', 'lesson-eyebrow', passageLabel(item)));
        header.appendChild(el('h2', 'lesson-title', data.title || ''));
        if (data.subtitle) header.appendChild(el('p', 'lesson-subtitle', data.subtitle));
        if (data.audience) header.appendChild(el('p', 'lesson-audience', data.audience));
        frag.appendChild(header);

        // The verse, set apart — this is the word the lesson stands on.
        var verse = el('blockquote', 'lesson-verse');
        verse.appendChild(el('p', 'lesson-verse-text', data.verse || ''));
        verse.appendChild(el('cite', null, data.verseRef || ''));
        frag.appendChild(verse);

        if (data.intro) {
            frag.appendChild(section(data.intro.heading || t('ssIntro', '도입'), function (wrap) {
                wrap.appendChild(listOf(data.intro.questions));
                if (data.intro.activity) {
                    var act = el('p', 'lesson-activity', data.intro.activity);
                    act.setAttribute('data-label', t('ssActivity', '도입 활동'));
                    wrap.appendChild(act);
                }
            }));
        }

        if (data.word) {
            frag.appendChild(section(data.word.heading || t('ssWord', '오늘의 말씀'), function (wrap) {
                wrap.appendChild(listOf(data.word.explain));
            }));
        }

        if (data.story) {
            frag.appendChild(section(data.story.heading || t('ssStory', '핵심 이야기'), function (wrap) {
                (data.story.paragraphs || []).forEach(function (text) { wrap.appendChild(para(text)); });
                if (data.story.echo) wrap.appendChild(el('p', 'lesson-echo', data.story.echo));
            }));
        }

        if (data.worksheet) {
            frag.appendChild(section(data.worksheet.heading || t('ssWorksheet', '활동지 · 미션'), function (wrap) {
                wrap.appendChild(listOf(data.worksheet.items));
                if (data.worksheet.mission) {
                    var mission = el('p', 'lesson-mission', data.worksheet.mission);
                    mission.setAttribute('data-label', t('ssMission', '이번 주 미션'));
                    wrap.appendChild(mission);
                }
            }));
        }

        if (data.prayer) {
            frag.appendChild(section(t('ssPrayer', '마무리 기도'), function (wrap) {
                wrap.appendChild(para(data.prayer, 'lesson-prayer'));
            }));
        }

        if (data.tips && data.tips.length) {
            frag.appendChild(section(t('ssTips', '교사를 위한 팁'), function (wrap) {
                wrap.appendChild(listOf(data.tips));
            }));
        }

        if (data.root) {
            frag.appendChild(section(data.root.heading || t('ssRoot', '이 공과의 말씀 뿌리'), function (wrap) {
                wrap.appendChild(para(data.root.body, 'lesson-root'));
            }));
        }

        // The one-page family summary travels home with the lesson: four short
        // steps a parent and a child can do in three minutes.
        if (data.family) {
            frag.appendChild(section(data.family.heading || t('ssFamily', '가정용 1장 요약'), function (wrap) {
                if (data.family.lead) wrap.appendChild(para(data.family.lead, 'lesson-activity'));
                wrap.appendChild(listOf(data.family.points));
                if (data.family.note) wrap.appendChild(para(data.family.note, 'lesson-root'));
            }));
        }

        return frag;
    }

    function buildSharedArticle(item) {
        var frag = document.createDocumentFragment();
        var header = el('header', 'lesson-head');
        header.appendChild(el('p', 'lesson-eyebrow', [ageLabel(item.audience), item.passage, item.date].filter(Boolean).join(' · ')));
        header.appendChild(el('h2', 'lesson-title', item.title || ''));
        var who = [item.church, item.author].filter(Boolean).join(' · ');
        if (who) header.appendChild(el('p', 'lesson-audience', who));
        frag.appendChild(header);

        var body = el('div', 'lesson-shared-body');
        String(item.body || '').split(/\n{2,}/).forEach(function (block) {
            body.appendChild(el('p', 'lesson-text', block.trim()));
        });
        frag.appendChild(body);

        frag.appendChild(para(t('ssSharedNotice', '이 공과는 다른 교회 선생님이 무료로 나눈 교안입니다. 인쇄·복사해 자유롭게 쓰세요.'), 'lesson-root'));
        return frag;
    }

    function openLesson(item, isShared) {
        current = { item: item, shared: isShared };
        article.textContent = '';
        article.appendChild(isShared ? buildSharedArticle(item) : buildSeedArticle(item));
        var heading = article.querySelector('.lesson-title');
        if (heading) heading.id = 'lesson-dialog-title';
        var status = document.getElementById('lessonStatus');
        if (status) status.textContent = '';
        if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
        else if (dialog) dialog.setAttribute('open', '');
    }

    function closeLesson() {
        if (dialog && typeof dialog.close === 'function') dialog.close();
        else if (dialog) dialog.removeAttribute('open');
    }

    /* ---------------- print & copy ---------------- */

    function buildPrintSheet() {
        if (!current) return;
        var item = current.item;
        printSheet.textContent = '';

        var head = el('div', 'print-head');
        head.appendChild(el('p', 'print-brand', t('ssPrintBrand', 'dailybible.uk · 100% 무료 · 저작권 프리 주일학교 공과 나눔터')));
        head.appendChild(el('p', 'print-note', t('ssPrintNote', '모든 교회가 무료로 인쇄·복사해 사용할 수 있습니다.')));
        printSheet.appendChild(head);

        var clone = article.cloneNode(true);
        Array.prototype.forEach.call(clone.querySelectorAll('.lesson-echo'), function (node) {
            node.remove();
        });
        printSheet.appendChild(clone);

        var foot = el('div', 'print-foot');
        foot.appendChild(el('p', null, t('ssPrintFoot', 'dailybible.uk/sunday-school — 저작권 걱정 없는 주일학교 공과 나눔터')));
        printSheet.appendChild(foot);
    }

    function clearPrintClasses() {
        document.body.classList.remove('printing-lesson', 'printing-worksheet');
    }

    function printLesson() {
        if (!current) return;
        if (current.item && current.item.id) bumpUse(current.item.id);
        clearPrintClasses();
        buildPrintSheet();
        document.body.classList.add('printing-lesson');
        var done = function () {
            clearPrintClasses();
            window.removeEventListener('afterprint', done);
        };
        window.addEventListener('afterprint', done);
        window.print();
        // The print job renders after this call returns, so the sheet is kept in
        // place long enough for it; afterprint clears it sooner.
        setTimeout(done, 60000);
    }

    function plainLesson() {
        if (!current) return '';
        var item = current.item;
        var lines = [];

        if (current.shared) {
            lines.push(item.title || '');
            lines.push([ageLabel(item.audience), passageLabel(item)].filter(Boolean).join(' · '));
            var who = [item.church, item.author].filter(Boolean).join(' · ');
            if (who) lines.push(who);
            lines.push('');
            lines.push(String(item.body || ''));
        } else {
            var data = lessonData(item);
            lines.push(data.title || '');
            if (data.subtitle) lines.push(data.subtitle);
            if (data.audience) lines.push(data.audience);
            lines.push('');
            lines.push('[본문] ' + passageLabel(item));
            lines.push(data.verse || '');
            lines.push('(' + (data.verseRef || '') + ')');
            lines.push('');
            if (data.intro) {
                lines.push('[도입] ' + (data.intro.questions || []).join(' / '));
                if (data.intro.activity) lines.push('활동: ' + data.intro.activity);
                lines.push('');
            }
            if (data.word) {
                lines.push('[오늘의 말씀]');
                (data.word.explain || []).forEach(function (text) { lines.push('- ' + text); });
                lines.push('');
            }
            if (data.story) {
                lines.push('[핵심 이야기]');
                (data.story.paragraphs || []).forEach(function (text) { lines.push(text); });
                lines.push('');
            }
            if (data.worksheet) {
                lines.push('[활동지 · 미션]');
                (data.worksheet.items || []).forEach(function (text) { lines.push(text); });
                if (data.worksheet.mission) lines.push('미션: ' + data.worksheet.mission);
                lines.push('');
            }
            if (data.prayer) {
                lines.push('[마무리 기도]');
                lines.push(data.prayer);
                lines.push('');
            }
            if (data.root) lines.push('[' + (data.root.heading || '') + '] ' + data.root.body);
            if (data.family) {
                lines.push('');
                lines.push('[' + (data.family.heading || '가정용 1장 요약') + ']');
                if (data.family.lead) lines.push(data.family.lead);
                (data.family.points || []).forEach(function (text) { lines.push(text); });
                if (data.family.note) lines.push(data.family.note);
            }
        }

        lines.push('');
        lines.push('— dailybible.uk/sunday-school (100% 무료 · 저작권 프리)');
        return lines.join('\n');
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
        }
        return Promise.resolve(legacyCopy(text));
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
        } catch (e) {
            return false;
        }
    }

    function copyLesson() {
        var status = document.getElementById('lessonStatus');
        copyText(plainLesson()).then(function (ok) {
            if (status) status.textContent = ok
                ? t('ssCopied', '📋 교안을 복사했어요. 카톡이나 문서에 붙여 넣으세요.')
                : t('ssCopyFail', '복사가 안 됐어요. 교안을 길게 눌러 선택해 주세요.');
        });
    }

    /* ---------------- share to a teacher chat ---------------- */

    function shareMessage() {
        if (lang() === 'ko') {
            return '📚 주일학교 공과, 저작권·유료 걱정 없이 100% 무료로 나눕니다!\n'
                + '🖍️ 유아부·초등부 그림 활동지 20종 — 바로 인쇄 (이번 주 로마서 6:12 활동지 포함)\n'
                + '📖 초등부·중고등부 교안 — 성적·실수·친구·SNS 고민을 나눔 질문으로\n'
                + '🖨️ 바로 인쇄 / PDF 저장 · 📋 교안 복사 · 🌏 한국어/English\n'
                + '👉 https://dailybible.uk/sunday-school';
        }
        return '📚 Sunday school lessons — 100% free, no copyright worries!\n'
            + '🖍️ Twenty picture worksheets for preschool and primary, including this week’s Romans 6:12 sheet — print straight away\n'
            + '📖 Lessons for primary and youth, with discussion questions on grades, friends and social media\n'
            + '🖨️ Print or save as PDF · 📋 Copy the lesson · 🌏 English / 한국어\n'
            + '👉 https://dailybible.uk/sunday-school';
    }

    var shareBtn = document.getElementById('ssShare');
    if (shareBtn) {
        shareBtn.addEventListener('click', function () {
            copyText(shareMessage()).then(function (ok) {
                if (shareStatus) shareStatus.textContent = ok
                    ? t('ssShareOk', '✅ 복사했어요! 교사 단톡방에 그대로 붙여 넣으면 됩니다.')
                    : t('ssShareErr', '복사가 안 됐어요. 주소창의 링크를 직접 복사해 주세요: https://dailybible.uk/sunday-school');
            });
        });
    }

    /* ---------------- filters ---------------- */

    var filterRow = document.getElementById('ssFilters');
    if (filterRow) {
        filterRow.addEventListener('click', function (event) {
            var btn = event.target.closest ? event.target.closest('.chip') : null;
            if (!btn) return;
            Array.prototype.forEach.call(filterRow.querySelectorAll('.chip'), function (chip) {
                chip.classList.toggle('is-active', chip === btn);
            });
            filter = btn.getAttribute('data-filter') || 'all';
            render();
        });
    }

    /* ---------------- share form ---------------- */

    var submitBtn = document.getElementById('ssSubmit');
    if (submitBtn) {
        submitBtn.addEventListener('click', async function () {
            var status = document.getElementById('ssFormStatus');
            var title = (document.getElementById('ssTitleInput').value || '').trim();
            var body = (document.getElementById('ssBodyInput').value || '').trim();
            var consent = document.getElementById('ssConsent').checked;

            if (!title) {
                if (status) status.textContent = t('ssNeedTitle', '공과 제목을 적어 주세요.');
                return;
            }
            if (!body) {
                if (status) status.textContent = t('ssNeedBody', '교안 내용을 적어 주세요.');
                return;
            }
            if (!consent) {
                if (status) status.textContent = t('ssNeedConsent', '무료·저작권 없이 나누는 데 동의해 주세요.');
                return;
            }

            submitBtn.disabled = true;
            if (status) status.textContent = t('ssFormSending', '올리는 중이에요…');

            try {
                var res = await fetch('/api/lessons', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        title: title,
                        audience: document.getElementById('ssAgeInput').value,
                        passage: (document.getElementById('ssPassageInput').value || '').trim(),
                        body: body,
                        author: (document.getElementById('ssAuthorInput').value || '').trim(),
                        church: (document.getElementById('ssChurchInput').value || '').trim(),
                        consent: true
                    })
                });
                var json = await res.json();
                if (!res.ok || !json.ok) throw new Error((json && json.error) || 'post_failed');

                document.getElementById('ssTitleInput').value = '';
                document.getElementById('ssPassageInput').value = '';
                document.getElementById('ssBodyInput').value = '';
                document.getElementById('ssConsent').checked = false;
                community = Array.isArray(json.community) ? json.community : community;
                render();
                if (status) status.textContent = t('ssFormOk', '🙌 공과를 나눠 주셔서 감사합니다! 아래 목록에서 바로 보실 수 있어요.');
                var total = document.getElementById('statLessons');
                if (total) total.textContent = String(SEEDS.length + community.length);
            } catch (e) {
                if (status) status.textContent = t('ssFormErr', '올리지 못했어요. 잠시 후 다시 시도해 주세요.');
            } finally {
                submitBtn.disabled = false;
            }
        });
    }

    /* ---------------- reader buttons ---------------- */

    var closeBtn = document.getElementById('lessonClose');
    if (closeBtn) closeBtn.addEventListener('click', closeLesson);
    if (dialog) {
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) closeLesson();
        });
    }
    var printBtn = document.getElementById('lessonPrint');
    if (printBtn) printBtn.addEventListener('click', printLesson);
    var copyBtn = document.getElementById('lessonCopy');
    if (copyBtn) copyBtn.addEventListener('click', copyLesson);

    /* ---------------- picture worksheets ---------------- */
    // Each card prints its own sheet full-page: the image alone, nothing else.

    var QR_SRC = '/assets/qr/sunday-school.png';

    function printWorksheet(src) {
        if (!printSheet || !src) return;
        bumpUse(sheetIdFrom(src));
        clearPrintClasses();
        printSheet.textContent = '';

        var wrap = el('div', 'print-worksheet');
        var img = document.createElement('img');
        img.className = 'print-worksheet-img';
        img.alt = '';
        wrap.appendChild(img);

        // Under the sheet, on paper only: a QR code to the Sunday school hub.
        var qr = el('div', 'print-worksheet-qr');
        var qrImg = document.createElement('img');
        qrImg.alt = '';
        qrImg.src = QR_SRC;
        var qrText = el('div', 'print-worksheet-qr-text');
        qrText.appendChild(el('strong', null, t('ssPrintQrTitle', 'More free Sunday school lessons')));
        qrText.appendChild(document.createTextNode(t('ssPrintQrLine', 'dailybible.uk/sunday-school · 100% free lessons and worksheets')));
        qr.appendChild(qrImg);
        qr.appendChild(qrText);
        wrap.appendChild(qr);
        printSheet.appendChild(wrap);

        var ran = false;
        var sheetReady = false;
        var qrReady = false;
        var done = function () {
            clearPrintClasses();
            window.removeEventListener('afterprint', done);
        };
        var run = function () {
            if (ran || !sheetReady || !qrReady) return;
            ran = true;
            document.body.classList.add('printing-worksheet');
            window.addEventListener('afterprint', done);
            window.print();
            // Safari and mobile browsers may never fire afterprint, and the print
            // job itself renders after this call — keep the sheet a while.
            setTimeout(done, 60000);
        };
        var qrDone = function () { qrReady = true; run(); };
        qrImg.onload = qrDone;
        qrImg.onerror = qrDone;
        img.onload = function () { sheetReady = true; run(); };
        img.onerror = function () {
            printSheet.textContent = '';
            window.open(src, '_blank', 'noopener');
        };
        img.src = src;
        if (img.complete && img.naturalWidth) sheetReady = true;
        if (qrImg.complete) qrReady = true;
        run();
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-worksheet-print]'), function (btn) {
        btn.addEventListener('click', function () {
            printWorksheet(btn.getAttribute('data-worksheet-print'));
        });
    });

    // Saving the image counts as using the sheet too.
    Array.prototype.forEach.call(document.querySelectorAll('.ws-save'), function (link) {
        link.addEventListener('click', function () {
            bumpUse(sheetIdFrom(link.getAttribute('href')));
        });
    });

    paintReviewOptions();
    bindReviewForm();

    document.addEventListener('bdb:langchange', function () {
        render();
        paintUsage();
        paintReviewOptions();
        paintReviews();
        if (current) {
            article.textContent = '';
            article.appendChild(current.shared ? buildSharedArticle(current.item) : buildSeedArticle(current.item));
            var heading = article.querySelector('.lesson-title');
            if (heading) heading.id = 'lesson-dialog-title';
        }
    });

    render();
    if (grid) load();
    else paintUsage();
})();
