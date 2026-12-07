/* dailybible.uk — Bible quiz & Bible people (step 2)
   Reads window.BIBLE_QUIZ (bible-quiz-data.js) and window.BIBLE_PEOPLE (bible-people-data.js)
   and renders /bible-quiz and /bible-people. One file for both pages so a language change
   redraws everything with one call. No dependencies. */
(function () {
    'use strict';

    var EPOCH = Date.UTC(2020, 0, 1);   // same day count as daily-verse.js, so the quiz,
    var QUIZ_STEP = 17;                 // the person of the day and the verse turn together.
    var PEOPLE_STEP = 7;
    var STATS_KEY = 'bdbQuizStats';
    var SHARE_URL = 'https://dailybible.uk/bible-quiz';

    var LETTERS = ['A', 'B', 'C', 'D'];
    var toastTimer = null;

    // Book names used in the data, so a Korean reader sees 마태복음 3:13 instead of Matthew 3:13.
    var BOOK_KO = {
        'Genesis': '창세기', 'Exodus': '출애굽기', 'Numbers': '민수기', 'Judges': '사사기',
        '1 Samuel': '사무엘상', '2 Samuel': '사무엘하', '1 Kings': '열왕기상', '2 Kings': '열왕기하',
        'Proverbs': '잠언', 'Daniel': '다니엘', 'Jonah': '요나', 'Esther': '에스더',
        'Matthew': '마태복음', 'Mark': '마가복음', 'Luke': '누가복음', 'John': '요한복음', 'Acts': '사도행전'
    };

    function refText(ref) {
        if (lang() !== 'ko' || !ref) return ref;
        var names = Object.keys(BOOK_KO).sort(function (a, b) { return b.length - a.length; });
        for (var i = 0; i < names.length; i += 1) {
            if (ref.indexOf(names[i]) === 0) return BOOK_KO[names[i]] + ref.slice(names[i].length);
        }
        return ref;
    }

    function lang() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        var dict = window.BDB_I18N && window.BDB_I18N[lang()];
        return (dict && dict[key]) || fallback || key;
    }

    function fill(template, values) {
        var out = String(template || '');
        Object.keys(values || {}).forEach(function (k) {
            out = out.replace(new RegExp('\\{' + k + '\\}', 'g'), values[k]);
        });
        return out;
    }

    function dayNumber() {
        var n = new Date();
        var utc = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
        return Math.round((utc - EPOCH) / 86400000);
    }

    function pick(length, step, extra) {
        if (!length) return 0;
        var raw = ((dayNumber() * step) + (extra || 0)) % length;
        return raw < 0 ? raw + length : raw;
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function byId(id) { return document.getElementById(id); }

    /* =====================================================================
       Bible quiz
       ===================================================================== */

    var quizData = window.BIBLE_QUIZ || { categories: [], questions: [] };
    var quizState = { mode: 'daily', category: null, list: [], index: 0, chosen: null, dailyOffset: 0, setCorrect: 0, setAnswered: 0 };

    function questionLang(q) {
        return q[lang()] || q.en;
    }

    function categoryById(id) {
        var found = null;
        (quizData.categories || []).forEach(function (c) { if (c.id === id) found = c; });
        return found;
    }

    function questionsOf(catId) {
        return (quizData.questions || []).filter(function (q) { return q.cat === catId; });
    }

    function loadStats() {
        try {
            var raw = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
            return { answered: raw.answered || {}, correct: raw.correct || {} };
        } catch (e) {
            return { answered: {}, correct: {} };
        }
    }

    function saveStats(stats) {
        try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}
    }

    function statsText() {
        var stats = loadStats();
        var answered = Object.keys(stats.answered).length;
        var correct = Object.keys(stats.correct).length;
        if (!answered) return t('quizStatsNone', 'No questions answered yet on this device.');
        return fill(t('quizStats', '{answered} answered · {correct} correct'), { answered: answered, correct: correct });
    }

    function quizToast(message) {
        var box = byId('quiz-toast');
        if (!box) {
            box = el('div', 'toast');
            box.id = 'quiz-toast';
            box.setAttribute('role', 'status');
            box.setAttribute('aria-live', 'polite');
            document.body.appendChild(box);
        }
        box.textContent = message;
        box.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { box.classList.remove('show'); }, 2600);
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

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
        }
        return Promise.resolve(legacyCopy(text));
    }

    function shareQuizScore() {
        var stats = loadStats();
        var answered = Object.keys(stats.answered).length;
        var correct = Object.keys(stats.correct).length;
        if (!answered) return;

        var text = fill(t('quizShareText', 'I scored {correct}/{answered} on British Daily Bible Quiz! Can you beat me? {url}'), {
            correct: correct,
            answered: answered,
            url: SHARE_URL
        });

        if (navigator.share) {
            return navigator.share({ title: t('quizTitle', 'Bible Quiz'), text: text }).catch(function (err) {
                if (!err || err.name !== 'AbortError') console.warn('Share failed:', err);
            });
        }

        return copyText(text).then(function (ok) {
            quizToast(ok ? t('quizShareCopied', 'Copied!') : t('toastError', 'Something went wrong. Please try again.'));
        });
    }

    function shareScoreButton(className) {
        var btn = el('button', className || 'quiz-share-score', t('quizShareScore', 'Share Score'));
        btn.type = 'button';
        btn.addEventListener('click', function (e) { e.preventDefault(); shareQuizScore(); });
        return btn;
    }

    function renderQuizStats() {
        var box = byId('quiz-stats');
        if (!box) return;
        box.textContent = statsText();

        var lengthEl = byId('quiz-length');
        if (lengthEl) {
            lengthEl.textContent = fill(t('quizTotal', '{n} questions'), { n: (quizData.questions || []).length });
        }
        var reset = el('button', null, t('quizReset', 'Reset my score'));
        reset.type = 'button';
        reset.addEventListener('click', function () {
            saveStats({ answered: {}, correct: {} });
            renderQuizStats();
            renderQuestion();
        });
        box.appendChild(document.createTextNode(' '));
        box.appendChild(reset);

        if (Object.keys(loadStats().answered).length) box.appendChild(shareScoreButton());
    }

    function renderQuizCats() {
        var row = byId('quiz-cats');
        if (!row) return;
        row.innerHTML = '';

        var todayChip = el('button', 'chip' + (quizState.mode === 'daily' ? ' is-active' : ''), t('quizCatToday', 'Today'));
        todayChip.type = 'button';
        todayChip.addEventListener('click', function () { startDaily(); });
        row.appendChild(todayChip);

        (quizData.categories || []).forEach(function (cat) {
            var active = quizState.mode === 'category' && quizState.category === cat.id;
            var chip = el('button', 'chip' + (active ? ' is-active' : ''), cat.emoji + ' ' + (cat.name[lang()] || cat.name.en));
            chip.type = 'button';
            chip.title = cat.note ? (cat.note[lang()] || cat.note.en) : '';
            chip.addEventListener('click', function () { startCategory(cat.id); });
            row.appendChild(chip);
        });
    }

    function startDaily(offset) {
        var questions = quizData.questions || [];
        if (!questions.length) return;
        quizState.mode = 'daily';
        quizState.category = null;
        quizState.dailyOffset = offset || 0;
        quizState.list = [questions[(pick(questions.length, QUIZ_STEP) + quizState.dailyOffset) % questions.length]];
        quizState.index = 0;
        quizState.chosen = null;
        quizState.setCorrect = 0;
        quizState.setAnswered = 0;
        renderQuizCats();
        renderQuestion();
    }

    function startCategory(catId) {
        var questions = questionsOf(catId);
        if (!questions.length) return;
        quizState.mode = 'category';
        quizState.category = catId;
        quizState.list = questions;
        quizState.index = 0;
        quizState.chosen = null;
        quizState.setCorrect = 0;
        quizState.setAnswered = 0;
        renderQuizCats();
        renderQuestion();
    }

    function answerCurrent(optionIndex) {
        var q = quizState.list[quizState.index];
        if (!q || quizState.chosen !== null) return;

        quizState.chosen = optionIndex;
        quizState.setAnswered += 1;
        if (optionIndex === q.answer) quizState.setCorrect += 1;
        var stats = loadStats();
        stats.answered[q.id] = 1;
        if (optionIndex === q.answer) stats.correct[q.id] = 1;
        else delete stats.correct[q.id];
        saveStats(stats);

        paintAnswer();
        renderQuizStats();
    }

    function paintAnswer() {
        var q = quizState.list[quizState.index];
        if (!q) return;
        var options = byId('quiz-options');
        if (!options) return;

        Array.prototype.forEach.call(options.children, function (btn, idx) {
            btn.disabled = true;
            if (idx === q.answer) btn.classList.add('is-correct');
            if (quizState.chosen !== null && idx === quizState.chosen && idx !== q.answer) btn.classList.add('is-wrong');
        });

        var feedback = byId('quiz-feedback');
        if (!feedback) return;
        var text = questionLang(q);
        feedback.hidden = false;
        feedback.innerHTML = '';

        var correct = quizState.chosen === q.answer;
        feedback.appendChild(el('h3', null, correct ? '✅ ' + t('quizCorrect', "That's right!") : '💡 ' + t('quizWrong', "Not quite — here's the answer.")));
        if (!correct) {
            feedback.appendChild(el('p', null, t('quizAnswerNote', 'The answer is') + ': ' + text.options[q.answer]));
        }
        feedback.appendChild(el('p', null, text.explain));

        var ref = el('span', 'quiz-ref', refText(q.ref));
        feedback.appendChild(ref);

        // At the end of a set, show this round's score with the share button.
        if (quizState.mode === 'category' && quizState.index >= quizState.list.length - 1) {
            var summary = el('div', 'quiz-set-summary');
            summary.appendChild(el('p', null, fill(t('quizSetSummary', 'You finished this set: {correct} of {total} correct!'), {
                correct: quizState.setCorrect,
                total: quizState.list.length
            })));
            summary.appendChild(shareScoreButton());
            feedback.appendChild(summary);
        }

        var next = byId('quiz-next');
        if (next) {
            var last = quizState.mode === 'category' && quizState.index >= quizState.list.length - 1;
            next.hidden = false;
            next.textContent = last ? t('quizBackToday', "Back to today's question") : t('quizNext', 'Next question');
            // The next button already offers the way back on the last question of a set.
            var backToday = byId('quiz-back-today');
            if (backToday && last) backToday.hidden = true;
        }
    }

    function renderQuestion() {
        var card = byId('quiz-card');
        if (!card) return;

        var q = quizState.list[quizState.index];
        if (!q) return;

        var meta = byId('quiz-meta');
        if (meta) {
            if (quizState.mode === 'daily') {
                meta.textContent = t('quizTodayLabel', "Today's question");
            } else {
                var cat = categoryById(q.cat);
                var name = cat ? (cat.name[lang()] || cat.name.en) : '';
                meta.textContent = name + ' · ' + fill(t('quizQuestionOf', 'Question {n} of {total}'), {
                    n: quizState.index + 1,
                    total: quizState.list.length
                });
            }
        }

        var question = byId('quiz-question');
        if (question) question.textContent = questionLang(q).q;

        var options = byId('quiz-options');
        if (options) {
            options.innerHTML = '';
            questionLang(q).options.forEach(function (text, idx) {
                var btn = el('button', 'quiz-option');
                btn.type = 'button';
                var key = el('span', 'opt-key', LETTERS[idx] || String(idx + 1));
                btn.appendChild(key);
                btn.appendChild(el('span', 'option-text', text));
                btn.addEventListener('click', function () { answerCurrent(idx); });
                options.appendChild(btn);
            });
        }

        var feedback = byId('quiz-feedback');
        if (feedback) { feedback.hidden = true; feedback.innerHTML = ''; }

        var next = byId('quiz-next');
        if (next) next.hidden = true;

        var backToday = byId('quiz-back-today');
        if (backToday) backToday.hidden = quizState.mode === 'daily';

        if (quizState.chosen !== null) paintAnswer();
    }

    function goNext() {
        if (quizState.index < quizState.list.length - 1) {
            quizState.index += 1;
            quizState.chosen = null;
            renderQuestion();
            return;
        }
        if (quizState.mode === 'daily') {
            startDaily((quizState.dailyOffset || 0) + 1);
            return;
        }
        startDaily();
    }

    function initQuiz() {
        if (!byId('quiz-card')) return;

        renderQuizCats();
        renderQuizStats();
        startDaily();

        var next = byId('quiz-next');
        if (next) next.addEventListener('click', goNext);

        var backToday = byId('quiz-back-today');
        if (backToday) backToday.addEventListener('click', startDaily);
    }

    /* =====================================================================
       Bible people
       ===================================================================== */

    var peopleData = window.BIBLE_PEOPLE || { people: [] };
    var peopleState = { testament: 'all', query: '', openId: null };

    function personText(person, field) {
        return person[field] ? (person[field][lang()] || person[field].en) : '';
    }

    function matches(person, query) {
        if (!query) return true;
        var hay = [person.name.en, person.name.ko, person.era.en, person.era.ko].join(' ').toLowerCase();
        return hay.indexOf(query.toLowerCase()) !== -1;
    }

    function filteredPeople() {
        return (peopleData.people || []).filter(function (p) {
            if (peopleState.testament !== 'all' && p.testament !== peopleState.testament) return false;
            return matches(p, peopleState.query.trim());
        });
    }

    function personCard(person) {
        var card = el('button', 'person-card');
        card.type = 'button';
        card.appendChild(el('span', 'person-emoji', person.emoji));
        card.appendChild(el('span', 'person-era', personText(person, 'era')));
        card.appendChild(el('h3', null, personText(person, 'name')));
        card.appendChild(el('span', 'person-tagline', personText(person, 'tagline')));

        var traits = el('span', 'trait-row');
        (person.traits[lang()] || person.traits.en).forEach(function (trait) {
            traits.appendChild(el('span', 'trait', trait));
        });
        card.appendChild(traits);

        card.addEventListener('click', function () { openPerson(person.id); });
        return card;
    }

    function renderPeopleGrid() {
        var grid = byId('people-grid');
        if (!grid) return;
        grid.innerHTML = '';

        var list = filteredPeople();
        list.forEach(function (person) { grid.appendChild(personCard(person)); });

        var count = byId('people-count');
        if (count) count.textContent = fill(t('peopleCount', '{n} people'), { n: list.length });

        var empty = byId('people-empty');
        if (empty) empty.hidden = list.length > 0;
    }

    function renderPersonOfDay() {
        var box = byId('person-today');
        if (!box) return;
        var people = peopleData.people || [];
        if (!people.length) { box.hidden = true; return; }

        var person = people[pick(people.length, PEOPLE_STEP)];
        box.hidden = false;
        box.setAttribute('aria-label', t('peopleToday', 'Person of the day'));
        box.innerHTML = '';
        box.appendChild(el('span', 'person-emoji', person.emoji));

        var body = el('div', 'person-today-body');
        body.appendChild(el('span', 'person-era', t('peopleToday', 'Person of the day') + ' · ' + personText(person, 'era')));
        body.appendChild(el('h2', null, personText(person, 'name')));
        body.appendChild(el('p', null, personText(person, 'tagline')));

        var open = el('button', 'btn-outline', t('peopleReadStory', 'Read the story'));
        open.type = 'button';
        open.addEventListener('click', function () { openPerson(person.id); });
        body.appendChild(open);
        box.appendChild(body);
    }

    function renderPersonDialog(person) {
        var inner = byId('person-dialog-body');
        if (!inner) return;
        inner.innerHTML = '';

        var head = el('div', 'dialog-head');
        head.appendChild(el('span', 'person-emoji', person.emoji));
        var headText = el('div', 'dialog-head-text');
        headText.appendChild(el('span', 'person-era', personText(person, 'era')));
        var name = el('h2', null, personText(person, 'name'));
        name.id = 'person-dialog-title';
        headText.appendChild(name);
        headText.appendChild(el('p', 'person-tagline', personText(person, 'tagline')));
        head.appendChild(headText);
        inner.appendChild(head);

        var story = el('div', 'story');
        (person.story[lang()] || person.story.en).forEach(function (para) {
            story.appendChild(el('p', null, para));
        });
        inner.appendChild(story);

        var verse = el('blockquote', 'key-verse');
        verse.appendChild(el('p', null, person.keyVerse[lang()] || person.keyVerse.en));
        verse.appendChild(el('span', null, t('peopleKeyVerse', 'Key verse') + ' · ' + (lang() === 'ko' ? person.keyVerse.refKo : person.keyVerse.ref)));
        inner.appendChild(verse);

        var traits = el('div', 'dialog-section');
        traits.appendChild(el('h4', null, t('peopleTraits', 'Words that describe them')));
        var traitRow = el('div', 'trait-row');
        (person.traits[lang()] || person.traits.en).forEach(function (trait) {
            traitRow.appendChild(el('span', 'trait', trait));
        });
        traits.appendChild(traitRow);
        inner.appendChild(traits);

        var reading = el('p', 'dialog-reading');
        reading.textContent = t('peopleFirstRead', 'Start reading') + ': ' + personText(person, 'firstRead');
        inner.appendChild(reading);

        var links = el('div', 'dialog-links');
        var quizLink = el('a', 'primary-btn', t('peopleTryQuiz', 'Try the Bible quiz'));
        quizLink.href = '/bible-quiz';
        links.appendChild(quizLink);
        inner.appendChild(links);
    }

    function openPerson(id) {
        var person = null;
        (peopleData.people || []).forEach(function (p) { if (p.id === id) person = p; });
        if (!person) return;

        peopleState.openId = id;
        renderPersonDialog(person);

        var dialog = byId('person-dialog');
        if (!dialog) return;
        if (typeof dialog.showModal === 'function') {
            if (!dialog.open) dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    }

    function closePerson() {
        var dialog = byId('person-dialog');
        peopleState.openId = null;
        if (!dialog) return;
        if (typeof dialog.close === 'function' && dialog.open) dialog.close();
        else dialog.removeAttribute('open');
    }

    function initPeople() {
        if (!byId('people-grid')) return;

        renderPersonOfDay();
        renderPeopleGrid();

        var search = byId('people-search');
        if (search) {
            search.addEventListener('input', function () {
                peopleState.query = search.value;
                renderPeopleGrid();
            });
        }

        Array.prototype.forEach.call(document.querySelectorAll('[data-people-filter]'), function (chip) {
            chip.addEventListener('click', function () {
                peopleState.testament = chip.getAttribute('data-people-filter');
                Array.prototype.forEach.call(document.querySelectorAll('[data-people-filter]'), function (c) {
                    c.classList.toggle('is-active', c === chip);
                });
                renderPeopleGrid();
            });
        });

        var dialog = byId('person-dialog');
        if (dialog) {
            var closeBtn = byId('person-dialog-close');
            if (closeBtn) closeBtn.addEventListener('click', closePerson);
            dialog.addEventListener('click', function (event) {
                if (event.target === dialog) closePerson();
            });
            dialog.addEventListener('close', function () { peopleState.openId = null; });
        }
    }

    /* =====================================================================
       Boot & language
       ===================================================================== */

    function renderBibleExplore() {
        if (byId('quiz-card')) {
            renderQuizCats();
            renderQuizStats();
            renderQuestion();
        }
        if (byId('people-grid')) {
            renderPersonOfDay();
            renderPeopleGrid();
            if (peopleState.openId) {
                var person = null;
                (peopleData.people || []).forEach(function (p) { if (p.id === peopleState.openId) person = p; });
                if (person) renderPersonDialog(person);
            }
        }
    }

    window.renderBibleExplore = renderBibleExplore;

    document.addEventListener('DOMContentLoaded', function () {
        initQuiz();
        initPeople();
    });
})();
