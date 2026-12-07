/* dailybible.uk — "Which disciple are you?" test (step 3)
   Six gentle questions, one of six disciples as the result, and a 1080x1350 result
   card that can be saved or shared. No dependencies. Classic script, like the rest
   of the site's page scripts. */
(function () {
    'use strict';

    var SITE = 'https://dailybible.uk/disciple-test';
    var CARD_W = 1080;
    var CARD_H = 1350;

    var SERIF = '"EB Garamond","Noto Serif KR","Nanum Myeongjo",Georgia,serif';
    var SANS = 'Inter,"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",Arial,sans-serif';
    var EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

    var TYPE_ORDER = ['peter', 'john', 'paul', 'andrew', 'thomas', 'mary'];

    /* ---------- the six disciples ---------- */

    var DISCIPLES = {
        peter: {
            id: 'peter',
            emoji: '🔑',
            name: { en: 'Peter', ko: '베드로' },
            tagline: {
                en: 'The one who steps out of the boat',
                ko: '배에서 먼저 내리는 사람'
            },
            traits: {
                en: ['Bold', 'Warm-hearted', 'Quick to return'],
                ko: ['담대함', '뜨거운 마음', '다시 일어서는 힘']
            },
            desc: {
                en: 'You feel things quickly and act on them. You would rather try and stumble than watch safely from the shore, and when you get it wrong you come back and say so. People follow you because your love is not careful or hidden. That same heart, held by Jesus, becomes a rock other people can stand on — just as it did for Peter.',
                ko: '당신은 마음이 뜨겁고 몸이 먼저 움직이는 사람이에요. 물가에 서서 지켜보기보다 배에서 내려 걸어 보는 쪽을 택하지요. 넘어져도 숨지 않고 돌아와 말할 줄 압니다. 그래서 사람들이 당신을 따라와요. 그 뜨거운 마음이 예수님 손에 붙들리면, 베드로처럼 다른 사람이 기대어 설 수 있는 반석이 됩니다.'
            },
            verse: {
                en: 'Simon Peter answered, “You are the Christ, the Son of the living God.”',
                ko: '시몬 베드로가 대답하여 이르되 주는 그리스도시요 살아 계신 하나님의 아들이시니이다',
                ref: 'Matthew 16:16',
                refKo: '마태복음 16:16'
            }
        },
        john: {
            id: 'john',
            emoji: '🕊️',
            name: { en: 'John', ko: '요한' },
            tagline: {
                en: 'The one who stayed close',
                ko: '가까이 남아 있는 사람'
            },
            traits: {
                en: ['Gentle', 'Deep', 'Faithful'],
                ko: ['온유함', '깊은 마음', '한결같음']
            },
            desc: {
                en: 'You listen more than you speak, and you notice the person in the corner. You are in no hurry to impress anyone; you would rather be near the people you love and stay there. John leaned close enough to hear the heartbeat of Jesus, and that closeness shaped everything he wrote. Your quiet presence does the same for the people around you: it makes it easier for them to believe they are loved.',
                ko: '당신은 말하기보다 듣는 사람이에요. 사람들 틈에서 조용히 있는 한 사람을 먼저 알아보지요. 눈에 띄는 것보다 사랑하는 사람 곁에 오래 머무는 쪽을 택합니다. 요한은 예수님 가까이에 기대어 그분의 마음을 들었고, 그 가까움에서 요한복음이 나왔어요. 당신의 조용한 곁은 사람들로 하여금 “나는 사랑받고 있구나” 하고 느끼게 합니다.'
            },
            verse: {
                en: 'We love him, because he first loved us.',
                ko: '우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라',
                ref: '1 John 4:19',
                refKo: '요한일서 4:19'
            }
        },
        paul: {
            id: 'paul',
            emoji: '✉️',
            name: { en: 'Paul', ko: '바울' },
            tagline: {
                en: 'The one who cannot stop telling it',
                ko: '전하지 않고는 못 배기는 사람'
            },
            traits: {
                en: ['Thoughtful', 'Persistent', 'Clear'],
                ko: ['깊은 생각', '끈기', '분명함']
            },
            desc: {
                en: 'You want to understand what you believe, and then you want to explain it to someone. Once a thing is true, you do not let go of it easily — not when it is inconvenient, and not when it costs you. Paul spent his life travelling, writing and starting again so that people who had never heard the name of Jesus could hear it. Your mind and your staying power are a gift to the church; use them to make the gospel plain.',
                ko: '당신은 믿는 것을 이해하고 싶어 하고, 이해한 것은 누군가에게 설명하고 싶어 해요. 옳다고 여긴 것은 쉽게 놓지 않습니다. 불편해도, 손해가 되어도 끝까지 붙들지요. 바울은 평생을 다니고 쓰고 다시 시작하며, 예수님의 이름을 한 번도 듣지 못한 사람들에게 그 이름을 전했어요. 당신의 생각하는 힘과 견디는 힘은 교회에 주신 선물입니다. 그 힘으로 복음을 더 또렷하게 전해 보세요.'
            },
            verse: {
                en: 'For to me to live is Christ, and to die is gain.',
                ko: '내게 사는 것이 그리스도니 죽는 것도 유익함이라',
                ref: 'Philippians 1:21',
                refKo: '빌립보서 1:21'
            }
        },
        andrew: {
            id: 'andrew',
            emoji: '🤝',
            name: { en: 'Andrew', ko: '안드레' },
            tagline: {
                en: 'The one who brings people to Jesus',
                ko: '사람을 예수님께 데려오는 사람'
            },
            traits: {
                en: ['Welcoming', 'Humble', 'Steady'],
                ko: ['환대', '겸손', '꾸준함']
            },
            desc: {
                en: 'You are the friend who introduces people to each other, the one who says “come and see”. You do not need to be the one in front; you are glad when someone else’s story begins because of a small kindness of yours. Andrew brought his brother Simon to Jesus, and a boy with five loaves to the same Lord. Heaven holds a long list of people who met Jesus because someone like you made the introduction.',
                ko: '당신은 사람과 사람을 이어 주는 친구예요. “와서 보세요” 하고 먼저 손을 내미는 사람이지요. 앞에 서야 만족하는 사람이 아니라, 당신의 작은 친절로 누군가의 이야기가 시작되는 것을 기뻐해요. 안드레는 형 시몬을 예수님께 데려갔고, 보리떡 다섯 개를 가진 아이도 주님께 데려갔습니다. 누군가의 소개로 예수님을 만난 사람들 가운데, 당신 덕분에 그 자리에 선 사람이 분명히 있을 거예요.'
            },
            verse: {
                en: 'He first found his own brother, Simon, and said to him, “We have found the Messiah!” (which is, being interpreted, the Christ).',
                ko: '그가 먼저 자기의 형제 시몬을 찾아 말하되 우리가 메시야를 만났다 하고',
                ref: 'John 1:41',
                refKo: '요한복음 1:41'
            }
        },
        thomas: {
            id: 'thomas',
            emoji: '🔍',
            name: { en: 'Thomas', ko: '도마' },
            tagline: {
                en: 'The one who asks the honest question',
                ko: '정직하게 묻는 사람'
            },
            traits: {
                en: ['Honest', 'Thoughtful', 'Loyal'],
                ko: ['솔직함', '신중함', '의리']
            },
            desc: {
                en: 'You would rather ask than pretend. Doubt does not scare you off — it makes you look closer, and you respect people enough not to hand them an easy answer. Thomas said out loud what the others were thinking, and Jesus did not turn away from him. He showed him his hands. Your honest questions are not the opposite of faith; they are often the road faith takes to become real.',
                ko: '당신은 아는 척하기보다 솔직하게 묻는 사람이에요. 의심이 당신을 밀어내기보다 더 가까이 들여다보게 합니다. 쉽게 답을 주지 않는 것은 사람을 존중하는 방식이기도 하지요. 도마는 다른 제자들이 감히 말하지 못한 것을 그대로 말했고, 예수님은 그를 외면하지 않으셨어요. 손을 보여 주셨습니다. 당신의 정직한 질문은 믿음의 반대가 아니라, 믿음이 진짜가 되어 가는 길입니다.'
            },
            verse: {
                en: 'Then he said to Thomas, “Reach here your finger, and see my hands. Reach here your hand, and put it into my side. Don’t be unbelieving, but believing.”',
                ko: '그 후에 도마에게 이르시되 네 손가락을 내밀어 내 손을 보고 네 손을 내밀어 내 옆구리에 넣어 보라 그리하여 믿음 없는 자가 되지 말고 믿는 자가 되라',
                ref: 'John 20:27',
                refKo: '요한복음 20:27'
            }
        },
        mary: {
            id: 'mary',
            emoji: '🌅',
            name: { en: 'Mary Magdalene', ko: '막달라 마리아' },
            tagline: {
                en: 'The one who stayed when everyone else left',
                ko: '모두 돌아간 뒤에도 남아 있는 사람'
            },
            traits: {
                en: ['Devoted', 'Attentive', 'Brave'],
                ko: ['헌신', '세심함', '용기']
            },
            desc: {
                en: 'You show up. When everyone else has gone home, you are still there, still watching, still hoping. You love people in the ordinary ways that cost something: the early morning, the long walk, the staying. Mary Magdalene stayed at the cross when the crowd had fled, and she was the first to see the risen Lord in the garden. Your faithful love is not small in God’s eyes — it is where resurrection mornings are first noticed.',
                ko: '당신은 끝까지 자리를 지키는 사람이에요. 모두 돌아간 뒤에도 아직 그 자리에 남아 있고, 조용히 지켜보고 기다립니다. 이른 아침, 먼 길, 하루 더 머무는 일처럼 값을 치르는 사랑을 해요. 막달라 마리아는 무리가 다 흩어진 뒤에도 십자가 곁을 떠나지 않았고, 동산에서 부활하신 주님을 가장 먼저 보았습니다. 당신의 한결같은 사랑은 하나님 보시기에 결코 작지 않아요. 부활의 아침을 가장 먼저 알아차리는 자리가 바로 거기에 있습니다.'
            },
            verse: {
                en: 'Jesus said to her, “Mary!” She turned and said to him, “Rabboni!” which is to say, “Teacher!”',
                ko: '예수께서 마리아야 하시거늘 마리아가 돌이켜 히브리 말로 랍오니 하니 (이는 선생님이라는 말이라)',
                ref: 'John 20:16',
                refKo: '요한복음 20:16'
            }
        }
    };

    /* ---------- the six questions ---------- */
    /* points: one main disciple (3) and one nearby disciple (1) per option */

    var QUESTIONS = [
        {
            id: 'saturday',
            en: {
                q: 'A Saturday with nothing in the diary. What sounds best?',
                options: [
                    'Call a friend and head somewhere we have never been.',
                    'A quiet corner, a good book, and a long cup of tea.',
                    'Finally finish the thing I keep putting off.',
                    'Check in on someone who has gone quiet lately.'
                ]
            },
            ko: {
                q: '아무 일정 없는 토요일, 가장 끌리는 것은?',
                options: [
                    '친구에게 전화해 처음 가는 곳으로 떠난다.',
                    '조용한 자리에서 책 한 권, 천천히 마시는 차 한 잔.',
                    '자꾸 미룬 일 하나를 오늘 끝낸다.',
                    '요즘 조용한 사람에게 먼저 안부를 묻는다.'
                ]
            },
            points: [
                { peter: 3, andrew: 1 },
                { john: 3, mary: 1 },
                { paul: 3, thomas: 1 },
                { andrew: 3, john: 1 }
            ]
        },
        {
            id: 'prayer',
            en: {
                q: 'When you pray, what usually comes out first?',
                options: [
                    'Thank you — for today, for this much.',
                    'Please help me do this well.',
                    'I don’t understand this, but I’m still here.',
                    'Show me who needs someone today.'
                ]
            },
            ko: {
                q: '기도를 시작할 때 가장 먼저 나오는 말은?',
                options: [
                    '오늘까지 지켜 주셔서 감사합니다.',
                    '이 일을 잘 감당하게 도와주세요.',
                    '이해는 안 되지만, 그래도 여기 있습니다.',
                    '오늘 누구를 만나게 해 주실래요.'
                ]
            },
            points: [
                { mary: 3, john: 1 },
                { paul: 3, peter: 1 },
                { thomas: 3, mary: 1 },
                { andrew: 3, peter: 1 }
            ]
        },
        {
            id: 'friend',
            en: {
                q: 'A friend tells you they are struggling. Your first move?',
                options: [
                    'Ask what the next practical step could be.',
                    'Put the kettle on and let them talk.',
                    'Say, “Can we pray about this right now?”',
                    'Stay close and say nothing until they are ready.'
                ]
            },
            ko: {
                q: '친구가 힘들다고 털어놓을 때, 당신이 먼저 하는 것은?',
                options: [
                    '다음에 할 수 있는 일이 뭔지 같이 정리한다.',
                    '먼저 따뜻한 차 한 잔을 내어 오고 이야기를 다 듣는다.',
                    '“지금 같이 기도할 수 있을까?” 하고 묻는다.',
                    '말없이 곁에 앉아 준비될 때까지 기다린다.'
                ]
            },
            points: [
                { paul: 3, thomas: 1 },
                { john: 3, mary: 1 },
                { peter: 3, andrew: 1 },
                { mary: 3, john: 1 }
            ]
        },
        {
            id: 'sunday',
            en: {
                q: 'Which Sunday job would give you the most joy?',
                options: [
                    'Spotting a first-time visitor and walking them through the door.',
                    'Digging into a passage until it opens, then teaching it.',
                    'Standing up front, leading the room in praise or prayer.',
                    'Sitting with one quiet child or elder who needs company.'
                ]
            },
            ko: {
                q: '주일에 가장 보람 있는 일은?',
                options: [
                    '처음 온 사람을 알아보고 문 앞에서부터 안내한다.',
                    '말씀 한 구절을 파고들어 풀어서 전한다.',
                    '앞에 서서 다 같이 찬양하거나 기도한다.',
                    '말없이 앉아 있을 한 사람 옆에 함께 앉아 준다.'
                ]
            },
            points: [
                { andrew: 3, peter: 1 },
                { paul: 3, thomas: 1 },
                { peter: 3, mary: 1 },
                { mary: 3, john: 1 }
            ]
        },
        {
            id: 'dry',
            en: {
                q: 'Your faith has felt flat for a few weeks. What do you actually do?',
                options: [
                    'Keep turning up — serving, praying, waiting for the season to change.',
                    'Say the hard question out loud and go looking for a real answer.',
                    'Ask someone a little further along to pray with me.',
                    'Go back to the words that first made my heart burn.'
                ]
            },
            ko: {
                q: '믿음이 며칠, 몇 주 메말라 있을 때 당신은?',
                options: [
                    '그래도 계속 나간다. 섬기고 기도하며 이 계절이 지나가기를 기다린다.',
                    '힘든 질문을 그대로 말하고, 진짜 답을 찾아 나선다.',
                    '나보다 앞서 걸은 사람에게 같이 기도해 달라고 한다.',
                    '처음 마음을 뜨겁게 했던 말씀으로 돌아가 오래 읽는다.'
                ]
            },
            points: [
                { mary: 3, andrew: 1 },
                { thomas: 3, paul: 1 },
                { andrew: 3, peter: 1 },
                { john: 3, paul: 1 }
            ]
        },
        {
            id: 'hear',
            en: {
                q: 'Which sentence would you most want to hear from Jesus?',
                options: [
                    '“Come, follow me.”',
                    '“You are my friend.”',
                    '“Well done. Now go and tell someone.”',
                    '“Peace be with you. Look — it’s really me.”'
                ]
            },
            ko: {
                q: '예수님께 가장 듣고 싶은 말씀은?',
                options: [
                    '“나를 따라오라.”',
                    '“너는 내 친구다.”',
                    '“잘 했다. 이제 가서 전하라.”',
                    '“평안하냐. 보라, 정말 나다.”'
                ]
            },
            points: [
                { peter: 3, andrew: 1 },
                { john: 3, mary: 1 },
                { paul: 3, peter: 1 },
                { thomas: 3, mary: 1 }
            ]
        }
    ];

    /* ---------- helpers ---------- */

    function lang() {
        try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
    }

    function dict(l) {
        return (window.BDB_I18N && window.BDB_I18N[l || lang()]) || {};
    }

    function t(key, fallback) {
        var d = dict();
        return d[key] || fallback || key;
    }

    function fill(template, values) {
        var out = String(template || '');
        Object.keys(values || {}).forEach(function (k) {
            out = out.replace(new RegExp('\\{' + k + '\\}', 'g'), values[k]);
        });
        return out;
    }

    function $(id) { return document.getElementById(id); }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }

    function textOf(person, field, l) {
        return person[field] ? (person[field][l || lang()] || person[field].en) : '';
    }

    function isoToday() {
        var d = new Date();
        var pad = function (n) { return String(n).padStart(2, '0'); };
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    var state = { index: 0, answers: [], result: null, finished: false, locked: false };
    var cardCache = { key: '', blob: null, canvas: null };
    var toastTimer = null;
    var advanceTimer = null;

    /* ---------- quiz ---------- */

    function progressPercent() {
        return Math.round((state.answers.length / QUESTIONS.length) * 100);
    }

    function paintProgress() {
        var fillBar = $('disciple-progress-fill');
        var step = $('disciple-step');
        var percent = $('disciple-percent');
        var track = $('disciple-progress-track');
        var answered = state.answers.length;
        var pct = progressPercent();

        if (fillBar) fillBar.style.width = pct + '%';
        if (percent) percent.textContent = pct + '%';
        if (step) {
            step.textContent = fill(t('discipleQuestionOf', 'Question {n} of {total}'), {
                n: Math.min(state.index + 1, QUESTIONS.length),
                total: QUESTIONS.length
            });
        }
        if (track) {
            track.setAttribute('aria-valuenow', String(answered));
            track.setAttribute('aria-valuemax', String(QUESTIONS.length));
            track.setAttribute('aria-label', t('discipleProgressLabel', 'Test progress'));
        }
    }

    function renderQuestion() {
        var quiz = $('disciple-quiz');
        var result = $('disciple-result');
        if (!quiz) return;
        if (result) result.hidden = true;
        quiz.hidden = false;

        var q = QUESTIONS[state.index];
        if (!q) return;
        var text = q[lang()] || q.en;

        var question = $('disciple-question');
        if (question) {
            question.textContent = text.q;
            question.setAttribute('tabindex', '-1');
        }

        var options = $('disciple-options');
        if (options) {
            options.innerHTML = '';
            text.options.forEach(function (label, idx) {
                var btn = el('button', 'disciple-option');
                btn.type = 'button';
                var key = el('span', 'opt-key', String(idx + 1));
                btn.appendChild(key);
                btn.appendChild(el('span', 'option-text', label));
                btn.addEventListener('click', function () { choose(idx, btn); });
                options.appendChild(btn);
            });
        }

        var back = $('disciple-back');
        if (back) {
            back.hidden = state.index === 0;
            back.textContent = t('discipleBack', 'Previous question');
        }

        state.locked = false;
        paintProgress();
    }

    function choose(idx, btn) {
        if (state.locked) return;
        state.locked = true;

        state.answers[state.index] = idx;
        if (btn) btn.classList.add('is-chosen');

        var options = $('disciple-options');
        if (options) {
            Array.prototype.forEach.call(options.children, function (child) {
                child.disabled = true;
            });
        }

        paintProgress();

        clearTimeout(advanceTimer);
        advanceTimer = setTimeout(function () {
            if (state.index < QUESTIONS.length - 1) {
                state.index += 1;
                renderQuestion();
                var heading = $('disciple-question');
                if (heading && heading.focus) {
                    try { heading.focus({ preventScroll: true }); } catch (e) { heading.focus(); }
                }
            } else {
                finish();
            }
        }, 260);
    }

    function goBack() {
        clearTimeout(advanceTimer);
        if (state.index === 0) return;
        state.index -= 1;
        state.answers = state.answers.slice(0, state.index);
        renderQuestion();
    }

    function finish() {
        state.finished = true;
        state.result = scoreResult();
        renderResult();
        var result = $('disciple-result');
        if (result) {
            result.hidden = false;
            result.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        var quiz = $('disciple-quiz');
        if (quiz) quiz.hidden = true;

        // Warm the card so a share tap opens the share sheet straight away.
        setTimeout(function () {
            if (state.result) ensureCard(state.result, lang()).catch(function () {});
        }, 250);
    }

    function scoreResult() {
        var scores = {};
        TYPE_ORDER.forEach(function (id) { scores[id] = 0; });

        QUESTIONS.forEach(function (q, i) {
            var pts = q.points[state.answers[i]] || {};
            Object.keys(pts).forEach(function (id) {
                scores[id] = (scores[id] || 0) + pts[id];
            });
        });

        var best = -1;
        TYPE_ORDER.forEach(function (id) {
            if (scores[id] > best) best = scores[id];
        });

        var tied = TYPE_ORDER.filter(function (id) { return scores[id] === best; });
        if (tied.length === 1) return DISCIPLES[tied[0]];

        // Tie: the answer given last says the most about what is on the person's mind.
        var lastPts = QUESTIONS[QUESTIONS.length - 1].points[state.answers[QUESTIONS.length - 1]] || {};
        tied.sort(function (a, b) {
            return (lastPts[b] || 0) - (lastPts[a] || 0) || TYPE_ORDER.indexOf(a) - TYPE_ORDER.indexOf(b);
        });
        return DISCIPLES[tied[0]];
    }

    function renderResult() {
        var person = state.result;
        if (!person) return;
        var l = lang();

        var quiz = $('disciple-quiz');
        var result = $('disciple-result');
        if (quiz) quiz.hidden = true;
        if (result) result.hidden = false;

        var emoji = $('disciple-emoji');
        if (emoji) emoji.textContent = person.emoji;

        var name = $('disciple-name');
        if (name) {
            name.textContent = textOf(person, 'name', l);
            name.setAttribute('tabindex', '-1');
        }

        var tagline = $('disciple-tagline');
        if (tagline) tagline.textContent = textOf(person, 'tagline', l);

        var traits = $('disciple-traits');
        if (traits) {
            traits.innerHTML = '';
            (person.traits[l] || person.traits.en).forEach(function (trait) {
                traits.appendChild(el('span', 'trait', trait));
            });
        }

        var desc = $('disciple-desc');
        if (desc) desc.textContent = person.desc[l] || person.desc.en;

        var verseText = $('disciple-verse-text');
        if (verseText) verseText.textContent = person.verse[l] || person.verse.en;

        var verseRef = $('disciple-verse-ref');
        if (verseRef) verseRef.textContent = l === 'ko' ? person.verse.refKo : person.verse.ref;

        var saveBtn = $('disciple-save');
        if (saveBtn) saveBtn.textContent = t('discipleSaveCard', 'Save Result Card');
        var shareBtn = $('disciple-share');
        if (shareBtn) shareBtn.textContent = t('discipleShare', 'Share');
        var retake = $('disciple-retake');
        if (retake) retake.textContent = t('discipleRetake', 'Take the test again');

        cardCache = { key: '', blob: null, canvas: null };
    }

    function reset() {
        clearTimeout(advanceTimer);
        state = { index: 0, answers: [], result: null, finished: false, locked: false };
        cardCache = { key: '', blob: null, canvas: null };
        renderQuestion();
        var quiz = $('disciple-quiz');
        if (quiz && quiz.scrollIntoView) quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ---------- result card ---------- */

    function setSpacing(ctx, px) {
        try { ctx.letterSpacing = px + 'px'; } catch (e) { /* older browsers */ }
    }

    function wrapLines(ctx, text, maxWidth) {
        var words = String(text).replace(/\s+/g, ' ').trim().split(' ');
        var lines = [];
        var line = '';

        for (var i = 0; i < words.length; i++) {
            var word = words[i];
            var test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width <= maxWidth) {
                line = test;
                continue;
            }
            if (line) lines.push(line);

            // A single word wider than the line (long Korean word, long URL): break it by character.
            if (ctx.measureText(word).width > maxWidth) {
                var piece = '';
                for (var j = 0; j < word.length; j += 1) {
                    if (ctx.measureText(piece + word[j]).width > maxWidth && piece) {
                        lines.push(piece);
                        piece = word[j];
                    } else {
                        piece += word[j];
                    }
                }
                line = piece;
            } else {
                line = word;
            }
        }
        if (line) lines.push(line);
        return lines;
    }

    function drawPills(ctx, labels, centerX, topY) {
        ctx.font = '600 24px ' + SANS;
        var gap = 16;
        var padX = 26;
        var height = 52;
        var widths = labels.map(function (label) { return ctx.measureText(label).width + padX * 2; });
        var total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * (labels.length - 1);
        var x = centerX - total / 2;

        labels.forEach(function (label, idx) {
            var w = widths[idx];
            var r = height / 2;
            ctx.beginPath();
            ctx.moveTo(x + r, topY);
            ctx.lineTo(x + w - r, topY);
            ctx.arc(x + w - r, topY + r, r, -Math.PI / 2, Math.PI / 2);
            ctx.lineTo(x + r, topY + height);
            ctx.arc(x + r, topY + r, r, Math.PI / 2, -Math.PI / 2);
            ctx.closePath();
            ctx.fillStyle = 'rgba(201,169,110,0.14)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(201,169,110,0.45)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = 'rgba(247,242,232,0.92)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, x + w / 2, topY + height / 2 + 1);
            x += w + gap;
        });
        ctx.textBaseline = 'alphabetic';
    }

    function fitQuote(ctx, text, maxWidth, maxHeight, sizes) {
        for (var i = 0; i < sizes.length; i += 1) {
            var size = sizes[i];
            ctx.font = '600 ' + size + 'px ' + SERIF;
            var lines = wrapLines(ctx, text, maxWidth);
            if (lines.length * size * 1.4 <= maxHeight) return { size: size, lines: lines };
        }
        var last = sizes[sizes.length - 1];
        ctx.font = '600 ' + last + 'px ' + SERIF;
        var cut = wrapLines(ctx, text, maxWidth);
        var keep = Math.max(1, Math.floor(maxHeight / (last * 1.4)));
        if (cut.length > keep) {
            cut = cut.slice(0, keep);
            cut[keep - 1] = cut[keep - 1].replace(/[,;:.\u2014-]$/, '') + '\u2026';
        }
        return { size: last, lines: cut };
    }

    function drawCard(canvas, person, l) {
        canvas.width = CARD_W;
        canvas.height = CARD_H;
        var ctx = canvas.getContext('2d');

        var bg = ctx.createLinearGradient(0, 0, 0, CARD_H);
        bg.addColorStop(0, '#182A42');
        bg.addColorStop(0.55, '#111F33');
        bg.addColorStop(1, '#0A1421');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, CARD_W, CARD_H);

        var glow = ctx.createRadialGradient(CARD_W * 0.5, 350, 40, CARD_W * 0.5, 350, CARD_W * 0.85);
        glow.addColorStop(0, 'rgba(214,178,124,0.24)');
        glow.addColorStop(0.55, 'rgba(214,178,124,0.07)');
        glow.addColorStop(1, 'rgba(214,178,124,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, CARD_W, CARD_H);

        for (var i = 0; i < 1100; i++) {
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
        ctx.font = '600 22px ' + SANS;
        setSpacing(ctx, 6);
        ctx.fillText('BRITISH DAILY BIBLE', CARD_W / 2, 122);
        setSpacing(ctx, 0);

        ctx.fillStyle = '#C9A96E';
        ctx.font = '600 34px ' + SERIF;
        ctx.fillText(dict(l).discipleCardLabel || 'WHICH DISCIPLE ARE YOU?', CARD_W / 2, 184);

        ctx.strokeStyle = 'rgba(201,169,110,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(CARD_W / 2 - 96, 224);
        ctx.lineTo(CARD_W / 2 - 16, 224);
        ctx.moveTo(CARD_W / 2 + 16, 224);
        ctx.lineTo(CARD_W / 2 + 96, 224);
        ctx.stroke();
        ctx.fillStyle = 'rgba(201,169,110,0.75)';
        ctx.save();
        ctx.translate(CARD_W / 2, 224);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-4, -4, 8, 8);
        ctx.restore();

        // Emoji inside a soft gold ring.
        ctx.beginPath();
        ctx.arc(CARD_W / 2, 346, 98, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(201,169,110,0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(201,169,110,0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.font = '104px ' + EMOJI;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F3E6CE';
        ctx.fillText(person.emoji, CARD_W / 2, 352);
        ctx.textBaseline = 'alphabetic';

        ctx.fillStyle = 'rgba(201,169,110,0.95)';
        ctx.font = '600 23px ' + SANS;
        setSpacing(ctx, 5);
        ctx.fillText((dict(l).discipleYouAre || 'You are').toUpperCase(), CARD_W / 2, 496);
        setSpacing(ctx, 0);

        ctx.fillStyle = '#F7F2E8';
        var nameSize = l === 'ko' ? 84 : 92;
        ctx.font = '600 ' + nameSize + 'px ' + SERIF;
        ctx.fillText(textOf(person, 'name', l), CARD_W / 2, 586);

        ctx.fillStyle = 'rgba(201,169,110,0.95)';
        ctx.font = (l === 'ko' ? '600 31px ' : 'italic 600 31px ') + SERIF;
        var tagLines = wrapLines(ctx, textOf(person, 'tagline', l), 840).slice(0, 2);
        var ty = 646;
        tagLines.forEach(function (line) {
            ctx.fillText(line, CARD_W / 2, ty);
            ty += 40;
        });

        ctx.strokeStyle = 'rgba(201,169,110,0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(CARD_W / 2 - 120, 736);
        ctx.lineTo(CARD_W / 2 + 120, 736);
        ctx.stroke();

        drawPills(ctx, person.traits[l] || person.traits.en, CARD_W / 2, 762);

        // Verse
        ctx.fillStyle = 'rgba(201,169,110,0.8)';
        ctx.font = '600 20px ' + SANS;
        setSpacing(ctx, 4);
        ctx.fillText((dict(l).discipleVerseLabel || 'A verse for you').toUpperCase(), CARD_W / 2, 862);
        setSpacing(ctx, 0);

        ctx.fillStyle = '#F7F2E8';
        var verse = person.verse[l] || person.verse.en;
        var fit = fitQuote(ctx, verse, 840, 176, [31, 28, 26, 24]);
        ctx.font = '600 ' + fit.size + 'px ' + SERIF;
        var lineH = fit.size * 1.4;
        var vy = 906 + Math.max(0, (176 - fit.lines.length * lineH) / 2);
        fit.lines.forEach(function (line) {
            ctx.fillText(line, CARD_W / 2, vy);
            vy += lineH;
        });

        ctx.fillStyle = 'rgba(201,169,110,0.95)';
        ctx.font = '600 22px ' + SANS;
        setSpacing(ctx, 3);
        ctx.fillText(l === 'ko' ? person.verse.refKo : person.verse.ref, CARD_W / 2, 1102);
        setSpacing(ctx, 0);

        ctx.strokeStyle = 'rgba(201,169,110,0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(CARD_W / 2 - 120, 1138);
        ctx.lineTo(CARD_W / 2 + 120, 1138);
        ctx.stroke();

        ctx.fillStyle = 'rgba(201,169,110,0.95)';
        ctx.font = '600 26px ' + SANS;
        setSpacing(ctx, 3);
        ctx.fillText('dailybible.uk/disciple-test', CARD_W / 2, 1184);
        setSpacing(ctx, 0);

        ctx.fillStyle = 'rgba(247,242,232,0.45)';
        ctx.font = '400 19px ' + SANS;
        ctx.fillText(dict(l).discipleCardCta || '30-second test \u00b7 dailybible.uk/disciple-test', CARD_W / 2, 1224);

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

    function makeCard(person, l) {
        return fontsReady().then(function () {
            return new Promise(function (resolve) {
                var canvas = document.createElement('canvas');
                drawCard(canvas, person, l);
                if (canvas.toBlob) {
                    canvas.toBlob(function (blob) { resolve({ blob: blob, canvas: canvas }); }, 'image/png');
                } else {
                    resolve({ blob: null, canvas: canvas });
                }
            });
        });
    }

    function ensureCard(person, l, force) {
        var key = person.id + '|' + l;
        if (!force && cardCache.key === key && (cardCache.blob || cardCache.canvas)) {
            return Promise.resolve(cardCache);
        }
        return makeCard(person, l).then(function (made) {
            cardCache = { key: key, blob: made.blob, canvas: made.canvas };
            return cardCache;
        });
    }

    /* ---------- save / share ---------- */

    function toast(message) {
        var box = $('disciple-toast');
        if (!box) return;
        box.textContent = message;
        box.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { box.classList.remove('show'); }, 2600);
    }

    function triggerDownload(href, name) {
        var a = document.createElement('a');
        a.href = href;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    function saveCard() {
        var person = state.result;
        if (!person) return;
        var btn = $('disciple-save');
        var original = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.textContent = t('disciplePreparing', 'Preparing…'); }

        var name = 'dailybible-disciple-' + person.id + '-' + isoToday() + '.png';

        return ensureCard(person, lang()).then(function (made) {
            if (made.blob && URL.createObjectURL) {
                var url = URL.createObjectURL(made.blob);
                triggerDownload(url, name);
                setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
            } else {
                triggerDownload(made.canvas.toDataURL('image/png'), name);
            }
            toast(t('discipleSaved', 'Result card saved as an image.'));
        }).catch(function (err) {
            console.error('Result card save failed:', err);
            toast(t('toastError', 'Something went wrong. Please try again.'));
        }).then(function () {
            if (btn) { btn.disabled = false; btn.textContent = original; }
        });
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
        }
        return Promise.resolve(legacyCopy(text));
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

    function shareResult() {
        var person = state.result;
        if (!person) return;
        var l = lang();
        var name = textOf(person, 'name', l);
        var text = fill(t('discipleShareText', "I'm {name} — which disciple are you? Take the 30-second test: {url}"), {
            name: name,
            url: SITE
        });
        var title = name + ' · British Daily Bible';

        var copyFallback = function () {
            return copyText(text).then(function (ok) {
                toast(ok ? t('discipleCopied', 'Copied!') : t('toastError', 'Something went wrong. Please try again.'));
            });
        };

        var shareText = function () {
            if (navigator.share) {
                return navigator.share({ title: title, text: text }).catch(function (err) {
                    if (err && err.name === 'AbortError') return;
                    console.warn('Share failed, copying instead:', err);
                    return copyFallback();
                });
            }
            return copyFallback();
        };

        return ensureCard(person, l).then(function (made) {
            if (made.blob && navigator.canShare && navigator.share) {
                var file = new File([made.blob], 'dailybible-disciple-' + person.id + '.png', { type: 'image/png' });
                if (navigator.canShare({ files: [file] })) {
                    return navigator.share({ files: [file], title: title, text: text }).catch(function (err) {
                        if (err && err.name === 'AbortError') return;
                        console.warn('File share failed, falling back to text:', err);
                        return shareText();
                    });
                }
            }
            return shareText();
        }).catch(function (err) {
            console.warn('Card preparation failed:', err);
            return shareText();
        });
    }

    /* ---------- init ---------- */

    function renderAll() {
        if (state.finished && state.result) renderResult();
        else renderQuestion();
    }

    function init() {
        if (!$('disciple-quiz')) return;

        renderQuestion();

        var back = $('disciple-back');
        if (back) back.addEventListener('click', goBack);

        var saveBtn = $('disciple-save');
        if (saveBtn) saveBtn.addEventListener('click', function (e) { e.preventDefault(); saveCard(); });

        var shareBtn = $('disciple-share');
        if (shareBtn) shareBtn.addEventListener('click', function (e) { e.preventDefault(); shareResult(); });

        var retake = $('disciple-retake');
        if (retake) retake.addEventListener('click', function (e) { e.preventDefault(); reset(); });

        document.addEventListener('bdb:langchange', function () {
            renderAll();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.DiscipleTest = {
        questions: QUESTIONS,
        disciples: DISCIPLES,
        state: state,
        reset: reset
    };
})();
