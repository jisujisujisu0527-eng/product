/* dailybible.uk — "Which Bible character are you most like?" (나와 닮은 성경 인물 · 1분 테스트)
   ---------------------------------------------------------------------------------------
   Five gentle questions about how you are doing right now, and one of eight Bible
   characters to sit with. The result is turned into a souvenir British-postcard card
   (1080x1920, drawn on <canvas>) that can be saved or shared to a story.

   No dependencies. Reads window.SOUL_MATCH below; UI text comes from lang.js (sm* keys).
   To change a character, edit the people map; the order of CHARACTER_ORDER is the
   tie-break when two characters score the same. */
(function () {
    'use strict';

    var SITE = 'https://dailybible.uk';
    var CHARACTER_ORDER = ['peter', 'paul', 'david', 'esther', 'joseph', 'moses', 'mary', 'daniel'];

    var SERIF = '"EB Garamond","Noto Serif KR","Nanum Myeongjo",Georgia,serif';
    var SANS = 'Inter,"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",Arial,sans-serif';

    /* ------------------------------------------------------------------ data */

    window.SOUL_MATCH = {
        questions: [
            {
                id: 'mood',
                ko: '요즘 내 마음에 가장 가까운 쪽은?',
                en: 'Which of these is closest to your heart right now?',
                options: [
                    { ko: '자꾸 실수할까 봐 움츠러들어요', en: 'I keep bracing for my next mistake', w: { peter: 2, moses: 1 } },
                    { ko: '답이 궁금해서 이것저것 파고들어요', en: 'I keep digging for answers', w: { paul: 2, daniel: 1 } },
                    { ko: '마음이 벅차서 누군가에게 말하고 싶어요', en: 'My heart is full and I want to say it out loud', w: { david: 2, mary: 1 } },
                    { ko: '조용히, 오래 견디는 중이에요', en: 'I am quietly holding on for the long haul', w: { joseph: 2, esther: 1 } }
                ]
            },
            {
                id: 'hard',
                ko: '힘들 때 나는 어떻게 하죠?',
                en: 'When it gets hard, what do you actually do?',
                options: [
                    { ko: '일단 앞으로 나가서 부딪혀 봐요', en: 'I go forward and meet it head on', w: { peter: 2, david: 1 } },
                    { ko: '혼자 정리될 때까지 기다려요', en: 'I wait until it settles inside me', w: { mary: 2, joseph: 1 } },
                    { ko: '왜 그런지 이유를 따져 봐요', en: 'I work out why it happened', w: { daniel: 2, paul: 1 } },
                    { ko: '누군가를 위해 조용히 움직여요', en: 'I quietly do what someone needs', w: { esther: 2, moses: 1 } }
                ]
            },
            {
                id: 'people',
                ko: '사람들 사이에서 나는?',
                en: 'Among people, you are the one who…',
                options: [
                    { ko: '먼저 말을 걸고 분위기를 열어요', en: 'speaks first and opens the room', w: { david: 2, peter: 1 } },
                    { ko: '뒤에서 필요한 일을 해 둬요', en: 'does the needed thing from behind', w: { joseph: 2, mary: 1 } },
                    { ko: '듣고 정리해서 말해요', en: 'listens, sorts it out, then speaks', w: { esther: 2, paul: 1 } },
                    { ko: '기준이 분명해서 잘 흔들리지 않아요', en: 'holds a clear line and rarely wavers', w: { daniel: 2, moses: 1 } }
                ]
            },
            {
                id: 'worry',
                ko: '요즘 가장 큰 고민은?',
                en: 'What worries you most these days?',
                options: [
                    { ko: '또 실수할까 봐, 내가 부족한 것 같아서', en: 'That I will fail again, that I am not enough', w: { moses: 2, peter: 1 } },
                    { ko: '이 길이 맞는지 확신이 없어서', en: 'That I am not sure this is the right road', w: { esther: 2, paul: 1 } },
                    { ko: '남들보다 뒤처지는 것 같아서', en: 'That everyone else is further ahead', w: { joseph: 2, david: 1 } },
                    { ko: '마음이 너무 시끄러워서', en: 'That my head is too loud to hear anything', w: { mary: 2, daniel: 1 } }
                ]
            },
            {
                id: 'wish',
                ko: '지금 하나님께 바라고 싶은 한 가지는?',
                en: 'One thing you would ask God for today?',
                options: [
                    { ko: '다시 일어설 용기', en: 'The courage to get up again', w: { peter: 2, david: 1 } },
                    { ko: '지혜와 분별', en: 'Wisdom and discernment', w: { paul: 2, daniel: 1 } },
                    { ko: '때를 기다리는 인내', en: 'Patience to wait for the right moment', w: { joseph: 2, esther: 1 } },
                    { ko: '조용하고 평안한 마음', en: 'A quiet and peaceful heart', w: { mary: 2, moses: 1 } }
                ]
            }
        ],

        people: {
            peter: {
                name: { ko: '베드로', en: 'Peter' },
                nickname: { ko: '먼저 뛰어드는 마음', en: 'The heart that jumps in first' },
                traits: { ko: ['열정', '회복', '솔직함'], en: ['Wholehearted', 'Resilient', 'Honest'] },
                bio: {
                    ko: '마음이 뜨거워서 생각보다 발이 먼저 나가는 사람이에요. 실수도 크게 하고 후회도 오래 하지만, 다시 일어서는 힘도 그만큼 커요. 예수님이 베드로에게 물으신 것은 “왜 실수했느냐”가 아니라 “나를 사랑하느냐”였어요. 오늘의 나에게도 같은 질문이 남아 있습니다.',
                    en: 'Your heart moves first and your feet follow — sometimes into deep water. You make big mistakes and you feel them for a long time, but you get up with the same energy you fell with. When Jesus spoke to Peter after everything had gone wrong, he did not ask “why did you fail?” He asked “do you love me?” That question is still on the table for you today.'
                },
                verse: {
                    ref: '2 Corinthians 12:9', refKo: '고린도후서 12:9',
                    text: 'My grace is sufficient for you, for my power is made perfect in weakness.',
                    textKo: '내게 이르시기를 내 은혜가 네게 족하도다 이는 내 능력이 약한 데서 온전하여짐이라 하신지라',
                    page: '/verse/2-corinthians-12-9'
                },
                echo: { ko: '넘어져도 다시 일어서는 사람이 베드로였어요.', en: 'Peter is the one who got up again.' },
                motif: 'keys'
            },
            paul: {
                name: { ko: '바울', en: 'Paul' },
                nickname: { ko: '끝까지 파고드는 마음', en: 'The mind that keeps digging' },
                traits: { ko: ['깊이', '열심', '분별'], en: ['Thoughtful', 'Zealous', 'Discerning'] },
                bio: {
                    ko: '왜 그런지, 무슨 뜻인지 그냥 넘어가지 못해요. 답을 찾을 때까지 계속 묻고, 한 번 이해한 것은 오래 붙들고 있어요. 그 열심이 방향을 잘 만나면 누군가의 길을 열어 줍니다. 다만 혼자 너무 오래 생각하지는 마세요. 바울도 마음이 새로워져야 보이는 것이 있다고 말했어요.',
                    en: 'You cannot let a “why” go by unanswered. You keep asking until something makes sense, and once you understand a thing you hold on to it. That intensity, pointed in the right direction, opens roads for other people. Just do not think it through alone for too long — even Paul said some things only become visible when the mind is renewed.'
                },
                verse: {
                    ref: 'Romans 12:2', refKo: '로마서 12:2',
                    text: 'Don’t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God.',
                    textKo: '너희는 이 세대를 본받지 말고 오직 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라',
                    page: '/verse/romans-12-2'
                },
                echo: { ko: '한 번 이해한 것은 오래 붙드는 사람.', en: 'The one who holds on to what he understood.' },
                motif: 'scroll'
            },
            david: {
                name: { ko: '다윗', en: 'David' },
                nickname: { ko: '마음을 소리 내어 노래하는 사람', en: 'The one who sings it out loud' },
                traits: { ko: ['감수성', '표현', '진실함'], en: ['Sensitive', 'Expressive', 'Honest'] },
                bio: {
                    ko: '기쁨도 슬픔도 크게 느끼고, 그걸 그냥 두지 못해요. 말로, 노래로, 눈물로 내어놓지요. 그래서 마음이 상했을 때 더 깊이 아프지만, 회복도 더 깊어요. 시편을 보면 하나님은 잘한 사람의 노래가 아니라 진짜 마음의 노래를 받으세요.',
                    en: 'You feel joy and sorrow at full volume, and you cannot leave them sitting inside — they come out in words, in singing, in tears. A broken heart hurts you more deeply, and it heals more deeply too. The psalms are not the songs of people who got it right; they are the songs of people who were honest.'
                },
                verse: {
                    ref: 'Psalm 34:18', refKo: '시편 34:18',
                    text: 'The LORD is near to those who have a broken heart, and saves those who have a crushed spirit.',
                    textKo: '여호와는 마음이 상한 자에게 가까이 하시고 중심에 통회하는 자를 구원하시는도다',
                    page: '/verse/psalm-34-18'
                },
                echo: { ko: '마음이 상한 날에도 노래할 수 있어요.', en: 'Even a broken heart can still sing.' },
                motif: 'harp'
            },
            esther: {
                name: { ko: '에스더', en: 'Esther' },
                nickname: { ko: '때를 기다려 한 걸음 내딛는 사람', en: 'The one who waits, then steps' },
                traits: { ko: ['용기', '신중함', '헌신'], en: ['Brave', 'Careful', 'Devoted'] },
                bio: {
                    ko: '앞에 나서기보다 상황을 오래 살펴요. 겁이 나도 준비가 될 때까지 조용히 마음을 모으고, 결단할 때가 오면 한 번에 크게 움직입니다. 에스더는 한 문장으로 왕 앞에 섰어요. 조용한 사람의 용기는 늦게 보일 뿐, 작지 않습니다.',
                    en: 'You watch and wait before you step forward. Even when you are afraid, you gather yourself quietly until the moment comes — and then you move once, and it counts. Esther walked into the throne room on one sentence. Quiet courage looks late from the outside; it is never small.'
                },
                verse: {
                    ref: 'Psalm 27:1', refKo: '시편 27:1',
                    text: 'The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?',
                    textKo: '여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요 여호와는 내 생명의 능력이시니 내가 누구를 무서워하리요',
                    page: '/verse/psalm-27-1'
                },
                echo: { ko: '조용한 용기는 늦게 보일 뿐, 작지 않아요.', en: 'Quiet courage looks late; it is never small.' },
                motif: 'crown'
            },
            joseph: {
                name: { ko: '요셉', en: 'Joseph' },
                nickname: { ko: '오래 견디며 성실한 사람', en: 'The one who stays faithful' },
                traits: { ko: ['성실', '인내', '조용함'], en: ['Faithful', 'Patient', 'Unshowy'] },
                bio: {
                    ko: '억울한 일을 겪어도 하던 일을 계속해요. 티 내지 않고 제자리에서 최선을 다하는 쪽이지요. 그 시간이 길어 보여도 헛되지 않습니다. 요셉은 감옥에서도 성실했고, 그 성실이 나중에 가족을 살렸어요.',
                    en: 'When something unfair happens, you keep doing the work in front of you. You rarely make a scene about it; you stay faithful where you are. That stretch can feel long and invisible, but it is not wasted. Joseph was faithful in prison too, and that faithfulness later kept a whole family alive.'
                },
                verse: {
                    ref: 'Romans 8:28', refKo: '로마서 8:28',
                    text: 'We know that all things work together for good for those who love God, for those who are called according to his purpose.',
                    textKo: '우리가 알거니와 하나님을 사랑하는 자 곧 그 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라',
                    page: '/verse/romans-8-28'
                },
                echo: { ko: '보이지 않는 자리에서도 성실했어요.', en: 'Faithful in the place nobody sees.' },
                motif: 'wheat'
            },
            moses: {
                name: { ko: '모세', en: 'Moses' },
                nickname: { ko: '책임을 떠안고도 부족하다 느끼는 사람', en: 'The one who carries it anyway' },
                traits: { ko: ['책임감', '겸손', '끈기'], en: ['Responsible', 'Humble', 'Steady'] },
                bio: {
                    ko: '누군가를 돌봐야 할 때 자꾸 “내가 할 수 있을까”를 먼저 생각해요. 그런데 결국 나서서 맡습니다. 모세에게 주신 말씀은 “너는 잘할 수 있다”가 아니라 “내가 너와 함께 간다”였어요. 부족함을 아는 사람이 더 오래 사람들을 품습니다.',
                    en: 'When someone needs looking after, your first thought is usually “can I really do this?” And then you do it anyway. What God said to Moses was not “you are good enough” but “I will go with you”. People who know their own limits tend to carry others further.'
                },
                verse: {
                    ref: 'Deuteronomy 31:6', refKo: '신명기 31:6',
                    text: 'Be strong and courageous. Don’t be afraid or scared of them, for the LORD your God himself is who goes with you. He will not fail you nor forsake you.',
                    textKo: '너는 마음을 강하게 하고 담대히 하라 그들을 두려워 말라 그들 앞에서 떨지 말라 이는 네 하나님 여호와 그가 너와 함께 행하실 것임이라',
                    page: '/verse/deuteronomy-31-6'
                },
                echo: { ko: '부족함을 아는 사람이 더 오래 품어요.', en: 'Those who know their limits carry others further.' },
                motif: 'staff'
            },
            mary: {
                name: { ko: '마리아', en: 'Mary' },
                nickname: { ko: '마음에 담아 조용히 품는 사람', en: 'The one who keeps it quietly' },
                traits: { ko: ['경청', '품음', '섬김'], en: ['Attentive', 'Gentle', 'Serving'] },
                bio: {
                    ko: '말보다 듣는 쪽이에요. 남들이 지나치는 말씀을 마음에 담아 두고 오래 곱씹어요. 눈에 띄지 않게 필요한 일을 먼저 해 두기도 하지요. 마리아는 예수님의 말씀을 마음에 새긴 사람이었어요. 그 조용함이 오늘 누군가에게는 큰 의지가 됩니다.',
                    en: 'You listen more than you speak. Words that others walk past, you keep and turn over for a long time, and you often do the needed thing quietly before anyone asks. Mary is the one who kept Jesus’ words in her heart. That quietness is what someone is leaning on today.'
                },
                verse: {
                    ref: 'Zephaniah 3:17', refKo: '스바냐 3:17',
                    text: 'The LORD, your God, is amongst you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing.',
                    textKo: '너의 하나님 여호와가 너의 가운데 계시니 그는 구원을 베푸실 전능자시라 그가 너로 인하여 기쁨을 이기지 못하여 하시며 너를 잠잠히 사랑하시며 너로 인하여 즐거이 부르며 기뻐하시리라',
                    page: '/verse/zephaniah-3-17'
                },
                echo: { ko: '마음에 담아 둔 말씀이 오래 갑니다.', en: 'Words kept in the heart stay for a long time.' },
                motif: 'lily'
            },
            daniel: {
                name: { ko: '다니엘', en: 'Daniel' },
                nickname: { ko: '흔들리지 않는 기준을 가진 사람', en: 'The one with a line that holds' },
                traits: { ko: ['절제', '신념', '꾸준함'], en: ['Disciplined', 'Convicted', 'Consistent'] },
                bio: {
                    ko: '옳고 그른 것에 기준이 분명해요. 남들이 다 그렇게 해도 나는 다르게 할 수 있는 사람이지요. 그래서 가끔은 답답해 보여도, 시간이 지나면 그 일관성이 신뢰가 됩니다. 다니엘은 창문을 열고 하루 세 번 기도했어요. 작은 습관이 사람을 지킵니다.',
                    en: 'You have a clear sense of what is right, and you can hold it even when everyone around you does not. It can look stubborn at the time, but over the years that consistency becomes something people trust. Daniel opened his window and prayed three times a day. Small habits keep a person.'
                },
                verse: {
                    ref: '2 Timothy 1:7', refKo: '디모데후서 1:7',
                    text: 'For God didn’t give us a spirit of fear, but of power, love, and self-control.',
                    textKo: '하나님이 우리에게 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 근신하는 마음이니',
                    page: '/verse/2-timothy-1-7'
                },
                echo: { ko: '작은 습관이 사람을 지켜요.', en: 'Small habits keep a person.' },
                motif: 'window'
            }
        }
    };

    /* ------------------------------------------------------------------ state */

    var data = window.SOUL_MATCH;
    var state = { step: 0, answers: [], result: null };

    var byId = function (id) { return document.getElementById(id); };

    function langNow() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function t(key, fallback) {
        var dict = window.BDB_I18N && window.BDB_I18N[langNow()];
        return (dict && dict[key]) || fallback || key;
    }

    function pick(obj) { return obj ? (obj[langNow()] || obj.en || obj.ko || '') : ''; }

    function fill(str, vars) {
        return String(str).replace(/\{(\w+)\}/g, function (m, k) {
            return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : m;
        });
    }

    var toastTimer = null;
    function toast(msg) {
        var el = byId('smToast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3400);
    }

    /* ------------------------------------------------------------------ scoring */

    function score(answers) {
        var totals = {};
        CHARACTER_ORDER.forEach(function (id) { totals[id] = 0; });
        answers.forEach(function (choice, qi) {
            var q = data.questions[qi];
            if (!q || choice == null) return;
            var opt = q.options[choice];
            if (!opt) return;
            Object.keys(opt.w || {}).forEach(function (id) {
                if (totals[id] == null) totals[id] = 0;
                totals[id] += opt.w[id];
            });
        });
        var best = CHARACTER_ORDER[0];
        var bestScore = -1;
        CHARACTER_ORDER.forEach(function (id) {
            if (totals[id] > bestScore) { bestScore = totals[id]; best = id; }
        });
        return { id: best, totals: totals };
    }

    /* ------------------------------------------------------------------ quiz UI */

    function renderQuestion() {
        var quiz = byId('smQuiz');
        if (!quiz) return;
        var q = data.questions[state.step];
        var total = data.questions.length;

        byId('smQ').textContent = pick({ ko: q.ko, en: q.en });
        byId('smStep').textContent = fill(t('smStep', 'Question {n} of {total}'), { n: state.step + 1, total: total });
        byId('smBarFill').style.width = Math.round((state.step / total) * 100) + '%';

        var box = byId('smOptions');
        box.innerHTML = '';
        q.options.forEach(function (opt, i) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sm-option';
            btn.setAttribute('aria-label', fill(t('smOptionAria', 'Answer {n}: {text}'), { n: i + 1, text: pick(opt) }));
            var num = document.createElement('span');
            num.className = 'sm-option-num';
            num.textContent = String(i + 1);
            var label = document.createElement('span');
            label.className = 'sm-option-text';
            label.textContent = pick(opt);
            btn.appendChild(num);
            btn.appendChild(label);
            btn.addEventListener('click', function () { choose(i); });
            box.appendChild(btn);
        });

        var back = byId('smBack');
        back.hidden = state.step === 0;
        byId('smHint').textContent = state.step === total - 1
            ? t('smHintLast', 'One more tap and your card is ready.')
            : t('smHint', 'There is no wrong answer — choose what is true today.');
    }

    function choose(index) {
        state.answers[state.step] = index;
        if (state.step < data.questions.length - 1) {
            state.step += 1;
            renderQuestion();
        } else {
            finish();
        }
    }

    function goBack() {
        if (state.step === 0) return;
        state.step -= 1;
        renderQuestion();
    }

    function restart() {
        state.step = 0;
        state.answers = [];
        state.result = null;
        byId('smResult').hidden = true;
        byId('smQuiz').hidden = false;
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ------------------------------------------------------------------ result */

    function showResult(id) {
        state.resultId = id;
        state.result = data.people[id];
        byId('smQuiz').hidden = true;
        var panel = byId('smResult');
        panel.hidden = false;
        renderResultText();
        drawCard(id);
        return panel;
    }

    function finish() {
        var res = score(state.answers);
        var panel = showResult(res.id);
        try {
            localStorage.setItem('smResult', JSON.stringify({ id: res.id, date: new Date().toISOString().slice(0, 10) }));
        } catch (e) { /* private mode */ }

        var top = panel.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: top, behavior: 'smooth' });
    }

    function renderResultText() {
        var p = state.result;
        var id = state.resultId;
        var lang = langNow();
        var other = lang === 'ko' ? 'en' : 'ko';

        byId('smName').textContent = p.name[lang];
        byId('smNameAlt').textContent = p.name[other] + ' · ' + p.nickname[lang];
        byId('smTraits').innerHTML = '';
        p.traits[lang].forEach(function (trait) {
            var chip = document.createElement('span');
            chip.className = 'sm-trait';
            chip.textContent = trait;
            byId('smTraits').appendChild(chip);
        });
        byId('smBio').textContent = p.bio[lang];

        byId('smVerseRef').textContent = lang === 'ko' ? p.verse.refKo : p.verse.ref;
        byId('smVerseText').textContent = lang === 'ko' ? p.verse.textKo : p.verse.text;
        var verseLink = byId('smVerseLink');
        verseLink.href = p.verse.page;
        verseLink.textContent = t('smOpenVerse', 'Open the verse page');

        byId('smPeopleLink').textContent = t('smPeople', 'Meet them in the People library');
        var again = byId('smAgain');
        if (again) again.textContent = t('smAgain', 'Take it again');
        byId('smSave').textContent = t('smSave', 'Save the card');
        byId('smShareCard').textContent = t('smShareCard', 'Share to a story');
        byId('smCopy').textContent = t('smCopy', 'Copy the link');
        byId('smCanvas').setAttribute('aria-label', fill(t('smCardAria', 'Postcard card for {name}'), { name: p.name[lang] }));
    }

    /* ------------------------------------------------------------------ canvas card */

    function seeded(seed) {
        var s = seed;
        return function () {
            s = (s * 1664525 + 1013904223) % 4294967296;
            return s / 4294967296;
        };
    }

    var MOTIFS = {
        keys: function (c, s) {
            // two crossed keys
            c.save();
            c.rotate(-0.35);
            [0, 1].forEach(function (i) {
                c.save();
                c.translate(0, i ? 0.28 * s : -0.28 * s);
                c.beginPath();
                c.arc(-0.42 * s, 0, 0.2 * s, 0, Math.PI * 2);
                c.stroke();
                c.beginPath();
                c.moveTo(-0.22 * s, 0);
                c.lineTo(0.52 * s, 0);
                c.moveTo(0.3 * s, 0);
                c.lineTo(0.3 * s, 0.18 * s);
                c.moveTo(0.45 * s, 0);
                c.lineTo(0.45 * s, 0.14 * s);
                c.stroke();
                c.restore();
            });
            c.restore();
        },
        scroll: function (c, s) {
            c.beginPath();
            c.moveTo(-0.5 * s, -0.4 * s);
            c.lineTo(0.42 * s, -0.4 * s);
            c.arc(0.42 * s, -0.18 * s, 0.22 * s, -Math.PI / 2, Math.PI / 2, true);
            c.lineTo(-0.5 * s, 0.44 * s);
            c.stroke();
            c.beginPath();
            c.moveTo(-0.42 * s, -0.28 * s);
            c.lineTo(-0.42 * s, 0.32 * s);
            c.moveTo(-0.1 * s, -0.16 * s);
            c.lineTo(0.28 * s, -0.16 * s);
            c.moveTo(-0.1 * s, 0.04 * s);
            c.lineTo(0.28 * s, 0.04 * s);
            c.moveTo(-0.1 * s, 0.24 * s);
            c.lineTo(0.14 * s, 0.24 * s);
            c.stroke();
        },
        harp: function (c, s) {
            // a small harp: the pillar on the right, the neck curving to the base,
            // and six strings between them
            var p0 = [0.30, -0.36], p1 = [-0.06, -0.60], p2 = [-0.42, 0.48];
            c.beginPath();
            c.moveTo(0.30 * s, 0.48 * s);
            c.lineTo(p0[0] * s, p0[1] * s);
            c.quadraticCurveTo(p1[0] * s, p1[1] * s, p2[0] * s, p2[1] * s);
            c.lineTo(0.30 * s, 0.48 * s);
            c.stroke();
            for (var i = 1; i <= 5; i++) {
                var t = i / 6;
                var nx = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
                var ny = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
                c.beginPath();
                c.moveTo(nx * s, ny * s);
                c.lineTo(nx * s, 0.48 * s);
                c.stroke();
            }
        },
        crown: function (c, s) {
            c.beginPath();
            c.moveTo(-0.45 * s, 0.32 * s);
            c.lineTo(-0.45 * s, -0.28 * s);
            c.lineTo(-0.2 * s, 0.02 * s);
            c.lineTo(0, -0.38 * s);
            c.lineTo(0.2 * s, 0.02 * s);
            c.lineTo(0.45 * s, -0.28 * s);
            c.lineTo(0.45 * s, 0.32 * s);
            c.closePath();
            c.stroke();
            c.beginPath();
            c.moveTo(-0.45 * s, 0.46 * s);
            c.lineTo(0.45 * s, 0.46 * s);
            c.stroke();
        },
        wheat: function (c, s) {
            c.beginPath();
            c.moveTo(0, 0.5 * s);
            c.lineTo(0, -0.4 * s);
            c.stroke();
            [-1, 1].forEach(function (dir) {
                for (var i = 0; i < 4; i++) {
                    var y = 0.05 * s - i * 0.15 * s;
                    c.beginPath();
                    c.moveTo(0, y);
                    c.quadraticCurveTo(dir * 0.16 * s, y - 0.02 * s, dir * 0.24 * s, y - 0.14 * s);
                    c.stroke();
                }
            });
        },
        staff: function (c, s) {
            c.beginPath();
            c.moveTo(-0.4 * s, 0.5 * s);
            c.lineTo(0.28 * s, -0.5 * s);
            c.stroke();
            c.beginPath();
            c.moveTo(0.05 * s, -0.06 * s);
            c.bezierCurveTo(0.34 * s, 0.1 * s, 0.14 * s, 0.34 * s, 0.36 * s, 0.3 * s);
            c.stroke();
        },
        lily: function (c, s) {
            c.beginPath();
            c.moveTo(0, 0.5 * s);
            c.lineTo(0, -0.05 * s);
            c.stroke();
            c.beginPath();
            c.moveTo(0, 0.2 * s);
            c.quadraticCurveTo(-0.28 * s, 0.12 * s, -0.3 * s, -0.02 * s);
            c.moveTo(0, 0.2 * s);
            c.quadraticCurveTo(0.28 * s, 0.12 * s, 0.3 * s, -0.02 * s);
            c.stroke();
            c.beginPath();
            c.moveTo(0, -0.05 * s);
            c.quadraticCurveTo(-0.26 * s, -0.5 * s, 0, -0.46 * s);
            c.quadraticCurveTo(0.26 * s, -0.5 * s, 0, -0.05 * s);
            c.stroke();
        },
        window: function (c, s) {
            c.beginPath();
            c.moveTo(-0.34 * s, 0.44 * s);
            c.lineTo(-0.34 * s, -0.2 * s);
            c.quadraticCurveTo(-0.34 * s, -0.48 * s, 0, -0.48 * s);
            c.quadraticCurveTo(0.34 * s, -0.48 * s, 0.34 * s, -0.2 * s);
            c.lineTo(0.34 * s, 0.44 * s);
            c.closePath();
            c.stroke();
            c.beginPath();
            c.moveTo(0, 0.44 * s);
            c.lineTo(0, -0.46 * s);
            c.moveTo(-0.34 * s, 0.06 * s);
            c.lineTo(0.34 * s, 0.06 * s);
            c.stroke();
            // a small flame inside the window
            c.beginPath();
            c.moveTo(0, 0.34 * s);
            c.bezierCurveTo(-0.1 * s, 0.2 * s, 0.1 * s, 0.14 * s, 0, 0.02 * s);
            c.bezierCurveTo(0.12 * s, 0.16 * s, 0.1 * s, 0.26 * s, 0, 0.34 * s);
            c.stroke();
        }
    };

    function wrapLines(ctx, text, maxWidth) {
        var words = String(text).split(/\s+/);
        var lines = [];
        var line = '';
        // Korean has no spaces in a few places, so fall back to character wrapping
        // when a single "word" is wider than the column.
        words.forEach(function (w) {
            var test = line ? line + ' ' + w : w;
            if (ctx.measureText(test).width <= maxWidth || !line) {
                if (!line && ctx.measureText(w).width > maxWidth) {
                    var chunk = '';
                    for (var i = 0; i < w.length; i++) {
                        if (ctx.measureText(chunk + w[i]).width > maxWidth && chunk) {
                            lines.push(chunk);
                            chunk = w[i];
                        } else {
                            chunk += w[i];
                        }
                    }
                    line = chunk;
                } else {
                    line = test;
                }
            } else {
                lines.push(line);
                line = w;
            }
        });
        if (line) lines.push(line);
        return lines;
    }

    function drawCard(id) {
        var canvas = byId('smCanvas');
        if (!canvas) return;
        var p = data.people[id];
        var lang = langNow();
        var isKo = lang === 'ko';

        var W = 1080, H = 1920;
        canvas.width = W;
        canvas.height = H;
        var c = canvas.getContext('2d');

        var draw = function () {
            c.clearRect(0, 0, W, H);

            // paper
            c.fillStyle = '#F7F0E1';
            c.fillRect(0, 0, W, H);
            var rnd = seeded(20261214);
            for (var i = 0; i < 1400; i++) {
                var x = rnd() * W, y = rnd() * H;
                c.fillStyle = 'rgba(150,128,92,' + (0.02 + rnd() * 0.045).toFixed(3) + ')';
                c.beginPath();
                c.arc(x, y, 0.6 + rnd() * 1.6, 0, Math.PI * 2);
                c.fill();
            }

            // frame
            c.strokeStyle = '#C3B096';
            c.lineWidth = 3;
            c.strokeRect(44, 44, W - 88, H - 88);
            c.strokeStyle = '#DCCDB2';
            c.lineWidth = 1;
            c.strokeRect(60, 60, W - 120, H - 120);

            // top masthead
            c.textAlign = 'center';
            c.fillStyle = '#9A876B';
            c.font = '600 22px ' + SANS;
            c.fillText('BRITISH DAILY BIBLE', W / 2, 132);
            c.font = '400 20px ' + SANS;
            c.fillStyle = '#B0A089';
            c.fillText('S O U L   M A T C H', W / 2, 168);

            // flourish under the masthead
            c.strokeStyle = '#CBB89B';
            c.lineWidth = 1.5;
            c.beginPath();
            c.moveTo(W / 2 - 120, 194);
            c.lineTo(W / 2 - 16, 194);
            c.moveTo(W / 2 + 16, 194);
            c.lineTo(W / 2 + 120, 194);
            c.stroke();
            c.beginPath();
            c.moveTo(W / 2, 186);
            c.lineTo(W / 2 + 8, 194);
            c.lineTo(W / 2, 202);
            c.lineTo(W / 2 - 8, 194);
            c.closePath();
            c.stroke();

            // stamp (top right)
            var sx = 848, sy = 232, sw = 152, sh = 182;
            c.save();
            c.strokeStyle = '#BBA88B';
            c.lineWidth = 2.5;
            c.beginPath();
            c.rect(sx, sy, sw, sh);
            c.stroke();
            // perforated inner edge
            c.strokeStyle = '#D2C2A8';
            c.lineWidth = 1.2;
            c.setLineDash([5, 6]);
            c.beginPath();
            c.rect(sx + 9, sy + 9, sw - 18, sh - 18);
            c.stroke();
            c.setLineDash([]);
            // crown
            c.strokeStyle = '#8E7B60';
            c.lineWidth = 2.2;
            c.beginPath();
            c.moveTo(sx + 48, sy + 62);
            c.lineTo(sx + 48, sy + 40);
            c.lineTo(sx + 64, sy + 53);
            c.lineTo(sx + 76, sy + 33);
            c.lineTo(sx + 88, sy + 53);
            c.lineTo(sx + 104, sy + 40);
            c.lineTo(sx + 104, sy + 62);
            c.closePath();
            c.stroke();
            c.fillStyle = '#6C5C46';
            c.textAlign = 'center';
            c.font = '600 40px ' + SERIF;
            c.fillText('1ST', sx + sw / 2, sy + 112);
            c.font = '400 15px ' + SANS;
            c.fillStyle = '#8E7B60';
            c.fillText('ROYAL MAIL', sx + sw / 2, sy + 140);
            c.font = 'italic 400 14px ' + SERIF;
            c.fillStyle = '#A0907A';
            c.fillText('newness of life', sx + sw / 2, sy + 162);
            c.restore();

            // postmark (left of the stamp)
            c.save();
            c.strokeStyle = 'rgba(120,104,84,0.55)';
            c.lineWidth = 2;
            c.beginPath();
            c.arc(784, 314, 58, 0, Math.PI * 2);
            c.stroke();
            c.beginPath();
            c.arc(784, 314, 44, 0, Math.PI * 2);
            c.stroke();
            c.fillStyle = 'rgba(110,95,76,0.78)';
            c.textAlign = 'center';
            c.font = '600 20px ' + SANS;
            c.fillText('LONDON', 784, 310);
            c.font = '600 15px ' + SANS;
            c.fillText('14 · DEC', 784, 332);
            for (var w = 0; w < 4; w++) {
                c.beginPath();
                c.moveTo(652, 228 + w * 15);
                c.bezierCurveTo(684, 220 + w * 15, 712, 236 + w * 15, 742, 228 + w * 15);
                c.stroke();
            }
            c.restore();

            // result label
            c.textAlign = 'center';
            c.fillStyle = '#A6937A';
            c.font = '600 21px ' + SANS;
            c.fillText(isKo ? '나와 닮은 성경 인물' : 'YOU ARE MOST LIKE', W / 2, 300);

            // name
            c.fillStyle = '#3A3126';
            if (isKo) {
                c.font = '600 108px ' + SERIF;
                c.fillText(p.name.ko, W / 2, 430);
            } else {
                c.font = '600 112px ' + SERIF;
                c.fillText(p.name.en, W / 2, 430);
            }

            // other-language name + nickname
            c.fillStyle = '#8B7A61';
            c.font = '400 40px ' + SERIF;
            c.fillText(isKo ? p.name.en : p.name.ko, W / 2, 500);
            c.font = 'italic 400 36px ' + SERIF;
            c.fillStyle = '#7A6A52';
            var nick = isKo ? p.nickname.ko : p.nickname.en;
            var nw = c.measureText(nick).width;
            if (nw > 820) c.font = 'italic 400 30px ' + SERIF;
            c.fillText(nick, W / 2, 566);

            // seal with the motif
            var scy = 790, r = 126;
            c.save();
            c.strokeStyle = '#C0AB8C';
            c.lineWidth = 2;
            c.beginPath();
            c.arc(W / 2, scy, r, 0, Math.PI * 2);
            c.stroke();
            c.strokeStyle = '#D9C9AE';
            c.lineWidth = 1;
            c.beginPath();
            c.arc(W / 2, scy, r - 12, 0, Math.PI * 2);
            c.stroke();
            // tiny ticks around the seal
            c.strokeStyle = '#CBB99C';
            for (var k = 0; k < 36; k++) {
                var a = (k / 36) * Math.PI * 2;
                c.beginPath();
                c.moveTo(W / 2 + Math.cos(a) * (r + 10), scy + Math.sin(a) * (r + 10));
                c.lineTo(W / 2 + Math.cos(a) * (r + 16), scy + Math.sin(a) * (r + 16));
                c.stroke();
            }
            c.translate(W / 2, scy);
            c.strokeStyle = '#6E5D45';
            c.lineWidth = 3;
            c.lineJoin = 'round';
            c.lineCap = 'round';
            var motif = MOTIFS[p.motif] || MOTIFS.window;
            motif(c, r * 0.9);
            c.restore();

            // verse
            var verse = isKo ? p.verse.textKo : p.verse.text;
            var ref = isKo ? p.verse.refKo : p.verse.ref;
            c.fillStyle = '#3E3529';
            c.font = (isKo ? '400 38px ' : 'italic 400 40px ') + SERIF;
            var lines = wrapLines(c, verse, 800);
            var lineH = isKo ? 58 : 60;
            var regionTop = 968, regionBottom = 1732;
            var blockH = (lines.length - 1) * lineH + 196;
            if (blockH > regionBottom - regionTop) {
                lineH = Math.max(44, Math.floor((regionBottom - regionTop - 196) / Math.max(1, lines.length - 1)));
                blockH = (lines.length - 1) * lineH + 196;
            }
            var startY = regionTop + Math.max(8, (regionBottom - regionTop - blockH) / 2);
            c.textAlign = 'center';
            lines.forEach(function (line, idx) {
                c.fillText(line, W / 2, startY + idx * lineH);
            });

            var afterVerse = startY + (lines.length - 1) * lineH + 74;
            c.strokeStyle = '#CBB89B';
            c.lineWidth = 1.5;
            c.beginPath();
            c.moveTo(W / 2 - 60, afterVerse - 28);
            c.lineTo(W / 2 + 60, afterVerse - 28);
            c.stroke();

            c.fillStyle = '#8B7A61';
            c.font = '600 26px ' + SANS;
            c.fillText(ref, W / 2, afterVerse + 6);

            // one line of this person's own
            c.fillStyle = '#6C5F49';
            c.font = 'italic 400 30px ' + SERIF;
            var echoText = p.echo[lang];
            c.fillText(echoText, W / 2, afterVerse + 78);
            var ew = c.measureText(echoText).width / 2 + 22;
            [-1, 1].forEach(function (dir) {
                var dx = W / 2 + dir * ew;
                c.beginPath();
                c.moveTo(dx, afterVerse + 68);
                c.lineTo(dx + 5, afterVerse + 74);
                c.lineTo(dx, afterVerse + 80);
                c.lineTo(dx - 5, afterVerse + 74);
                c.closePath();
                c.fill();
            });

            // footer
            c.textAlign = 'left';
            c.fillStyle = '#9A876B';
            c.font = '400 21px ' + SANS;
            c.fillText(isKo ? '1분 테스트 · dailybible.uk/soul-match' : '1-minute test · dailybible.uk/soul-match', 100, H - 120);

            c.textAlign = 'right';
            c.fillStyle = '#8B7A61';
            c.font = '600 22px ' + SANS;
            c.fillText('dailybible.uk · @daily_bibleuk', W - 100, H - 120);

            c.textAlign = 'center';
            c.fillStyle = '#B0A089';
            c.font = '400 18px ' + SANS;
            c.fillText(isKo ? '성경 본문: 개역한글판 (퍼블릭 도메인)' : 'Scripture: World English Bible, British Edition (public domain)', W / 2, H - 84);
        };

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(draw).catch(draw);
        } else {
            draw();
        }
        state.cardDrawn = true;
    }

    /* ------------------------------------------------------------------ save / share */

    function fileName(id) {
        return 'dailybible-soul-match-' + id + '.png';
    }

    function saveCard() {
        var canvas = byId('smCanvas');
        if (!canvas) return;
        canvas.toBlob(function (blob) {
            if (!blob) { toast(t('smCardFail', 'The card could not be made just now. Please try again.')); return; }
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = fileName(state.resultId);
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
            toast(t('smSaved', 'The card was saved as an image. Post it to your story.'));
        }, 'image/png');
    }

    function shareCard() {
        var canvas = byId('smCanvas');
        if (!canvas) return;
        var shareText = fill(t('smShareText', 'My Bible character match: {name} — {ref}'),
            { name: state.result.name[langNow()], ref: langNow() === 'ko' ? state.result.verse.refKo : state.result.verse.ref });
        canvas.toBlob(function (blob) {
            var file = null;
            try {
                if (blob) file = new File([blob], fileName(state.resultId), { type: 'image/png' });
            } catch (e) { file = null; }

            if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({ files: [file], text: shareText, url: SITE + '/soul-match' }).catch(function () {});
                return;
            }
            if (navigator.share) {
                navigator.share({ title: t('smShareTitle', 'Which Bible character are you most like?'), text: shareText, url: SITE + '/soul-match' })
                    .catch(function () {});
                return;
            }
            copyLink();
        }, 'image/png');
    }

    function copyLink() {
        var url = SITE + '/soul-match';
        var done = function () { toast(t('smCopied', 'Link copied. Paste it anywhere.')); };
        var fail = function () { toast(t('smCopyFail', 'The link could not be copied. Please copy it from the address bar.')); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(done).catch(fail);
        } else {
            try {
                var ta = document.createElement('textarea');
                ta.value = url;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                done();
            } catch (e) { fail(); }
        }
    }

    /* ------------------------------------------------------------------ boot */

    function boot() {
        if (!byId('smQuiz')) return;
        renderQuestion();

        // ?p=peter opens that character's card directly (a link someone can pass on)
        var wanted = null;
        try { wanted = new URLSearchParams(window.location.search).get('p'); } catch (e) { wanted = null; }
        if (wanted && data.people[wanted]) {
            state.answers = [];
            showResult(wanted);
            return;
        }

        byId('smBack').addEventListener('click', goBack);
        byId('smAgain').addEventListener('click', restart);
        byId('smSave').addEventListener('click', saveCard);
        byId('smShareCard').addEventListener('click', shareCard);
        byId('smCopy').addEventListener('click', copyLink);

        document.addEventListener('keydown', function (e) {
            if (byId('smQuiz').hidden) return;
            var n = parseInt(e.key, 10);
            if (n >= 1 && n <= 4) {
                var btn = byId('smOptions').children[n - 1];
                if (btn) btn.click();
            }
        });

        // language change: keep the answers, redraw whichever screen is showing
        document.addEventListener('bdb:langchange', function () {
            if (state.result && !byId('smResult').hidden) {
                renderResultText();
                drawCard(state.resultId);
            } else {
                renderQuestion();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
