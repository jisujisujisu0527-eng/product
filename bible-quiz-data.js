/* dailybible.uk — Bible quiz data (step 2: Bible Quiz for children and new believers)
   This file is the only place to add questions. /bible-quiz reads it on every visit,
   so a question added here is live on the next deploy.
   Shape of one question:
     { id, cat, ref, answer (0-based), en: { q, options[4], explain }, ko: { ... } }
   Scripture references follow the World English Bible (British Edition). */

window.BIBLE_QUIZ = {
  version: 1,

  categories: [
    { id: 'beginnings', emoji: '🌍', name: { en: 'Beginnings', ko: '태초 이야기' }, note: { en: 'Genesis 1–11', ko: '창세기 1–11장' } },
    { id: 'exodus', emoji: '🔥', name: { en: 'Moses & Exodus', ko: '모세와 출애굽' }, note: { en: 'Exodus', ko: '출애굽기' } },
    { id: 'kings', emoji: '👑', name: { en: 'Kings & Prophets', ko: '왕들과 선지자' }, note: { en: '1 Samuel – Daniel', ko: '사무엘상–다니엘' } },
    { id: 'jesus', emoji: '✨', name: { en: 'Jesus & the Gospels', ko: '예수님과 복음서' }, note: { en: 'Matthew – John · Romans', ko: '마태–요한복음 · 로마서' } },
    { id: 'miracles', emoji: '🌟', name: { en: 'Miracles', ko: '기적' }, note: { en: 'Old and New Testament', ko: '구약과 신약' } },
    { id: 'parables', emoji: '🌱', name: { en: 'Parables', ko: '비유' }, note: { en: "Stories Jesus told", ko: '예수님이 들려주신 이야기' } },
    { id: 'animals', emoji: '🐾', name: { en: 'Animals & Nature', ko: '동물과 자연' }, note: { en: 'Creatures in Scripture', ko: '성경 속 피조물' } }
  ],

  questions: [
    /* ---------- Beginnings ---------- */
    {
      id: 'genesis-light', cat: 'beginnings', ref: 'Genesis 1:3', answer: 0,
      en: {
        q: 'What did God make on the very first day?',
        options: ['Light', 'The sun, moon and stars', 'Dry land and plants', 'Fish and birds'],
        explain: "God said, 'Let there be light,' and there was light. The sun, moon and stars came later, on the fourth day (Genesis 1:14–19)."
      },
      ko: {
        q: '하나님은 첫째 날에 무엇을 만드셨을까요?',
        options: ['빛', '해와 달과 별', '땅과 식물', '물고기와 새'],
        explain: "하나님이 '빛이 있으라' 말씀하시자 빛이 생겼어요. 해와 달과 별은 넷째 날에 만드셨어요(창세기 1:14–19)."
      }
    },
    {
      id: 'genesis-eden', cat: 'beginnings', ref: 'Genesis 2:8', answer: 0,
      en: {
        q: 'Where did God put the man he had formed?',
        options: ['In a garden in Eden', 'In a boat on the Nile', 'In the city of Babel', 'On Mount Sinai'],
        explain: 'God planted a garden eastward in Eden and placed the man there to tend it (Genesis 2:8, 15).'
      },
      ko: {
        q: '하나님은 지으신 사람을 어디에 두셨을까요?',
        options: ['에덴의 동산에', '나일 강의 배 위에', '바벨 성에', '시내 산 위에'],
        explain: '하나님은 동쪽 에덴에 동산을 만드시고 그곳에 사람을 두어 돌보게 하셨어요(창세기 2:8, 15).'
      }
    },
    {
      id: 'genesis-cain', cat: 'beginnings', ref: 'Genesis 4:8', answer: 0,
      en: {
        q: 'Who killed his brother Abel?',
        options: ['Cain', 'Seth', 'Lamech', 'Enoch'],
        explain: 'Cain grew angry when God looked with favour on Abel’s offering, and he killed his brother in the field (Genesis 4:4–8).'
      },
      ko: {
        q: '아벨을 죽인 사람은 누구일까요?',
        options: ['가인', '셋', '라멕', '에녹'],
        explain: '가인은 하나님께서 아벨의 제사를 받으시자 화가 나서 들에서 동생을 죽였어요(창세기 4:4–8).'
      }
    },
    {
      id: 'genesis-rainbow', cat: 'beginnings', ref: 'Genesis 9:13', answer: 0,
      en: {
        q: 'What did God set in the cloud as a sign of his covenant with the earth?',
        options: ['A rainbow', 'A bright star', 'A pillar of cloud', 'A flaming sword'],
        explain: "After the flood God set his rainbow in the cloud: 'it will be a sign of a covenant between me and the earth' (Genesis 9:13)."
      },
      ko: {
        q: '하나님은 땅과 맺은 언약의 표로 무엇을 구름에 두셨을까요?',
        options: ['무지개', '밝은 별', '구름 기둥', '불칼'],
        explain: "홍수 뒤에 하나님은 무지개를 구름에 두시고 '나와 땅 사이에 언약의 표'라고 말씀하셨어요(창세기 9:13)."
      }
    },
    {
      id: 'genesis-babel', cat: 'beginnings', ref: 'Genesis 11:4', answer: 0,
      en: {
        q: 'What did the people begin to build on the plain of Shinar?',
        options: ['A tower reaching into heaven', 'A golden temple', 'A wall around the sea', 'A harbour for ships'],
        explain: "They said, 'Come, let us build ourselves a city and a tower whose top reaches into heaven,' so that they would not be scattered (Genesis 11:4)."
      },
      ko: {
        q: '사람들은 시날 평지에서 무엇을 짓기 시작했을까요?',
        options: ['하늘에 닿는 탑', '금으로 된 성전', '바다를 둘러싼 성벽', '배를 두는 항구'],
        explain: "사람들은 '성과 하늘에 닿는 탑을 쌓아 이름을 내자'고 했어요. 흩어지지 않으려는 마음이었지요(창세기 11:4)."
      }
    },
    {
      id: 'genesis-flood', cat: 'beginnings', ref: 'Genesis 7:12', answer: 0,
      en: {
        q: 'How many days and nights did the rain fall in the flood?',
        options: ['Forty', 'Seven', 'Twelve', 'One hundred'],
        explain: 'The rain fell on the earth forty days and forty nights (Genesis 7:12). Noah and his family were safe in the ark.'
      },
      ko: {
        q: '홍수 때 비는 며칠 밤낮으로 내렸을까요?',
        options: ['사십 일', '칠 일', '열두 일', '백 일'],
        explain: '비가 사십 일 밤낮으로 땅에 내렸어요. 노아와 그의 가족은 방주 안에서 안전했답니다(창세기 7:12).'
      }
    },

    /* ---------- Moses & Exodus ---------- */
    {
      id: 'exodus-basket', cat: 'exodus', ref: 'Exodus 2:3', answer: 0,
      en: {
        q: 'Where did Moses’ mother hide her baby?',
        options: ['In a basket among the reeds', 'In a cave in the hills', 'In a tent in Midian', 'In the palace store room'],
        explain: 'She put him in a basket of papyrus and laid it among the reeds by the bank of the Nile, where Pharaoh’s daughter found him (Exodus 2:3–6).'
      },
      ko: {
        q: '모세의 어머니는 아기를 어디에 숨겼을까요?',
        options: ['갈대 사이 바구니 안에', '산속 동굴에', '미디안의 장막에', '왕궁 창고에'],
        explain: '어머니는 갈대 상자에 아기를 담아 나일 강가 갈대 사이에 두었고, 바로의 딸이 그를 발견했어요(출애굽기 2:3–6).'
      }
    },
    {
      id: 'exodus-bush', cat: 'exodus', ref: 'Exodus 3:2', answer: 0,
      en: {
        q: 'How did God first speak to Moses?',
        options: ['From a bush that burned but was not consumed', 'In a dream at night', 'Through a loud trumpet', 'By an angel at a well'],
        explain: 'The angel of the LORD appeared in a flame of fire out of the middle of a bush, and the bush burned but was not consumed (Exodus 3:2).'
      },
      ko: {
        q: '하나님은 모세에게 처음 어떻게 말씀하셨을까요?',
        options: ['불붙었지만 타지 않는 떨기나무 가운데서', '밤에 꿈으로', '큰 나팔 소리로', '우물가의 천사를 통해'],
        explain: '여호와의 사자가 떨기나무 불꽃 가운데 나타났는데, 나무는 불에 타지 않고 있었어요(출애굽기 3:2).'
      }
    },
    {
      id: 'exodus-plague', cat: 'exodus', ref: 'Exodus 12:29', answer: 0,
      en: {
        q: 'Which was the last of the ten plagues on Egypt?',
        options: ['The death of the firstborn', 'Locusts', 'Hail', 'Darkness'],
        explain: 'At midnight the LORD struck all the firstborn in Egypt. That same night Israel was told to mark their doors with the blood of the lamb — the first Passover (Exodus 12:12–13, 29).'
      },
      ko: {
        q: '이집트에 내린 열 가지 재앙 중 마지막 재앙은 무엇이었을까요?',
        options: ['장자의 죽음', '메뚜기', '우박', '흑암'],
        explain: '자정에 여호와께서 이집트의 모든 장자를 치셨어요. 그 밤에 이스라엘은 어린 양의 피를 문에 바르라는 말씀을 받았습니다 — 첫 유월절이었어요(출애굽기 12:12–13, 29).'
      }
    },
    {
      id: 'exodus-sea', cat: 'exodus', ref: 'Exodus 14:21', answer: 0,
      en: {
        q: 'How did the Israelites get across the Red Sea?',
        options: ['God divided the water and they walked through on dry ground', 'They sailed across in boats', 'They waited for the tide to go out', 'They built a bridge of stones'],
        explain: 'Moses stretched out his hand, the LORD drove the sea back with a strong east wind, and the people of Israel walked through the middle of the sea on dry ground (Exodus 14:21–22).'
      },
      ko: {
        q: '이스라엘 백성은 어떻게 홍해를 건넜을까요?',
        options: ['하나님이 물을 갈라 마른 땅으로 걸어서', '배를 타고', '썰물이 빠지기를 기다려서', '돌다리를 놓아서'],
        explain: '모세가 손을 내미니 여호와께서 큰 동풍으로 바다를 물러가게 하셨고, 백성은 바다 가운데 마른 땅으로 걸어갔어요(출애굽기 14:21–22).'
      }
    },
    {
      id: 'exodus-manna', cat: 'exodus', ref: 'Exodus 16:15', answer: 0,
      en: {
        q: 'What did God rain down as bread in the wilderness?',
        options: ['Manna', 'Grain from Egypt', 'Figs and olives', 'Honey cakes'],
        explain: "The people called it manna, which sounds like 'What is it?' — bread from heaven, enough for each day (Exodus 16:15, 31)."
      },
      ko: {
        q: '하나님은 광야에서 무엇을 양식으로 내려 주셨을까요?',
        options: ['만나', '이집트에서 가져온 곡식', '무화과와 감람열매', '꿀과자'],
        explain: "'만나'는 '이게 무엇이냐'라는 뜻이에요. 하늘에서 내린 양식으로, 날마다 넉넉히 주셨어요(출애굽기 16:15, 31)."
      }
    },
    {
      id: 'exodus-ten', cat: 'exodus', ref: 'Exodus 20:1–17', answer: 0,
      en: {
        q: 'How many commandments did God give Moses on Mount Sinai?',
        options: ['Ten', 'Seven', 'Twelve', 'Forty'],
        explain: 'God spoke ten words — the Ten Commandments — and Moses wrote them on two stone tablets (Exodus 20:1–17; 31:18).'
      },
      ko: {
        q: '하나님은 시내 산에서 모세에게 계명을 몇 개 주셨을까요?',
        options: ['열 개', '일곱 개', '열두 개', '마흔 개'],
        explain: '하나님은 열 가지 말씀, 곧 십계명을 주시고 모세가 두 돌판에 기록했어요(출애굽기 20:1–17; 31:18).'
      }
    },

    /* ---------- Kings & Prophets ---------- */
    {
      id: 'kings-goliath', cat: 'kings', ref: '1 Samuel 17:49', answer: 0,
      en: {
        q: 'Who defeated the giant Goliath with a sling and a stone?',
        options: ['David', 'Saul', 'Jonathan', 'Samson'],
        explain: 'David ran quickly towards the army line, put his hand in his bag, took out a stone, and slung it — and the giant fell (1 Samuel 17:49).'
      },
      ko: {
        q: '거인 골리앗을 물매와 돌로 이긴 사람은 누구일까요?',
        options: ['다윗', '사울', '요나단', '삼손'],
        explain: '다윗은 물매에 돌을 넣어 던져 거인을 쓰러뜨렸어요. 승리는 사람의 힘이 아니라 여호와께 있다는 것을 보여 주었지요(사무엘상 17:49).'
      }
    },
    {
      id: 'kings-wisdom', cat: 'kings', ref: '1 Kings 3:9–12', answer: 0,
      en: {
        q: 'What did young King Solomon ask God for?',
        options: ['A wise and understanding heart', 'Great riches', 'A long life', 'Victory over his enemies'],
        explain: 'Solomon asked for an understanding heart to judge God’s people, and God was pleased — and gave him wisdom, and riches too (1 Kings 3:9–13).'
      },
      ko: {
        q: '젊은 솔로몬 왕은 하나님께 무엇을 구했을까요?',
        options: ['지혜롭고 분별하는 마음', '많은 재물', '긴 수명', '원수를 이기는 승리'],
        explain: '솔로몬은 백성을 잘 다스릴 분별하는 마음을 구했고, 하나님은 그를 기뻐하셔서 지혜뿐 아니라 재물과 영광도 주셨어요(열왕기상 3:9–13).'
      }
    },
    {
      id: 'kings-elijah', cat: 'kings', ref: '2 Kings 2:11', answer: 0,
      en: {
        q: 'Which prophet went up to heaven in a whirlwind?',
        options: ['Elijah', 'Elisha', 'Isaiah', 'Amos'],
        explain: 'As Elijah and Elisha walked together, a chariot of fire appeared and Elijah went up by a whirlwind into heaven (2 Kings 2:11).'
      },
      ko: {
        q: '어느 선지자가 회오리바람을 타고 하늘로 올라갔을까요?',
        options: ['엘리야', '엘리사', '이사야', '아모스'],
        explain: '엘리야와 엘리사가 걸어가고 있을 때 불 수레와 불말이 나타났고, 엘리야는 회오리바람을 타고 하늘로 올라갔어요(열왕기하 2:11).'
      }
    },
    {
      id: 'kings-lions', cat: 'kings', ref: 'Daniel 6:16–23', answer: 0,
      en: {
        q: 'Who was thrown into the lions’ den but was not hurt?',
        options: ['Daniel', 'Mordecai', 'Shadrach', 'Jeremiah'],
        explain: 'Daniel knelt and prayed to God three times a day, and God sent his angel to shut the lions’ mouths. No harm was found on him, because he had trusted in his God (Daniel 6:10, 23).'
      },
      ko: {
        q: '사자 굴에 던져졌지만 해를 입지 않은 사람은 누구일까요?',
        options: ['다니엘', '모르드개', '사드락', '예레미야'],
        explain: '다니엘은 하루 세 번 하나님께 기도했어요. 하나님이 천사를 보내 사자들의 입을 막으셔서 그에게 아무 해도 미치지 않았습니다(다니엘 6:10, 23).'
      }
    },
    {
      id: 'kings-esther', cat: 'kings', ref: 'Esther 4:14–16', answer: 0,
      en: {
        q: 'Which queen risked her life to speak for her people?',
        options: ['Esther', 'Vashti', 'Jezebel', 'Bathsheba'],
        explain: "Mordecai asked, 'Who knows if you haven’t come to the kingdom for such a time as this?' Esther answered, 'If I perish, I perish' (Esther 4:14–16)."
      },
      ko: {
        q: '자기 목숨을 걸고 백성을 위해 나선 왕후는 누구일까요?',
        options: ['에스더', '바스디', '이세벨', '밧세바'],
        explain: "모르드개는 '이 때를 위함이 아닌지 누가 아느냐'고 했고, 에스더는 '내가 죽으면 죽으리라' 하고 나아갔어요(에스더 4:14–16)."
      }
    },
    {
      id: 'kings-jonah', cat: 'kings', ref: 'Jonah 1:17', answer: 0,
      en: {
        q: 'Which prophet was swallowed by a great fish?',
        options: ['Jonah', 'Micah', 'Hosea', 'Habakkuk'],
        explain: 'Jonah ran away when God sent him to Nineveh. The LORD prepared a great fish to swallow him, and he was in its belly three days and three nights (Jonah 1:17).'
      },
      ko: {
        q: '큰 물고기에게 삼켜진 선지자는 누구일까요?',
        options: ['요나', '미가', '호세아', '하박국'],
        explain: '요나는 니느웨로 가라는 말씀을 피해 도망쳤어요. 여호와께서 큰 물고기를 준비해 그를 삼키게 하셨고, 사흘 밤낮 그 배 속에 있었어요(요나 1:17).'
      }
    },

    /* ---------- Jesus & the Gospels ---------- */
    {
      id: 'jesus-bethlehem', cat: 'jesus', ref: 'Luke 2:4–7', answer: 0,
      en: {
        q: 'In which town was Jesus born?',
        options: ['Bethlehem', 'Nazareth', 'Jerusalem', 'Capernaum'],
        explain: 'Joseph and Mary went up from Galilee to Bethlehem, the city of David, and there Mary gave birth to her firstborn son (Luke 2:4–7).'
      },
      ko: {
        q: '예수님은 어느 마을에서 태어나셨을까요?',
        options: ['베들레헴', '나사렛', '예루살렘', '가버나움'],
        explain: '요셉과 마리아는 갈릴리에서 다윗의 동네 베들레헴으로 올라갔고, 그곳에서 예수님이 태어나셨어요(누가복음 2:4–7).'
      }
    },
    {
      id: 'jesus-baptism', cat: 'jesus', ref: 'Matthew 3:13', answer: 0,
      en: {
        q: 'Who baptised Jesus in the Jordan?',
        options: ['John the Baptist', 'Peter', 'Andrew', 'James'],
        explain: 'Jesus came from Galilee to the Jordan to John, to be baptised by him. John tried to stop him, but Jesus said, ‘It is proper for us to fulfil all righteousness’ (Matthew 3:13–15).'
      },
      ko: {
        q: '요단 강에서 예수님께 세례를 준 사람은 누구일까요?',
        options: ['세례 요한', '베드로', '안드레', '야고보'],
        explain: '예수님이 갈릴리에서 요단 강으로 오셔서 요한에게 세례를 받으셨어요. 요한은 사양했지만 예수님은 “이렇게 하여 모든 의를 이루는 것이 합당하다”고 하셨어요(마태복음 3:13–15).'
      }
    },
    {
      id: 'jesus-apostles', cat: 'jesus', ref: 'Luke 6:13', answer: 0,
      en: {
        q: 'How many apostles did Jesus choose?',
        options: ['Twelve', 'Seven', 'Ten', 'Three'],
        explain: 'Jesus called his disciples and chose twelve of them, whom he also named apostles (Luke 6:13).'
      },
      ko: {
        q: '예수님이 사도로 세우신 사람은 몇 명일까요?',
        options: ['열두 명', '일곱 명', '열 명', '세 명'],
        explain: '예수님은 제자들을 부르시고 그중 열둘을 택해 사도라고 부르셨어요(누가복음 6:13).'
      }
    },
    {
      id: 'jesus-cana', cat: 'jesus', ref: 'John 2:1–11', answer: 0,
      en: {
        q: 'What was Jesus’ first sign in the Gospel of John?',
        options: ['Turning water into wine at Cana', 'Healing a blind man', 'Feeding five thousand', 'Calming a storm'],
        explain: 'At a wedding in Cana of Galilee Jesus turned water into wine, and his disciples believed in him. John calls this the beginning of his signs (John 2:1–11).'
      },
      ko: {
        q: '요한복음에 기록된 예수님의 첫 표적은 무엇일까요?',
        options: ['가나에서 물을 포도주로 바꾸심', '맹인을 고치심', '오천 명을 먹이심', '풍랑을 잠잠하게 하심'],
        explain: '갈릴리 가나의 혼인 잔치에서 예수님이 물을 포도주로 바꾸셨고, 제자들이 그를 믿게 되었어요(요한복음 2:1–11).'
      }
    },
    {
      id: 'jesus-greatest', cat: 'jesus', ref: 'Matthew 22:37–39', answer: 0,
      en: {
        q: 'Jesus said the greatest commandments are to love God and…?',
        options: ['To love your neighbour as yourself', 'To fast every week', 'To give away everything you own', 'To keep every feast day'],
        explain: '“‘You shall love the Lord your God with all your heart…’ This is the first and great commandment. The second is like it: ‘You shall love your neighbour as yourself’” (Matthew 22:37–39).'
      },
      ko: {
        q: '예수님이 말씀하신 가장 큰 두 계명은 하나님 사랑과 무엇일까요?',
        options: ['네 이웃을 네 몸 같이 사랑하라', '매주 금식하라', '가진 것을 다 주어라', '모든 절기를 지키라'],
        explain: '“네 마음을 다하여 주 너의 하나님을 사랑하라”가 첫째 계명이고, “네 이웃을 네 몸같이 사랑하라”가 둘째입니다(마태복음 22:37–39).'
      }
    },
    {
      id: 'jesus-donkey', cat: 'jesus', ref: 'Matthew 21:1–9', answer: 0,
      en: {
        q: 'What did Jesus ride into Jerusalem on?',
        options: ['A donkey', 'A white horse', 'A camel', 'A chariot'],
        explain: 'Jesus sent his disciples for a donkey and its colt, and he rode into Jerusalem while the crowds shouted, ‘Hosanna to the Son of David!’ (Matthew 21:1–9).'
      },
      ko: {
        q: '예수님은 무엇을 타고 예루살렘에 들어가셨을까요?',
        options: ['나귀', '흰 말', '낙타', '병거'],
        explain: '예수님은 제자들에게 나귀 새끼를 가져오게 하시고 그 위에 타고 예루살렘에 들어가셨어요. 무리가 “다윗의 자손에게 호산나!”라고 외쳤지요(마태복음 21:1–9).'
      }
    },
    {
      id: 'jesus-peter-denial', cat: 'jesus', ref: 'Luke 22:54–62', answer: 0,
      en: {
        q: 'How many times did Peter say he did not know Jesus before the rooster crowed?',
        options: ['Three times', 'Once', 'Twice', 'Seven times'],
        explain: 'A servant girl and then others asked him, and three times Peter denied that he knew Jesus. Then the Lord turned and looked at Peter, and he went out and wept bitterly (Luke 22:54–62).'
      },
      ko: {
        q: '베드로는 닭이 울기 전에 예수님을 모른다고 몇 번이나 말했을까요?',
        options: ['세 번', '한 번', '두 번', '일곱 번'],
        explain: '여종과 또 다른 사람들이 물을 때마다 베드로는 세 번 예수님을 모른다고 했어요. 그때 주님이 돌이켜 베드로를 보셨고, 그는 밖에 나가 심히 통곡했습니다(누가복음 22:54–62).'
      }
    },
    {
      id: 'jesus-peter-restore', cat: 'jesus', ref: 'John 21:15–17', answer: 0,
      en: {
        q: 'By the Sea of Tiberias, what did the risen Jesus ask Peter three times?',
        options: ['“Do you love me?”', '“Why did you deny me?”', '“Will you follow me?”', '“Are you afraid?”'],
        explain: 'Three times Peter had denied him, and three times Jesus asked, ‘Do you love me?’ Then he restored him: ‘Feed my sheep.’ Where sin abounded, grace abounded more exceedingly (John 21:15–17; Romans 5:20).'
      },
      ko: {
        q: '디베랴 바닷가에서 부활하신 예수님이 베드로에게 세 번 물으신 것은 무엇일까요?',
        options: ['“네가 나를 사랑하느냐”', '“왜 나를 부인했느냐”', '“나를 따라오겠느냐”', '“네가 두렵느냐”'],
        explain: '베드로가 세 번 부인했던 그 자리에서 예수님은 세 번 “네가 나를 사랑하느냐” 물으시고 “내 양을 먹이라” 하시며 다시 세워 주셨어요. 죄가 더한 곳에 은혜가 더욱 넘쳤습니다(요한복음 21:15–17, 로마서 5:20).'
      }
    },
    {
      id: 'jesus-grace-no-permission', cat: 'jesus', ref: 'Romans 6:1–2', answer: 0,
      en: {
        q: 'Paul asks, “Shall we continue in sin, that grace may abound?” What is his answer?',
        options: ['“May it never be! We who died to sin, how could we live in it any longer?”', '“Yes, so that grace may grow even more”', '“Only for a little while”', '“Only when no one is hurt”'],
        explain: 'Paul answers at once: “May it never be!” Grace is not a permission slip to keep sinning. We died to sin, so we can no longer go on living in it (Romans 6:1–2).'
      },
      ko: {
        q: '바울은 “은혜를 더하게 하려고 죄에 거하겠느뇨” 하고 물은 뒤 무엇이라고 답했을까요?',
        options: ['“그럴 수 없느니라 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요”', '“그렇다, 은혜가 더 넘치도록 그리하라”', '“잠깐만 그리해도 된다”', '“아무도 다치지 않을 때만 된다”'],
        explain: '바울은 곧바로 “그럴 수 없느니라” 하고 답해요. 은혜는 계속 죄를 지어도 된다는 허락이 아닙니다. 죄에 대하여 죽은 우리는 그 가운데 더 살 수 없어요(로마서 6:1–2).'
      }
    },
    {
      id: 'jesus-new-life', cat: 'jesus', ref: 'Romans 6:1–2', answer: 2,
      en: {
        q: 'Because we have died to sin with Christ, how are we to live now?',
        options: ['Any way we feel like', 'Just as before, only forgiven', 'A new life, no longer living in sin', 'Only on Sundays'],
        explain: '“We who died to sin, how could we live in it any longer?” Grace does not leave us where it found us — it lifts us into a new life with Jesus (Romans 6:1–2, 4).'
      },
      ko: {
        q: '그리스도와 함께 죄에 대하여 죽은 우리는 이제 어떻게 살아야 할까요?',
        options: ['마음대로 살면 된다', '예전 그대로 살되 용서만 받으면 된다', '죄 가운데 살지 않는 새 삶을 살아야 한다', '주일에만 잘 살면 된다'],
        explain: '“죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요.” 은혜는 우리를 발견한 자리에 그대로 두지 않고, 예수님과 함께 사는 새 삶으로 이끌어요(로마서 6:1–2, 4).'
      }
    },

    {
      id: 'romans-one-obedience', cat: 'jesus', ref: 'Romans 5:19', answer: 2,
      en: {
        q: 'Paul says that through one man’s disobedience many were made sinners. Through what, then, are many made righteous?',
        options: ['Through many good deeds done by many people', 'Through the law given by Moses', 'Through the obedience of the one man, Jesus Christ', 'Through the temple offerings'],
        explain: '“As through the one man’s disobedience many were made sinners, even so through the obedience of the one, many will be made righteous.” One act of obedience — Jesus going all the way to the cross — is what makes us right with God (Romans 5:18–19).'
      },
      ko: {
        q: '바울은 한 사람의 순종치 아니함으로 많은 사람이 죄인이 되었다고 해요. 그러면 많은 사람이 의인이 되는 것은 무엇으로 말미암을까요?',
        options: ['많은 사람이 많이 착한 일을 해서', '모세가 준 율법을 지켜서', '한 사람 예수 그리스도의 순종하심으로', '성전 제사를 드려서'],
        explain: '“한 사람의 순종치 아니함으로 많은 사람이 죄인 된 것 같이 한 사람의 순종하심으로 많은 사람이 의인이 되리라.” 예수님이 십자가까지 순종하신 그 한 번의 순종으로 우리가 의롭다 하심을 받아요(로마서 5:18~19).'
      }
    },
    {
      id: 'romans-gift-not-earned', cat: 'jesus', ref: 'Romans 5:18', answer: 1,
      en: {
        q: 'In Romans 5:18–19, being “justified to life” comes to us as…',
        options: ['A reward we earn by keeping the rules', 'A gift that comes through one act of righteousness', 'A prize for the strongest believers', 'Something only for Israel'],
        explain: '“Through one act of righteousness, all men were justified to life.” Right with God is not wages paid for our performance but a gift given through what Jesus did (Romans 5:18; see also Ephesians 2:8–9).'
      },
      ko: {
        q: '로마서 5:18~19에서 “의롭다 하심을 받아 생명에 이르는 것”은 무엇과 같을까요?',
        options: ['규칙을 지켜서 받는 상급', '한 의로운 행동으로 말미암아 주어지는 선물', '가장 강한 믿음의 사람만 받는 상', '이스라엘만 받는 것'],
        explain: '“의의 한 행동으로 말미암아 많은 사람이 의롭다 하심을 받아 생명에 이르렀느니라.” 의로움은 내가 해낸 것에 대한 품삯이 아니라, 예수님이 이루신 일로 받는 선물이에요(로마서 5:18, 에베소서 2:8~9).'
      }
    },

    /* ---------- Miracles ---------- */
    {
      id: 'miracle-loaves', cat: 'miracles', ref: 'John 6:9–13', answer: 0,
      en: {
        q: 'What did Jesus use to feed more than five thousand people?',
        options: ['Five loaves and two fish', 'Twelve loaves of bread', 'A basket of grapes', 'Manna from heaven'],
        explain: 'A boy had five barley loaves and two fish. Jesus gave thanks, and everyone ate until they were full — with twelve baskets left over (John 6:9–13).'
      },
      ko: {
        q: '예수님은 무엇으로 오천 명이 넘는 사람을 먹이셨을까요?',
        options: ['떡 다섯 개와 물고기 두 마리', '떡 열두 개', '포도 한 광주리', '하늘에서 내린 만나'],
        explain: '한 아이가 보리떡 다섯 개와 물고기 두 마리를 가지고 있었어요. 예수님이 감사 기도하시니 모두 배부르게 먹고 열두 광주리가 남았습니다(요한복음 6:9–13).'
      }
    },
    {
      id: 'miracle-hem', cat: 'miracles', ref: 'Mark 5:25–34', answer: 0,
      en: {
        q: 'Who was healed just by touching Jesus’ cloak?',
        options: ['A woman who had been bleeding for twelve years', 'Jairus’ daughter', 'Peter’s mother-in-law', 'A Roman soldier'],
        explain: 'She had suffered for twelve years and had spent all she had. She touched his cloak, and immediately her bleeding stopped (Mark 5:25–34).'
      },
      ko: {
        q: '예수님의 옷자락을 만져 나은 사람은 누구일까요?',
        options: ['열두 해 동안 혈루증을 앓던 여인', '야이로의 딸', '베드로의 장모', '로마 군인'],
        explain: '그 여인은 열두 해를 앓으며 가진 것을 다 썼어요. 예수님의 옷자락을 만지자 곧 병이 나았습니다(마가복음 5:25–34).'
      }
    },
    {
      id: 'miracle-lazarus', cat: 'miracles', ref: 'John 11:38–44', answer: 0,
      en: {
        q: 'What did Jesus do for his friend Lazarus?',
        options: ['Raised him from the dead after four days', 'Healed his eyes', 'Carried him home', 'Gave him a new boat'],
        explain: 'Lazarus had been in the tomb four days. Jesus called with a loud voice, ‘Lazarus, come out!’ and he came out (John 11:38–44).'
      },
      ko: {
        q: '예수님은 친구 나사로에게 무엇을 해 주셨을까요?',
        options: ['나흘 만에 죽은 자 가운데서 살리심', '눈을 고쳐 주심', '집으로 데려다주심', '새 배를 주심'],
        explain: '나사로는 무덤에 있은 지 나흘이 되었어요. 예수님이 “나사로야, 나오라” 부르시자 그가 나왔습니다(요한복음 11:38–44).'
      }
    },
    {
      id: 'miracle-peter', cat: 'miracles', ref: 'Matthew 14:29–31', answer: 0,
      en: {
        q: 'What happened when Peter walked on the water towards Jesus?',
        options: ['He walked, then began to sink and Jesus caught him', 'He sank at once', 'He swam ahead of the boat', 'He turned back to the boat'],
        explain: 'Peter walked on the water, but when he saw the wind he was afraid and began to sink. Jesus stretched out his hand and caught him (Matthew 14:29–31).'
      },
      ko: {
        q: '베드로가 예수님을 향해 물 위를 걸어갈 때 무슨 일이 있었을까요?',
        options: ['걷다가 바람을 보고 무서워 가라앉자 예수님이 잡아 주심', '곧바로 가라앉음', '배보다 앞서 헤엄쳐 감', '배로 돌아감'],
        explain: '베드로는 물 위를 걸었지만 바람을 보고 무서워 가라앉기 시작했어요. 예수님이 곧 손을 내밀어 그를 잡아 주셨습니다(마태복음 14:29–31).'
      }
    },
    {
      id: 'miracle-axe', cat: 'miracles', ref: '2 Kings 6:5–6', answer: 0,
      en: {
        q: 'What happened when Elisha threw a stick into the Jordan?',
        options: ['The iron axe head floated to the surface', 'The river turned to blood', 'A fish swallowed the axe', 'The water dried up'],
        explain: 'A borrowed iron axe head fell into the river. Elisha threw in a stick, and the iron floated — and the prophet took it (2 Kings 6:5–7).'
      },
      ko: {
        q: '엘리사가 요단 강에 나뭇가지를 던졌을 때 무슨 일이 일어났을까요?',
        options: ['쇠 도끼가 물 위로 떠올랐다', '강물이 피가 되었다', '물고기가 도끼를 삼켰다', '물이 말랐다'],
        explain: '빌린 쇠 도끼가 강물에 빠졌어요. 엘리사가 나뭇가지를 던지자 쇠가 떠올랐고, 선지자가 그것을 건졌습니다(열왕기하 6:5–7).'
      }
    },
    {
      id: 'miracle-furnace', cat: 'miracles', ref: 'Daniel 3:26–27', answer: 0,
      en: {
        q: 'Which three friends came out of the fiery furnace unharmed?',
        options: ['Shadrach, Meshach and Abednego', 'Peter, James and John', 'Nadab, Abihu and Eleazar', 'Caleb, Joshua and Othniel'],
        explain: 'They refused to bow to the golden image. The fire was so hot it killed the soldiers, yet not even their hair was singed (Daniel 3:26–27).'
      },
      ko: {
        q: '불타는 풀무에서 해 없이 나온 세 친구는 누구일까요?',
        options: ['사드락, 메삭, 아벳느고', '베드로, 야고보, 요한', '나답, 아비후, 엘아자르', '갈렙, 여호수아, 옷니엘'],
        explain: '그들은 금 신상에 절하지 않았어요. 불이 너무 뜨거워 군인들이 죽었지만, 세 친구는 머리카락 하나도 그을리지 않았습니다(다니엘 3:26–27).'
      }
    },

    /* ---------- Parables ---------- */
    {
      id: 'parable-prodigal', cat: 'parables', ref: 'Luke 15:11–24', answer: 0,
      en: {
        q: 'Which parable tells of a son who left home, wasted his money, and came back?',
        options: ['The prodigal son', 'The good Samaritan', 'The sower', 'The lost coin'],
        explain: 'The father saw his son a long way off, ran, threw his arms around him and kissed him. ‘This my son was dead, and is alive again’ (Luke 15:20, 24).'
      },
      ko: {
        q: '집을 떠나 재산을 다 써 버리고 돌아온 아들 이야기는 어떤 비유일까요?',
        options: ['탕자의 비유', '선한 사마리아인의 비유', '씨 뿌리는 자의 비유', '잃은 동전의 비유'],
        explain: '아버지는 아들이 멀리 있는 것을 보고 달려가 목을 안고 입을 맞추었어요. “이 내 아들은 죽었다가 다시 살아났다”(누가복음 15:20, 24).'
      }
    },
    {
      id: 'parable-samaritan', cat: 'parables', ref: 'Luke 10:30–37', answer: 0,
      en: {
        q: 'In the parable, who stopped to help the man beaten by robbers?',
        options: ['A Samaritan', 'A priest', 'A Levite', 'A scribe'],
        explain: 'A priest and a Levite passed by on the other side, but a Samaritan bound his wounds, set him on his own animal and took care of him (Luke 10:31–35).'
      },
      ko: {
        q: '비유에서 강도를 만나 쓰러진 사람을 도와준 사람은 누구일까요?',
        options: ['사마리아인', '제사장', '레위인', '서기관'],
        explain: '제사장과 레위인은 지나갔지만, 사마리아인은 상처를 싸매고 자기 짐승에 태워 돌봐 주었어요(누가복음 10:31–35).'
      }
    },
    {
      id: 'parable-sower', cat: 'parables', ref: 'Matthew 13:4', answer: 0,
      en: {
        q: 'In the parable of the sower, what happened to the seed that fell on the path?',
        options: ['Birds came and ate it', 'It grew into a great tree', 'Thorns choked it', 'Rain washed it away'],
        explain: 'Some seed fell by the roadside and the birds came and ate it. Jesus explained that this is the word heard but not understood (Matthew 13:4, 19).'
      },
      ko: {
        q: '씨 뿌리는 자의 비유에서 길가에 떨어진 씨는 어떻게 되었을까요?',
        options: ['새들이 와서 먹어 버렸다', '큰 나무로 자랐다', '가시가 막아 버렸다', '비에 씻겨 갔다'],
        explain: '길가에 떨어진 씨는 새들이 와서 먹어 버렸어요. 예수님은 말씀을 듣고도 깨닫지 못하는 마음이라고 설명하셨어요(마태복음 13:4, 19).'
      }
    },
    {
      id: 'parable-sheep', cat: 'parables', ref: 'Luke 15:4–7', answer: 0,
      en: {
        q: 'The shepherd left ninety-nine sheep to search for how many?',
        options: ['One', 'Five', 'Ten', 'Fifty'],
        explain: 'He leaves the ninety-nine in the open country and goes after the one that is lost until he finds it — and rejoices more over that one (Luke 15:4–7).'
      },
      ko: {
        q: '목자는 아흔아홉 마리를 두고 몇 마리를 찾으러 갔을까요?',
        options: ['한 마리', '다섯 마리', '열 마리', '쉰 마리'],
        explain: '목자는 아흔아홉 마리를 들에 두고 잃은 한 마리를 찾을 때까지 찾아 나서요. 그리고 그 한 마리를 두고 더 크게 기뻐합니다(누가복음 15:4–7).'
      }
    },
    {
      id: 'parable-talents', cat: 'parables', ref: 'Matthew 25:24–30', answer: 0,
      en: {
        q: 'What happened to the servant who buried his talent in the ground?',
        options: ['His talent was taken away and he was cast out', 'He was given ten more', 'He was made the master’s heir', 'Nothing at all'],
        explain: 'The master called him wicked and lazy, took the talent and gave it to the one who had ten — and the unprofitable servant was cast into the outer darkness (Matthew 25:26–30).'
      },
      ko: {
        q: '자기 달란트를 땅에 묻어 둔 종은 어떻게 되었을까요?',
        options: ['달란트를 빼앗기고 쫓겨났다', '열 개를 더 받았다', '주인의 상속자가 되었다', '아무 일도 없었다'],
        explain: '주인은 그를 악하고 게으른 종이라 하여 달란트를 빼앗아 열 개 가진 자에게 주고, 그를 바깥 어두운 데로 내쫓았어요(마태복음 25:26–30).'
      }
    },
    {
      id: 'parable-unforgiving', cat: 'parables', ref: 'Matthew 18:23–35', answer: 0,
      en: {
        q: 'Which parable is about a servant forgiven a huge debt who would not forgive a small one?',
        options: ['The unforgiving servant', 'The rich fool', 'The wedding banquet', 'The workers in the vineyard'],
        explain: 'The king forgave him a debt of ten thousand talents, yet he seized a fellow servant who owed him a hundred denarii. Jesus says, ‘Forgive your brother from your heart’ (Matthew 18:27–35).'
      },
      ko: {
        q: '큰 빚을 탕감받고도 작은 빚을 용서하지 않은 종 이야기는 어떤 비유일까요?',
        options: ['용서하지 않은 종의 비유', '어리석은 부자의 비유', '혼인 잔치의 비유', '포도원 품꾼의 비유'],
        explain: '왕은 만 달란트 빚을 탕감해 주었는데, 그 종은 백 데나리온을 빚진 동료를 가두었어요. 예수님은 “마음으로부터 형제를 용서하라”고 하십니다(마태복음 18:27–35).'
      }
    },

    /* ---------- Animals & Nature ---------- */
    {
      id: 'animal-donkey', cat: 'animals', ref: 'Numbers 22:28', answer: 0,
      en: {
        q: 'Which animal spoke to Balaam?',
        options: ['A donkey', 'A serpent', 'A lion', 'A raven'],
        explain: 'The LORD opened the donkey’s mouth, and she spoke to Balaam and asked why he had struck her three times (Numbers 22:28).'
      },
      ko: {
        q: '발람에게 말을 건넨 동물은 무엇일까요?',
        options: ['나귀', '뱀', '사자', '까마귀'],
        explain: '여호와께서 나귀의 입을 열으시자 나귀가 발람에게 말했어요. “내가 무엇을 잘못했기에 세 번이나 때리셨나요?”(민수기 22:28)'
      }
    },
    {
      id: 'animal-birds', cat: 'animals', ref: 'Genesis 8:7–12', answer: 0,
      en: {
        q: 'Which two birds did Noah send out from the ark?',
        options: ['A raven and a dove', 'Two doves', 'An eagle and a sparrow', 'A dove and a hen'],
        explain: 'Noah sent out a raven first, then a dove. The dove came back with an olive leaf, showing that the waters had gone down (Genesis 8:7–11).'
      },
      ko: {
        q: '노아가 방주에서 내보낸 두 가지 새는 무엇일까요?',
        options: ['까마귀와 비둘기', '비둘기 두 마리', '독수리와 참새', '비둘기와 암탉'],
        explain: '노아는 먼저 까마귀를, 다음에 비둘기를 내보냈어요. 비둘기가 감람나무 잎을 물고 돌아와 물이 줄어든 것을 알려 주었어요(창세기 8:7–11).'
      }
    },
    {
      id: 'animal-lion', cat: 'animals', ref: 'Judges 14:5–6', answer: 0,
      en: {
        q: 'Which animal did Samson tear apart with his bare hands?',
        options: ['A young lion', 'A bear', 'A wolf', 'A wild boar'],
        explain: 'A young lion roared against Samson, and the Spirit of the LORD came mightily on him and he tore it apart (Judges 14:5–6).'
      },
      ko: {
        q: '삼손이 맨손으로 찢은 동물은 무엇일까요?',
        options: ['젊은 사자', '곰', '늑대', '멧돼지'],
        explain: '젊은 사자가 삼손에게 부르짖자 여호와의 영이 그에게 강하게 임했고, 그는 사자를 찢었어요(사사기 14:5–6).'
      }
    },
    {
      id: 'animal-ravens', cat: 'animals', ref: '1 Kings 17:4–6', answer: 0,
      en: {
        q: 'What did God use to bring Elijah bread and meat at the brook Cherith?',
        options: ['Ravens', 'Doves', 'Eagles', 'Swallows'],
        explain: 'God commanded the ravens to feed Elijah, and they brought him bread and meat in the morning and in the evening (1 Kings 17:4–6).'
      },
      ko: {
        q: '하나님은 그릿 시냇가에서 엘리야에게 떡과 고기를 물어다 주도록 무엇을 쓰셨을까요?',
        options: ['까마귀', '비둘기', '독수리', '제비'],
        explain: '하나님이 까마귀에게 명령하셔서 아침과 저녁으로 떡과 고기를 엘리야에게 물어다 주게 하셨어요(열왕기상 17:4–6).'
      }
    },
    {
      id: 'animal-ant', cat: 'animals', ref: 'Proverbs 6:6–8', answer: 0,
      en: {
        q: 'Which small creature does Proverbs tell us to learn from, because it stores food in summer?',
        options: ['The ant', 'The bee', 'The spider', 'The locust'],
        explain: '‘Go to the ant, you sluggard! Consider her ways, and be wise’ — she prepares her food in summer and gathers in harvest (Proverbs 6:6–8).'
      },
      ko: {
        q: '잠언이 “가서 배우라”고 말하는, 여름에 양식을 쌓아 두는 작은 곤충은 무엇일까요?',
        options: ['개미', '꿀벌', '거미', '메뚜기'],
        explain: '“게으른 자여, 개미에게 가서 그 행위를 살펴 지혜를 얻으라.” 개미는 여름에 양식을 준비하고 추수 때에 먹을 것을 모읍니다(잠언 6:6–8).'
      }
    },
    {
      id: 'animal-camel', cat: 'animals', ref: 'Matthew 19:24', answer: 0,
      en: {
        q: 'Jesus said it is easier for which animal to go through the eye of a needle?',
        options: ['A camel', 'An ox', 'A donkey', 'A goat'],
        explain: '‘It is easier for a camel to go through a needle’s eye, than for a rich man to enter into God’s Kingdom’ — with God, all things are possible (Matthew 19:24–26).'
      },
      ko: {
        q: '예수님은 어떤 동물이 바늘귀로 지나가는 것이 더 쉽다고 하셨을까요?',
        options: ['낙타', '소', '나귀', '염소'],
        explain: '“낙타가 바늘귀로 나가는 것이 부자가 하나님의 나라에 들어가는 것보다 쉬우니라.” 하나님께는 모든 것이 가능합니다(마태복음 19:24–26).'
      }
    }
  ]
};
