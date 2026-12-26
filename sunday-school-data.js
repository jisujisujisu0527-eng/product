// sunday-school-data.js — the free starter lessons for /sunday-school
// Each lesson is written in Korean and English. The lessons are grouped by the
// department they were written for:
//   preschool (유아부 4~7세) — sharing, being cross, being frightened at night
//   elementary (초등부 8~13세) — being teased, falling out, screens and homework
//   youth (중고등부 14~19세) — grades and comparison, group chats and loneliness,
//                              the culture of a school class and keeping faith
// The youth lessons carry the messages they grew from: Sunday messages, the newest
// on Romans 5:17, "Reigning in the life of Christ" (15 Nov 2026). The younger lessons are
// written straight from their passage. Verse text is public domain: 개역한글 (Korean, 1961)
// and the World English Bible, British Edition (English), so any church may print,
// copy and change these freely.
window.SUNDAY_LESSONS = [
  {
    id: 'seed-preschool-sharing',
    seed: true,
    age: 'preschool',
    emoji: '🧸',
    minutes: 20,
    passage: 'Luke 6:31',
    passageKo: '누가복음 6:31',
    source: '누가복음 6:31 · 유아부 눈높이로 직접 쓴 공과 (본문: 개역한글, 퍼블릭 도메인)',
    ko: {
      title: '장난감을 같이 쓰면 마음이 좋아요',
      subtitle: '친구와 나눠 쓰기, 동생에게 짜증 내지 않기 — 예수님이 가르쳐 주신 한 가지',
      audience: '유아부 4~7세 · 20분',
      verse: '남에게 대접을 받고자 하는 대로 너희도 남을 대접하라',
      verseRef: '누가복음 6:31 (개역한글)',
      intro: {
        heading: '도입 · 오늘 있었던 일',
        questions: [
          '오늘 친구와 장난감을 같이 썼나요, 아니면 혼자 갖고 싶었나요?',
          '동생이나 엄마 아빠에게 짜증을 낸 적 있나요? 그때 마음이 어땠어요?',
          '친구가 나에게 장난감을 빌려 주면 기분이 어때요?'
        ],
        activity: '장난감 하나를 가운데 두고 두 명씩 짝을 지어 봅니다. "같이 쓰려면 어떻게 해야 할까?" 물어 보고, 실제로 30초씩 번갈아 써 보게 하세요. 나눠 쓴 뒤에는 꼭 "마음이 어땠어?" 하고 물어봐 주세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '예수님은 "남에게 대접을 받고 싶은 대로 남을 대접하라"고 하셨어요. 아주 쉬운 말로 하면 "내가 받고 싶은 만큼 친구에게 해 주기"예요.',
          '나는 장난감을 빌려 주면 기분이 좋아요. 그럼 친구에게도 빌려 주는 거예요.',
          '엄마 아빠가 다정하게 말해 주면 좋아요. 그럼 나도 엄마 아빠와 동생에게 다정하게 말하는 거예요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 예수님도 나누셨어요',
        paragraphs: [
          '예수님은 사람들을 가르치실 때 "내가 받고 싶은 것을 먼저 해 주세요"라고 하셨어요.',
          '빵 다섯 개와 물고기 두 마리 이야기에서도, 한 아이가 자기 것을 예수님께 드렸어요. 예수님이 그것을 나누어 주시자 많은 사람이 배불리 먹었습니다.',
          '그런데 나누기는 늘 쉽지 않아요. 내가 먼저 갖고 놀고 싶을 때가 있어요. 그럴 때 예수님이 "잠깐 멈추고 생각해 볼까?" 하고 불러 주세요.',
          '엄마 아빠나 동생에게 짜증이 날 때도 같아요. 짜증이 사라지는 게 아니라, 짜증이 나도 다정하게 말하는 법을 배우는 거예요. 몸이 피곤할 때는 "엄마, 저 조금 쉬고 싶어요"라고 말해 보세요.'
        ],
        echo: '"내가 받고 싶은 만큼, 먼저 친구에게 해 주는 거야." — 오늘의 말씀을 한 줄로'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 오늘 친구와 함께 논 일을 그림으로 그려 보세요.',
          '② 빈칸 채우기: "남에게 (        ) 받고자 하는 대로 남을 (        )하라"',
          '③ 내 장난감 하나에 이름표를 붙이고, 이번 주에 누구에게 빌려 줄지 정해 보세요.',
          '④ 동생이나 엄마 아빠께 다정하게 말할 수 있는 말을 하나 골라 따라 써 보세요. ("고마워요", "같이 할래요?", "조금만 기다려 주세요")'
        ],
        mission: '이번 주에 장난감을 한 번 나눠 쓰고, 짜증이 날 때 "조금만 기다려 주세요"라고 한 번 말해 보세요. 해냈으면 열매 나무 활동지 사과에 색칠해요.'
      },
      prayer: '예수님, 오늘 친구와 장난감을 같이 쓰고, 엄마 아빠와 동생에게 다정하게 말하게 해 주세요. 짜증이 날 때도 멈추고 한 번 더 생각하게 해 주세요. 예수님이 나누어 주신 것처럼, 저도 나누는 아이가 되게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '유아부에서는 "대접"이라는 말 대신 "해 주기", "빌려 주기"로 바꿔 설명해 주세요.',
        '나눔을 억지로 시키지 마세요. "빌려 주고 돌려받으면 더 오래 갖고 놀 수 있어"처럼 좋은 점으로 알려 주세요.',
        '준비물: 장난감 두세 개, 이름표 스티커, 색연필.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리 · 누가복음 6:31',
        body: '이 공과는 누가복음 6:31 말씀을 유아부 눈높이로 직접 풀어 썼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다. 주일예배 말씀을 뿌리로 둔 기본 공과는 중고등부에 있습니다.'
      }
    },
    en: {
      title: 'Sharing my toys makes my heart happy',
      subtitle: 'Sharing with a friend, and not snapping at a little brother — one thing Jesus taught',
      audience: 'Preschool, ages 4–7 · 20 minutes',
      verse: 'As you would that men should do to you, do ye also to them likewise.',
      verseRef: 'Luke 6:31 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — what happened today?',
        questions: [
          'Did you share a toy with a friend today, or did you want it all to yourself?',
          'Have you ever been cross with a little brother or with Mum and Dad? How did your heart feel afterwards?',
          'How do you feel when a friend lends you a toy?'
        ],
        activity: 'Put one toy in the middle and pair the children up. Ask, "How can we share it?" Then let them take turns for thirty seconds each. Always finish with "How did your heart feel when you shared?"'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Jesus said, "Do to others as you would have them do to you." In the simplest words: "Treat a friend the way you would like to be treated."',
          'I feel happy when a friend lends me a toy — so I lend mine to a friend.',
          'I like it when Mum and Dad speak kindly to me — so I speak kindly to them and to my little brother or sister.'
        ]
      },
      story: {
        heading: 'The story — Jesus shared too',
        paragraphs: [
          'When Jesus taught the crowds, he said, "Do the thing you would like done to you — do it first."',
          'In the story of the five loaves and two fish, one boy gave what he had to Jesus. Jesus shared it out, and everyone ate until they were full.',
          'Sharing is not always easy. Sometimes I want to keep the toy and play first. In that moment Jesus says, "Stop for a second and think."',
          'It is the same when I feel cross with Mum, Dad or my little brother. The cross feeling does not disappear — I am learning to speak kindly even then. When I am tired I can say, "Mum, I need a little rest."'
        ],
        echo: '"Treat a friend the way you would like to be treated — do it first." — today’s verse in one line'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Draw what you played with a friend today.',
          '2. Fill in the blanks: "As you would that men should do to you, do ye also to them (        )."',
          '3. Put a name sticker on one of your toys and choose who you will lend it to this week.',
          '4. Choose one kind thing to say to your little brother or to Mum and Dad, and copy it out. ("Thank you", "Shall we play together?", "Just a moment, please")'
        ],
        mission: 'This week, share a toy once, and when you feel cross, say "Just a moment, please" once. Colour an apple on the fruit tree worksheet when you do it.'
      },
      prayer: 'Jesus, help me to share my toys with my friend today, and to speak kindly to Mum, Dad and my little brother. When I feel cross, help me to stop and think once more. Just as you shared, let me be a child who shares. In Jesus’ name, amen.',
      tips: [
        'With preschoolers, do not use the word "treat" — say "lend", "share", "be kind".',
        'Never force sharing. Show the benefit instead: "If we lend it and get it back, we can play with it for longer."',
        'You will need: two or three toys, name stickers, crayons.'
      ],
      root: {
        heading: 'Where this lesson comes from · Luke 6:31',
        body: 'This lesson is written directly from Luke 6:31 for the preschool class. The verse is public domain (개역한글 1961 and the World English Bible), so any church may print and adapt it. The starter lessons that grew from Sunday messages are in the youth section.'
      }
    }
  },
  {
    id: 'seed-preschool-night',
    seed: true,
    age: 'preschool',
    emoji: '🌙',
    minutes: 20,
    passage: 'Psalm 4:8',
    passageKo: '시편 4:8',
    source: '시편 4:8 · 유아부 눈높이로 직접 쓴 공과 (본문: 개역한글, 퍼블릭 도메인)',
    ko: {
      title: '밤에 무서울 때도 예수님이 함께 계세요',
      subtitle: '어두운 방, 무서운 꿈 — 혼자가 아니라는 것을 배우는 20분',
      audience: '유아부 4~7세 · 20분',
      verse: '내가 평안히 눕고 자기도 하리니 나를 안전히 거하게 하시는 이는 오직 여호와시니이다',
      verseRef: '시편 4:8 (개역한글)',
      intro: {
        heading: '도입 · 무서운 밤 이야기',
        questions: [
          '밤에 방이 어두우면 어떤 기분이 들어요?',
          '무서운 꿈을 꾼 뒤에 엄마 아빠를 부른 적 있나요?',
          '혼자 있을 때 마음이 편해지려면 무엇이 필요할까요?'
        ],
        activity: '"손전등 켜기" — 방을 살짝 어둡게 하고 손전등을 켜 봅니다. 빛이 있으면 물건이 보여서 무섭지 않다는 것을 이야기하고, "예수님은 우리 마음의 빛이야"라고 말해 주세요. 아이들에게 직접 켜 보게 하면 집중도가 올라갑니다.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '시편 기자는 밤에 눕는 이야기를 해요. "내가 평안히 눕고 자기도 하리니" — 무섭지 않아서가 아니라, 하나님이 지켜 주시기 때문이에요.',
          '하나님은 "나를 안전히 거하게 하시는 이"라고 했어요. 우리가 혼자 무서워하지 않도록 지켜 주시는 분이에요.',
          '무서운 마음이 사라지지 않아도 괜찮아요. 무서울 때 "예수님, 도와주세요" 하고 말하면 되는 거예요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 예수님이 지켜 주세요',
        paragraphs: [
          '밤이 되면 세상이 조용해지고, 낮에는 안 보이던 생각이 떠올라요. 유아부 친구들은 어둠이 무섭고, 혼자 있는 게 무서울 수 있어요.',
          '성경은 밤에도 하나님이 우리를 지켜 주신다고 말해요. 눈을 감고 자는 동안에도 하나님이 우리를 보고 계세요.',
          '예수님은 제자들이 풍랑 속에서 무서워할 때 "안심하라 내니 두려워 말라" 하고 말해 주셨어요. 우리가 무서울 때 예수님이 먼저 말해 주시는 거예요.',
          '그래서 밤에 무서우면 이렇게 해 보세요. "예수님, 저 지켜 주세요." 그리고 숨을 크게 한 번 쉬어 보세요. 혼자가 아니에요.'
        ],
        echo: '"안심하라 내니 두려워 말라." — 마태복음 14:27'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 무서웠던 밤을 그림으로 그려 보세요. 그리고 그 옆에 예수님을 그려 보세요.',
          '② 빈칸 채우기: "내가 평안히 (        ) 자기도 하리니"',
          '③ 밤에 무서울 때 할 말을 하나 정해 따라 써 보세요. ("예수님, 저 지켜 주세요")',
          '④ 내 방에 붙일 작은 별을 색칠하고, 별 안에 "예수님이 함께 계세요"라고 적어 보세요.'
        ],
        mission: '이번 주에 밤에 무서우면 "예수님, 저 지켜 주세요" 하고 세 번 말해 보세요. 그리고 낮에 엄마 아빠께 "밤에 무서우면 어떻게 해?" 하고 물어보세요.'
      },
      prayer: '예수님, 어두운 밤이 무서울 때 저와 함께 계셔 주셔서 감사합니다. 눈을 감아도, 불이 꺼져도 예수님이 지켜 주신다는 것을 믿게 해 주세요. 무서우면 "예수님, 도와주세요" 하고 말할 수 있게 해 주시고, 평안히 잘 자게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '무서운 이야기를 오래 끌지 말고, 마지막은 반드시 밝고 편안한 말로 마무리해 주세요.',
        '손전등을 실제로 켜 보면 유아부 집중도가 올라갑니다. 준비물: 손전등, 별 모양 종이, 색연필.',
        '밤에 혼자 자는 것이 어려운 아이에게는 부모님과 함께 별 종이를 방에 붙이도록 안내해 주세요.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리 · 시편 4:8',
        body: '이 공과는 시편 4:8 말씀을 유아부 눈높이로 직접 풀어 썼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'Jesus is with me when the night is frightening',
      subtitle: 'A dark room, a bad dream — twenty minutes learning that I am not alone',
      audience: 'Preschool, ages 4–7 · 20 minutes',
      verse: 'In peace I will both lay myself down and sleep; for you alone, Lord, make me live in safety.',
      verseRef: 'Psalm 4:8 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — a frightening night',
        questions: [
          'How does it feel when your room is dark at night?',
          'Have you ever called for Mum or Dad after a bad dream?',
          'What would help you feel safe when you are on your own?'
        ],
        activity: 'The torch — dim the room a little and switch on a torch. Talk about how, with light, you can see what is there and it is not frightening. Say, "Jesus is the light in our hearts." Let the children switch the torch on themselves.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'The psalm writer talks about lying down at night. "In peace I will lay down and sleep" — not because there is nothing to fear, but because God is keeping him.',
          'God is the one who makes us "live in safety" — the one who guards us so that we are not frightened alone.',
          'It is all right if the frightened feeling does not disappear. When you are frightened, you can say, "Jesus, help me."'
        ]
      },
      story: {
        heading: 'The story — Jesus keeps you',
        paragraphs: [
          'At night everything goes quiet, and thoughts that were hidden in the day come up. For a small child, the dark can be frightening, and being alone can be frightening too.',
          'The Bible says God keeps us at night as well. Even while we sleep with our eyes shut, God is watching over us.',
          'When the disciples were frightened in the storm, Jesus said, "Cheer up! It is I! Do not be afraid." He speaks first when we are afraid.',
          'So at night, when you are frightened, try this: "Jesus, please keep me safe." Then take one big breath. You are not alone.'
        ],
        echo: '"Cheer up! It is I! Do not be afraid." — Matthew 14:27'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Draw a night that frightened you — then draw Jesus beside it.',
          '2. Fill in the blank: "In peace I will both lay myself down and (        )."',
          '3. Choose what you will say when you are frightened at night and copy it. ("Jesus, keep me safe")',
          '4. Colour a small star for your bedroom, and write "Jesus is with me" inside it.'
        ],
        mission: 'This week, when you are frightened at night, say "Jesus, keep me safe" three times. And in the daytime, ask Mum or Dad, "What should I do when I am frightened at night?"'
      },
      prayer: 'Jesus, thank you for being with me when the dark night is frightening. Help me to believe that you keep me even when I shut my eyes and the light goes out. When I am frightened, help me to say, "Jesus, help me", and to sleep in peace. In Jesus’ name, amen.',
      tips: [
        'Do not stay on the frightening part for long — always finish on a bright and comfortable note.',
        'Switching the torch on lifts preschool attention. You will need: a torch, star-shaped paper, crayons.',
        'For a child who finds sleeping alone hard, suggest fixing the star sheet on the bedroom wall together with a parent.'
      ],
      root: {
        heading: 'Where this lesson comes from · Psalm 4:8',
        body: 'This lesson is written directly from Psalm 4:8 for the preschool class. The verse is public domain (개역한글 1961 and the World English Bible), so any church may print and adapt it.'
      }
    }
  },
  {
    id: 'seed-elementary-friendship',
    seed: true,
    age: 'elementary',
    emoji: '🤝',
    minutes: 25,
    passage: 'Ephesians 4:32',
    passageKo: '에베소서 4:32',
    source: '에베소서 4:32 · 요한일서 1:9 · 초등부 눈높이로 직접 쓴 공과 (본문: 개역한글, 퍼블릭 도메인)',
    ko: {
      title: '놀림과 다툼 뒤에 먼저 손 내밀기',
      subtitle: '친구에게 상처받았을 때, 내가 잘못했을 때 — 숨기지 않고 회복하는 법',
      audience: '초등부 8~13세 · 25분',
      verse: '서로 인자하게 하며 불쌍히 여기며 서로 용서하기를 하나님이 그리스도 안에서 너희를 용서하심과 같이 하라',
      verseRef: '에베소서 4:32 (개역한글)',
      intro: {
        heading: '도입 · 학교에서 있었던 일',
        questions: [
          '학교에서 친구가 나를 놀렸던 적 있나요? 그때 내가 한 말이나 한 행동은 무엇이었나요?',
          '친구와 다툰 뒤에 화가 풀리지 않아 며칠이나 말을 안 한 적 있나요?',
          '내가 잘못했는데 들킬까 봐 숨기고 싶었던 적 있나요? 숨기고 나서 마음이 어땠나요?',
          '먼저 손을 내미는 사람이 되려면 어떤 용기가 필요할까요?'
        ],
        activity: '종이 구겨서 펴기 — 종이 한 장을 친구에게 화난 만큼 구겨 봅니다. 다시 펴도 구긴 자국이 남아요. "화난 말은 이렇게 자국을 남겨. 그래서 미안하다고 말하는 게 필요해." 하고 이야기해 주세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '오늘 말씀은 "서로 인자하게 하며 불쌍히 여기며 서로 용서하라"고 합니다. 인자하게는 "부드럽게 대해 주기", 불쌍히 여김은 "상대 마음이 아플 수 있다는 걸 알아 주기"예요.',
          '용서는 "네가 나쁘지 않아"라고 하는 게 아니라, "그 일 때문에 우리가 끝나지 않게 할게"라고 하는 거예요.',
          '내가 잘못했을 때는 숨기고 싶어요. 그런데 숨기면 마음이 더 무거워져요. 요한일서 1:9은 "자백하면 용서하신다"고 약속해요. 잘못을 말하는 것이 가장 빠른 회복이에요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 베드로가 세 번 모른다고 한 뒤에',
        paragraphs: [
          '베드로는 예수님이 잡혀가실 때 "나는 그 사람을 몰라요"라고 세 번이나 말했어요. 두려웠기 때문이에요. 그리고 닭이 울자 밖에 나가서 울었습니다.',
          '그런데 예수님은 다시 살아나신 뒤 베드로를 찾아오셔서 "네가 나를 사랑하느냐?" 하고 세 번 물으시고, 그를 다시 세워 주셨어요. 베드로의 실수는 끝이 아니었습니다.',
          '친구 사이도 비슷해요. 잘못했을 때 숨기면 관계가 멀어지고, 말하면 관계가 다시 시작됩니다. "미안해, 내가 그렇게 말해서 속상했지?" 이 한마디가 구긴 종이를 펴는 일이에요.',
          '놀림당했을 때는 참기만 하지 말고, 차분하게 "그 말은 기분 나빠"라고 말해 보세요. 그리고 다툰 뒤에는 내가 먼저 "같이 놀래?" 하고 물어보는 것도 용서예요.',
          '예수님이 우리를 먼저 용서하셨으니, 우리도 먼저 손을 내밀 수 있어요. 한 번에 다 잘되지 않아도 괜찮아요. 오늘 한 번 해 보면 돼요.'
        ],
        echo: '"미안하다고 말하는 건 지는 게 아니야. 다시 시작하는 거야." — 이 공과의 한 줄'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 오늘 마음에 남은 학교 일 하나를 적어 보세요. (놀림, 다툼, 숨기고 싶었던 일)',
          '② "그때 내 마음은 (        ) 했어요"에 알맞은 말을 넣어 보세요.',
          '③ 미안한 사람에게 할 말을 한 줄로 써 보세요. ("미안해, 내가 (        ) 해서 속상했지?")',
          '④ 구긴 종이에 그 일을 적고, 펴서 색칠한 뒤 책상에 붙여 보세요. 회복된 마음의 표시예요.'
        ],
        mission: '이번 주에 미안한 사람에게 한 번 먼저 말을 걸어 보세요. 그리고 잘못을 숨기고 싶을 때는 부모님이나 선생님께 "이거 말할 게 있어요" 하고 한 번 말해 보세요.'
      },
      prayer: '하나님, 학교에서 놀림과 다툼 속에 살아가는 저를 도와주세요. 상처받았을 때 미워하는 마음만 커지지 않게 하시고, 제가 잘못했을 때 숨기지 않고 말하게 해 주세요. 예수님이 저를 먼저 용서하셨으니 저도 먼저 손을 내미는 어린이가 되게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '놀림이나 따돌림이 반복되는 사안이면 수업에서만 다루지 말고 담임 선생님·학부모와 함께 해결해 주세요.',
        '"먼저 손 내밀기"를 강요하지 마세요. 상처가 큰 아이에게는 "지금은 말하는 것부터"로 안내해 주세요.',
        '준비물: 종이, 색연필, 구긴 종이 활동.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리 · 에베소서 4:32',
        body: '이 공과는 에베소서 4:32 말씀을 초등부 눈높이로 직접 풀어 썼습니다. 잘못을 말하는 부분은 요한일서 1:9을 함께 인용했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'After the teasing and the quarrel, put your hand out first',
      subtitle: 'When a friend hurts you, and when you are the one who was wrong — how to mend it instead of hiding it',
      audience: 'Primary, ages 8–13 · 25 minutes',
      verse: 'And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ’s sake hath forgiven you.',
      verseRef: 'Ephesians 4:32 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — what happened at school?',
        questions: [
          'Has a friend at school ever made fun of you? What did you say or do back?',
          'After a quarrel, have you gone days without speaking because you were still angry?',
          'Have you ever done something wrong and wanted to hide it so you would not be caught? How did hiding it feel?',
          'What kind of courage does it take to be the one who puts a hand out first?'
        ],
        activity: 'Scrunch and smooth — give each child a sheet of paper and let them scrunch it as hard as their anger at a friend. Smooth it out: the creases stay. Say, "Angry words leave creases like this. That is why saying sorry matters."'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Today’s verse says, "Be kind, tenderhearted, forgiving one another." Kind means "speaking gently"; tenderhearted means "noticing that the other person’s heart may be hurting".',
          'Forgiving is not saying "you did nothing wrong". It is saying, "I will not let this be the end of us."',
          'When I have done wrong I want to hide it — but hiding makes the heart heavier. 1 John 1:9 promises that if we confess, God forgives. Saying it out loud is the quickest way back.'
        ]
      },
      story: {
        heading: 'The story — after Peter said he did not know him',
        paragraphs: [
          'When Jesus was arrested, Peter said three times, "I do not know the man." He was afraid. Then the cock crowed, and he went outside and wept.',
          'Yet when Jesus rose, he came and found Peter, asked him three times, "Do you love me?", and set him on his feet again. Peter’s mistake was not the end of him.',
          'Friendships work the same way. Hiding a wrong pushes people apart; saying it starts the relationship again. "I am sorry — did it hurt when I said that?" is what smooths the creased paper.',
          'When you are the one being teased, do not only put up with it: say calmly, "That is unkind." And after a quarrel, asking first, "Shall we play again?" is forgiveness too.',
          'Jesus forgave us first, so we can put a hand out first. You do not have to get it all right at once — once today is enough.'
        ],
        echo: '"Saying sorry is not losing. It is starting again." — one line for this lesson'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write one thing from school that stayed with you today (teasing, a quarrel, something you wanted to hide).',
          '2. Fill in: "My heart felt (        ) then."',
          '3. Write one line to the person you are sorry to. ("I am sorry — it hurt when I (        ), did it not?")',
          '4. Write it on the creased paper, smooth it out, colour it in and stick it on your desk — the mark of a mended heart.'
        ],
        mission: 'This week, be the first to speak to the person you are sorry to. And when you want to hide a wrong, say once to a parent or teacher, "There is something I need to tell you."'
      },
      prayer: 'God, help me as I live among teasing and quarrels at school. When I am hurt, do not let only bitterness grow in me; and when I am the one who is wrong, help me to say it instead of hiding it. Since Jesus forgave me first, let me be a child who puts a hand out first. In Jesus’ name, amen.',
      tips: [
        'If teasing or exclusion is repeated, do not leave it in the classroom — work it through with the class teacher and the parents.',
        'Never force "put your hand out first". For a deeply hurt child, start with "saying it out loud".',
        'You will need: paper, crayons, the creased paper activity.'
      ],
      root: {
        heading: 'Where this lesson comes from · Ephesians 4:32',
        body: 'This lesson is written directly from Ephesians 4:32 for the primary class, with 1 John 1:9 alongside it for the part about confessing. The verses are public domain (개역한글 1961 and the World English Bible), so any church may print and adapt them.'
      }
    }
  },
  {
    id: 'seed-elementary-screens',
    seed: true,
    age: 'elementary',
    emoji: '⏰',
    minutes: 25,
    passage: 'Colossians 3:23',
    passageKo: '골로새서 3:23',
    source: '골로새서 3:23 · 에베소서 5:15-16 · 초등부 눈높이로 직접 쓴 공과 (본문: 개역한글, 퍼블릭 도메인)',
    ko: {
      title: '게임을 멈추고 숙제를 먼저 할 용기',
      subtitle: '유튜브·게임이 자꾸 손을 잡아끌 때, 내 하루를 내가 고르는 25분',
      audience: '초등부 8~13세 · 25분',
      verse: '무슨 일을 하든지 마음을 다하여 주께 하듯 하고 사람에게 하듯 하지 말라',
      verseRef: '골로새서 3:23 (개역한글)',
      intro: {
        heading: '도입 · 오늘도 그랬나요?',
        questions: [
          '오늘 숙제를 하기 전에 게임이나 유튜브를 몇 번 봤나요?',
          '"이것만 보고 할게" 하고 30분이 지나 버린 적 있나요?',
          '숙제를 미뤘을 때 마음이 편했나요, 아니면 계속 걸렸나요?',
          '내가 하루를 스스로 고르려면 무엇이 필요할까요?'
        ],
        activity: '"타이머 3분" — 숙제 한 가지만 정해 3분 동안 집중해 봅니다. 끝나면 "생각보다 짧지?" 하고 이야기해 보세요. 시작하는 것이 제일 어렵다는 것을 느끼게 해 주세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '골로새서 3:23은 "무슨 일을 하든지 마음을 다하여 주께 하듯 하라"고 합니다. 숙제도, 청소도, 게임도 내 하루를 하나님께 드리는 일이 될 수 있어요.',
          '꼭 "게임은 나쁘고 공부는 좋다"는 뜻은 아니에요. 하나님은 내가 무엇을 먼저 해야 하는지 스스로 고를 수 있는 사람이 되길 원하세요.',
          '시간은 사라지고 돌아오지 않아요. 하나님은 우리에게 "지혜롭게, 세월을 아끼라"(에베소서 5:15-16)고 하세요.',
          '그리고 잘못을 숨기고 싶을 때도 기억해요. 하나님은 숨긴 것보다 말한 것을 더 잘 다뤄 주세요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 작은 선택이 하루를 바꿔요',
        paragraphs: [
          '게임과 유튜브는 재미있어요. 재미있는 것이 죄는 아닙니다. 그런데 "재미있는 것"이 내가 하려던 일을 매번 이기게 되면, 하루가 내 것이 아니게 돼요.',
          '성경은 일을 하든지 쉬든지 다 하나님께 하듯 하라고 합니다. 그러니 숙제 20분, 게임 20분도 하나님 앞에서 당당하게 정할 수 있어요.',
          '시작이 어려울 때는 아주 작게 자르세요. "숙제 전부"가 아니라 "수학 한 문제"만요. 시작하면 3분이 지나 마음이 따라옵니다.',
          '부모님께 "숙제 다 하고 30분 할게" 하고 먼저 정해 말하면, 잔소리 대신 약속이 됩니다. 내가 정한 약속은 지키기가 더 쉬워요.',
          '실수로 시간을 다 써 버린 날도 있어요. 그때 숨기지 말고 "오늘은 못 했어요. 내일 아침에 할게요"라고 말해 보세요. 그 말이 다시 시작하는 힘이 됩니다.'
        ],
        echo: '"시작하는 데 3분이면 충분해. 나머지는 그 3분이 데려다줘." — 이 공과의 한 줄'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 어제 하루에 게임·유튜브·숙제에 쓴 시간을 대략 적어 보세요.',
          '② 내가 먼저 해야 할 일 세 가지를 순서대로 적어 보세요.',
          '③ "숙제 다 하고 30분 게임"처럼 가족과 지킬 약속을 한 줄로 써 보세요.',
          '④ 빈칸 채우기: "무슨 일을 하든지 마음을 다하여 (        )께 하듯 하라"'
        ],
        mission: '이번 주에 3일만 "숙제 먼저, 게임 나중"을 해 보고, 해낸 날 열매 나무 활동지 사과에 색칠해 보세요. 하루 못 지켰으면 숨기지 말고 가족에게 말해 보세요.'
      },
      prayer: '하나님, 재미있는 것을 좋아하는 저를 사랑해 주셔서 감사합니다. 오늘 제 하루를 제가 고를 수 있는 힘을 주세요. 숙제를 미루지 않고 먼저 시작하게 하시고, 게임과 유튜브도 즐겁게 하되 시간을 아끼는 지혜를 주세요. 못 지킨 날에는 숨기지 않고 솔직히 말하게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '게임·유튜브를 죄로 몰아가면 아이들이 말을 닫습니다. "무엇이든 하나님께 하듯"이라는 방향으로 진행해 주세요.',
        '시간 기록은 대략 적어도 괜찮다고 미리 말해 주세요. 정확한 숫자보다 "내가 고르고 있나"를 보는 활동입니다.',
        '준비물: 타이머, 색연필.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리 · 골로새서 3:23',
        body: '이 공과는 골로새서 3:23 말씀을 초등부 눈높이로 직접 풀어 썼고, 시간을 아끼는 부분은 에베소서 5:15-16을 함께 인용했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'The courage to stop the game and do the homework first',
      subtitle: 'When YouTube and games keep tugging your sleeve — twenty-five minutes on choosing your own day',
      audience: 'Primary, ages 8–13 · 25 minutes',
      verse: 'And whatsoever ye do, do it heartily, as to the Lord, and not unto men.',
      verseRef: 'Colossians 3:23 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — was it like that today?',
        questions: [
          'How many times did you look at a game or YouTube before you started your homework today?',
          'Have you ever said "just this one" and then half an hour had gone?',
          'When you put homework off, did your heart feel settled — or did it keep niggling at you?',
          'What would help you to choose your own day?'
        ],
        activity: 'The three-minute timer — pick one piece of homework and work at it for three minutes. Then ask, "Shorter than you thought, was it not?" Let them feel that starting is the hardest part.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Colossians 3:23 says, "Whatever you do, do it heartily, as to the Lord." Homework, tidying up, even a game can be part of a day offered to God.',
          'It does not mean "games bad, study good". God wants us to be people who can choose for ourselves what to do first.',
          'Time does not come back. God tells us to be wise and to make the most of the time (Ephesians 5:15-16).',
          'And when you want to hide a mistake, remember this too: God handles what we say far better than what we hide.'
        ]
      },
      story: {
        heading: 'The story — a small choice changes the day',
        paragraphs: [
          'Games and YouTube are fun, and fun is not a sin. But when the fun thing beats what I meant to do every single time, the day stops being mine.',
          'The Bible says to do everything as to the Lord, whether working or resting. So twenty minutes of homework and twenty minutes of game can both be decided honestly before God.',
          'When starting is hard, cut it very small — not "all my homework" but "one maths question". After three minutes your heart catches up.',
          'Tell your parents your plan first: "I will do my homework, then play for thirty minutes." That turns nagging into an agreement, and an agreement you made is easier to keep.',
          'There will be days you lose track of time. Do not hide it: say, "I did not manage it today — I will do it tomorrow morning." Those words are the strength to start again.'
        ],
        echo: '"Three minutes is enough to start. The rest of it follows those three minutes." — one line for this lesson'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Roughly note how long you spent yesterday on games, YouTube and homework.',
          '2. List, in order, the three things you should do first.',
          '3. Write one agreement with your family, like "homework first, then thirty minutes of game".',
          '4. Fill in the blank: "Whatsoever ye do, do it heartily, as to the (        )."'
        ],
        mission: 'This week, try "homework first, game after" on three days, and colour an apple on the fruit tree worksheet on the days you manage it. On a day you do not, say so to your family instead of hiding it.'
      },
      prayer: 'God, thank you for loving me even though I love fun things. Give me the strength to choose my own day. Help me to start my homework without putting it off, and give me wisdom to enjoy games and YouTube without losing time. On the days I fail, let me say so honestly instead of hiding it. In Jesus’ name, amen.',
      tips: [
        'Treating games as sin closes children down. Keep the direction at "whatever you do, as to the Lord".',
        'Say in advance that rough times are fine — this is about "am I choosing?", not about exact numbers.',
        'You will need: a timer, crayons.'
      ],
      root: {
        heading: 'Where this lesson comes from · Colossians 3:23',
        body: 'This lesson is written directly from Colossians 3:23 for the primary class, with Ephesians 5:15-16 for the part about making the most of the time. The verses are public domain (개역한글 1961 and the World English Bible), so any church may print and adapt them.'
      }
    }
  },
  {
    id: 'seed-romans-5-20',
    seed: true,
    age: 'youth',
    emoji: '🧽',
    minutes: 35,
    passage: 'Romans 5:20',
    passageKo: '로마서 5:20',
    source: '주일예배 「죄가 더한 곳에 은혜가 더욱 넘치다」(2026-11-29, 로마서 5:20) · 「은혜 불러오려 죄 짓겠느냐?」(2026-12-06, 로마서 6:1)',
    ko: {
      title: '시험 망친 날에도 은혜가 더 커요',
      subtitle: '성적표 앞에서 자책할 때, 그 자리에 더 큰 은혜가 와요',
      audience: '중고등부 14~19세 · 35분',
      verse: '율법이 들어온 것은 범죄를 더하게 하려 함이라 그러나 죄가 더한 곳에 은혜가 더욱 넘쳤나니',
      verseRef: '로마서 5:20 (개역한글)',
      intro: {
        heading: '도입 · 요즘 제일 자책하는 순간',
        questions: [
          '시험 성적표를 받았는데 친구보다 낮았던 적, 그때 머릿속에 무슨 말이 떠올랐나요?',
          '부모님께 실망시킨 것 같아 성적을 숨기거나 말을 돌려 말하고 싶었던 적이 있나요?',
          '인스타나 단톡방에서 친구들 잘 사는 모습을 보고 "나는 왜 이렇지" 하고 비교한 적 있나요?',
          '그 순간, 누군가 나에게 어떤 말을 해 주면 마음이 조금 풀릴 것 같나요?'
        ],
        activity: '종이 한 장에 최근 가장 자책했던 일을 한 줄로 적고, 아무도 안 보이게 접어서 상자에 넣습니다. "오늘 이 상자 안의 것들 위로 은혜를 이야기할 거야"라고 말해 주세요. 누가 무엇을 적었는지는 절대 읽지 않습니다.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '율법은 하나님이 주신 좋은 기준이지만, 기준은 내가 어디서 어긋났는지 정확히 보여 줍니다. 성적표처럼요.',
          '죄는 그 기준에서 벗어난 것이고, 은혜는 내가 받을 자격이 없는데도 하나님이 주시는 사랑입니다. 노력해서 따는 상이 아니라, 이미 놓여 있는 선물이에요.',
          '"죄가 더한 곳에 은혜가 더욱 넘쳤다"는 말은, 내 실수가 아무리 커도 예수님의 은혜가 그보다 더 크다는 뜻입니다. 내가 망친 것보다 하나님이 하실 일이 더 크다는 뜻이기도 합니다.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 불을 켜면 먼지가 보여요',
        paragraphs: [
          '어두운 방에 불을 켜면 먼지와 얼룩이 한꺼번에 보입니다. 그런데 불이 먼지를 만든 걸까요? 아닙니다. 불은 보여 주기만 했어요.',
          '율법도 그렇습니다. 기준이 들어오자 내가 어디서 어긋났는지가 더 많이 보입니다. 갑자기 내가 나빠진 게 아니라, 몰랐던 것이 보이기 시작한 거예요.',
          '문제는 그다음입니다. 보이는 것이 많아지면 우리는 스스로를 재단하기 시작합니다. "나는 안 돼", "역시 나는 못해". 그 자책이 공부도, 신앙도, 관계도 다 무겁게 만듭니다.',
          '그때 하나님이 말씀하십니다. "죄가 많이 보여서 더 아프지? 이제 더 안심해라. 그리스도의 은혜가 훨씬 크란다." 은혜는 자책을 없애 주는 게 아니라, 자책하는 나를 그대로 안아 줍니다.',
          '베드로는 예수님을 세 번이나 모른다고 했습니다. 그런데 예수님은 다시 찾아오셔서 "네가 나를 사랑하느냐?" 하고 물으시고 그를 다시 세워 주셨어요. 실수는 사람을 끝내지 못합니다. 그 위에 은혜가 덮입니다.'
        ],
        echo: '"율법아, 내 실수를 다 꺼내 봐. 여기 그리스도의 은혜가 있어!" — 주일예배 「죄보다 큰 은혜」에서'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 요즘 나를 가장 자책하게 만드는 것 하나를 적어 보세요. (성적, 친구 관계, 부모님과의 갈등…)',
          '② 그 옆에 로마서 5:20을 직접 옮겨 쓰세요.',
          '③ 그 글 위에 큰 하트를 그려 덮으세요. "은혜가 이걸 덮었어"라고 한 번 읽어 보세요.',
          '④ 이번 주에 나에게 해 줄 수 있는 작은 회복의 행동을 하나 정하세요. (제때 자고 일어나기, 친구에게 솔직히 말하기, 선생님께 물어보기)'
        ],
        mission: '이번 주에 결과가 나오는 날, 점수를 보기 전에 먼저 이렇게 기도해 보세요. "하나님, 결과보다 나를 먼저 봐 주세요." 그리고 부모님께 숨기고 싶은 일이 있으면, 숨기는 대신 "이번엔 이랬어요. 다음엔 이렇게 해 볼게요"라고 말해 보세요.'
      },
      prayer: '하나님, 성적과 비교 앞에서 저는 자주 저를 미워합니다. 오늘도 실수투성이인 저를 사랑해 주셔서 감사합니다. 제 실수를 숨기지 않고 예수님께 가져가게 해 주세요. 은혜가 제 실수보다 크다는 것을 알게 하시고, 친구의 성적을 부러워하기보다 함께 기뻐할 수 있는 마음을 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '성적 이야기는 민감합니다. 아이가 말한 점수나 등수를 절대 되풀이하지 말고, "그 자리에 은혜가 왔어"로만 받아 주세요.',
        '은혜가 크다고 일부러 실수해도 된다고 오해하지 않도록 로마서 6:1 "그럴 수 없느니라"를 한 줄로 꼭 덧붙여 주세요.',
        '상자에 적은 종이는 읽지 말고, 마지막에 함께 기도한 뒤 아이들이 직접 버리게 해 주세요.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '최근 주일예배 말씀을 중고등부 눈높이로 풀어 썼습니다. 로마서 5:20을 본문으로 전한 「죄가 더한 곳에 은혜가 더욱 넘치다」(2026-11-29)와, 이어서 전한 「은혜 불러오려 죄 짓겠느냐?」(2026-12-06)의 「죄보다 큰 은혜」 세 가지 — 죄를 비추는 율법, 은혜로 이끄는 율법, 더욱 넘치는 은혜 — 를 청소년의 성적·비교·자책 이야기로 옮겼습니다.'
      }
    },
    en: {
      title: 'Grace is bigger, even on the day the exam goes wrong',
      subtitle: 'When the mark on the paper makes you hate yourself, grace meets you there',
      audience: 'Youth, ages 14–19 · 35 minutes',
      verse: 'Moreover the law entered, that the trespass might abound. But where sin abounded, grace did much more abound.',
      verseRef: 'Romans 5:20 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — the moment you are hardest on yourself',
        questions: [
          'When your results came back lower than a friend’s, what did you start saying to yourself?',
          'Have you ever hidden a mark, or talked around it, because you felt you had let your parents down?',
          'Have you scrolled past people your age doing well and thought, "What is wrong with me?"',
          'In that moment, what would someone have to say for your chest to loosen a little?'
        ],
        activity: 'Give everyone a slip of paper and ask them to write, in one line, the thing they have been hardest on themselves about lately. Fold it so no one can see and drop it in a box. Say, "Today we are going to talk about grace over what is in this box." Never read the slips aloud.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'The law is God’s good standard, and a standard shows exactly where I have fallen short — like a marked exam paper.',
          'Sin is stepping outside that standard. Grace is the love God gives me when I have earned nothing. Not a prize for effort — a gift already placed in front of me.',
          '"Where sin abounded, grace did much more abound" means that however great my failure, the grace of Jesus is greater. It also means God has more to do with my life than my worst result.'
        ]
      },
      story: {
        heading: 'The story — turn on the light and you see the dust',
        paragraphs: [
          'Turn on a light in a dark room and you suddenly see the dust and the stains. But the light did not make the dust, did it? It only showed it.',
          'The law is like that light. When the standard came in, more of where I have gone wrong showed up — not because I had suddenly become worse, but because I could now see what was already there.',
          'The trouble comes next. When more wrong is visible, we start passing sentence on ourselves: "I am useless." "I never manage anything." That self-judgement makes study, faith and friendship all heavier.',
          'And then God says: "It hurts to see so much wrong, does it not? Now be at peace. The grace of Christ is far greater." Grace does not delete the self-judgement; it holds the self who is judging, just as they are.',
          'Peter said three times that he did not know Jesus. Yet Jesus came back to him, asked "Do you love me?", and set him on his feet again. A mistake does not finish a person. Grace covers it.'
        ],
        echo: '"Law, bring out every one of my mistakes. Here is the grace of Christ!" — from the Sunday message "Grace Greater Than Sin"'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write one thing that makes you hardest on yourself at the moment (a grade, a friendship, a row at home…).',
          '2. Copy Romans 5:20 beside it, in your own hand.',
          '3. Draw a large heart over it. Read once: "Grace has covered this."',
          '4. Choose one small act of recovery for this week (sleeping at a proper hour, telling a friend the truth, asking a teacher for help).'
        ],
        mission: 'This week, on the day results come out, pray before you look at the mark: "God, see me before you see the result." And if there is something you want to hide from your parents, say instead, "This is how it went — and this is what I will try next time."'
      },
      prayer: 'God, in front of marks and comparisons I am often my own harshest judge. Thank you for loving me today, mistakes and all. Help me to bring my mistakes to Jesus instead of hiding them. Let me know deep down that grace is bigger than my failures, and give me a heart that can be glad for a friend’s mark instead of envious. In Jesus’ name, amen.',
      tips: [
        'Marks are sensitive ground. Never repeat a score or a rank a young person has named — answer only with "grace met you there".',
        'Add one line from Romans 6:1 ("Shall we sin, that grace may abound? Certainly not!") so nobody hears "then mistakes do not matter".',
        'Do not read the slips in the box. Pray together at the end and let each person throw their own away.'
      ],
      root: {
        heading: 'Where this lesson comes from',
        body: 'This lesson unpacks recent Sunday messages for the youth class. "Where Sin Abounds, Grace Abounds Much More" (29 Nov 2026) took Romans 5:20 as its text, and the following message "Shall We Sin to Invite Grace?" (6 Dec 2026) set out three movements — the law that shows sin, the law that leads to grace, and grace that overflows — which became the story and the worksheet here, told through grades, comparison and self-judgement.'
      }
    }
  },
  {
    id: 'seed-romans-6-1-2',
    seed: true,
    age: 'youth',
    emoji: '🌱',
    minutes: 35,
    passage: 'Romans 6:1-2',
    passageKo: '로마서 6:1~2',
    source: '주일예배 「은혜 불러오려 죄 짓겠느냐?」(2026-12-06, 로마서 6:1~2) · 「죄가 더한 곳에 은혜가 더욱 넘치다」(2026-11-29, 로마서 5:20)',
    ko: {
      title: '은혜는 나중에 회개하려고 미뤄 두는 게 아니에요',
      subtitle: '시험·진로·단톡방 앞에서 “나중에 회개하면 되지” 싶을 때, 로마서 6:1~2가 건네는 말',
      audience: '중고등부 14~19세 · 35분',
      verse: '그런즉 우리가 무슨 말 하리요 은혜를 더하게 하려고 죄에 거하겠느뇨 그럴 수 없느니라 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요',
      verseRef: '로마서 6:1~2 (개역한글)',
      intro: {
        heading: '도입 · 요즘 내가 조용히 타협하는 순간',
        questions: [
          '숙제를 안 해 가고 “다음엔 하지 뭐” 하고 넘긴 적 있나요? 그때 마음이 편했나요, 아니면 계속 걸렸나요?',
          '단톡방에서 누군가를 뒷담화할 때, “나만 안 하면 되지” 하며 같이 웃어 넘긴 적 있나요?',
          '시험이나 진로 앞에서 “지금은 어쩔 수 없어, 나중에 신앙 잘하면 되지”라고 생각한 적 있나요?',
          '부모님이나 선생님 몰래 하는 일이 있는데, “하나님이 다 아신다”는 생각이 들 때 어떤 마음이 드나요?'
        ],
        activity: '종이 한 장에 “나중에 하지 뭐” 하고 넘긴 일 하나를 아무도 안 보이게 적어 봅니다. 누가 무엇을 적었는지는 읽지 않고, 오늘 이 종이에 적힌 마음 위에 은혜가 어떻게 임하는지 함께 이야기하겠다고 말해 주세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '로마서 5장은 “죄가 더한 곳에 은혜가 더욱 넘쳤다”고 말합니다. 그런데 바로 이어서 바울은 스스로 물어요. “그럼 은혜를 더 받으려고 죄를 더 지어도 되나요?”',
          '바울의 대답은 아주 짧습니다. “그럴 수 없느니라.” 은혜는 죄를 지어도 괜찮다고 허락해 주는 쪽지가 아니에요. 은혜는 우리를 죄에서 건져 내는 사랑입니다.',
          '“죄에 대하여 죽은 우리”라는 말은, 예수님이 죽으실 때 나의 옛 삶도 함께 끝났다는 뜻이에요. 이미 끝난 삶으로 돌아가 살 수는 없습니다. 은혜는 나를 발견한 그 자리에 그대로 두지 않아요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · “나중에 회개하면 되지”라는 마음',
        paragraphs: [
          '시험 기간에 성경 읽기를 잠시 접어 두고 “이번 시험만 끝나면 다시 할게요”라고 하는 마음, 단톡방에서 같이 웃으려고 친구 험담에 한마디 보태는 마음, 부모님이 모르는 일을 하면서 “나중에 잘하면 되지” 하고 넘기는 마음 — 다 비슷한 자리에서 시작합니다. “지금은 어쩔 수 없다”는 핑계예요.',
          '그 핑계가 무서운 이유는 죄를 크게 만들어서가 아니라, 마음을 조금씩 무디게 만들기 때문입니다. 처음엔 걸리던 일이 몇 번 지나면 아무렇지 않아져요. 양심이 없어지는 게 아니라, 소리를 내지 않게 되는 거예요.',
          '바울은 그 마음을 정확히 짚습니다. “은혜를 더하게 하려고 죄에 거하겠느뇨. 그럴 수 없느니라.” 은혜를 미루는 변명으로 쓰지 말라는 거예요.',
          '여기서 조심할 게 있어요. 이 말씀은 “실수하면 너는 자격 없어”라는 뜻이 아닙니다. 넘어졌을 때 우리는 여전히 은혜로 나아가요. 다만 은혜가 넘치기 때문에, 넘어지는 쪽으로 일부러 걸어가지는 않는다는 거예요.',
          '베드로는 세 번 부인했지만 다시 세워졌습니다. 은혜는 넘어진 사람을 일으킵니다. 그리고 일으킨 자리에서 이렇게 말해요. “이제 그 길로 다시 가지는 말자.”'
        ],
        echo: '“은혜는 내 죄를 덮는 사랑이지, 내 죄를 허락하는 쪽지가 아니에요.” — 주일예배 「은혜 불러오려 죄 짓겠느냐?」에서'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 요즘 “나중에 하지 뭐” 하고 넘긴 일 하나를 적어 보세요. (숙제, 단톡방, 부모님께 숨긴 일…)',
          '② 그 옆에 로마서 6:2를 직접 옮겨 쓰세요.',
          '③ 그 아래에 “은혜는 허락이 아니라 힘”이라고 한 줄 써 보세요.',
          '④ 이번 주에 그 일 대신 할 작은 행동을 하나 정하세요. (먼저 사과 문자 보내기, 숙제 먼저 하기, 단톡방에서 한 번 말리기)'
        ],
        mission: '이번 주에 “나중에 하면 되지” 싶은 순간이 오면 3초만 멈추고 이렇게 말해 보세요. “지금이 그 나중이야.” 그리고 한 번만 다른 선택을 해 보세요. 해냈으면 친구나 선생님에게 말해 보세요. 혼자보다 함께가 오래갑니다.'
      },
      prayer: '하나님, 저는 힘들 때마다 “나중에 회개하면 되지” 하며 마음을 접어 두곤 합니다. 은혜를 핑계로 쓰지 않게 해 주세요. 시험과 진로가 무서워도, 친구들 사이에서 혼자 남는 게 두려워도, 지금 이 자리에서 예수님을 선택하게 해 주세요. 넘어지면 다시 일으켜 주시고, 일으켜진 자리에서 다시는 그 길로 가지 않게 붙들어 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '“나중에 회개하면 되지”라고 아이가 말하면 혼내지 말고, 어떤 마음에서 그 말이 나왔는지 먼저 물어 주세요. 대개는 피곤이나 두려움에서 나온 말입니다.',
        '은혜를 강조하다 “죄 지어도 괜찮다”로 들리지 않도록, 은혜의 두 방향(덮어 주심 · 일으켜 세움)을 꼭 함께 이야기해 주세요.',
        '단톡방·SNS 이야기는 실제 사례가 나오기 쉽습니다. 친구 이름이나 학교·반 이름은 언급하지 않게 하고 상황만 이야기하게 하세요.',
        '준비물: 작은 종이, 필기도구. 시간이 짧으면 도입 질문 1·3번과 미션만 해도 충분합니다.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '2026년 12월 6일 주일예배 말씀 「은혜 불러오려 죄 짓겠느냐?」(로마서 6:1~2)를 중고등부 눈높이로 풀었습니다. 앞선 주일의 「죄가 더한 곳에 은혜가 더욱 넘치다」(로마서 5:20)와 이어지는 흐름으로, 넘치는 은혜가 죄를 허락하는 쪽지가 아니라 건져 내는 힘이라는 것을 청소년의 시험·진로·친구 관계 이야기로 옮겼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'Grace is not a rain check for later',
      subtitle: 'When exams, career pressure and group chats whisper “I can just say sorry later” — what Romans 6:1–2 says back',
      audience: 'Youth, ages 14–19 · 35 minutes',
      verse: 'What shall we say then? Shall we continue in sin, that grace may abound? May it never be! We who died to sin, how could we live in it any longer?',
      verseRef: 'Romans 6:1–2 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — the places I quietly settle for less',
        questions: [
          'Have you gone to class without the homework, thinking “I will do it next time”? Did that feel peaceful, or did it stay with you?',
          'When a group chat turns on someone, have you laughed along, telling yourself “at least I am not the one saying it”?',
          'Before an exam or a decision about your future, have you thought, “I cannot help it now — I will be a good Christian later”?',
          'Is there something you keep from your parents or teachers? What happens inside you when you remember that God already sees it?'
        ],
        activity: 'Give everyone a slip of paper and ask them to write, where no one can see, one thing they have put off with “I will do it later”. No one will read the slips. Say that today we are going to talk about what grace does over what is written there.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Romans 5 says that “where sin abounded, grace did much more abound”. And then Paul asks the question himself: does that mean we should sin more, so that grace can grow?',
          'His answer is very short: “May it never be!” Grace is not a note excusing sin. Grace is the love that pulls us out of it.',
          '“We who died to sin” means that when Jesus died, my old life ended with him. I cannot go back and live in a life that is already over. Grace never leaves me where it found me.'
        ]
      },
      story: {
        heading: 'The story — “I can just repent later”',
        paragraphs: [
          'Setting the Bible aside until exams are over, adding one line to a group chat so the laughter is not aimed at me, doing something my parents do not know about and thinking “I will make up for it later” — these all start in the same place: a reason that says, right now I have no other choice.',
          'What makes that reason dangerous is not that it makes sin bigger. It makes the heart slowly quieter. The first time something stings; after a few times it stops stinging. It is not that the conscience has gone — it has stopped speaking up.',
          'Paul names it exactly: “Shall we continue in sin, that grace may abound? May it never be!” Do not use grace as an excuse to wait.',
          'But be careful here. This verse does not mean “if you slip, you are out”. When we fall, we still come to grace. It means that because grace overflows, we do not walk towards the fall on purpose.',
          'Peter denied Jesus three times, and was set on his feet again. Grace lifts the one who fell — and then says, “let us not take that road again.”'
        ],
        echo: '“Grace is the love that covers my sin, not a note that permits it.” — from the Sunday message “Shall We Sin to Invite Grace?”'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write one thing you have been putting off with “I will do it later” (homework, a group chat, something hidden from your parents…).',
          '2. Copy Romans 6:2 beside it, in your own hand.',
          '3. Underneath, write one line: “Grace is not permission — it is power.”',
          '4. Choose one small thing to do instead this week (send the apology first, do the homework first, say one word to stop the teasing).'
        ],
        mission: 'This week, when the thought “I can do it later” comes, stop for three seconds and say, “This is the later.” Then make one different choice. When you do, tell a friend or a teacher — it lasts longer together than alone.'
      },
      prayer: 'God, when things get hard I fold my heart away and tell myself I will repent later. Do not let me use grace as an excuse. When exams and the future frighten me, when I am afraid of standing alone among friends, let me choose Jesus here, in this moment. Lift me up when I fall, and hold me so that I do not walk that road again. In Jesus’ name, amen.',
      tips: [
        'If a young person says “I can just repent later”, do not correct them first. Ask what is underneath it — usually tiredness or fear.',
        'So that “grace is great” does not sound like “sin is fine”, always tell both directions of grace: it covers, and it raises up.',
        'Group chats and social media bring real names up quickly. Ask the group to describe the situation without naming a friend, a school or a class.',
        'You need: small slips of paper, pens. Short on time? Questions 1 and 3 and the mission are enough.'
      ],
      root: {
        heading: 'Where this lesson comes from',
        body: 'This lesson unpacks the Sunday message of 6 December 2026, “Shall We Sin to Invite Grace?” (Romans 6:1–2), for the youth class. It follows the earlier message on Romans 5:20, “Where Sin Abounds, Grace Abounds Much More”, and carries the same point into exams, career pressure and friendship: overflowing grace is not a note that permits sin but the power that pulls us out of it. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely.'
      }
    }
  },
  {
    id: 'seed-romans-5-18-19',
    seed: true,
    age: 'youth',
    emoji: '👟',
    minutes: 35,
    passage: 'Romans 5:18-19',
    passageKo: '로마서 5:18~19',
    source: '주일예배 「아담의 불순종과 그리스도의 순종」(2026-11-22, 로마서 5:18~19)',
    ko: {
      title: '내 완벽함이 아니라, 그분의 순종이 나를 살려요',
      subtitle: '성적·외모·SNS 비교로 “나는 원래 안 돼” 싶을 때, 로마서 5:18~19가 건네는 말',
      audience: '중고등부 14~19세 · 35분',
      verse: '그런즉 한 범죄로 많은 사람이 정죄에 이른 것 같이 의의 한 행동으로 말미암아 많은 사람이 의롭다 하심을 받아 생명에 이르렀느니라 한 사람의 순종치 아니함으로 많은 사람이 죄인 된 것 같이 한 사람의 순종하심으로 많은 사람이 의인이 되리라',
      verseRef: '로마서 5:18~19 (개역한글)',
      intro: {
        heading: '도입 · “나는 원래 안 돼”가 올라오는 순간',
        questions: [
          '시험 성적이나 수행평가를 보고 “역시 나는 안 돼”라고 혼자 중얼거린 적 있나요? 그때 기분이 어땠나요?',
          '친구들 사진이나 SNS를 보다가 “나는 왜 저렇게 못 하지” 하고 비교한 적 있나요?',
          '누가 나를 칭찬해도 “운이 좋았지 뭐” 하고 넘긴 적 있나요? 칭찬을 받아들이기 어려운 이유는 뭘까요?',
          '부모님이나 선생님께 혼난 뒤에 “나는 원래 이런 애야” 하고 스스로를 정리해 버린 적 있나요?'
        ],
        activity: '종이 한 장에 요즘 나에게 가장 자주 하는 심한 말을 한 줄 적어 봅니다. 아무도 읽지 않는다고 먼저 말해 주세요. 다 적으면 종이를 뒤집어 두고, 오늘 이 말 대신 무엇을 들을 수 있는지 함께 찾아봅니다.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '바울은 인류를 바꾼 두 사람을 나란히 세웁니다. 한 사람은 아담, 또 한 사람은 예수님이에요. 아담 한 사람의 불순종으로 많은 사람이 죄인이 되었고, 예수님 한 사람의 순종으로 많은 사람이 의인이 되었습니다.',
          '여기에 복음의 핵심이 있어요. 내가 의인이 된 건 내가 잘해서가 아니라, 한 사람의 순종이 내 것이 되었기 때문입니다. 바울은 자격이 아니라 선물이라고 말해요.',
          '그러니 이 말씀은 “아무렇게나 살아도 된다”는 뜻이 아닙니다. 오히려 반대예요. 이미 사랑받은 사람이기 때문에, 자책하며 숨는 대신 솔직히 고백하고 다시 일어나는 겁니다.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 두 사람의 선택, 그리고 내 자리',
        paragraphs: [
          '성적표를 받은 날, 친구들 사진이 올라온 밤, 누군가와 비교가 시작되는 순간 — 그때 제일 먼저 올라오는 말이 있어요. “역시 나는 원래 안 돼.” 이 말은 습관처럼 나와서, 어느새 내 이름표가 됩니다.',
          '그런데 이 말이 무서운 건 틀려서가 아니라, 기준을 잘못 잡아서예요. 세상은 “네가 해낸 만큼만 네 가치”라고 계산기를 두드립니다. 그래서 한 번 미끄러지면 그동안 쌓은 게 다 무너진 기분이 들죠.',
          '바울은 그 계산기를 다른 자리에 내려놓습니다. 아담의 자리에 계신 한 사람의 순종이 나를 살렸다는 거예요. 내가 죄를 안 지어서 의인이 된 게 아니라, 예수님이 끝까지 순종하셔서 내가 의롭다 하심을 받았습니다.',
          '그러면 오늘 내가 못한 일은 내 가치를 정하지 못합니다. 실수는 내 이름표가 아니라, 아직 걷고 있는 자리예요. 넘어진 사람을 일으키는 게 은혜니까요.',
          '그래서 이 복음은 자책을 줄여 줍니다. “잘못하면 버림받을까 봐” 두려운 마음 대신, “이미 용납받았다”는 안도감 속에서 한 걸음이 나와요. 오늘은 잘해야 사랑받는 하루가 아니라, 사랑받기 때문에 다시 걷는 하루입니다.'
        ],
        echo: '“내가 잘해서가 아니라, 그분이 순종하셔서 나는 의인이 되었어요.” — 주일예배 「아담의 불순종과 그리스도의 순종」에서'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 오늘 실수했거나 다시 해 보고 싶은 일 하나를 적어 보세요. (시험, 발표, 친구와의 일…)',
          '② 그 옆에 로마서 5:19를 직접 옮겨 쓰세요.',
          '③ “내가 잘해서가 아니라, 그분의 순종으로”라고 한 줄 써 보세요.',
          '④ 이번 주에 다시 도전할 아주 작은 한 걸음을 정하세요. (틀린 문제 하나 다시 풀기, 먼저 사과하기, 오늘 한 번 거울 보고 “괜찮아”라고 말하기)'
        ],
        mission: '이번 주에 “나는 원래 안 돼”라는 말이 올라오면, 그 말을 그대로 믿지 말고 로마서 5장 19절을 천천히 한 번 읽어 보세요. 그리고 한 걸음만 다시 해 보세요. 한 걸음이면 충분합니다.'
      },
      prayer: '하나님, 저는 잘해야만 사랑받는다고 생각하며 스스로를 자주 몰아세웁니다. 성적도 외모도 친구들과의 비교도 저를 쉽게 지치게 해요. 하지만 예수님 한 분의 순종으로 제가 의롭다 하심을 받은 것을 오늘 다시 붙들게 해 주세요. 실수해도 숨지 않고 고백하며 다시 일어나게 하시고, 그 안도감으로 한 걸음씩 걷게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '“나는 원래 안 돼”라는 말이 나오면 바로 “그런 말 하지 마”라고 하지 말고, “언제부터 그렇게 생각했어?” 하고 물어 주세요. 대개는 비교가 시작된 장면이 있습니다.',
        '성적·외모 이야기는 실제 사례가 나오기 쉽습니다. 친구 이름이나 학교, 반 이름은 빼고 상황만 이야기하게 해 주세요.',
        '은혜를 강조할 때 “그럼 노력 안 해도 되네?”라는 질문이 꼭 나옵니다. “이미 사랑받은 사람이 감사해서 한 걸음 더 걷는 것”이라고 답해 주세요.',
        '준비물: 작은 종이, 필기도구, 색연필. 시간이 짧으면 도입 질문 1·2번과 미션만 해도 충분합니다.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '2026년 11월 22일 주일예배 말씀 「아담의 불순종과 그리스도의 순종」(로마서 5:18~19)을 중고등부 눈높이로 풀었습니다. 내가 잘해서 의인이 된 것이 아니라 한 사람의 순종으로 의롭다 하심을 받았다는 복음의 기준을, 청소년이 매일 만나는 성적·외모·SNS 비교와 자책의 자리로 옮겼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'His obedience, not my perfection, saves me',
      subtitle: 'When marks, looks and social media whisper “I am just not good enough” — what Romans 5:18–19 says back',
      audience: 'Youth, ages 14–19 · 35 minutes',
      verse: 'So then as through one trespass, all men were condemned; even so through one act of righteousness, all men were justified to life. For as through the one man’s disobedience many were made sinners, even so through the obedience of the one, many will be made righteous.',
      verseRef: 'Romans 5:18–19 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — the moment “I am just not good enough” arrives',
        questions: [
          'Have you looked at a test mark or a report and muttered to yourself, “of course I cannot do it”? How did that feel?',
          'Have you scrolled someone’s photos and thought, “why can I never be like that?”',
          'When someone praises you, do you brush it off with “I just got lucky”? Why is it hard to receive a good word?',
          'After being told off by a parent or a teacher, have you closed the subject with “that is just who I am”?'
        ],
        activity: 'Give everyone a slip of paper and ask them to write, where no one can see, the harshest thing they have said to themselves lately. Say first that no one will read the slips. Then turn them face down and spend the lesson finding what can be heard instead.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Paul sets two men side by side: Adam and Jesus. Through one man’s disobedience many were made sinners; through one man’s obedience many are made righteous.',
          'That is the heart of the gospel. I am not righteous because I did well, but because the obedience of one person has become mine. Paul calls it a gift, not a qualification.',
          'So this is not “then anything goes”. It is the opposite: because I am already loved, I can stop hiding in shame, say the truth, and get up again.'
        ]
      },
      story: {
        heading: 'The story — two choices, and the place I stand',
        paragraphs: [
          'The day the marks come out, the night everyone’s photos go up, the moment a comparison starts — the first sentence that arrives is “I am just not good enough”. It comes like a habit, and soon it becomes a name tag.',
          'What makes that sentence dangerous is not that it is rude. It is that it uses the wrong measure. The world taps its calculator: your worth is what you produce. So one slip and it feels as if everything you built has come down.',
          'Paul puts the calculator down somewhere else. The obedience of the one who stands where Adam stood has saved me. I am not righteous because I avoided sin, but because Jesus obeyed to the end and I am counted righteous in him.',
          'Which means what I failed at today cannot decide what I am worth. A mistake is not my name tag — it is simply the place where I am still walking. Grace is what lifts a person who has fallen.',
          'So this gospel makes shame quieter. Instead of “what if I am abandoned for getting it wrong”, there is the relief of “I am already accepted” — and out of that relief comes one step. Today is not a day to earn love. It is a day to walk again because you are loved.'
        ],
        echo: '“Not because I did well, but because he obeyed, I am counted righteous.” — from the Sunday message “Adam’s Disobedience and Christ’s Obedience”'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write one thing you got wrong today, or one thing you want to try again (a test, a presentation, something with a friend…).',
          '2. Copy Romans 5:19 beside it, in your own hand.',
          '3. Underneath, write one line: “Not because I did well, but because he obeyed.”',
          '4. Choose one very small step to take again this week (redo one question you got wrong, say sorry first, tell the mirror once today, “it is all right”).'
        ],
        mission: 'This week, when “I am just not good enough” arrives, do not believe it straight away. Read Romans 5:19 slowly, once, and take one step again. One step is enough.'
      },
      prayer: 'God, I often drive myself hard because I think I am only loved when I do well. Marks, looks and comparisons wear me out quickly. Today let me hold again the truth that I am counted righteous through the obedience of Jesus alone. When I get it wrong, let me confess it instead of hiding and get up again, and let me walk one step at a time out of that relief. In Jesus’ name, amen.',
      tips: [
        'When a young person says “I am just not good enough”, do not correct the words first. Ask, “when did you start thinking that?” — there is usually a scene where the comparing began.',
        'Marks and looks bring real names up quickly. Ask the group to describe the situation without naming a friend, a school or a class.',
        'The question “so I do not have to try, then?” always comes. Answer: “a person who is already loved takes one more step out of gratitude.”',
        'You need: small slips of paper, pens, colouring pencils. Short on time? Questions 1 and 2 and the mission are enough.'
      ],
      root: {
        heading: 'Where this lesson comes from',
        body: 'This lesson unpacks the Sunday message of 22 November 2026, “Adam’s Disobedience and Christ’s Obedience” (Romans 5:18–19), for the youth class. The gospel measure — righteous not because I did well, but because one man obeyed — is carried into the marks, looks and social media comparisons teenagers meet every day. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely.'
      }
    }
  },
  {
    id: 'seed-romans-5-17',
    seed: true,
    age: 'youth',
    emoji: '👑',
    minutes: 35,
    passage: 'Romans 5:17',
    passageKo: '로마서 5:17',
    source: '주일설교 「그리스도의 생명으로 왕노릇하다」(2026-11-15, 로마서 5:17)',
    ko: {
      title: '감정과 상황에 끌려다니지 않고, 생명으로 다스리는 법',
      subtitle: '기분에 휘둘리는 하루, 단톡방·SNS 눈치에 지칠 때 — 로마서 5:17이 건네는 말',
      audience: '중고등부 14~19세 · 35분',
      verse: '한 사람의 범죄를 인하여 사망이 그 한 사람으로 말미암아 왕노릇 하였은즉 더욱 은혜와 의의 선물을 넘치게 받는 자들이 한 분 예수 그리스도로 말미암아 생명 안에서 왕노릇 하리로다',
      verseRef: '로마서 5:17 (개역한글)',
      intro: {
        heading: '도입 · 오늘 나를 움직인 건 누구였나',
        questions: [
          '오늘 아침에 일어나서 지금까지, 기분이 확 올라갔다 내려간 순간이 있었나요? 무엇 때문이었나요?',
          '시험 성적, 친구의 한마디, 단톡방에서 나만 빠진 대화 — 어떤 일이 하루를 가장 크게 흔드나요?',
          '기분이 나쁠 때 나는 무엇을 하나요? (폰 보기, 방에 틀어박히기, 짜증 내기, 아무것도 안 하기…)',
          '“오늘은 내가 내 마음을 다스렸다”고 말할 수 있는 날이 있나요? 그날은 무엇이 달랐나요?'
        ],
        activity: '종이를 세로로 나누고 왼쪽에는 “오늘 나를 흔든 것”, 오른쪽에는 “그때 내가 한 일”을 적어 봅니다. 다 적은 뒤 오른쪽 칸에 “그래도 괜찮았던 이유”를 하나씩 더 적어 봅니다. 서로 읽지 않아도 된다고 먼저 말해 주세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '바울은 로마서 5장에서 두 가지 왕노릇을 이야기합니다. 한 사람의 범죄로 사망이 왕처럼 군림했고, 그 뒤에 은혜와 의의 선물을 넘치게 받는 사람들이 생명 안에서 왕노릇 합니다. 여기서 “왕노릇”은 남을 지배하는 힘이 아니라, 나를 흔드는 것들에게 끌려다니지 않는 자유예요.',
          '중요한 건 순서입니다. 우리가 먼저 강해져서 왕이 되는 게 아니라, 이미 은혜와 의의 선물을 받았기 때문에 왕노릇 합니다. 자격을 갖춘 뒤에 시작하는 게 아니라, 선물을 받은 사람이 그 자리에서 시작하는 거예요.',
          '그래서 이 말씀은 “기분이 안 나쁘게 살아라”는 뜻이 아닙니다. 화가 나고 불안한 건 자연스러운 일이에요. 다만 그 감정이 내 하루의 왕이 되지 않게, 예수님이 내 안에 계신 그 자리에서 한 번 더 고를 수 있다는 뜻입니다.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 기분은 왕이 아니라 손님',
        paragraphs: [
          '아침에 받은 문자의 한마디, 조회 시간에 스친 친구의 표정, 단톡방에서 나만 모르는 이야기. 그 작은 일 하나로 하루의 색이 완전히 바뀌는 날이 있어요. 그때 우리는 “내가 왜 이렇게까지 흔들리지?” 하고 한 번 더 자책합니다.',
          '그런데 성경은 그 흔들림을 이상하게 보지 않습니다. 사망이 왕노릇 하던 세상에서 태어났기 때문이에요. 문제는 흔들리는 마음이 아니라, 그 마음이 내 하루의 결정권을 다 가져간다는 것입니다. 기분이 나쁘면 공부도, 인사도, 기도도 다 멈춰 버리죠.',
          '로마서 5:17은 그 자리에 다른 왕을 세웁니다. 은혜와 의의 선물을 받은 사람이 생명 안에서 왕노릇 한다고 말해요. 이 왕은 나를 몰아세우지 않습니다. 이미 사랑받은 사람이라는 자리에서, 오늘 할 수 있는 한 가지를 다시 고르게 합니다.',
          '그래서 오늘의 목표는 “기분 좋은 하루”가 아니라 “기분에게 하루를 넘겨주지 않는 하루”예요. 화가 나도 인사는 할 수 있고, 불안해도 숙제 한 장은 펼 수 있습니다. 그 한 번의 선택이 왕노릇이에요.',
          '그리고 이건 혼자 하는 게 아닙니다. 한 분 예수 그리스도로 말미암아, 그 생명 안에서 하는 것입니다. 오늘 내가 그 왕좌에 새로 앉는 게 아니라, 이미 앉아 계신 분과 함께 사는 거예요.'
        ],
        echo: '“오늘 내 기분은 손님이지, 왕이 아니에요.” — 로마서 5:17을 한 줄로'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 오늘 나를 가장 크게 흔든 일을 한 줄로 적어 보세요. (성적, 친구, 단톡방, 부모님과의 일…)',
          '② 그 옆에 그때 하고 싶었던 행동과 실제로 한 행동을 나눠 적어 보세요.',
          '③ 로마서 5:17을 옮겨 쓰고, “생명 안에서 왕노릇 한다”를 내 말로 한 줄 바꿔 보세요.',
          '④ 이번 주에 기분이 확 나빠지는 순간에 해 볼 “3초 선택” 하나를 정하세요. (숨 한 번 쉬고, 물 한 잔 마시고, 방에서 나가 보기)'
        ],
        mission: '이번 주에 기분이 갑자기 가라앉거나 화가 올라올 때, 3초만 멈추고 이렇게 말해 보세요. “지금 내 기분은 손님이야. 왕이 아니야.” 그리고 할 수 있는 가장 작은 한 가지를 해 보세요. 한 번이면 충분합니다.'
      },
      prayer: '하나님, 오늘 저는 성적과 친구의 한마디와 단톡방의 눈치에 제 하루를 자주 넘겨주었습니다. 기분이 나쁘면 아무것도 못 하는 제가 부끄럽기도 합니다. 하지만 예수님 한 분으로 말미암아 저는 이미 은혜와 의의 선물을 받은 사람입니다. 오늘은 그 감정이 제 왕좌에 앉지 못하게 하시고, 생명 안에서 한 번 더 고르게 해 주세요. 작은 한 가지부터 시작하게 하소서. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '청소년에게 “기분 조절”은 훈계로 들리기 쉽습니다. “기분이 나쁜 건 네 잘못이 아니야. 다만 오늘 결정권을 누구에게 줄지가 중요해”라고 말해 주세요.',
        '단톡방·SNS 이야기가 나오면 구체적인 대화 내용이나 친구 이름은 묻지 말고, “그때 어떤 마음이었어?”로만 물어 주세요. 캡처를 보여 달라고 하지 마세요.',
        '“그럼 화내면 안 되는 거예요?”라는 질문이 꼭 나옵니다. “화는 느낄 수 있어. 화가 나도 다정하게 말하는 게 왕노릇이야”라고 답해 주세요.',
        '준비물: 종이, 필기도구. 시간이 짧으면 도입 질문 1·3번, 본문 설명 첫 문단, 3초 선택 미션만 해도 충분합니다.',
        '아래 “가정용 1장 요약”은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 “숙제 검사”가 아니라 “3분 나눔”이라고 먼저 설명해 주시면 좋습니다.'
      ],
      family: {
        heading: '가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔',
        lead: '주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.',
        points: [
          '① 함께 읽기 (30초) — 로마서 5:17을 한 사람씩 소리 내어 읽습니다. 아이가 어려워하면 부모가 읽고, 아이는 “생명 안에서 왕노릇”만 따라 읽습니다.',
          '② 한 가지 묻기 (1분) — 부모: “오늘 화가 나거나 속상했던 일 있었어?” 아이가 말하면 조언하지 말고 “그랬구나”로만 받아 줍니다.',
          '③ 함께 말하기 (1분) — “기분은 손님이야, 왕이 아니야”를 함께 말해 보고, 오늘 기분에게 하루를 넘기지 않은 순간을 하나씩 찾아봅니다.',
          '④ 이번 주 약속 (30초) — “기분이 확 나빠질 때 3초 멈추기”를 가족 규칙으로 정하고, 저녁에 한 번만 서로 확인합니다.'
        ],
        note: '부모님께 — 이 나눔은 훈계 시간이 아닙니다. 아이가 오늘 느낀 감정을 이름 붙여 주는 것만으로 충분하고, 부모가 먼저 “나도 오늘 화가 났었어”라고 말해 주면 아이가 훨씬 편하게 이야기합니다.'
      },
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '2026년 11월 15일 주일설교 「그리스도의 생명으로 왕노릇하다」(로마서 5:17)를 중고등부 눈높이로 풀었습니다. 사망이 왕노릇 하던 자리에서 은혜와 의의 선물을 받은 사람이 생명 안에서 왕노릇 한다는 복음의 기준을, 청소년이 매일 만나는 성적·친구·단톡방·SNS의 흔들림으로 옮겼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'Reigning in Life, Not Ruled by Moods',
      subtitle: 'When a day is decided by a mark, a message or a group chat — what Romans 5:17 says back',
      audience: 'Youth, ages 14–19 · 35 minutes',
      verse: 'For if by the trespass of the one, death reigned through the one; much more will those who receive the abundance of grace and of the gift of righteousness reign in life through the one, Jesus Christ.',
      verseRef: 'Romans 5:17 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — who moved me today?',
        questions: [
          'From the moment you woke up until now, was there a point where your mood jumped up or dropped? What caused it?',
          'A mark, one sentence from a friend, a group chat you were left out of — what shakes a day the most for you?',
          'What do you do when you feel bad? (scroll, shut yourself in your room, snap at someone, do nothing…)',
          'Is there a day you could say “today I ruled my own heart”? What was different about it?'
        ],
        activity: 'Split a page down the middle. On the left write “what shook me today”, on the right “what I did then”. Then add one more line on the right: “why it was still all right”. Say first that no one has to read theirs aloud.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'In Romans 5 Paul speaks of two reigns. Through one man’s trespass, death reigned like a king; then those who receive the abundance of grace and the gift of righteousness reign in life. “Reign” here is not power over other people — it is the freedom of not being dragged around by whatever shakes me.',
          'The order matters. We do not become king by getting strong first; we reign because we have already received the gift of grace and righteousness. It does not start once we qualify — it starts in the person who has received the gift.',
          'So this verse does not mean “never feel bad”. Anger and anxiety are human. It means the feeling does not have to take the throne of your day: in the place where Jesus is in you, you can choose once more.'
        ]
      },
      story: {
        heading: 'The story — a mood is a guest, not a king',
        paragraphs: [
          'One line in a message in the morning, a friend’s face in the corridor, a group chat where everyone knew but you. One small thing can repaint a whole day, and then we blame ourselves on top of it: “why am I this easily shaken?”',
          'Scripture does not find that shaking strange. We were born into a world where death reigned. The problem is not that we have feelings — it is when a feeling takes all the decision-making of the day. Bad mood, and study stops, greetings stop, prayer stops.',
          'Romans 5:17 puts another king in that place. The one who receives the gift reigns in life — and this king does not drive you. From the place of already being loved, he lets you choose one thing you can do today.',
          'So the aim today is not “a happy day” but “a day I did not hand over to my mood”. Angry, and you can still say hello. Anxious, and you can still open one page of homework. That one choice is reigning.',
          'And it is not done alone. It is through the one, Jesus Christ, in his life. You are not climbing onto the throne today; you are living with the one already seated there.'
        ],
        echo: '“Today my mood is a guest, not a king.” — Romans 5:17 in one line'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write one line: the thing that shook you most today (a mark, a friend, a group chat, something at home…).',
          '2. Beside it, write separately what you wanted to do and what you actually did.',
          '3. Copy Romans 5:17, then rewrite “reign in life” in your own words.',
          '4. Choose one “three-second choice” for this week when your mood drops (breathe once, drink a glass of water, step out of the room).'
        ],
        mission: 'This week, when your mood suddenly drops or anger rises, stop for three seconds and say: “My mood is a guest right now. Not a king.” Then do the smallest thing you can. Once is enough.'
      },
      prayer: 'God, today I handed my day over to marks, to one sentence from a friend, to what a group chat thought of me. I am ashamed that a bad mood can stop me doing anything. But through Jesus alone I am someone who has received the abundance of grace and the gift of righteousness. Today, do not let that feeling take my throne; let me choose once more in your life. Start me with one small thing. In Jesus’ name, amen.',
      tips: [
        '“Managing your mood” can sound like a scolding to a teenager. Say instead: “Feeling bad is not your fault. What matters is who you hand the controls to today.”',
        'When group chats and social media come up, do not ask for the messages or the friend’s name. Ask only, “how did you feel then?” Never ask them to show a screenshot.',
        'The question “so I am not allowed to be angry?” always comes. Answer: “You can feel angry. Speaking kindly while angry — that is reigning.”',
        'You need: paper and pens. Short on time? Questions 1 and 3, the first paragraph of the word, and the three-second mission are enough.',
        'Print the “One-page family summary” below and send it home. Tell parents first that it is a three-minute conversation, not homework checking.'
      ],
      family: {
        heading: 'One-page family summary · three minutes together',
        lead: 'One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.',
        points: [
          '1) Read together (30 seconds) — take turns reading Romans 5:17 aloud. If it is hard for your child, you read it and they repeat “reign in life”.',
          '2) One question (1 minute) — parent: “Was there anything today that made you angry or upset?” When they answer, do not advise; just receive it with “I see.”',
          '3) Say it together (1 minute) — say “a mood is a guest, not a king” together, then each find one moment today when you did not hand the day to your mood.',
          '4) This week’s promise (30 seconds) — make “stop for three seconds when the mood drops” a family rule, and check in once in the evening.'
        ],
        note: 'For parents — this is not a lecture. Naming what your child felt today is already enough, and if you go first with “I was angry today too”, they will talk far more easily.'
      },
      root: {
        heading: 'Where this lesson comes from',
        body: 'This lesson unpacks the Sunday message of 15 November 2026, “Reigning through the Life of Christ” (Romans 5:17), for the youth class. The gospel measure — that those who receive the gift of grace and righteousness reign in life, where death once reigned — is carried into the marks, friendships, group chats and social media that shake a teenager’s day. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely.'
      }
    }
  },
  {
    id: 'seed-matthew-14-22-33',
    seed: true,
    age: 'youth',
    emoji: '🌊',
    minutes: 40,
    passage: 'Matthew 14:22-33',
    passageKo: '마태복음 14:22-33',
    source: '주일예배 「환난 중에도 즐거워함」(2026-09-20, 로마서 5:3-4) · 「하나님의 영광의 소망」(2026-09-13)',
    ko: {
      title: '진로가 안 보이는 밤에도 손을 놓지 않으세요',
      subtitle: '단톡방에서 나만 빠진 것 같고, 앞이 안 보일 때 — 예수님이 먼저 걸어오세요',
      audience: '중고등부 14~19세 · 40분',
      verse: '예수께서 즉시 일러 가라사대 안심하라 내니 두려워 말라',
      verseRef: '마태복음 14:27 (개역한글)',
      intro: {
        heading: '도입 · 요즘 밤에 생각나는 것',
        questions: [
          '친구들은 다 진로를 정한 것 같은데 나만 모르는 것 같았던 적, 있나요?',
          '단톡방에서 내 말에 아무도 답을 안 하거나, 나만 빠지고 사진이 올라온 걸 봤을 때 어떤 기분이었나요?',
          '친구들 앞에서 말 실수하고 나서 몇 시간 동안 그 장면만 떠오른 적 있나요?',
          '그런 밤에 누구에게도 말 못 하고 혼자 정리했던 적이 있다면, 그때 가장 듣고 싶었던 말은 뭐였나요?'
        ],
        activity: '손잡고 걷기 — 한 사람은 눈을 감고, 다른 사람이 손을 잡고 교실을 한 바퀴 인도합니다. 눈을 감으면 무섭지만 손을 잡고 있으면 걸을 수 있다는 것을 몸으로 느껴 보세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '예수님이 제자들에게 먼저 배를 타고 건너가라고 하셨습니다. 순종해서 탄 배였는데 한밤중에 큰 풍랑이 왔어요.',
          '예수님은 산에서 기도하시다가 새벽 3~6시, 바다 위를 걸어 제자들에게 오셨습니다. 가장 무서운 시간에 먼저 오셨어요.',
          '"안심하라 내니 두려워 말라"는 "내가 여기 있다, 용기를 내라"는 뜻입니다. 상황이 바뀌기 전에 먼저 오시는 분이에요.',
          '베드로가 물 위를 걷다가 바람을 보고 빠졌을 때, 예수님이 즉시 손을 내밀어 붙잡으셨습니다. 그리고 배에 오르시자 바람이 그쳤어요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 먼저 걸어오시는 예수님',
        paragraphs: [
          '제자들은 예수님이 시키셔서 배를 탔습니다. 그런데 순종했는데도 폭풍을 만났어요. 힘든 일이 내가 잘못해서만 오는 건 아닙니다.',
          '고등학생의 밤도 비슷합니다. 아무 잘못 없이도 성적은 흔들리고, 친구 관계는 어긋나고, 진로는 안 보입니다. 밤새 노를 저어도 배가 나아가지 않는 것 같은 날이 있어요.',
          '제자들이 지쳐 있을 때 예수님은 그들을 보시고 바다 위를 걸어오셨어요. 무서운 시간에, 먼저 오셨어요.',
          '제자들은 유령인 줄 알고 소리쳤지만, 예수님은 "안심하라 내니 두려워 말라" 하고 부르셨어요. 이 말은 "네가 정리하고 나면 오겠다"가 아니라 "내가 지금 여기 있다"입니다.',
          '베드로는 "주여 나를 명하사 물 위로 오라" 하고 말했어요. 예수님이 "오라" 하시자 정말 물 위를 걸었습니다. 그런데 바람을 보고 무서워지자 빠져들었어요.',
          '"주여 나를 구원하소서!" 하고 외치자 예수님이 즉시 손을 내밀어 붙잡으셨습니다. 함께 배에 오르시자 바람이 그쳤어요.',
          '우리가 주님을 꼭 붙들고 있는 것 같지만, 사실은 주님이 우리를 붙들고 계십니다. 그래서 오늘 밤 단톡방이 조용해도, 진로가 아직 안 보여도, 손은 놓이지 않습니다.'
        ],
        echo: '"우리 스스로 주님을 붙들고 있는 것 같지만, 실상은 하나님께서 우리를 꼭 붙들고 계십니다." — 주일예배 「환난 중에도 즐거워함」에서'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 내 마음의 파도 세 가지를 파도 그림 안에 적어 보세요. (진로, 성적, 친구 관계, 단톡방…)',
          '② 파도 위에 두 손을 그려 보세요. 왼손은 내 손, 오른손은 예수님 손. 꼭 잡게 색칠하세요.',
          '③ 순서 맞추기: ( ) 배를 탐 ( ) 풍랑 ( ) 예수님이 걸어오심 ( ) 베드로가 빠짐 ( ) 손을 붙드심 ( ) 바람이 그침',
          '④ 빈칸 채우기: "안심하라 내니 (        ) 말라"'
        ],
        mission: '이번 주에 마음이 무너지는 순간이 오면 "주여 나를 구원하소서" 하고 한 번 말해 보세요. 그리고 혼자인 것 같은 친구에게 먼저 "너 요즘 어때?" 하고 말 걸어 보세요. 단톡방에서 답 없는 친구에게 답을 달아 주는 것도 같은 일이에요.'
      },
      prayer: '주님, 진로가 안 보이고 친구 사이에서 혼자인 것 같은 밤에도 저는 혼자가 아니라는 것을 알려 주셔서 감사합니다. 풍랑 같은 날에도 먼저 찾아오시고 손을 잡아 주시는 예수님을 바라보게 해 주세요. 바람을 보지 말고 주님을 보게 하시고, 넘어질 때 부르짖는 믿음을 주세요. 저도 혼자인 친구에게 먼저 손을 내미는 사람이 되게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '진로·단톡방 이야기는 실제로 아픈 경험이 있을 수 있습니다. 누가 어떤 이야기를 했는지 교실 밖으로 나가지 않게 미리 약속해 주세요.',
        '손잡고 걷기 활동은 교실 안에서만, 천천히 하도록 지도해 주세요.',
        '베드로를 나무라지 않는 분위기로 진행하세요. "믿음이 작아도 주님이 잡아 주신다"가 이 공과의 중심입니다.'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '주일예배 「환난 중에도 즐거워함」(2026-09-20)에서 전한 "하나님께서 우리를 꼭 붙들고 계신다"는 말씀과 「하나님의 영광의 소망」(2026-09-13)의 소망 이야기를 중심으로, 마태복음 14장의 풍랑 사건을 중고등부 눈높이로 풀었습니다.'
      }
    },
    en: {
      title: 'He does not let go, even on a night with no future in sight',
      subtitle: 'When you seem to be the only one left out of the group chat, and when you cannot see the way ahead',
      audience: 'Youth, ages 14–19 · 40 minutes',
      verse: 'But immediately Jesus spoke to them, saying, "Cheer up! It is I! Do not be afraid."',
      verseRef: 'Matthew 14:27 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — what comes to mind at night',
        questions: [
          'Have you ever felt that everyone else has their future sorted and you are the only one who does not?',
          'When nobody replied to you in the group chat, or you saw a photo of everyone but you, how did that feel?',
          'After saying the wrong thing in front of friends, have you replayed it for hours afterwards?',
          'If you have had a night like that and could not tell anyone, what did you most want to hear?'
        ],
        activity: 'Walk holding hands — one person closes their eyes while another leads them once around the room. With your eyes shut it is frightening, but holding a hand you can walk.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Jesus told the disciples to get into the boat first and cross over. They obeyed — and in the middle of the night a great storm came.',
          'Jesus was praying on the mountain, and in the fourth watch of the night he walked on the sea to reach them. In the most frightening hour, he came first.',
          '"Cheer up! It is I! Do not be afraid" means "I am here — take courage." He comes before the situation changes.',
          'When Peter walked on the water, saw the wind and began to sink, Jesus immediately stretched out his hand and caught him. And when he got into the boat, the wind ceased.'
        ]
      },
      story: {
        heading: 'The story — Jesus walks to us first',
        paragraphs: [
          'The disciples were in that boat because Jesus had sent them. They obeyed, and still the storm came. Hard days do not only come because we did something wrong.',
          'A teenager’s night is much the same. With no wrongdoing at all, grades wobble, friendships go wrong and the future disappears from view. There are nights it feels as though you rowed all night and the boat has not moved.',
          'When they were worn out, Jesus saw them and came walking on the sea — in the frightening hour, he came first.',
          'They cried out, thinking it was a ghost, and he called, "Cheer up! It is I! Do not be afraid." That is not "I will come once you have sorted yourself out" — it is "I am here now."',
          '"Lord, if it is you, command me to come to you on the water." Jesus said, "Come." And Peter walked — until he looked at the wind and began to sink.',
          '"Lord, save me!" he shouted, and immediately Jesus stretched out his hand and caught him. When they climbed into the boat, the wind ceased.',
          'It feels as though we are holding on to the Lord, but in truth the Lord is holding on to us. So tonight, even if the group chat is silent and the future is hidden, the hand is not let go.'
        ],
        echo: '"It feels as though we are holding on to the Lord, but in truth God is holding on to us." — from the Sunday message "Rejoicing in Tribulation"'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write three waves of your own heart inside the wave picture (the future, grades, friendships, the group chat…).',
          '2. Draw two hands above the waves — your hand and Jesus’ hand — and colour them so they hold on to each other.',
          '3. Put the story in order: ( ) they got into the boat ( ) the storm ( ) Jesus walked over ( ) Peter sank ( ) Jesus caught him ( ) the wind stopped',
          '4. Fill in the blank: "Cheer up! It is I! Do not be (        )."'
        ],
        mission: 'This week, when a moment comes that knocks you down, say once, "Lord, save me." Then be the first to say to someone who seems alone, "How have you been lately?" Replying to the person nobody answers in the group chat is the same thing.'
      },
      prayer: 'Lord, thank you for showing me that I am not alone on the nights when the future is hidden and I seem to be on my own among friends. On stormy days, let me look at Jesus, who comes to me first and takes my hand. Let me look at you rather than at the wind, and give me the faith to cry out when I start to sink. Make me someone who puts a hand out first to a friend who is alone. In Jesus’ name, amen.',
      tips: [
        'The future and group chats can be real wounds. Agree beforehand that nothing anyone says leaves the room.',
        'Keep the hand-holding walk inside the room and at a walking pace.',
        'Do not scold Peter — the heart of this lesson is "small faith, but the Lord catches him".'
      ],
      root: {
        heading: 'Where this lesson comes from',
        body: 'The centre of this lesson is the Sunday message "Rejoicing in Tribulation" (20 Sep 2026) — that God is holding on to us — together with the hope of "Hope of the Glory of God" (13 Sep 2026). Matthew 14 is told here at a teenager’s level, through the future and through loneliness among friends.'
      }
    }
  },
  {
    id: 'seed-john-3-16',
    seed: true,
    age: 'youth',
    emoji: '💛',
    minutes: 30,
    passage: 'John 3:16',
    passageKo: '요한복음 3:16',
    source: '주일예배 「하나님의 사랑의 가장 큰 확증」(2026-10-04, 로마서 5:6-8) · 「하나님의 사랑을 우리 마음에 부으심」(2026-09-27, 로마서 5:5)',
    ko: {
      title: '좋아요 수가 내 값을 정하지 않아요',
      subtitle: 'SNS의 비교와 친구들 문화 속에서, 나는 사랑받는 사람이라는 것을 붙잡는 30분',
      audience: '중고등부 14~19세 · 30분',
      verse: '하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 저를 믿는 자마다 멸망치 않고 영생을 얻게 하려 하심이니라',
      verseRef: '요한복음 3:16 (개역한글)',
      intro: {
        heading: '도입 · 요즘 나를 흔드는 것',
        questions: [
          '게시물 좋아요 수나 조회수를 몇 번이나 다시 봤던 적 있나요? 그 숫자가 줄면 기분이 어떻게 달라지나요?',
          '친구들이 쓰는 욕설이나 술·흡연 유혹 앞에서 "나만 빼면 이상할 것 같아서" 따라간 적 있나요?',
          '친구가 따돌림당하는 걸 보면서 아무 말도 못 했던 적 있나요? 그 뒤 마음이 어땠나요?',
          '"나는 어떤 사람인가"라는 질문에 요즘 뭐라고 답하게 되나요?'
        ],
        activity: '"값표" 활동 — 종이에 요즘 나를 평가하는 것들을 적어 봅니다. (성적, 좋아요 수, 친구 수, 외모…) 다 적은 뒤, 그 종이 아래에 요한복음 3:16을 크게 써 붙이고 "이게 하나님이 매긴 내 값이야"라고 이야기해 보세요.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '하나님이 세상을 "이처럼" 사랑하셨습니다. "이처럼"은 정도를 말하는 단어예요 — "적당히"가 아니라 "독생자를 줄 만큼".',
          '독생자는 하나님이 아주 아끼는 하나뿐인 아들, 예수님입니다. 그분을 우리에게 선물로 주셨어요.',
          '예수님은 십자가에서 내가 받아야 할 벌을 대신 받으셨습니다. 그게 사랑의 증거예요.',
          '믿는 사람은 멸망하지 않고 영생을 얻습니다. 이건 죽음 뒤에만 시작되는 게 아니라, 오늘 내가 어떤 사람인지가 정해지는 일이에요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 사랑은 선물로 보여 줘요',
        paragraphs: [
          '사랑은 "좋아해"라고 말만 하는 게 아닙니다. 정말 사랑하면 자기 것을 내어 줍니다.',
          '하나님은 우리에게 가장 좋은 선물을 주셨습니다. 하나님의 아들 예수님이에요.',
          '우리가 착해서 받은 게 아닙니다. 오히려 자격이 없는 우리에게 하나님이 먼저 사랑을 주셨어요.',
          '그래서 이 사랑은 내가 잘하거나 못해서 달라지지 않습니다. 시험을 망쳐도, 단톡방에서 말 실수해도, 좋아요가 하나도 안 눌려도, 하나님이 나를 사랑하시는 마음은 그대로예요.',
          '친구들 문화 속에서 "나만 빼면 이상해" 하는 마음이 들 때, 먼저 기억할 것이 있습니다. 나는 인정을 받아야 존재하는 사람이 아니라, 이미 사랑받는 사람이라는 것. 그 사랑에서 용기가 나오면 욕설 대신 다른 말을 고르고, 술자리에서 "나는 안 마셔"라고 말하고, 따돌림 앞에서 한마디 할 수 있게 됩니다.',
          '예수님이 내 마음에 들어오시면 영원히 살 수 있는 선물을 받습니다. 오늘 그 선물을 두 손으로 받아요.'
        ],
        echo: '"원수였던 우리를 위해 독생자를 내주신 하나님께서 자녀 된 우리를 얼마나 더 사랑하시겠습니까?" — 주일예배 「하나님의 사랑의 가장 큰 확증」에서'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 커다란 하트 안에 내 이름을 쓰세요.',
          '② "하나님이 (        )를 이처럼 사랑하셨어요" 빈칸에 내 이름을 넣어 완성하세요.',
          '③ 요한복음 3:16을 한 번에 따라 읽고, 마음에 걸리는 단어 하나에 동그라미를 치세요.',
          '④ 선물 상자 그림에 하나님이 이미 주신 것들을 적어 보세요. (가족, 친구, 교회, 아직 모르는 미래…)',
          '⑤ "나만 빼면 이상할 것 같아" 하며 따라가고 싶었던 순간을 하나 적고, 그 자리에서 할 수 있는 다른 선택을 한 줄로 써 보세요.'
        ],
        mission: '이번 주에 SNS를 열기 전에 10초만 멈추고 "나는 좋아요 수가 아니라 사랑받는 사람"이라고 말해 보세요. 그리고 친구가 따돌림당하거나 욕설에 휩쓸릴 때 아무 말도 못 했던 기억이 있다면, 이번에는 작은 한마디라도 해 보세요.'
      },
      prayer: '하나님, 저를 이처럼 사랑해 주셔서 감사합니다. 좋아요 수와 성적과 친구 수가 제 값을 정한다고 생각할 때가 많았습니다. 예수님이라는 가장 좋은 선물을 받은 사람으로 살게 해 주세요. 제가 잘해서도 못해서도 아니고, 하나님의 사랑이 먼저였어요. 그 사랑을 믿고, 친구들 사이에서도 욕설과 유혹에 휩쓸리지 않고, 따돌림 앞에서 외면하지 않는 사람이 되게 해 주세요. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        'SNS·친구 문화 이야기는 지적이 아니라 나눔이 되게 해 주세요. 어떤 아이도 자기 친구를 고발하는 자리가 아니라는 것을 먼저 말해 주세요.',
        '따돌림·폭력·자해로 이어질 수 있는 이야기가 나오면 수업 중에 해결하려 하지 말고 담당 교역자·학부모와 따로 상담하세요.',
        '술·흡연 유혹은 "안 된다"로 끝내지 말고, 거절하는 실제 문장을 함께 연습해 보세요. ("나 오늘은 안 마셔", "먼저 가 봐야 해")'
      ],
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '주일예배 「하나님의 사랑의 가장 큰 확증」(2026-10-04, 로마서 5:6-8)과 「하나님의 사랑을 우리 마음에 부으심」(2026-09-27)에서 전한 "하나님이 독생자를 내주실 만큼 우리를 사랑하셨고, 자녀 된 우리를 더 사랑하신다"는 말씀을 중고등부 눈높이로 풀어 썼습니다.'
      }
    },
    en: {
      title: 'The number of likes does not set my worth',
      subtitle: 'Thirty minutes on holding on to this in the middle of comparison and a school class’s culture: I am loved',
      audience: 'Youth, ages 14–19 · 30 minutes',
      verse: 'For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.',
      verseRef: 'John 3:16 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — what shakes me lately',
        questions: [
          'How many times have you reopened a post to check the likes or views? How does it change how you feel when the number drops?',
          'In front of swearing, drinking or other pressure from friends, have you gone along with it because "it would be weird if it was only me"?',
          'Have you watched someone being left out and said nothing? How did that feel afterwards?',
          'If someone asked you who you are at the moment, what would you answer?'
        ],
        activity: 'The price tag — ask everyone to list what they feel they are judged by (grades, likes, number of friends, looks…). When the list is done, write John 3:16 in large letters underneath and say, "This is the price God put on you."'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'God loved the world "so" — that little word is about measure. Not "a bit", but "enough to give his only Son".',
          'The "one and only Son" is Jesus, the Son God loves most. God gave him to us as a present.',
          'On the cross Jesus took the punishment that was mine. That is the proof of love.',
          'Whoever believes will not perish but have eternal life — a gift that decides who I am today, not only what happens after death.'
        ]
      },
      story: {
        heading: 'The story — love shows itself in a present',
        paragraphs: [
          'Love is more than saying "I like you". Real love hands something of itself over.',
          'God gave us the very best present: Jesus, his own Son.',
          'We did not receive it because we were good. We had done nothing to deserve it, and God loved us first.',
          'So this love does not change when I do well or badly. If I fail an exam, say the wrong thing in the group chat, or get no likes at all, God’s love for me is exactly the same.',
          'When the feeling comes that "it would be weird if it was only me", remember this first: I am not someone who exists only once approved — I am already loved. Courage comes out of that love: choosing different words instead of swearing, saying "I am not drinking" at the table, saying one word when someone is being left out.',
          'When Jesus comes into my heart, I receive the present of living for ever. Today we hold that present in both hands.'
        ],
        echo: '"If God gave his only Son for us while we were his enemies, how much more will he love us now that we are his children?" — from the Sunday message "The Greatest Demonstration of God’s Love"'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write your name inside the big heart.',
          '2. "God loved (        ) so much" — fill the space with your own name.',
          '3. Read John 3:16 aloud together and circle the one word that catches you.',
          '4. In the present box, write what God has already given you (family, friends, church, a future you cannot see yet…).',
          '5. Write one moment you went along with something because "it would be weird if it was only me", and one different choice you could make there.'
        ],
        mission: 'This week, before you open social media, stop for ten seconds and say, "I am not a number of likes — I am loved." And if you remember saying nothing while someone was left out or swept up in swearing, say even one small word this time.'
      },
      prayer: 'God, thank you for loving me so much. I have often let likes, grades and the number of my friends decide what I am worth. Let me live as someone who has received the best present of all, Jesus. It was not because I was good or bad — your love came first. Believing that love, let me not be swept along by swearing or pressure among friends, and not look away when someone is left out. In Jesus’ name, amen.',
      tips: [
        'Keep the conversation about social media and school culture a sharing, never a telling-off. Say first that this is not a place to report on a friend.',
        'If something comes up that could involve bullying, violence or self-harm, do not try to resolve it in the lesson — speak with the minister and the parents separately.',
        'Do not stop at "do not do it" with drink or smoking. Practise the actual sentence of refusal together. ("I am not drinking today", "I have to get going")'
      ],
      root: {
        heading: 'Where this lesson comes from',
        body: 'This lesson grows from two Sunday messages: "The Greatest Demonstration of God’s Love" (4 Oct 2026, Romans 5:6-8) and "God’s Love Poured Out in Our Hearts" (27 Sep 2026) — that God loved us enough to give his only Son, and loves his children even more. It is told here through comparison on social media and the culture of a school class.'
      }
    }
  },
  {
    id: 'seed-romans-5-16',
    seed: true,
    age: 'youth',
    emoji: '🎁',
    minutes: 35,
    passage: 'Romans 5:16',
    passageKo: '로마서 5:16',
    source: '주일설교 「많은 범죄를 사하는 선물」(2026-11-08, 로마서 5:16)',
    ko: {
      title: '한 번의 실수가 내 전부가 아니에요',
      subtitle: '성적표·단톡방·부모님 눈치 속에서, 자책 대신 은혜로 다시 일어서는 법',
      audience: '중고등부 14~19세 · 35분',
      verse: '또 이 선물은 범죄한 한 사람으로 말미암은 것과 같지 아니하니 심판은 한 사람을 인하여 정죄에 이르렀으나 은사는 많은 범죄를 인하여 의롭다 하심에 이름이니라',
      verseRef: '로마서 5:16 (개역한글)',
      intro: {
        heading: '도입 · 실수한 밤에 나는 무슨 말을 하나',
        questions: [
          '실수한 날 밤, 혼자 방에서 그 장면을 몇 번이나 다시 돌려보나요?',
          '그때 스스로에게 하는 말은 무엇인가요? (\"나는 왜 이래\", \"또 실수했네\", \"역시 안 돼\"…)',
          '누군가 나에게 잘못을 물었을 때, 숨고 싶었던 적이 있나요? 무엇이 두려웠나요?',
          '실수는 내가 한 일일까요, 아니면 내가 누구인지일까요? 이 둘은 어떻게 다를까요?'
        ],
        activity: '종이 한 장에 최근 실수 하나를 떠올려 적습니다. 그 아래에는 그때 스스로에게 한 말을 그대로 적어 봅니다. 다 적은 뒤에는 옆 사람과 바꾸지 않는다고 먼저 말해 주세요. 이 종이는 오늘 수업 끝에 한 줄만 고쳐서 가져갑니다.'
      },
      word: {
        heading: '오늘의 말씀',
        explain: [
          '로마서 5:16은 두 문장을 나란히 놓습니다. 심판은 한 사람으로 말미암아 정죄에 이르렀고, 은사는 많은 범죄로 말미암아 의롭다 하심에 이르렀습니다. 앞의 문장은 우리가 이미 아는 이야기예요. 뒤의 문장이 오늘의 소식입니다.',
          '여기서 “은사”는 선물이라는 뜻입니다. 선물은 값으로 사는 것이 아니라 받는 것이에요. 그래서 내가 오늘 몇 점짜리 실수를 했는지로 그 선물의 값이 달라지지 않습니다.',
          '중요한 건 순서예요. 정죄가 먼저 왔지만, 은사는 많은 범죄 뒤에 와서 의롭다 하심으로 이끕니다. 다시 말해 실수가 마지막 말이 아니라는 것입니다. 실수 다음에 은혜가 오고, 은혜 다음에 다시 걷는 하루가 옵니다.',
          '그러니 은혜는 “실수해도 괜찮으니 마음대로 해”가 아닙니다. 은혜는 정죄의 자리에서 나를 일으켜 방향을 바꾸게 합니다. 오늘 우리가 붙들 것은 그 한 가지예요.'
        ]
      },
      story: {
        heading: '핵심 이야기 · 자책과 회개는 다릅니다',
        paragraphs: [
          '시험을 망친 날, 단톡방에서 한마디 잘못 보낸 날, 부모님께 거짓말을 하고 나서 잠이 안 오는 밤. 그때 우리는 그 장면을 계속 다시 돌려봅니다. 그리고 어느새 결론이 굳어요. “나는 원래 안 돼.” 점수 하나가 인생 전체의 증거처럼 느껴집니다.',
          '그런데 그 밤에 우리를 가장 힘들게 하는 것은 실수 자체가 아닐 때가 많습니다. 실수한 나를 스스로 벌하는 시간이에요. 아무것도 못 하고, 폰을 꺼 버리고, 다음 날도 그 자리에 앉아 있는 것. 그게 자책입니다.',
          '성경은 자책을 회개라고 부르지 않습니다. 회개는 방향을 돌리는 것이고, 자책은 같은 자리에서 나를 때리는 것입니다. 방향을 돌리려면 먼저 일어나야 하는데, 자책은 일어나지 못하게 붙잡고 있어요.',
          '로마서 5:16의 은사는 그 붙잡는 손을 풀어 줍니다. 많은 범죄 뒤에도 의롭다 하심에 이르게 하는 선물이 이미 와 있기 때문입니다. 그래서 우리는 벌을 먼저 치르지 않아도 다시 시작할 수 있습니다.',
          '물론 은혜는 우리를 그 자리에 그대로 두지 않습니다. 은혜를 받은 사람은 방향이 바뀝니다. 미안하다고 말하러 가고, 숨긴 것을 꺼내 놓고, 다음 시험을 위해 한 장을 다시 폅니다. 그게 은혜가 일으킨 걸음이에요.'
        ],
        echo: '“실수는 마지막 말이 아니에요. 은혜가 그 뒤에 옵니다.” — 로마서 5:16을 한 줄로'
      },
      worksheet: {
        heading: '활동지 · 미션',
        items: [
          '① 최근에 실수하고 숨고 싶었던 일을 한 줄로 적어 보세요. (성적, 친구, 부모님과의 일, 단톡방…)',
          '② 그때 스스로에게 한 말을 그대로 적어 보세요. 최대한 솔직하게.',
          '③ 그 문장을 “은혜의 문장”으로 한 번만 바꿔 써 보세요. 예: “또 실수했네” → “실수했지만 나는 아직 사랑받는 사람이야”.',
          '④ 로마서 5:16을 옮겨 쓰고, “은사”를 내 말로 한 줄 바꿔 보세요. (선물, 값없이 받은 것, 내가 벌어서가 아닌 것…)'
        ],
        mission: '이번 주에 실수한 뒤 스스로에게 “또 실수했네”라고 말하려는 순간, 한 번 멈추고 이렇게 바꿔 말해 보세요. “실수했지만 나는 아직 은혜 안에 있어.” 그리고 할 수 있는 가장 작은 한 가지(사과 한마디, 책 한 장 펴기)를 해 보세요. 하루 한 번이면 충분합니다.'
      },
      prayer: '하나님, 저는 실수한 밤마다 그 장면을 다시 돌려보며 저를 벌하고 있었습니다. 아무것도 하지 못하는 시간이 길어지고, 그게 회개인 줄도 알았습니다. 하지만 오늘 말씀은 은사가 많은 범죄 뒤에 와서 의롭다 하심에 이르게 한다고 합니다. 벌을 먼저 치르지 않아도 다시 일어설 수 있게 해 주셔서 감사합니다. 오늘은 자책 대신 방향을 돌리게 하시고, 미안하다는 말 한마디와 다시 펴는 책 한 장으로 걸어가게 하소서. 예수님 이름으로 기도합니다. 아멘.',
      tips: [
        '자책이 심한 학생이 있을 수 있습니다. “네가 나쁜 애라서가 아니라, 마음이 아파서 그런 거야”라고 먼저 말해 주고, 회개와 자책의 차이를 설명해 주세요.',
        '성적·가정 문제가 나오면 해결해 주려 하지 말고 “그랬구나”로 받아 주세요. 필요한 경우 상담 선생님이나 담임 목사님과 따로 이야기하도록 안내해 주세요.',
        '“그럼 잘못해도 되는 거예요?”라는 질문이 꼭 나옵니다. “은혜는 벌을 면제해 주는 게 아니라, 일어나서 방향을 바꾸게 해”라고 답해 주세요.',
        '신앙을 처음 접하는 학생에게는 “은사”를 “값없이 받는 선물”이라고만 바꿔 설명해도 충분합니다.',
        '준비물: 종이, 필기도구. 시간이 짧으면 도입 질문 1·2번, 본문 설명 첫 두 문단, ③번 미션만 해도 됩니다.',
        '아래 “가정용 1장 요약”은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 “숙제 검사”가 아니라 “3분 나눔”이라고 먼저 설명해 주시면 좋습니다.'
      ],
      family: {
        heading: '가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔',
        lead: '주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.',
        points: [
          '① 함께 읽기 (30초) — 로마서 5:16을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 아이는 “의롭다 하심에 이름이니라”만 따라 읽습니다.',
          '② 한 가지 묻기 (1분) — 부모: “오늘 실수한 일 있어? 그때 속마음이 어땠어?” 아이가 말하면 조언하지 말고 “그랬구나”로만 받아 줍니다.',
          '③ 함께 말하기 (1분) — “실수는 마지막 말이 아니야”를 함께 말해 보고, 오늘 스스로에게 했던 가장 가혹한 말과 그것을 바꾼 문장을 하나씩 나눕니다.',
          '④ 이번 주 약속 (30초) — 실수한 뒤 “또 실수했네”가 나오려는 순간, “실수했지만 나는 아직 사랑받는 사람이야”로 바꿔 말하기를 가족 규칙으로 정합니다.'
        ],
        note: '부모님께 — 이 나눔은 훈계 시간이 아닙니다. 부모가 먼저 “나도 오늘 실수했어”라고 말해 주면 아이가 훨씬 편하게 이야기합니다. 잘못을 물을 때는 “왜 그랬어”보다 “그때 어땠어”로 시작해 주세요.'
      },
      root: {
        heading: '이 공과의 말씀 뿌리',
        body: '2026년 11월 8일 주일설교 「많은 범죄를 사하는 선물」(로마서 5:16)을 중고등부 눈높이로 풀었습니다. 심판이 한 사람으로 말미암아 정죄에 이르렀으나, 은사는 많은 범죄 뒤에 와서 의롭다 하심에 이르게 한다는 복음의 순서를, 청소년이 매일 만나는 성적·실수·자책의 자리로 옮겼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다.'
      }
    },
    en: {
      title: 'One mistake is not the whole of me',
      subtitle: 'A mark, a group chat, a parent’s face — getting up again by grace instead of by self-punishment',
      audience: 'Youth, ages 14–19 · 35 minutes',
      verse: 'The gift is not as through one who sinned; for the judgement came by one to condemnation, but the free gift followed many trespasses to justification.',
      verseRef: 'Romans 5:16 (World English Bible, British Edition)',
      intro: {
        heading: 'Opening — what do you say to yourself on the night you got it wrong?',
        questions: [
          'On the night you make a mistake, how many times do you replay it in your room?',
          'What do you say to yourself then? (“Why am I like this”, “Not again”, “I knew I couldn’t”…)',
          'Have you ever wanted to hide when someone asked about something you did? What were you afraid of?',
          'Is a mistake something you did, or something you are? How are those two different?'
        ],
        activity: 'On a sheet of paper, write down one recent mistake. Under it, write exactly what you said to yourself at the time. Say first that nobody will swap papers. You will only change one line of it before you leave.'
      },
      word: {
        heading: 'Today’s word',
        explain: [
          'Romans 5:16 puts two sentences side by side. The judgement came by one to condemnation; the free gift followed many trespasses to justification. The first sentence is the story we already know. The second is today’s news.',
          '“Free gift” means exactly that — a gift, not a purchase. So the size of the gift does not change with the size of what I did today.',
          'The order matters. Condemnation came first, but the gift came after many trespasses and leads to justification. In other words, the mistake is not the last word. After the mistake comes grace, and after grace comes a day of walking again.',
          'So grace is not “it is fine, do as you like”. Grace lifts me out of the seat of condemnation and turns me round. That turning is what we are holding on to today.'
        ]
      },
      story: {
        heading: 'The story — self-punishment is not repentance',
        paragraphs: [
          'The night you fail a test, or send the wrong thing to the group chat, or lie to your parents and cannot sleep. You replay the scene over and over, and a conclusion sets hard: “I am just not good enough.” One mark starts to feel like evidence about your whole life.',
          'What makes that night unbearable is often not the mistake itself. It is the time you spend punishing yourself for it — doing nothing, turning the phone off, sitting in the same place the next day. That is self-punishment.',
          'Scripture does not call that repentance. Repentance turns the direction you are walking in; self-punishment hits you in the same spot. To turn, you first have to get up — and self-punishment is what keeps you down.',
          'The free gift in Romans 5:16 loosens that grip. A gift that follows many trespasses and still leads to justification is already here. So you do not have to pay the debt of punishment before you start again.',
          'And grace does not leave you where you were. A person who has received it changes direction: goes to say sorry, brings the hidden thing into the open, opens one page of the next test. That step is what grace lifts you into.'
        ],
        echo: '“A mistake is not the last word. Grace comes after it.” — Romans 5:16 in one line'
      },
      worksheet: {
        heading: 'Worksheet and mission',
        items: [
          '1. Write one line: a recent mistake you wanted to hide (a mark, a friend, something at home, a group chat…).',
          '2. Write down exactly what you said to yourself at the time. Be honest.',
          '3. Change that sentence once into a “sentence of grace”. For example: “Not again” → “I got it wrong, and I am still someone who is loved.”',
          '4. Copy Romans 5:16, then rewrite “free gift” in your own words (a present, something not earned, not paid for by me…).'
        ],
        mission: 'This week, when you are about to say “not again” to yourself after a mistake, stop once and change it: “I got it wrong, and I am still inside grace.” Then do the smallest next thing — one apology, one page opened. Once a day is enough.'
      },
      prayer: 'God, on the night I got it wrong I kept replaying it and punishing myself, and I thought that was repentance. But today’s verse says the free gift followed many trespasses and leads to justification. Thank you that I do not have to pay first before I can get up. Today, turn me round instead of leaving me in the same seat: one apology, one page opened again. In Jesus’ name, amen.',
      tips: [
        'Some students will be hard on themselves. Say first, “It is not because you are bad — it is because it hurts,” then explain the difference between repentance and self-punishment.',
        'If marks or problems at home come up, do not try to solve them. Receive them with “I see.” Where needed, point them to a school counsellor or the minister afterwards.',
        'The question “so it is fine to do wrong?” always comes. Answer: “Grace does not excuse you from it — it lifts you up to change direction.”',
        'With students new to faith, “free gift” can simply be explained as “a present you do not pay for”.',
        'You need: paper and pens. Short on time? Questions 1 and 2, the first two paragraphs, and item 3 are enough.',
        'Print the “One-page family summary” below and send it home. Tell parents first that it is a three-minute conversation, not homework checking.'
      ],
      family: {
        heading: 'One-page family summary · three minutes together',
        lead: 'One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.',
        points: [
          '1) Read together (30 seconds) — take turns reading Romans 5:16 aloud. If it is hard for your child, you read it and they repeat “justification”.',
          '2) One question (1 minute) — parent: “Did you get anything wrong today? How did it feel inside?” When they answer, do not advise; receive it with “I see.”',
          '3) Say it together (1 minute) — say “a mistake is not the last word” together, then each share the harshest sentence you said to yourself today and the sentence you changed it to.',
          '4) This week’s promise (30 seconds) — when “not again” is about to come out, change it to “I got it wrong, and I am still someone who is loved.” Make that the family rule.'
        ],
        note: 'For parents — this is not a lecture. If you go first with “I got it wrong today too”, they will talk far more easily. And start with “how did it feel then?” rather than “why did you do it?”'
      },
      root: {
        heading: 'Where this lesson comes from',
        body: 'This lesson unpacks the Sunday message “The Gift That Forgives Many Trespasses” (8 November 2026, Romans 5:16) for the youth class. The gospel order — judgement came by one to condemnation, but the free gift followed many trespasses to justification — is carried into the marks, mistakes and self-punishment a teenager meets every week. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely.'
      }
    }
  },
  {
      "id": "seed-romans-5-15",
      "seed": true,
      "age": "youth",
      "emoji": "💧",
      "minutes": 35,
      "passage": "Romans 5:15",
      "passageKo": "로마서 5:15",
      "source": "주일설교 「아담의 범죄를 능가하는 그리스도의 은사」(2026-11-01, 로마서 5:15)",
      "ko": {
          "title": "비교로 작아진 마음에, 더 크게 넘치는 은혜",
          "subtitle": "성적·외모·SNS 속에서 ‘나는 저만 못해’가 될 때, 로마서 5:15가 말하는 넘치는 은혜",
          "audience": "중고등부 14~19세 · 35분",
          "verse": "그러나 이 은사는 그 범죄와 같지 아니하니 곧 한 사람의 범죄를 인하여 많은 사람이 죽었은즉 더욱 하나님의 은혜와 또는 한 사람 예수 그리스도의 은혜로 말미암은 선물이 많은 사람에게 넘쳤느니라",
          "verseRef": "로마서 5:15 (개역한글)",
          "intro": {
              "heading": "도입 · 오늘 몇 번이나 남과 나를 견줬나",
              "questions": [
                  "오늘 하루에 남의 점수·사진·팔로워를 보고 내 것과 견준 적이 있나요? 몇 번쯤이었나요?",
                  "그 화면을 닫고 나면 기분이 어떻게 달라지나요?",
                  "‘나는 왜 저렇게는 안 될까’ 싶었던 것이 있다면 무엇인가요? (성적, 키, 얼굴, 말솜씨, 친구 수…)",
                  "그 비교는 나를 더 열심히 하게 만드나요, 아니면 아무것도 못 하게 만드나요?"
              ],
              "activity": "각자 휴대폰을 뒤집어 책상 위에 내려놓습니다. 그리고 종이에 ‘오늘 나를 작아지게 만든 문장 하나’를 적습니다. 옆 사람에게 보여 주지 않는다고 먼저 말해 주세요. 이 문장은 수업 끝에 한 번 바꿔 봅니다."
          },
          "word": {
              "heading": "오늘의 말씀",
              "explain": [
                  "로마서 5:15는 두 사건을 나란히 놓습니다. 한 사람 아담의 범죄로 많은 사람이 죽었습니다. 그리고 한 사람 예수 그리스도의 은혜로 말미암은 선물이 많은 사람에게 넘쳤습니다. 성경은 이 둘을 ‘같다’고 하지 않고 ‘같지 아니하다’고 말합니다.",
                  "중요한 낱말은 ‘더욱’과 ‘넘쳤느니라’입니다. 은혜는 죄를 겨우 덮는 정도가 아니라 넘칩니다. 컵에 물을 가득 부으면 조금 넘치는 것이 아니라, 흘러내려 주변까지 적시는 것과 같습니다.",
                  "그러니 오늘의 비교는 은혜의 크기를 재는 자가 될 수 없습니다. 내 점수와 남의 점수를 나란히 놓고 ‘나는 이만큼만 받을 사람’이라고 정하는 순간, 이미 넘치도록 주어진 선물을 손바닥으로 가리고 있는 셈입니다.",
                  "물론 은혜는 비교를 ‘하지 마’라고 명령만 하지 않습니다. 넘치는 것은 은혜이지 내 성과가 아니라는 사실이, 비교로 작아진 마음을 다시 세워 줍니다. 오늘 우리가 붙들 것은 이 한 가지입니다."
              ]
          },
          "story": {
              "heading": "핵심 이야기 · 비교와 은혜는 자리가 다릅니다",
              "paragraphs": [
                  "쉬는 시간에 친구가 시험 점수를 말합니다. 나보다 열 점이 높습니다. 그 순간부터 나머지 하루가 달라집니다. 수업도, 급식도, 집에 가는 버스도 전부 그 열 점 위에 놓입니다.",
                  "SNS는 이 비교를 하루 종일 돌립니다. 잘 찍힌 사진, 여행, 축제, 합격 소식. 보는 쪽은 늘 남의 하이라이트와 내 뒷모습을 견주게 됩니다. 그래서 요즘 10대의 마음은 자주 작아집니다.",
                  "그런데 성경의 순서는 다릅니다. 비교는 ‘내가 무엇을 이루었나’를 봅니다. 은혜는 ‘누가 나를 사랑했나’를 봅니다. 자리가 다르기 때문에, 비교의 자리에서 아무리 잘해도 은혜의 자리는 채워지지 않고, 은혜의 자리에 서면 비교의 자리가 조금씩 힘을 잃습니다.",
                  "로마서 5:15는 ‘많은 사람이 죽었은즉 더욱 넘쳤다’고 말합니다. 죽음이 퍼진 곳보다 은혜가 더 멀리 퍼졌다는 뜻입니다. 내가 실수하고 비교로 지친 자리까지도 그 은혜가 이미 와 있다는 것입니다.",
                  "그래서 오늘 우리가 할 일은 남보다 잘하는 것이 아니라, 넘치도록 받은 것을 알아보는 것입니다. 알아보면 마음이 조금 가벼워지고, 가벼워지면 옆에 있는 친구에게도 손을 내밀 수 있습니다."
              ],
              "echo": "“비교는 나를 재지만, 은혜는 나를 안아 줍니다.” — 로마서 5:15를 한 줄로"
          },
          "worksheet": {
              "heading": "활동지 · 미션",
              "items": [
                  "① 오늘 나를 작아지게 만든 비교를 한 줄로 적어 보세요. (누구와, 무엇을, 언제)",
                  "② 그때 스스로에게 한 말을 그대로 적어 보세요. “나는 저만 못해”, “역시 안 돼” 같은 문장입니다.",
                  "③ 그 아래에 로마서 5:15의 ‘더욱 넘쳤느니라’를 내 말로 다시 써 보세요. 예: “내 실수보다 은혜가 더 멀리 와 있다.”",
                  "④ 이번 주에 비교가 시작되는 순간 할 한 가지를 정해 보세요. (알림 끄기, 화면 닫고 물 한 잔, 친구에게 안부 보내기…)"
              ],
              "mission": "이번 주 하루 한 번, SNS를 열기 전에 10초만 멈추고 이렇게 말해 보세요. “나는 남과 견주는 중이야. 하지만 오늘도 은혜가 넘치고 있어.” 그리고 비교 대신 할 수 있는 가장 작은 일 하나(친구에게 좋아요 대신 진짜 안부 한 줄 보내기)를 해 보세요."
          },
          "prayer": "하나님, 저는 오늘도 남의 점수와 사진을 보며 저를 재고 있었습니다. 그러고는 혼자 작아져서 아무것도 못 했습니다. 오늘 말씀은 한 사람의 범죄로 죽음이 퍼졌지만, 한 사람 예수 그리스도의 은혜로 말미암은 선물이 더욱 넘쳤다고 합니다. 제가 받은 것이 제 성과가 아니라 선물임을 알게 하시고, 비교의 자리에서 은혜의 자리로 옮겨 주소서. 넘치는 은혜를 알아보는 만큼 마음이 가벼워지게 하시고, 그 가벼운 마음으로 옆 친구에게 먼저 손을 내밀게 하소서. 예수님 이름으로 기도합니다. 아멘.",
          "tips": [
              "비교 이야기는 누구에게나 아픕니다. “너 왜 남이랑 비교해”라고 하지 말고 “그럴 수 있어, 나도 그래”로 먼저 받아 주세요.",
              "외모·성적 이야기가 나오면 조언하지 말고 “그랬구나”로 받아 주세요. SNS에서 심한 비교로 힘들어하는 학생은 상담 선생님이나 담임 목사님과 따로 이야기하도록 안내해 주세요.",
              "‘그럼 비교를 다 끊어야 하나요?’라는 질문이 나옵니다. “비교를 없애자는 게 아니라, 비교가 나를 정하는 자리를 은혜에게 돌려주자는 것”이라고 답해 주세요.",
              "휴대폰 사용이 어려운 반이면 도입 활동을 ‘지난주에 나를 작아지게 한 말’로 바꿔도 됩니다.",
              "준비물: 종이, 필기도구. 시간이 짧으면 도입 질문 1·3번, 본문 첫 두 문단, 활동지 ③번만 해도 됩니다.",
              "아래 “가정용 1장 요약”은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 ‘숙제 검사’가 아니라 ‘3분 나눔’이라고 먼저 설명해 주시면 좋습니다."
          ],
          "family": {
              "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
              "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
              "points": [
                  "① 함께 읽기 (30초) — 로마서 5:15를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 아이는 “넘쳤느니라”만 따라 읽습니다.",
                  "② 한 가지 묻기 (1분) — 부모: “요즘 누구랑 나를 비교하게 돼? 그때 기분이 어때?” 아이가 말하면 조언하지 말고 “그랬구나”로만 받아 줍니다.",
                  "③ 함께 말하기 (1분) — “내 실수보다 은혜가 더 크다”를 함께 말해 보고, 오늘 스스로에게 했던 가장 작아지는 말과 그것을 바꾼 문장을 하나씩 나눕니다.",
                  "④ 이번 주 약속 (30초) — SNS를 열기 전 10초 멈추기, 그리고 하루 한 번 서로에게 “오늘 너는 네가 생각하는 것보다 괜찮아”라고 말해 주기를 가족 규칙으로 정합니다."
              ],
              "note": "부모님께 — 이 나눔은 훈계 시간이 아닙니다. 부모가 먼저 “나도 요즘 친구들 SNS 보고 마음이 작아져”라고 말해 주면 아이가 훨씬 편하게 이야기합니다. 점수를 물을 때도 “몇 점이야”보다 “오늘 어떤 기분이었어”로 시작해 주세요."
          },
          "root": {
              "heading": "이 공과의 말씀 뿌리",
              "body": "2026년 11월 1일 주일설교 「아담의 범죄를 능가하는 그리스도의 은사」(로마서 5:15)를 중고등부 눈높이로 풀었습니다. 한 사람의 범죄로 많은 사람이 죽었으나, 한 사람 예수 그리스도의 은혜로 말미암은 선물이 더욱 많은 사람에게 넘쳤다는 복음의 대조를, 청소년이 매일 만나는 성적·외모·SNS 비교의 자리로 옮겼습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
          }
      },
      "en": {
          "title": "When comparison shrinks you, grace overflows",
          "subtitle": "Marks, looks and social media telling you ‘I am not as good as them’ — and what Romans 5:15 says about grace that overflows",
          "audience": "Youth, ages 14–19 · 35 minutes",
          "verse": "But the free gift isn’t like the trespass. For if by the trespass of the one the many died, much more did the grace of God and the gift by the grace of the one man, Jesus Christ, abound to the many.",
          "verseRef": "Romans 5:15 (World English Bible, British Edition)",
          "intro": {
              "heading": "Opening — how many times did you compare today?",
              "questions": [
                  "Today, did you look at someone’s marks, photos or follower count and hold it up against your own? How many times?",
                  "How do you feel after you close that screen?",
                  "What is the thing you think “why can’t I be like that”? (marks, height, face, the way you talk, number of friends…)",
                  "Does that comparison make you try harder, or does it stop you doing anything at all?"
              ],
              "activity": "Everyone turns their phone face down on the desk. On a sheet of paper, write one sentence that made you feel small today. Say first that nobody will be shown anyone else’s paper. You will change that sentence once before you leave."
          },
          "word": {
              "heading": "Today’s word",
              "explain": [
                  "Romans 5:15 sets two events side by side. Through one man’s trespass, Adam’s, the many died. And the gift by the grace of the one man, Jesus Christ, abounded to the many. Scripture does not call these two the same — it says the free gift is not like the trespass.",
                  "The words that carry the verse are “much more” and “abound”. Grace does not just cover sin; it overflows. Fill a cup to the brim and it does not merely reach the top — it runs over and soaks what is around it.",
                  "So today’s comparison cannot be the ruler that measures grace. The moment you line your mark up beside someone else’s and decide “I am only worth this much”, you are covering an overflowing gift with the palm of your hand.",
                  "And grace does not only command “stop comparing”. The fact that the overflow is grace, not my achievement, is what lifts a heart that comparison has pressed down. That is what we are holding on to today."
              ]
          },
          "story": {
              "heading": "The story — comparison and grace sit in different places",
              "paragraphs": [
                  "At break, a friend tells you their mark. It is ten higher than yours. From that moment the rest of the day changes. Lessons, lunch, the bus home — all of it sits on top of those ten marks.",
                  "Social media keeps that comparison running all day: the well-framed photo, the trip, the festival, the acceptance letter. The one watching ends up holding other people’s highlights against their own behind-the-scenes. That is why so many teenagers’ hearts are small these days.",
                  "Scripture puts things in a different order. Comparison looks at what I have achieved. Grace looks at who has loved me. Because they sit in different places, no amount of doing well on the comparison shelf fills the grace shelf — and standing on the grace shelf slowly takes the strength out of comparison.",
                  "Romans 5:15 says that where the many died, grace much more abounded. Death spread, and grace spread further. Even to the place where you failed and where comparison has worn you out, that grace has already arrived.",
                  "So today’s work is not to be better than the person beside you. It is to notice what you have been given in overflowing measure. Notice it and the heart gets a little lighter — and a lighter heart can put a hand out to the friend next to it."
              ],
              "echo": "“Comparison weighs me; grace holds me.” — Romans 5:15 in one line"
          },
          "worksheet": {
              "heading": "Worksheet and mission",
              "items": [
                  "1. Write one line: the comparison that made you feel small today (with whom, about what, when).",
                  "2. Write down exactly what you said to yourself then — “I am not as good as them”, “I knew I couldn’t”.",
                  "3. Under it, rewrite “much more abounded” from Romans 5:15 in your own words. For example: “grace has come further than my mistake.”",
                  "4. Choose one thing to do this week at the moment comparison starts. (Turn the notification off, close the screen and get a glass of water, message a friend first…)"
              ],
              "mission": "Once a day this week, before you open social media, stop for ten seconds and say: “I am comparing again. And grace is still overflowing today.” Then do one small thing instead of comparing — one real message to a friend rather than a like."
          },
          "prayer": "God, today I was measuring myself against other people’s marks and photos, and then I sat down small and did nothing. But today’s verse says that where death spread through one man’s trespass, the gift by the grace of the one man, Jesus Christ, overflowed much more. Help me see that what I have received is a gift, not my own achievement, and move me from the comparison shelf to the grace shelf. As I notice the overflow, make my heart lighter — and let that lighter heart put a hand out to the friend beside me. In Jesus’ name, amen.",
          "tips": [
              "Comparison hurts everyone. Do not say “why are you comparing yourself”; start with “that can happen — me too”.",
              "If looks or marks come up, do not advise; receive it with “I see.” A student badly worn down by social comparison should be pointed to a school counsellor or the minister afterwards.",
              "The question “so should I cut it all off?” always comes. Answer: “Not to remove comparison, but to give the place it has taken back to grace.”",
              "If phones are not allowed in the room, change the opening activity to “one thing someone said last week that made me small”.",
              "You need: paper and pens. Short on time? Questions 1 and 3, the first two paragraphs, and item 3 are enough.",
              "Print the “One-page family summary” below and send it home. Tell parents first that it is a three-minute conversation, not homework checking."
          ],
          "family": {
              "heading": "One-page family summary · three minutes together",
              "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
              "points": [
                  "1) Read together (30 seconds) — take turns reading Romans 5:15 aloud. If it is hard for your child, you read it and they repeat “abounded”.",
                  "2) One question (1 minute) — parent: “Who have you been comparing yourself with lately? How does it feel?” When they answer, do not advise; receive it with “I see.”",
                  "3) Say it together (1 minute) — say “grace is bigger than my mistake” together, then each share the sentence that made you small today and the sentence you put in its place.",
                  "4) This week’s promise (30 seconds) — ten seconds of stopping before opening social media, and once a day saying to each other: “you are better than you think you are.” Make that the family rule."
              ],
              "note": "For parents — this is not a lecture. If you go first with “I look at my friends’ posts and feel small too”, they will talk far more easily. And start with “how did you feel today?” rather than “what did you get?”"
          },
          "root": {
              "heading": "Where this lesson comes from",
              "body": "This lesson unpacks the Sunday message “The Gift of Christ That Surpasses Adam’s Trespass” (1 November 2026, Romans 5:15) for the youth class. The gospel contrast — death spreading through one man’s trespass, while the gift by the grace of the one man, Jesus Christ, abounded much more to the many — is carried into the marks, looks and social media comparison a teenager meets every day. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
          }
      }
  },
{
  "id": "seed-romans-6-2",
  "seed": true,
  "age": "youth",
  "emoji": "🌱",
  "minutes": 35,
  "passage": "Romans 6:2",
  "passageKo": "로마서 6:2",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13, 로마서 6:2)",
  "ko": {
    "title": "끊고 싶은데 또 반복될 때 — 나는 이미 죄에 대하여 죽었어요",
    "subtitle": "쇼츠·게임·단톡방 뒷담화, 참으려 해도 또 넘어질 때 로마서 6:2가 말하는 것",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "그럴 수 없느니라 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요",
    "verseRef": "로마서 6:2 (개역한글)",
    "intro": {
      "heading": "도입 · 오늘 또 반복한 것",
      "questions": [
        "요즘 ‘이건 끊어야지’ 하면서도 자꾸 반복하게 되는 것이 있나요? (쇼츠, 게임, 야식, 늦잠, 뒷담화…)",
        "그 일을 하고 나서 기분이 어떻게 되나요? 하기 전과 하고 난 뒤가 다른가요?",
        "‘나는 의지가 약해서’라고 스스로에게 말한 적 있나요? 그 말을 들으면 더 잘하게 되나요, 더 안 되게 되나요?",
        "참으려고만 하면 왜 오래 못 갈까요?"
      ],
      "activity": "종이에 ‘내가 끊고 싶은 습관 하나’를 적고, 그 옆에 ‘그 습관이 나에게 하는 말’을 적습니다. 예: “하루쯤이야”, “너는 원래 안 돼”. 접어서 주머니에 넣고 수업 끝에 다시 꺼냅니다. 누구에게도 보여 주지 않아도 된다고 먼저 알려 주세요."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 6장은 “은혜를 더 받으려고 죄에 머물러 있으면 되지 않느냐”는 질문에서 시작합니다. 바울의 대답이 2절입니다. “그럴 수 없느니라 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요.”",
        "여기서 ‘죽었다’는 기분이 아니라 신분입니다. 그리스도와 함께 죄에 대하여 죽었다는 것, 곧 죄가 나를 주인으로 부릴 권리를 이미 잃었다는 뜻입니다. 죽은 사람은 끌려가지 않습니다.",
        "그래서 오늘의 싸움은 ‘죄를 참아 내는 싸움’이 아니라 ‘이미 죽은 것을 다시 주인으로 모셔 오지 않는 싸움’입니다. 참는 힘은 내 의지에서 나오지만, 신분에서 나오는 힘은 다릅니다.",
        "물론 신분이 바뀌었다고 습관이 하루아침에 사라지지는 않습니다. 그러나 순서가 달라집니다. ‘잘해야 사랑받는다’가 아니라 ‘사랑받는 사람이니까 다시 일어난다’입니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 참는 것보다 먼저 끝난 것이 있습니다",
      "paragraphs": [
        "밤 열두 시, 내일 아침 시험이 있는데도 쇼츠를 넘기고 있는 자신을 발견합니다. “딱 하나만”이 서른 개가 됩니다. 화면을 끄고 나면 후회가 밀려옵니다.",
        "단톡방에 누군가를 흉보는 말이 올라옵니다. 별생각 없이 웃는 이모지를 눌렀는데, 나중에 그 친구도 그 방에 있다는 것을 알게 됩니다. 지우고 싶지만 이미 지나갔습니다.",
        "우리는 이런 순간마다 “다음엔 참아야지” 하고 다짐합니다. 그런데 그 다짐은 대개 나를 더 지치게 만듭니다. 다짐이 깨질 때마다 “역시 나는 안 돼”가 조금씩 쌓이기 때문입니다.",
        "바울은 다른 곳에서 시작합니다. “죄에 대하여 죽은 우리.” 먼저 신분을 말합니다. 참는 것보다 먼저, 이미 끝난 것이 있다는 것입니다. 죄가 내 이름을 부를 권리가 그리스도 안에서 이미 끊어졌습니다.",
        "그래서 오늘 우리가 할 일은 더 세게 참는 것이 아니라, 내가 누구인지 다시 떠올리는 것입니다. “나는 그 습관이 아니야. 나는 이미 예수님과 함께 그 자리에서 내려왔어.” 그렇게 떠올릴 때, 끊는 힘은 내 의지가 아니라 내 신분에서 옵니다."
      ],
      "echo": "“참는 것보다 먼저, 이미 끝난 것이 있어요.” — 로마서 6:2를 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 내가 끊고 싶은 습관 하나를 구체적으로 적어 보세요. (언제, 어디서, 무엇을)",
        "② 그 습관이 나에게 하는 말을 그대로 적어 보세요. (“하루쯤이야”, “너는 원래 안 돼”)",
        "③ 로마서 6:2의 ‘죄에 대하여 죽은 우리’를 내 말로 다시 써 보세요. 예: “나는 그 습관이 부르면 따라가는 사람이 아니야.”",
        "④ 그 습관이 시작되려는 순간에 할 한 가지 행동을 정해 보세요. (폰을 거실에 두기, 물 한 잔 마시고 10초 세기, 친구에게 먼저 안부 보내기)"
      ],
      "mission": "이번 주, 끊고 싶은 습관이 시작되려는 순간 10초 멈추고 이렇게 말해 보세요. “나는 이미 이 자리에서 죽었어. 이건 내 주인이 아니야.” 그리고 그 10초에 할 작은 행동 하나를 미리 정해 두세요. 넘어지는 날에는 ‘역시 안 돼’ 대신 ‘나는 아직 배우는 중이야’라고 말해 보세요."
    },
    "prayer": "하나님, 저는 끊어야지 하면서도 오늘 또 같은 자리에서 넘어졌습니다. 그리고 “역시 나는 안 돼”라고 저를 정해 버렸습니다. 오늘 말씀은 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살겠느냐고 말합니다. 제가 참는 힘이 약해서가 아니라, 이미 예수님과 함께 죄에 대하여 죽었다는 것을 잊고 살았음을 고백합니다. 제 신분을 다시 알게 하시고, 습관이 나를 부를 때 그 목소리보다 더 크게 주님의 말씀을 듣게 하소서. 넘어지는 날에도 신분은 그대로임을 기억하게 하시고, 내일 다시 일어날 작은 용기를 주소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "습관 이야기에 죄책감을 더하지 마세요. “왜 또 그랬어”보다 “그럴 수 있어, 우리 같이 보자”가 먼저입니다.",
      "게임·쇼츠·도박·음란물 중독이 의심되는 학생은 혼내지 말고 담임 목사님이나 전문 상담으로 연결해 주세요. 이 공과는 치료를 대신하지 않습니다.",
      "“그럼 참지 말라는 거예요?”라는 질문이 꼭 나옵니다. “참는 게 아니라, 이미 죽은 사람처럼 사는 것”이라고 답해 주세요. 의지 훈련이 아니라 신분 회복입니다.",
      "신분 이야기가 ‘완벽해야 한다’는 압박으로 들리지 않도록, 넘어져도 신분은 그대로라고 분명히 말해 주세요.",
      "휴대폰을 걷는 반이면 도입 활동을 ‘지난주에 나를 이긴 습관 종이에 적기’로 바꿔도 됩니다.",
      "준비물: 종이, 필기도구(선택: 봉투). 시간이 짧으면 도입 질문 1·3번, 본문 2·3문단, 활동지 ③④번만 해도 됩니다.",
      "아래 “가정용 1장 요약”은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 ‘숙제 검사’가 아니라 ‘3분 나눔’이라고 먼저 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:2를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 아이는 “죄에 대하여 죽은 우리”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 끊고 싶은데 자꾸 반복되는 게 있어? 그때 기분이 어때?” 아이가 말하면 조언하지 말고 “그랬구나”로만 받아 줍니다.",
        "③ 함께 말하기 (1분) — “나는 그 습관이 아니야”를 함께 말해 보고, 오늘 스스로에게 했던 가장 아픈 말과 그것을 바꾼 문장을 하나씩 나눕니다.",
        "④ 이번 주 약속 (30초) — 끊고 싶은 습관이 시작되려는 순간 10초 멈추고, 서로에게 “너는 네가 생각하는 그 사람이 아니야”라고 말해 주기를 가족 규칙으로 정합니다."
      ],
      "note": "부모님께 — 이 나눔은 훈계 시간이 아닙니다. 부모가 먼저 “나도 요즘 밤에 폰을 놓지 못해”라고 말해 주면 아이가 훨씬 편하게 이야기합니다. 아이의 습관을 ‘네가 의지가 약해서’로 설명하지 말고 “우리 같이 10초 멈춰 보자”로 같이 서 주세요."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」(로마서 6:2)를 중고등부 눈높이로 풀었습니다. 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살겠느냐는 바울의 말을, 청소년이 매일 만나는 반복되는 습관과 유혹의 자리로 옮겼습니다. 참는 것보다 먼저 이미 죽은 신분을 붙드는 것이 이 공과의 중심입니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "When the habit comes back — I have already died to sin",
    "subtitle": "Shorts, games and group-chat gossip: what Romans 6:2 says when trying harder keeps failing",
    "audience": "Youth, ages 14–19 · 35 minutes",
    "verse": "May it never be! We who died to sin, how could we live in it any longer?",
    "verseRef": "Romans 6:2 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening — the thing you did again today",
      "questions": [
        "What is the thing you keep saying you will stop, and then do again? (Shorts, games, late-night snacks, lying in, talking about people…)",
        "How do you feel afterwards? Is it different from how you felt before?",
        "Have you ever told yourself “I have no willpower”? Does that sentence help you or sink you?",
        "Why does holding on by sheer effort never last very long?"
      ],
      "activity": "On a sheet of paper, write one habit you want to stop, and beside it what that habit says to you — “just today”, “you were never going to manage it”. Fold it and put it in your pocket; take it out again at the end. Tell them first that nobody has to show anyone their paper."
    },
    "word": {
      "heading": "Today’s word",
      "explain": [
        "Romans 6 opens with a question: if grace abounds, should we stay in sin to get more of it? Paul’s answer is verse 2: “May it never be! We who died to sin, how could we live in it any longer?”",
        "“Died” here is not a feeling but a status. To have died to sin with Christ means sin has already lost the right to call itself your master. A dead person is not dragged along.",
        "So today’s fight is not the fight to hold sin off by force; it is the fight not to carry something already dead back in as your master. Holding on draws on my willpower; a status draws on something else.",
        "Of course a change of status does not delete a habit overnight. But the order changes: not “be good and then you will be loved”, but “you are loved, so you get up again”."
      ]
    },
    "story": {
      "heading": "The story — something finished before the trying",
      "paragraphs": [
        "It is midnight, there is a test in the morning, and you find yourself still scrolling. “Just one more” becomes thirty. You put the phone down and the regret arrives.",
        "In the group chat, someone starts on a classmate. You tap the laughing emoji without thinking. Later you learn that the classmate is in that chat too. You want to delete it; it has already gone.",
        "Every time, we promise: “next time I will hold back.” That promise usually wears us out, because every time it breaks, another line of “I knew I was useless” gets written.",
        "Paul starts somewhere else: “we who died to sin”. The status comes first. Before the holding on, something is already finished. Sin’s right to call your name was cut off in Christ.",
        "So today’s work is not to hold on harder. It is to remember who you are. “I am not that habit. I have already come down from that place with Jesus.” When you remember that, the strength to stop comes from your status, not from your willpower."
      ],
      "echo": "“Before the holding on, something is already finished.” — Romans 6:2 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Name one habit you want to stop — specifically (when, where, what).",
        "2. Write down exactly what that habit says to you. (“Just today”, “you never could.”)",
        "3. Rewrite “we who died to sin” from Romans 6:2 in your own words. For example: “I am not the kind of person who follows when that habit calls.”",
        "4. Choose one small action for the moment the habit starts. (Leave the phone in another room, drink a glass of water and count to ten, message a friend first.)"
      ],
      "mission": "This week, at the moment the habit starts, stop for ten seconds and say: “I have already died to this place. It is not my master.” Decide beforehand the small action you will take in those ten seconds. On a day you fall, say “I am still learning” instead of “I knew it”."
    },
    "prayer": "God, I said I would stop and I fell in the same place again today — and then I wrote myself off: “I knew I was useless.” Today’s verse says that we who died to sin cannot go on living in it. I confess that I had forgotten I already died to sin with Jesus; it was never only about my willpower. Teach me my status again. When the habit calls, let me hear your word more loudly than its voice. Remind me that on the days I fall, my status has not changed, and give me the small courage to get up tomorrow. In Jesus’ name, amen.",
    "tips": [
      "Do not add shame to the habit conversation. “That can happen — let us look at it together” comes before “why did you do it again”.",
      "If you suspect addiction (gaming, shorts, gambling, pornography), do not discipline the student; point them to the minister or a professional counsellor. This lesson does not replace treatment.",
      "The question “so should I just stop trying?” always comes. Answer: “Not stop trying — live as someone who has already died to it.” It is the recovery of a status, not willpower training.",
      "Make sure the status language does not land as “you must be perfect”. Say plainly that the status stays the same on the days they fall.",
      "If phones are collected in your group, change the opening activity to “write down one habit that beat me last week”.",
      "You need: paper and pens (optionally an envelope). Short on time? Questions 1 and 3, paragraphs 2 and 3, and items 3 and 4 are enough.",
      "Print the “One-page family summary” below and send it home. Tell parents first that it is a three-minute conversation, not homework checking."
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:2 aloud. If it is hard for your child, you read it and they repeat “we who died to sin”.",
        "2) One question (1 minute) — parent: “Is there something you want to stop but keep doing? How does it feel?” When they answer, do not advise; receive it with “I see.”",
        "3) Say it together (1 minute) — say “I am not that habit” together, then each share the hardest sentence you said to yourself today and the sentence you put in its place.",
        "4) This week’s promise (30 seconds) — ten seconds of stopping when the habit begins, and saying to each other “you are not the person you think you are.” Make that the family rule."
      ],
      "note": "For parents — this is not a lecture. If you go first with “I find it hard to put my phone down at night too”, they will talk far more easily. Do not explain their habit as “you have no willpower”; stand with them: “let us both stop for ten seconds.”"
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson unpacks the Sunday message “Died to Sin” (13 December 2026, Romans 6:2) for the youth class. Paul’s question — we who died to sin, how could we live in it any longer? — is carried into the habits and temptations a teenager meets every week. What this lesson holds on to is not holding on harder, but a status that is already finished. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
  {
    "id": "seed-romans-6-4",
    "seed": true,
    "age": "youth",
    "emoji": "🌅",
    "minutes": 35,
    "passage": "Romans 6:4",
    "passageKo": "로마서 6:4",
    "source": "주일설교 「죄에 대하여 죽다」(2026-12-13, 로마서 6:4)",
    "ko": {
      "title": "망친 것 같아서 다시 시작하기 겁날 때 — 어제의 나를 묻고 새 생명으로 걷기",
      "subtitle": "시험을 망친 날, 실수한 뒤의 단톡방, 다시 시작하기 두려운 마음에 로마서 6:4가 말하는 것",
      "audience": "중고등부 14~19세 · 35분",
      "verse": "그러므로 우리가 그의 죽으심과 합하여 세례를 받음으로 그와 함께 장사되었나니 이는 아버지의 영광으로 말미암아 그리스도를 죽은 자 가운데서 살리심과 같이 우리로 또한 새 생명 가운데서 행하게 하려 함이니라",
      "verseRef": "로마서 6:4 (개역한글)",
      "intro": {
        "heading": "도입 · 다시 시작하는 게 무서운 이유",
        "questions": [
          "최근에 “이건 완전히 망쳤다” 싶었던 일이 있나요? (시험, 발표, 친구와의 일, 부모님과의 다툼…)",
          "망친 뒤에 다시 시작하는 게 왜 그렇게 무서울까요? 두려운 쪽은 ‘실패’인가요, ‘또 실패할 나’인가요?",
          "“이번엔 진짜 안 될 것 같아”라고 스스로에게 말한 적 있나요? 그 말은 어디서 왔을까요?",
          "장례 다음에 오는 것은 무엇일까요? ‘묻는다’와 ‘끝낸다’는 어떻게 다를까요?"
        ],
        "activity": "종이 한 장을 세로로 반 접어 나눕니다. 왼쪽에 ‘어제 무겁게 남은 일’을 한 줄 적고, 오른쪽은 비워 둡니다. 왼쪽을 안쪽으로 접어 책상 아래에 내려놓습니다. 수업 끝에 오른쪽에 ‘오늘부터 걸어 볼 한 걸음’을 적고, 종이는 각자 가져갑니다. 아무에게도 보여 주지 않아도 된다고 먼저 알려 주세요."
      },
      "word": {
        "heading": "오늘의 말씀",
        "explain": [
          "로마서 6장 4절은 세례를 장례에 비유합니다. “그와 함께 장사되었나니.” 복음은 우리에게 더 세게 붙들라고 하는 이야기가 아니라, 이미 끝난 것을 어떻게 받아들이는지의 이야기입니다.",
          "장사에는 끝이 있습니다. 무덤 앞에서 사람들은 돌을 굴려 막고 돌아섭니다. 그 자리에서 무언가를 다시 되살리려 애쓰지 않습니다. 4절은 우리의 어제가 그렇게 처리되었다고 말합니다.",
          "그런데 4절은 거기서 멈추지 않습니다. “아버지의 영광으로 말미암아 그리스도를 죽은 자 가운데서 살리심과 같이.” 장례 다음에 아침이 있다는 것입니다. 예수님이 죽은 자 가운데서 걸어 나오셨기 때문에 우리에게도 새 생명 가운데 걸을 길이 열렸습니다.",
          "‘행하게 하려 함이라’는 아직 걷는 중이라는 뜻입니다. 새 생명은 한 번의 감동이 아니라 오늘 옮기는 한 걸음입니다. 어제의 실수를 다 잊어야 걸을 수 있는 것이 아니라, 이미 묻혔다는 것을 믿기 때문에 걸을 수 있습니다.",
          "그래서 다시 시작은 ‘완벽한 리셋’이 아닙니다. 어제의 내가 무덤에 있고, 오늘의 내가 그 앞을 걸어가는 일입니다. 새 생명은 성적이 아니라 걸음으로 확인됩니다."
        ]
      },
      "story": {
        "heading": "핵심 이야기 · 무덤 앞에서 돌아서는 법",
        "paragraphs": [
          "시험지를 내고 나오는 길에 답이 하나 떠오릅니다. 그 순간 얼굴이 뜨거워지고 머릿속에서 “망했다”가 반복됩니다. 집에 와서도 그 장면이 계속 재생됩니다.",
          "실수한 뒤의 단톡방은 더 조용합니다. 사과를 하려고 입력창을 열었다가 지웁니다. “지금 말하면 더 이상해질 것 같아서.” 다음 날 아무 일 없던 것처럼 굴지만, 마음은 계속 그 방에 서 있습니다.",
          "우리는 이런 날 “처음부터 다시 하면 되지”라고 말합니다. 그런데 그 말은 대개 아무 힘이 없습니다. 어제의 내가 여전히 등 뒤에 서 있어서, 새 출발이 자꾸 ‘완벽한 재도전’처럼 느껴지기 때문입니다.",
          "바울은 다른 그림을 그립니다. 장례입니다. 예수님과 함께 장사되었고, 아버지의 영광으로 예수님이 살아나신 것처럼 우리도 새 생명 가운데 행하게 되었다는 그림입니다. 어제는 무덤에 있고, 우리는 그 앞을 걷습니다.",
          "그러니 오늘의 질문은 “어제를 어떻게 잊지?”가 아니라 “어제가 어디에 있는지 알고 있나?”입니다. 이미 묻혔다는 것을 알면, 다시 시작은 새로 시작하는 것이 아니라 이어서 걷는 것이 됩니다."
        ],
        "echo": "“어제는 무덤에 있고, 오늘은 새 길입니다.” — 로마서 6:4를 한 줄로"
      },
      "worksheet": {
        "heading": "활동지 · 미션",
        "items": [
          "① ‘어제 무겁게 남은 일’을 한 줄로 적어 보세요. (구체적으로, 한 가지만)",
          "② 그 일을 지금도 들고 다니면 오늘 하루가 어떻게 달라질까요?",
          "③ 로마서 6:4의 “그와 함께 장사되었나니”를 내 말로 다시 써 보세요. 예: “그 일은 이미 무덤에 있어요. 나는 그 앞을 걸어가요.”",
          "④ 오늘 새 생명 가운데서 걸어 볼 한 걸음은 무엇인가요? (사과 한마디, 책상 정리, 10분 걷기, 다시 문제 하나 풀기)"
        ],
        "mission": "이번 주, 어제 일이 떠오를 때마다 이렇게 말해 보세요. “그건 무덤에 있어.” 그러고 나서 바로 한 걸음을 실제로 옮기세요. 물 한 잔을 마시고, 창문을 열고, 미뤄 둔 메시지를 보내는 것처럼 아주 작은 걸음이면 충분합니다. 걷는 사람만 길을 알게 됩니다."
      },
      "prayer": "하나님, 어제 실수한 일이 오늘도 저를 붙들고 있습니다. 그 일을 떠올릴 때마다 “역시 나는 안 돼”라는 말이 먼저 나옵니다. 오늘 말씀은 우리가 예수님과 함께 장사되었고, 아버지의 영광으로 예수님이 살아나신 것처럼 우리도 새 생명 가운데 행하게 되었다고 말합니다. 제가 어제를 붙들고 있었던 것을 고백합니다. 어제는 이미 주님이 맡아 두셨다는 것을 믿게 하시고, 오늘 옮겨야 할 작은 한 걸음을 보게 하소서. 완벽하게 다시 시작하는 것이 아니라 주님과 함께 걷게 하시고, 넘어지는 날에도 무덤이 이미 비어 있음을 기억하게 하소서. 예수님 이름으로 기도합니다. 아멘.",
      "tips": [
        "실수 이야기가 나오면 “왜 그랬어”보다 “그래서 지금 마음이 어떠니”를 먼저 물어 주세요. 이 공과의 첫 문장은 훈계가 아니라 경청입니다.",
        "“그럼 그냥 잊으라는 거예요?”라는 질문이 꼭 나옵니다. “잊는 게 아니라, 어디에 두었는지 아는 것”이라고 답해 주세요. 묻음과 망각은 다릅니다.",
        "자책이 깊은 학생(가족 문제, 심한 자기비하, 자해 언급)은 혼자 다루지 말고 담임 목사님이나 전문 상담으로 연결해 주세요. 이 공과는 상담을 대신하지 않습니다.",
        "‘새 생명’을 성적 반등이나 분위기 회복으로 오해하지 않게 해 주세요. 새 생명은 점수가 아니라 걸음입니다.",
        "도입 활동에서 적은 종이는 걷어 가지 마세요. 스스로 접어 두고 가져가게 두는 편이 안전합니다.",
        "준비물: A4 종이, 필기도구. 시간이 남으면 흙을 담은 작은 화분에 종이를 접어 ‘묻는’ 시늉을 해 보세요. 장면이 오래 남습니다.",
        "아래 “가정용 1장 요약”은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 ‘숙제 검사’가 아니라 ‘3분 나눔’이라고 먼저 설명해 주시면 좋습니다."
      ],
      "family": {
        "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
        "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
        "points": [
          "① 함께 읽기 (30초) — 로마서 6:4를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 아이는 “새 생명 가운데서 행하게 하려 함이니라”만 따라 읽습니다.",
          "② 한 가지 묻기 (1분) — 부모: “요즘 다시 시작하기 겁나는 일이 있어? 그때 마음이 어때?” 아이가 말하면 조언하지 말고 “그랬구나”로만 받아 줍니다.",
          "③ 함께 말하기 (1분) — “그건 무덤에 있어”를 함께 말해 보고, 어제 일이 떠오를 때 대신 할 아주 작은 행동 하나를 가족이 각자 정합니다.",
          "④ 이번 주 약속 (30초) — 이번 주에 한 번, 가족이 함께 밖으로 나가 10분만 걸어 보세요. 걷는 동안 오늘 걸어 볼 한 걸음을 서로 이야기합니다."
        ],
        "note": "부모님께 — 이 나눔은 훈계 시간이 아닙니다. 부모가 먼저 “나도 어제 일 하나는 아직 마음에 걸려”라고 말해 주면 아이가 훨씬 편하게 이야기합니다. 아이의 실수를 “네가 의지가 약해서”로 설명하지 말고 “그건 이미 묻혔어, 우리 오늘 한 걸음만 걸어 보자”로 함께 서 주세요."
      },
      "root": {
        "heading": "이 공과의 말씀 뿌리",
        "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」(로마서 6:4)를 중고등부 눈높이로 풀었습니다. ‘그와 함께 장사되었나니’와 ‘새 생명 가운데서 행하게 하려 함이라’는 두 문장을, 청소년이 매일 만나는 망친 시험·실수 뒤의 자책·다시 시작하는 두려움의 자리로 옮겼습니다. 어제를 잊는 것이 아니라 이미 묻혔음을 붙들고 오늘 한 걸음을 걷는 것이 이 공과의 중심입니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
      }
    },
    "en": {
      "title": "When starting again feels too hard — bury yesterday, walk in new life",
      "subtitle": "The exam you messed up, the group chat after a mistake, and the fear of beginning again: what Romans 6:4 says",
      "audience": "Youth, ages 14–19 · 35 minutes",
      "verse": "We were buried therefore with him through baptism into death, that just as Christ was raised from the dead through the glory of the Father, so we also might walk in newness of life.",
      "verseRef": "Romans 6:4 (World English Bible, British Edition)",
      "intro": {
        "heading": "Opening — why starting again is frightening",
        "questions": [
          "What is the last thing you thought “I have completely ruined this” about? (An exam, a presentation, a friendship, an argument at home…)",
          "Why is starting again so frightening? Is it the failure, or the idea that you are the kind of person who fails?",
          "Have you ever told yourself “this time it will definitely not work”? Where did that sentence come from?",
          "What comes after a funeral? What is the difference between burying something and giving up on it?"
        ],
        "activity": "Fold a sheet of paper in half lengthways. On the left, write one line: “what is still heavy from yesterday.” Leave the right side empty. Fold the left side inwards and put the paper under the desk. At the end of the lesson, write “one step I will walk today” on the right side and take the paper home. Tell them first that nobody has to show anyone their paper."
      },
      "word": {
        "heading": "Today’s word",
        "explain": [
          "Romans 6:4 compares baptism to a funeral: “we were buried therefore with him.” The gospel is not a story about gripping harder; it is a story about how we receive something that is already finished.",
          "A burial has an end. At the grave, people roll a stone across, then turn and go home. Nobody stands there trying to revive what is in the ground. Verse 4 says that is what has happened to our yesterday.",
          "But verse 4 does not stop there: “just as Christ was raised from the dead through the glory of the Father.” There is a morning after the funeral. Because Jesus walked out of the grave, a road has opened for us to walk in newness of life.",
          "“Might walk” means we are still walking. New life is not one moving moment; it is the step you take today. You do not have to forget yesterday to walk — you walk because you believe it is already buried.",
          "So starting again is not a perfect reset. It is yesterday in the ground and today walking past the grave. New life is measured in steps, not in marks."
        ]
      },
      "story": {
        "heading": "The story — the way to turn away from a grave",
        "paragraphs": [
          "You hand in the exam and walk out, and then one answer surfaces in your head. Your face goes hot and “I’ve ruined it” starts looping. The loop is still running when you get home.",
          "The group chat is quieter after a mistake. You open the message box to apologise, then delete it — “if I say it now it will only make it worse.” The next day you act as if nothing happened, but your mind is still standing in that room.",
          "On days like that we say, “I can just start over.” The words usually have no strength in them, because yesterday is still standing behind you — so the new start keeps feeling like a perfect re-run.",
          "Paul paints a different picture: a funeral. Buried with Jesus, and — as Jesus was raised through the glory of the Father — walking in newness of life. Yesterday is in the ground; we walk past the grave.",
          "So today’s question is not “how do I forget yesterday?” but “do I know where yesterday is?” Once you know it is buried, starting again is not starting over — it is carrying on walking."
        ],
        "echo": "“Yesterday is in the ground; today is a new road.” — Romans 6:4 in one line"
      },
      "worksheet": {
        "heading": "Worksheet and mission",
        "items": [
          "1. Write one line: what is still heavy from yesterday. (Be specific — just one thing.)",
          "2. If you keep carrying it today, how will today be different?",
          "3. Rewrite “we were buried with him” from Romans 6:4 in your own words. For example: “That is already in the ground. I am walking past it.”",
          "4. What is one step you can walk today in new life? (One apology, tidying your desk, a ten-minute walk, one more question attempted.)"
        ],
        "mission": "This week, whenever yesterday comes back, say: “That is in the ground.” Then take one real step straight away — a glass of water, opening a window, sending the message you have been putting off. A very small step is enough. Only the person walking learns the road."
      },
      "prayer": "God, yesterday’s mistake still has hold of me today. Every time it surfaces, “I knew I was useless” arrives first. Today’s verse says we were buried with Jesus, and that as he was raised through the glory of the Father, we too might walk in newness of life. I confess that I have been holding on to yesterday. Let me believe it is already in your keeping, and let me see the small step I am to take today. Not a perfect start, but a walk with you — and on the days I fall, remind me that the grave is already empty. In Jesus’ name, amen.",
      "tips": [
        "When a mistake comes up, ask “how do you feel about it now” before “why did you do it”. The first sentence of this lesson is listening, not correction.",
        "The question “so am I just supposed to forget it?” always comes. Answer: “Not forget — know where it is.” Burying and forgetting are different things.",
        "If a student carries deep self-blame (family breakdown, severe self-loathing, any mention of self-harm), do not handle it alone — point them to the minister or a professional counsellor. This lesson does not replace counselling.",
        "Make sure “new life” is not heard as “marks will go back up” or “the mood will lift”. New life is a walk, not a score.",
        "Do not collect the papers from the opening activity. Let each person fold theirs up and take it with them.",
        "You need: A4 paper and pens. If you have time, let them fold the paper into a small pot of soil to mime burying it — the picture stays with them.",
        "Print the “One-page family summary” below and send it home. Tell parents first that it is a three-minute conversation, not homework checking."
      ],
      "family": {
        "heading": "One-page family summary · three minutes together",
        "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
        "points": [
          "1) Read together (30 seconds) — take turns reading Romans 6:4 aloud. If it is hard for your child, you read it and they repeat “so we also might walk in newness of life”.",
          "2) One question (1 minute) — parent: “Is there anything you are afraid to start again? How does it feel?” When they answer, do not advise; receive it with “I see.”",
          "3) Say it together (1 minute) — say “that is in the ground” together, then each choose one very small thing to do instead when yesterday comes back.",
          "4) This week’s promise (30 seconds) — go for one ten-minute walk together this week, and talk about the one step each of you will walk today."
        ],
        "note": "For parents — this is not a lecture. If you go first with “there is something from yesterday still on my mind too”, they will talk far more easily. Do not explain their mistake as “you have no willpower”; stand with them: “that is already buried — let us walk one step today.”"
      },
      "root": {
        "heading": "Where this lesson comes from",
        "body": "This lesson unpacks the Sunday message “Died to Sin” (13 December 2026, Romans 6:4) for the youth class. The two sentences — “we were buried with him” and “so we also might walk in newness of life” — are carried into the places a teenager actually meets every week: a ruined exam, self-blame after a mistake, and the fear of beginning again. What this lesson holds on to is not forgetting yesterday but knowing it is already buried, and taking one step today. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
      }
    }
  },
{
    "id": "seed-romans-6-11",
    "seed": true,
    "age": "youth",
    "emoji": "🫶",
    "minutes": 35,
    "passage": "Romans 6:11",
    "passageKo": "로마서 6:11",
    "source": "주일설교 「죄에 대하여 죽다」(2026-12-13, 로마서 6:11)",
    "ko": {
      "title": "친구의 눈이 아니라, 하나님께 살아 있는 나 — 죄에 대하여 죽고 하나님께 살아 있는 사람",
      "subtitle": "인스타·단톡방 눈치, 성적 비교로 ‘나는 별로인 사람’ 같아질 때 로마서 6:11이 말하는 것",
      "audience": "중고등부 14~19세 · 35분",
      "verse": "이와 같이 너희도 너희 자신을 죄에 대하여는 죽은 자요 그리스도 예수 안에서 하나님께 대하여는 살아 있는 자로 여길지어다",
      "verseRef": "로마서 6:11 (개역한글)",
      "intro": {
        "heading": "도입 · 오늘 하루, 나는 누구의 눈으로 나를 봤나요?",
        "questions": [
          "오늘 아침부터 지금까지, 내 모습을 가장 많이 의식한 사람은 누구였나요? (친구, 단톡방, 인스타, 부모님, 선생님…)",
          "무언가를 올리기 전에 ‘이거 괜찮을까’ 하고 지운 적이 있나요? 무엇이 걸렸나요?",
          "성적표나 등수, 친구의 점수를 보고 마음이 가라앉은 적이 있나요? 그때 머릿속에 무슨 말이 떠올랐나요?",
          "‘다들 나를 어떻게 볼까’라는 생각은 나를 살아 있게 하나요, 아니면 지치게 하나요?"
        ],
        "activity": "휴대폰은 화면을 아래로 해서 책상 위에 엎어 둡니다(30분만이라도). 종이 한 장에 ‘오늘 나를 가장 신경 쓰게 한 사람의 시선’을 한 줄로 적습니다. 보여 주지 않고 반으로 접어 주머니나 필통에 넣습니다. 수업 마지막에 다시 펼쳐, 그 줄 옆에 ‘그리스도 예수 안에서 하나님께 살아 있는 나’라고 다른 색으로 한 줄 적습니다. 두 줄이 나란히 있는 것이 이 시간의 결론입니다."
      },
      "word": {
        "heading": "오늘의 말씀",
        "explain": [
          "로마서 6장 11절은 두 문장입니다. “죄에 대하여는 죽은 자” 그리고 “하나님께 대하여는 살아 있는 자”. 바울은 이 둘을 감정이 아니라 계산으로 말합니다. “여길지어다”, 즉 ‘그렇게 계산하라’는 것입니다.",
          "우리는 하루에도 수십 번 나를 계산합니다. 좋아요 수, 답장이 오는 속도, 읽음 표시, 등수, 누가 나를 어떤 이름으로 불렀는지. 그 계산은 아침과 저녁이 다르고, 하루만 지나도 완전히 뒤집힙니다.",
          "바울이 말하는 계산은 기준이 사람이 아닙니다. “그리스도 예수 안에서” 하나님께 살아 있는 자. 이 문장의 무게는 ‘내가 잘해서’가 아니라 ‘내가 그분 안에 있기 때문에’에 있습니다. 그래서 오늘 성적이 내려가도 이 계산은 흔들리지 않습니다.",
          "‘죄에 대하여 죽은 자’는 아무 느낌도 없다는 뜻이 아닙니다. 죄가 더 이상 내 이름을 부를 권한이 없다는 뜻입니다. 유혹은 여전히 말을 걸어 옵니다. 그러나 그것이 ‘네가 원래 이런 사람이야’라고 결론을 내릴 권리는 이제 없습니다.",
          "그래서 11절은 매일 아침 다시 하는 계산입니다. 오늘도 나는 남의 눈에 채점받습니다. 다만 그 채점표가 내 하루의 결론은 아닙니다. 결론은 이미 그리스도 안에서 정해져 있습니다 — 나는 하나님께 살아 있는 사람입니다."
        ]
      },
      "story": {
        "heading": "핵심 이야기 · 좋아요가 사라진 다음 날",
        "paragraphs": [
          "사진을 한 장 올리고 나서 열 번쯤 다시 봅니다. 한 시간 뒤, 좋아요가 생각보다 적습니다. 친한 친구는 아직 안 눌렀습니다. 그 순간부터 하루의 기분이 그 숫자에 묶입니다.",
          "단톡방에서는 더 조용합니다. 내가 한 말에 아무도 답하지 않고 다음 이야기로 넘어갑니다. ‘내가 이상하게 말했나’ 하고 방을 나갔다 들어오기를 세 번쯤 합니다. 아무 일도 없었는데 마음은 이미 지쳐 있습니다.",
          "성적표가 나오는 날은 비교가 숫자로 옮겨집니다. 내 점수보다 친구 점수를 먼저 봅니다. 그리고 ‘나는 역시’라는 말이 자동으로 따라붙습니다. 그 말은 사실이 아니라 습관입니다.",
          "바울은 그 자리에서 다른 계산을 꺼냅니다. 죄에 대하여는 죽은 자, 하나님께 대하여는 살아 있는 자. 기준을 사람에서 하나님으로 옮기는 것입니다. 사람의 눈은 오늘 좋았다가 내일 싫어하지만, 그분의 계산은 오늘도 같습니다.",
          "그러니 오늘의 질문은 “얼마나 인정받았나?”가 아니라 “나는 누구 앞에 살아 있나?”입니다. 이 질문 하나가 하루의 방향을 바꿉니다. 남의 눈을 완전히 잊는 것이 아니라, 그 눈이 내 결론이 되지 않게 하는 것입니다."
        ],
        "echo": "“죄는 이제 내 이름을 부를 수 없어요. 나는 하나님께 살아 있어요.” — 로마서 6:11을 한 줄로"
      },
      "worksheet": {
        "heading": "활동지 · 미션",
        "items": [
          "① 오늘 나를 가장 신경 쓰게 한 ‘시선’을 한 줄로 적어 보세요. (누구의, 어떤 말, 어떤 숫자였나요?)",
          "② 그 시선이 내 하루의 결론이 된다면, 오늘 나는 무엇을 하지 못하게 될까요?",
          "③ 로마서 6:11의 “그리스도 예수 안에서 하나님께 대하여는 살아 있는 자”를 내 말로 다시 써 보세요. 예: “나는 오늘 하나님 앞에 살아 있는 사람이에요.”",
          "④ 오늘 남의 눈이 신경 쓰일 때, 대신 할 수 있는 아주 작은 행동 하나를 정해 보세요. (알림 끄기, 한 줄 기도, 물 한 잔, 창밖 보기)"
        ],
        "mission": "이번 주, 하루에 한 번 ‘계산’을 해 보세요. 잠들기 전 30초만 종이에 이렇게 적습니다. “오늘 나를 채점한 사람: ___ / 오늘 하나님 앞에서 나는: 살아 있는 사람.” 채점표와 결론을 나란히 적는 것만으로도 마음이 조금 가벼워집니다. 세 번만 해 보면 손에 익습니다."
      },
      "prayer": "하나님, 오늘 하루도 저는 사람의 눈으로 저를 계산했습니다. 좋아요와 답장과 등수와 표정을 하나하나 세면서, 그 숫자가 저를 설명한다고 믿었습니다. 오늘 말씀은 저를 죄에 대하여는 죽은 자요 그리스도 예수 안에서 하나님께 대하여는 살아 있는 자로 여기라고 말합니다. 제 계산을 내려놓고 주님의 계산을 붙들게 하소서. 남의 눈이 무서운 날에도, 그 시선이 제 결론이 되지 않게 하시고, 주님 앞에 살아 있는 사람으로 오늘을 살게 하소서. 예수님 이름으로 기도합니다. 아멘.",
      "tips": [
        "SNS 이야기를 꺼낼 때 훈계로 시작하면 문이 닫힙니다. “나도 올리고 나서 몇 번씩 다시 봐”처럼 교사가 먼저 말해 주세요.",
        "‘남의 눈을 신경 쓰지 마’는 조언은 대개 힘이 없습니다. 대신 “그 눈이 네 결론은 아니야. 결론은 이미 정해졌어”로 말해 주세요.",
        "비교가 심한 학생에게는 등수를 부정하지 말고, 등수와 신분이 다른 층이라는 것을 말해 주세요. (층이 다르면 위아래가 없습니다.)",
        "자해·심한 자기비하·학교폭력 언급이 나오면 혼자 다루지 말고 담임 목사님이나 전문 상담(109, 1388)으로 연결해 주세요. 이 교안은 상담을 대신하지 않습니다.",
        "도입에서 엎어 둔 휴대폰은 수업 중에 다시 뒤집지 않게 해 주세요. 이 시간만큼은 알림에서 떨어져 있는 것이 활동의 절반입니다.",
        "성적표·모의고사 시즌에는 이 교안을 시험 후 첫 주에 쓰면 잘 붙습니다. 시험 전 주에는 ‘하나님 앞에 살아 있는 사람’을 기도로만 짧게 나눠도 좋습니다.",
        "아래 ‘가정용 1장 요약’은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 ‘SNS 사용 지적’이 아니라 ‘3분 나눔’이라고 먼저 설명해 주세요."
      ],
      "family": {
        "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
        "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
        "points": [
          "① 함께 읽기 (30초) — 로마서 6:11을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “하나님께 대하여는 살아 있는 자”만 따라 읽습니다.",
          "② 한 가지 묻기 (1분) — 부모: “요즘 누구 눈치를 가장 많이 봐? 그때 마음이 어때?” 자녀가 말하면 조언하지 말고 “그럴 수 있겠다”로만 받아 줍니다.",
          "③ 함께 계산하기 (1분) — 종이에 두 줄을 나란히 적습니다. “오늘 나를 채점한 사람: ___ / 하나님 앞에서 나는: 살아 있는 사람.” 부모와 자녀가 각자 한 줄씩 적습니다.",
          "④ 이번 주 약속 (30초) — 이번 주에 하루, 저녁 30분만 가족 모두 휴대폰을 거실 한 곳에 모아 두고 이야기해 보세요. 그 시간에 서로의 하루를 한 가지씩 물어봅니다."
        ],
        "note": "부모님께 — 이 나눔은 SNS 사용을 지적하는 시간이 아닙니다. 부모가 먼저 “나도 요즘 누가 나를 어떻게 볼까 신경 쓰여”라고 말해 주면 자녀가 훨씬 편하게 이야기합니다. 자녀의 비교 심리를 “왜 그런 걸 신경 쓰니”로 나무라지 말고, “그 눈이 네 결론은 아니야”라고 함께 서 주세요."
      },
      "root": {
        "heading": "이 공과의 말씀 뿌리",
        "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」(로마서 6:11)를 중고등부 눈높이로 풀었습니다. ‘죄에 대하여는 죽은 자’와 ‘하나님께 대하여는 살아 있는 자’라는 두 문장을, 청소년이 매일 만나는 인스타·단톡방 눈치와 성적 비교의 자리로 옮겼습니다. 남의 채점표를 내려놓고 그리스도 예수 안에서 하나님께 살아 있는 사람으로 오늘을 계산하는 것이 이 공과의 중심입니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
      }
    },
    "en": {
      "title": "Not their eyes, but the One who keeps you alive — dead to sin, alive to God",
      "subtitle": "The group chat, the Instagram story, the mark comparison — and what Romans 6:11 says when you feel like the lesser one",
      "audience": "Youth, ages 14–19 · 35 minutes",
      "verse": "Thus consider yourselves also to be dead to sin, but alive to God in Christ Jesus our Lord.",
      "verseRef": "Romans 6:11 (World English Bible, British Edition)",
      "intro": {
        "heading": "Opening — whose eyes did I see myself through today?",
        "questions": [
          "From this morning until now, whose opinion of you have you been most aware of? (Friends, a group chat, Instagram, parents, a teacher…)",
          "Have you ever written something, then deleted it before posting? What worried you?",
          "Have you ever felt your stomach drop at a mark, a ranking, or a friend’s score? What did the voice in your head say?",
          "Does “what will they think of me” make you more alive, or does it wear you out?"
        ],
        "activity": "Turn phones face down on the desk (even for thirty minutes). On a sheet of paper, write one line: “whose eyes have I been most aware of today”. Fold it in half without showing anyone and put it in a pocket or pencil case. At the end of the lesson, unfold it and write underneath, in a different colour: “alive to God in Christ Jesus.” The two lines side by side are the conclusion of the lesson."
      },
      "word": {
        "heading": "Today’s word",
        "explain": [
          "Romans 6:11 is two sentences: “dead to sin”, and “alive to God”. Paul puts both as a calculation, not a feeling — “consider yourselves”, work it out and count it true.",
          "We calculate ourselves dozens of times a day: likes, how fast someone replies, read receipts, rankings, the name somebody used for us. That calculation changes by the hour and can turn over completely by tomorrow.",
          "Paul’s calculation has a different reference point. Not other people, but God — “in Christ Jesus”. The weight of the sentence rests not on how well you have done but on where you are: in him. So a mark going down today does not move the calculation.",
          "“Dead to sin” does not mean feeling nothing. It means sin no longer has the right to call you by name. Temptation still speaks. But it has no authority to conclude, “this is what you really are.”",
          "So verse 11 is a calculation to be made again every morning. People will still mark you today. Their mark is simply not the conclusion of your day. That conclusion was settled in Christ: you are alive to God."
        ]
      },
      "story": {
        "heading": "The story — the day after the likes",
        "paragraphs": [
          "You post a photo and then check it about ten times. An hour later the likes are fewer than you expected. Your closest friend has not reacted yet. From that moment the mood of the whole day is tied to a number.",
          "The group chat is quieter still. Nobody answers your message and the conversation moves on. You leave the chat and come back three times, wondering whether you said something odd. Nothing happened, and you are already tired.",
          "Results day turns comparison into numbers. You look at your friend’s mark before your own. And the sentence “of course, it’s me” arrives on its own. That sentence is not a fact; it is a habit.",
          "Paul puts a different calculation on the table: dead to sin, alive to God. The reference point moves from people to God. People’s eyes are warm today and cold tomorrow; his calculation is the same today.",
          "So the question is not “how much approval did I get?” but “before whom am I alive?”. That one question changes the direction of a day. Not forgetting other people’s eyes, but refusing to let them be the conclusion."
        ],
        "echo": "“Sin cannot call me by name any more. I am alive to God.” — Romans 6:11 in one line"
      },
      "worksheet": {
        "heading": "Worksheet and mission",
        "items": [
          "1. Write one line: whose eyes were you most aware of today? (Whose, which words, which number?)",
          "2. If that opinion were the conclusion of your day, what would you not be able to do today?",
          "3. Rewrite “alive to God in Christ Jesus” from Romans 6:11 in your own words. For example: “I am someone who is alive before God today.”",
          "4. When other people’s eyes get loud today, what is one very small thing you can do instead? (Mute notifications, one line of prayer, a glass of water, look out of the window.)"
        ],
        "mission": "This week, make the calculation once a day. Thirty seconds before bed, write two lines: “who marked me today: ___ / before God, I am: alive.” Writing the mark and the conclusion side by side loosens something. Three days is enough to make it a habit."
      },
      "prayer": "God, today I calculated myself through other people’s eyes again. I counted likes and replies and rankings and expressions, and believed the numbers explained me. Today’s verse says to count myself dead to sin and alive to God in Christ Jesus. Let me put down my calculation and take up yours. On the days when other people’s eyes frighten me, do not let their look become my conclusion; let me live today as someone alive before you. In Jesus’ name, amen.",
      "tips": [
        "Start with yourself, not with a warning about phones: “I check my post a few times after I put it up too.” A lecture closes the door.",
        "“Just don’t care what people think” is useless advice. Try instead: “their look is not your conclusion — that is already settled.”",
        "For a student who compares themselves deeply, do not deny the ranking; say instead that a mark and an identity sit on different floors, and different floors have no up or down.",
        "If self-harm, severe self-loathing or bullying comes up, do not handle it alone — point them to the minister or a professional service. This lesson does not replace counselling.",
        "Keep the phones face down while you teach. Being away from notifications for half an hour is half of the activity.",
        "In exam season this lesson lands best in the week after the exams. In the week before, a short prayer about being alive before God is enough.",
        "Print the “One-page family summary” below and send it home. Tell parents first that it is a three-minute conversation, not a phone-usage review."
      ],
      "family": {
        "heading": "One-page family summary · three minutes together",
        "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
        "points": [
          "1) Read together (30 seconds) — take turns reading Romans 6:11 aloud. If it is hard, the parent reads and the young person repeats “alive to God in Christ Jesus”.",
          "2) One question (1 minute) — parent: “Whose opinion have you been most aware of lately? How does it feel?” Answer with “that makes sense”, not advice.",
          "3) Calculate together (1 minute) — write two lines side by side: “who marked me today: ___ / before God, I am: alive.” Parent and child each write one.",
          "4) This week’s promise (30 seconds) — one evening this week, put every phone in one place for half an hour and ask each other about the day."
        ],
        "note": "For parents — this is not a review of phone use. If you go first with “I worry about how people see me too”, they will talk far more easily. Do not answer their comparison with “why do you care so much”; stand with them: “that look is not your conclusion.”"
      },
      "root": {
        "heading": "Where this lesson comes from",
        "body": "This lesson unpacks the Sunday message “Died to Sin” (13 December 2026, Romans 6:11) for the youth class. The two sentences — dead to sin, alive to God — are carried into the places a teenager meets every week: the group chat, the Instagram story, and the mark comparison. What the lesson holds on to is putting down other people’s marking and counting yourself alive before God in Christ Jesus. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
      }
    }
  },
{
  "id": "seed-romans-8-38-39",
  "seed": true,
  "age": "youth",
  "emoji": "🫂",
  "minutes": 35,
  "passage": "Romans 8:38-39",
  "passageKo": "로마서 8:38~39",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13)",
  "ko": {
    "title": "다 지쳐도 끊어지지 않는 사랑 — 아무것도 나를 하나님의 사랑에서 떼어 놓을 수 없어요",
    "subtitle": "번아웃·무기력·성적과 SNS 비교로 ‘나 같은 사람이 뭘’ 싶어질 때 로마서 8:38~39가 말하는 것",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "내가 확신하노니 사망이나 생명이나 천사들이나 권세자들이나 현재 일이나 장래 일이나 능력이나 높음이나 깊음이나 다른 아무 피조물이라도 우리를 우리 주 그리스도 예수 안에 있는 하나님의 사랑에서 끊을 수 없으리라",
    "verseRef": "로마서 8:38~39 (개역한글)",
    "intro": {
      "heading": "도입 · 요즘 나를 지치게 하는 건 무엇인가요?",
      "questions": [
        "이번 주에 ‘아, 나 지쳤다’ 싶었던 순간은 언제였나요? 몸이 지쳤나요, 마음이 지쳤나요?",
        "아무것도 하기 싫은 날, ‘나 같은 사람이 뭘’ 하는 말이 머릿속에 떠오른 적이 있나요?",
        "SNS에서 친구들이 다 잘 살아가는 것처럼 보일 때, 내 마음에 남는 한 문장은 무엇인가요?",
        "‘이 정도면 사랑받아도 되나?’ 하고 스스로를 시험해 본 적이 있나요? 그 기준은 무엇이었나요?"
      ],
      "activity": "휴대폰은 화면을 아래로 해서 책상 위에 엎어 둡니다(30분만이라도). 종이 한 장에 ‘요즘 나를 가장 지치게 하는 것’을 하나만 적어 봅니다. (시험, 숙제, 단톡방, 부모님의 기대, 아무것도 못 해내는 나…) 그 옆에 둥근 테두리를 하나 그리고 안은 비워 둡니다. 수업 마지막에 그 안에 ‘아무것도 나를 하나님의 사랑에서 끊을 수 없어요’라고 적습니다. 지치는 것은 밖에 있고, 사랑은 그 안에 있다는 것을 눈으로 보여 주는 활동입니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 8장 38~39절은 바울이 ‘확신한다’고 시작하는 문장입니다. ‘확신하노니’는 기분이 그렇다는 말이 아니라, 여러 번 겪어 보고 손에 쥔 확실함을 말합니다. 바울은 그 확실함 위에 목록 하나를 길게 늘어놓습니다 — 사망, 생명, 천사들, 권세자들, 현재 일, 장래 일, 능력, 높음, 깊음, 다른 아무 피조물.",
        "이 목록은 일부러 길고 지칠 정도로 나열되어 있습니다. ‘혹시 내가 빠뜨린 게 있나’ 하고 목록을 훑어보게 만드는 것이 아니라, 끝까지 읽고 나면 ‘아, 다 들어 있구나. 빠진 게 없구나’ 하고 안도하게 하려는 것입니다. 오늘 나를 짓누르는 실수도, 내일의 불안도, 나를 비교하게 하는 친구의 점수도 이 목록 밖에 없습니다.",
        "바울은 ‘우리를 우리 주 그리스도 예수 안에 있는 하나님의 사랑에서 끊을 수 없으리라’고 말합니다. 사랑의 근거가 내가 잘했는지에 있지 않고, ‘그리스도 예수 안에 있는’ 사랑에 있습니다. 그래서 오늘 성적이 떨어지거나, 기분이 가라앉거나, 아무것도 못 해낸 날에도 이 사랑은 흔들리지 않습니다.",
        "‘끊을 수 없다’는 말은 내가 사랑을 느끼느냐의 문제가 아닙니다. 느낌은 어제 좋았다가 오늘 나빠지지만, 끊어지지 않는 사랑은 사실입니다. 그래서 바울은 느낌이 아니라 목록을 댑니다. 이 목록 가운데 그 어떤 것도 우리와 이 사랑 사이를 갈라놓지 못합니다.",
        "그래서 38~39절은 지칠 때 읽는 말씀이 아니라, 지치기 전에도 붙들어야 하는 말씀입니다. 오늘 내가 무엇을 해냈든 못 해냈든, 나를 붙드는 것은 주 그리스도 예수 안에 있는 하나님의 사랑입니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 아무것도 하기 싫은 아침",
      "paragraphs": [
        "알람이 울리는데 몸이 무겁습니다. 해야 할 일은 쌓여 있는데, 하나도 시작할 힘이 없습니다. 그런 날은 거울을 봐도 마음이 까맣게 가라앉습니다. ‘나는 왜 이렇게 의지가 약할까.’",
        "등교길 지하철에서 SNS를 엽니다. 친구는 어제도 열심히 공부한 흔적을 올렸고, 다른 친구는 시험 점수를 자랑합니다. 보고 있으면 더 지칩니다. ‘나는 저 사람들처럼 되지 못했어.’",
        "그런데 바울은 그 자리에서 목록을 꺼냅니다. 사망도, 생명도, 천사도, 권세도, 현재 일도, 장래 일도, 능력도, 높음도, 깊음도, 다른 아무 피조물도 나와 하나님의 사랑 사이를 끊을 수 없다고 합니다. 오늘의 내 의욕도, 시험 점수도, 기분도 그 목록 밖에 없습니다.",
        "사랑은 내 컨디션이 좋을 때 증명되는 것이 아닙니다. 내가 바닥일 때도 그대로 있는 것이 사랑입니다. 그래서 바울은 ‘내가 확신하노니’라고 말합니다. 오늘 내가 느끼지 못해도 이 사실은 변하지 않습니다.",
        "그러니 오늘의 질문은 ‘오늘 나는 얼마나 잘했나?’가 아니라 ‘나를 끊을 수 없는 사랑이 나를 붙들고 있나?’입니다. 그 질문 하나가 지친 아침의 방향을 바꿉니다. 쉬어 가도 괜찮습니다. 나를 붙드는 사랑은 내가 쉬는 동안에도 그대로 있습니다."
      ],
      "echo": "“오늘은 잘 못했지만, 나를 끊을 수 있는 것은 아무것도 없어요.” — 로마서 8:38~39를 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 요즘 나를 가장 지치게 하거나 외롭게 하는 것을 한 줄로 적어 보세요. (무엇이, 언제, 어떤 말이었나요?)",
        "② 그 일이 나와 하나님의 사랑 사이를 끊을 수 있을까요? 로마서 8:38~39의 목록을 읽고 내 답을 적어 보세요.",
        "③ ‘아무것도 나를 하나님의 사랑에서 끊을 수 없어요’를 내 말로 다시 써 보세요. 예: ‘오늘 아무것도 못 했지만, 나는 하나님의 사랑 안에 있어요.’",
        "④ 하나님의 사랑을 그리고 색칠해 보세요. (하트, 두 손, 창으로 들어오는 빛, 나를 감싸는 담요 등 무엇이든 좋아요.)"
      ],
      "mission": "이번 주, 하루에 한 번 ‘끊을 수 없는 사랑’을 소리 내어 말해 보세요. 아무것도 하기 싫은 날일수록 1분만 멈춰서 이렇게 적습니다. “오늘은 잘 못했지만, 나를 끊을 수 있는 건 없다.” 다섯 번만 해 보면 지친 아침에도 마음이 조금 가벼워집니다."
    },
    "prayer": "하나님, 오늘 하루도 해야 할 일과 남의 시선과 제 부족함을 보면서 지쳤습니다. ‘나 같은 사람이 뭘’ 하는 마음이 들 때도 있습니다. 오늘 말씀은 사망이나 생명이나 현재 일이나 장래 일이나 그 어떤 피조물도 주님의 사랑에서 저를 끊을 수 없다고 말합니다. 제 기분이 아니라 이 말씀을 붙들게 하소서. 아무것도 하기 싫은 아침에도, 나를 붙드는 사랑은 그대로임을 기억하게 하시고, 쉬어 가야 할 때는 쉬게 하시고, 다시 걸어갈 때는 주님의 사랑 안에서 걷게 하소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "번아웃을 꺼낼 때 ‘의지만 있으면 돼’로 시작하면 문이 닫힙니다. ‘나도 아무것도 하기 싫은 날이 있어’처럼 교사가 먼저 말해 주세요.",
      "‘힘내’보다 ‘오늘은 쉬어도 괜찮아. 너를 붙드는 사랑은 그대로야’가 이 말씀의 핵심입니다.",
      "성적·SNS 비교가 심한 학생에게는 등수를 부정하지 말고, ‘오늘의 점수’와 ‘하나님의 사랑’은 서로 다른 층이라는 것을 말해 주세요.",
      "우울감·무기력·자해 언급이 나오면 혼자 다루지 말고 담임 목사님이나 전문 상담(109, 1388)으로 연결해 주세요. 이 교안은 상담을 대신하지 않습니다.",
      "도입에서 엎어 둔 휴대폰은 수업 중에 다시 뒤집지 않게 해 주세요. 이 시간만큼은 비교에서 떨어져 있는 것이 활동의 절반입니다.",
      "시험 기간이나 학기 말에 지쳐 있는 학생들이 많을 때 이 교안을 쓰면 잘 붙습니다. 조별로 목록(사망, 생명, 현재 일…)을 하나씩 읽고 ‘이것도 못 끊지’라고 돌아가며 말해 보게 해도 좋습니다.",
      "아래 ‘가정용 1장 요약’은 그대로 인쇄해 가정에 보내 주세요. 부모님께는 ‘공부 지적’이 아니라 ‘3분 나눔’이라고 먼저 설명해 주세요."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 8:38~39를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “끊을 수 없으리라”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 네가 가장 지치거나 외롭다고 느끼는 때가 언제야?” 자녀가 말하면 조언하지 말고 “그럴 수 있겠다”로만 받아 줍니다.",
        "③ 함께 적기 (1분) — 종이에 두 줄을 나란히 적습니다. “오늘 나를 지치게 한 것: ___ / 나를 끊을 수 없는 사랑: 하나님이 주셨어요.” 부모와 자녀가 각자 한 줄씩 적습니다.",
        "④ 이번 주 약속 (30초) — 이번 주에 하루, 저녁 30분만 가족 모두 휴대폰을 거실 한 곳에 모아 두고 이야기해 보세요. 그 시간에 서로의 하루를 한 가지씩 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 공부나 성적을 지적하는 시간이 아닙니다. 부모가 먼저 “나도 요즘 지칠 때가 있어”라고 말해 주면 자녀가 훨씬 편하게 이야기합니다. 자녀의 무기력을 “왜 그렇게 의욕이 없니”로 나무라지 말고, “오늘은 쉬어도 괜찮아. 너를 붙드는 사랑은 그대로야”라고 함께 서 주세요."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」의 흐름을 이어받아, 로마서 8:38~39 말씀을 중고등부 눈높이로 풀었습니다. ‘그리스도 예수 안에 있는 하나님의 사랑’이 우리를 붙드는 자리라는 것, 그리고 사망·생명·현재 일·장래 일·능력·높음·깊음·다른 아무 피조물도 그 사랑에서 우리를 끊을 수 없다는 목록을 청소년이 매일 만나는 번아웃·무기력·성적 비교·SNS 속에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "Even when you are worn out, his love does not let go — nothing can separate you from the love of God",
    "subtitle": "Burnout, low days, marks and the comparison of social media — what Romans 8:38–39 says when you feel like ‘who would want me’",
    "audience": "Youth, ages 14–19 · 35 minutes",
    "verse": "For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God’s love which is in Christ Jesus our Lord.",
    "verseRef": "Romans 8:38–39 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening — what has been wearing you out lately?",
      "questions": [
        "When this week did you think ‘I am worn out’? Was it your body, or your heart?",
        "On a day when you cannot face doing anything, have you heard the voice that says ‘who would want someone like me’?",
        "When social media makes it look as if everyone else is doing well, what sentence stays with you?",
        "Have you ever tested yourself with ‘am I lovable enough yet’? What was the standard you measured against?"
      ],
      "activity": "Turn phones face down on the desk (even for thirty minutes). On a sheet of paper, write one thing that is wearing you out at the moment. (Exams, homework, a group chat, a parent’s expectations, feeling you got nothing done…) Beside it, draw an empty circle. At the end of the lesson, write inside the circle: ‘Nothing can separate me from the love of God.’ The tiredness is outside; the love is inside — this activity lets them see it."
    },
    "word": {
      "heading": "Today’s word",
      "explain": [
        "Romans 8:38–39 begins with Paul saying ‘I am persuaded’. That is not a mood; it is a certainty he has held on to through everything. On that certainty he lays out a long list — death, life, angels, principalities, things present, things to come, powers, height, depth, and any other created thing.",
        "The list is deliberately long, almost exhausting to read. It is not meant to make us ask ‘have I missed anything?’; it is meant to make us breathe out at the end: ‘ah, it is all in there, nothing is left out.’ The mistake that weighs on me today, tomorrow’s worries, a friend’s score that makes me compare — none of them is outside this list.",
        "Paul says that nothing ‘will be able to separate us from God’s love which is in Christ Jesus our Lord’. The ground of the love is not how well I have done; it is the love that is ‘in Christ Jesus’. So when a mark drops today, or the mood sinks, or nothing got done, this love does not move.",
        "‘Cannot separate’ is not about whether I feel loved today. Feelings were good yesterday and cold today; the love that cannot be cut off is a fact. That is why Paul gives a list rather than a feeling. None of the things in the list can make a gap between us and this love.",
        "So verses 38–39 are not only for the worn-out day; they are to be held on to before the tiredness comes. Whether I got a lot done today or nothing at all, what holds me is the love of God that is in Christ Jesus our Lord."
      ]
    },
    "story": {
      "heading": "The story — a morning when you cannot face anything",
      "paragraphs": [
        "The alarm goes off and your body feels heavy. There is plenty to do and no strength to start any of it. On a morning like that, even the mirror feels unkind. ‘Why have I got no willpower?’",
        "On the way to school you open social media. A friend posted last night’s revision, another shares a test score. The more you look, the more tired you feel. ‘I am not like them.’",
        "And right there Paul takes out his list. Neither death nor life, nor angels nor principalities, nor things present nor things to come, nor powers, nor height nor depth, nor any other created thing can separate us from the love of God. Today’s motivation is not on the list either; neither is the test score, nor the mood.",
        "Love is not proved on the days when you are at your best. Love is what is still there when you are at the bottom. That is why Paul says ‘I am persuaded’. Even when I cannot feel it today, the fact does not change.",
        "So the question today is not ‘how well did I do?’ but ‘is the love that cannot let me go holding on to me?’ That one question turns a tired morning around. It is all right to rest. The love that holds you stays just the same while you rest."
      ],
      "echo": "“I got nothing done today, and nothing can cut me off from his love.” — Romans 8:38–39 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one line: what has been wearing you out or making you feel alone lately? (What was it, when, what words?)",
        "2. Could that thing separate you from the love of God? Read the list in Romans 8:38–39 and write your answer.",
        "3. Rewrite ‘nothing can separate me from the love of God’ in your own words. For example: ‘I got nothing done today, and I am still in the love of God.’",
        "4. Draw and colour the love of God. (A heart, two hands, light through a window, a blanket wrapped around you — anything.)"
      ],
      "mission": "This week, say ‘nothing can separate me from his love’ out loud once a day. On the days when you least feel like doing anything, pause for one minute and write: ‘I did not do much today, and nothing can cut me off from his love.’ Five days is enough to make a tired morning a little lighter."
    },
    "prayer": "God, today I was worn out by everything I had to do, by other people’s eyes, and by my own shortcomings. There are days when the voice says ‘who would want someone like me’. Today’s verse says that neither death nor life nor things present nor things to come nor any other created thing can separate me from your love. Let me hold on to this word rather than my mood. On the mornings when I cannot face anything, remind me that the love that holds me is still there; let me rest when I need to rest, and walk in your love when I walk again. In Jesus’ name, amen.",
    "tips": [
      "When burnout comes up, starting with ‘just try harder’ closes the door. Let the teacher speak first: ‘I have mornings when I cannot face anything either.’",
      "‘Cheer up’ helps far less than ‘you can rest today — the love that holds you has not changed’.",
      "With a student who compares marks deeply, do not deny the ranking; say instead that ‘today’s mark’ and ‘the love of God’ sit on different floors.",
      "If depression, deep apathy or self-harm comes up, do not handle it alone — point them to the minister or a professional service. This lesson does not replace counselling.",
      "Keep the phones face down while you teach. Being away from comparison for half an hour is half of the activity.",
      "This lesson lands well in exam season or the end of term when students are worn out. In groups, let each student read one item from the list (death, life, things present…) and say in turn, ‘not this one either’.",
      "Print the ‘One-page family summary’ below and send it home. Tell parents first that it is a three-minute conversation, not a review of study habits."
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 8:38–39 aloud. If it is hard, the parent reads and the young person repeats ‘cannot separate us’.",
        "2) One question (1 minute) — parent: ‘When do you feel most worn out or alone lately?’ Answer with ‘that makes sense’, not advice.",
        "3) Write together (1 minute) — write two lines side by side: ‘what has worn me out today: ___ / the love that cannot cut me off: God gave it to me.’ Parent and child each write one line.",
        "4) This week’s promise (30 seconds) — one evening this week, put every phone in one place for half an hour and ask each other about the day."
      ],
      "note": "For parents — this is not a review of study habits or marks. If you go first with ‘I get worn out too sometimes’, they will talk far more easily. Do not answer their apathy with ‘why have you got no drive’; stand with them: ‘you can rest today — the love that holds you has not changed.’"
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the thread of the Sunday message ‘Died to Sin’ (13 December 2026) and unpacks Romans 8:38–39 for the youth class. What it holds on to is that ‘the love of God which is in Christ Jesus’ is the place that holds us, and that neither death, life, things present, things to come, powers, height, depth nor any other created thing can separate us from that love. The list is read again where teenagers meet it every day: burnout, apathy, mark comparison and social media. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-1cor-4-1-2",
  "seed": true,
  "age": "youth",
  "emoji": "🗝️",
  "minutes": 35,
  "passage": "1 Corinthians 4:1-2",
  "passageKo": "고린도전서 4:1~2",
  "source": "주일설교 「충성으로 부르심 받은 종들」(2026-12-09)",
  "ko": {
    "title": "아무도 안 볼 때의 나 — 맡은 자에게 구할 것은 충성이에요",
    "subtitle": "단톡방 눈치·성적·좋아요 사이에서, 보이지 않는 자리에도 충실하다는 것 (고린도전서 4:1~2)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "사람이 마땅히 우리를 그리스도의 일군이요 하나님의 비밀을 맡은 자로 여길찌어다 그리고 맡은 자들에게 구할 것은 충성이니라",
    "verseRef": "고린도전서 4:1~2 (개역한글)",
    "intro": {
      "heading": "도입 · 아무도 안 볼 때의 나는 어떤가요?",
      "questions": [
        "선생님이나 부모님이 안 보실 때의 나와, 보실 때의 나는 얼마나 다른가요?",
        "단톡방에서 다들 웃기는 말을 올릴 때, ‘나도 웃겨야 하나’ 하고 고민한 적 있나요?",
        "성적이나 좋아요 숫자가 올라갈 때의 나와, 아무 반응이 없을 때의 나는 같은 사람인가요?",
        "‘이거 누가 보나’ 싶어서 대충 넘긴 일이 이번 주에 있었나요? (숙제, 청소, 조별 과제, 거짓말)"
      ],
      "activity": "휴대폰 알림을 30분만 모두 끄고 책상 위에 엎어 둡니다. 종이 한 장을 가운데로 접어 왼쪽에는 ‘사람이 볼 때의 나’, 오른쪽에는 ‘아무도 안 볼 때의 나’라고 적습니다. 각 칸에 지난 한 주를 떠올리며 실제로 했던 일을 두세 개씩 적어 봅니다. 다 적으면 두 칸을 나란히 놓고 조용히 30초 바라봅니다. 오늘 말씀은 이 두 칸 중 어느 쪽을 하나님이 보시는지에 대한 이야기입니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "고린도전서 4장에서 바울은 자기와 아볼로를 두고 다투던 고린도 교회를 향해 조용히 자기 자리를 다시 정합니다. ‘사람이 마땅히 우리를 그리스도의 일군이요 하나님의 비밀을 맡은 자로 여길지어다.’ 여기서 ‘일군’은 배 위에서 노를 젓는 사람, ‘맡은 자’는 남의 물건을 맡아 관리하는 사람입니다. 둘 다 주인이 따로 있는 사람입니다.",
        "그래서 바울은 자기 평가의 기준을 사람에게 두지 않습니다. 누가 칭찬했는지, 누가 인정했는지가 아니라, 맡긴 분이 무엇을 구하는지가 먼저입니다. ‘맡은 자들에게 구할 것은 충성이니라.’ 충성은 결과의 크기가 아니라 맡은 일에 끝까지 성실했는가입니다.",
        "여기서 조심할 것이 있습니다. 충성은 ‘사람들에게 잘 보이려고 애쓰는 것’과 다릅니다. 오히려 반대에 가깝습니다. 사람이 볼 때는 대충 해도 되고, 아무도 안 볼 때 오히려 제대로 하는 것이 충성입니다. 시험 감독이 없을 때의 그 연필, 부모님이 외출하신 동안의 그 방 청소, 단톡방에서 아무도 모르게 나쁜 말을 멈추는 그 한 번이 충성입니다.",
        "바울은 ‘여길지어다’라고 말합니다. 여긴다는 말은 계산한다는 뜻입니다. 나는 오늘 누구의 사람으로 계산되고 있나요? 친구들의 점수표에, 성적표에, SNS 반응에 나를 계산하고 있다면 하루가 흔들립니다. 그러나 그리스도의 일군으로 계산하면 기준이 하나로 정리됩니다. ‘나는 맡은 자다. 그러니 충성하면 된다.’",
        "‘하나님의 비밀을 맡은 자’라는 말도 중요합니다. 하나님의 비밀은 거창한 것이 아니라, 복음입니다. 내가 예수님을 아는 것, 그리고 그 사실이 내 하루의 작은 일들에 스며들게 하는 것입니다. 그래서 충성은 특별한 사람의 일이 아니라, 오늘 내 앞에 놓인 작은 일을 통해 복음을 보여 주는 일상의 방식입니다.",
        "그러니 오늘의 질문은 ‘내가 얼마나 인정받았나?’가 아니라 ‘맡은 자리에서 충성했나?’입니다. 이 질문 하나면, 아무도 안 보는 10분도 의미 있는 시간이 됩니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 아무도 안 보는 10분",
      "paragraphs": [
        "금요일 마지막 수업이 끝나고 교실에 세 명이 남았습니다. 청소 당번입니다. 한 친구는 창밖을 보고, 한 친구는 단톡방에 답장을 하느라 바쁩니다. 선생님은 다른 반에 있습니다.",
        "민준이는 빗자루를 들었습니다. 책상 사이를 훑고, 걸레를 빨아 책상 위를 닦습니다. 아무도 안 봅니다. 인스타에 올릴 것도 없습니다. 누가 알아주지도 않습니다. 그런데 민준이는 그 10분을 대충 넘기지 않았습니다.",
        "다음 주, 같은 반 친구가 말했습니다. ‘지난주에 우리 반 교실만 유난히 깨끗하더라.’ 누가 했는지는 아무도 모릅니다. 그런데 민준이는 그날 집에 가는 버스 안에서 이상하게 마음이 든든했습니다. ‘나는 아무도 안 볼 때도 내가 맡은 사람이구나.’",
        "바울은 그 마음을 이렇게 말합니다. ‘맡은 자들에게 구할 것은 충성이니라.’ 사람이 보지 않아도, 주인이신 하나님이 보고 계시기에 우리는 충성할 수 있습니다. 그리고 그 충성은 칭찬을 바라지 않습니다. 이미 맡겨졌다는 사실 하나로 충분합니다.",
        "반대로 생각해 봅시다. 사람이 볼 때만 열심히 하고 아무도 안 볼 때 대충하면, 우리는 하루에 두 사람이 됩니다. 그 두 사람 사이에서 마음이 지칩니다. 오늘 말씀은 그 두 사람을 한 사람으로 모아 줍니다. 아무도 안 볼 때의 내가 진짜 나이고, 그 나를 하나님이 맡은 자로 불러 주셨습니다."
      ],
      "echo": "“아무도 안 봐도, 나는 맡은 자예요.” — 고린도전서 4:1~2를 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 아무도 안 볼 때 대충 넘기는 일을 하나 적어 보세요. (숙제, 청소, 거짓말, 단톡방에서의 말 등)",
        "② 그 일을 ‘사람이 볼 때’와 ‘아무도 안 볼 때’로 나눠서, 각각 내가 실제로 어떻게 하는지 적어 보세요.",
        "③ ‘나는 그리스도의 일군이요 맡은 자다’를 내 말로 다시 써 보세요. 예: ‘나는 오늘 내 방 청소를 맡은 사람이에요. 아무도 안 봐도요.’",
        "④ 이번 주 ‘아무도 안 보는 10분’을 정해 보세요. 그 시간에 무엇을 충실히 할지 미리 적어 두면 훨씬 잘 됩니다."
      ],
      "mission": "이번 주에 하루, ‘아무도 안 보는 10분’을 스스로 정해 보세요. 그 10분 동안에는 폰을 두고, 내가 맡은 작은 일 하나를 끝까지 해 봅니다. 끝난 뒤에 아무에게도 말하지 말고, 조용히 한 줄만 적습니다. “오늘 나는 맡은 자였어요.” 다섯 번쯤 쌓이면 ‘충성’이 내 습관이 되어 있습니다."
    },
    "prayer": "하나님, 오늘 하루도 누가 나를 봤는지, 몇 점을 받았는지로 저를 계산하며 살았습니다. 사람이 볼 때의 저와 아무도 안 볼 때의 제가 너무 달라서 스스로도 지칠 때가 있습니다. 오늘 말씀은 저를 그리스도의 일군이요 하나님의 비밀을 맡은 자로 불러 주시고, 맡은 자에게 구할 것은 충성이라고 말합니다. 결과의 크기가 아니라 끝까지 성실한 마음을 보시는 하나님 앞에서, 아무도 보지 않는 작은 일 하나를 오늘 제대로 해 보게 하소서. 칭찬이 없어도 흔들리지 않게 하시고, 사람의 점수표가 아니라 맡겨 주신 자리에서 제 하루를 계산하게 하소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘아무도 안 볼 때의 너는 어때?’를 심문처럼 물으면 문이 닫힙니다. 교사가 먼저 ‘나는 아무도 안 볼 때 숙제를 대충 해’라고 말해 주면 학생들이 훨씬 편하게 나옵니다.",
      "충성을 ‘열심히 하는 것’으로만 설명하면 성실한 학생은 부담을, 지친 학생은 죄책감을 느낍니다. ‘작은 일 하나를 끝까지’라는 표현으로 붙잡아 주세요.",
      "SNS 좋아요·조회수 이야기가 나오면 ‘그 숫자는 나를 평가하는 값이 아니라, 그날 사람들이 잠깐 멈춘 시간일 뿐’이라고 말해 주세요.",
      "‘사람이 볼 때의 나 / 아무도 안 볼 때의 나’ 활동에서 학생이 꺼낸 이야기를 교실에서 공개하지 마세요. 개인적으로 한 줄만 받아 주면 충분합니다.",
      "이 말씀은 시험 기간이나 조별 과제 시즌에 특히 잘 붙습니다. 조별 과제에서 ‘나만 손해 보는 것 같은’ 이야기가 나오면, 충성은 손해를 계산하는 일이 아니라 맡은 몫을 끝까지 하는 일이라고 정리해 주세요.",
      "정직에 대한 이야기를 다룰 때 ‘거짓말은 다 나쁘다’로 몰아가면 아이들이 방어합니다. ‘왜 숨기고 싶었을까’를 먼저 물어 주세요.",
      "아래 ‘가정용 1장 요약’을 그대로 인쇄해 가정에 보내 주세요. 부모님께는 ‘아이 감시’가 아니라 ‘우리 집의 작은 충성 이야기’라고 먼저 설명해 주세요."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 고린도전서 4:1~2를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “맡은 자들에게 구할 것은 충성이니라”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 아무도 안 보는데도 네가 스스로 해내는 일이 뭐야?” 자녀가 말하면 칭찬 대신 “그거 쉽지 않은데”로 받아 줍니다.",
        "③ 함께 정하기 (1분) — 우리 집 ‘아무도 안 보는 10분’을 하나 정합니다. 예: 신발 정리, 식탁 닦기, 쓰레기 내놓기. 부모와 자녀가 각자 하나씩 맡고 종이에 적어 냉장고에 붙입니다.",
        "④ 이번 주 약속 (30초) — 일주일 뒤, 누가 했는지 묻지 말고 “이번 주 우리 집이 조금 더 편안했어?”라고만 물어봅니다. 결과보다 그 자리에 있었던 시간을 알아봐 주는 것이 이 나눔의 목적입니다."
      ],
      "note": "부모님께 — 이 나눔은 아이를 감시하는 시간이 아닙니다. 부모가 먼저 “나도 아무도 안 볼 때 대충 할 때가 있어”라고 말해 주면 아이가 방어하지 않습니다. 아이가 대충한 일을 발견해도 그 자리에서 지적하지 말고, 함께 정한 ‘10분’을 부모가 먼저 해 보여 주세요. 충성은 시켜서 자라는 것이 아니라 곁에서 보고 배우는 것입니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 9일 주일설교 「충성으로 부르심 받은 종들」의 흐름을 이어받아, 고린도전서 4:1~2 말씀을 중고등부 눈높이로 풀었습니다. ‘그리스도의 일군이요 하나님의 비밀을 맡은 자’라는 바울의 자기 자리 이해, 그리고 ‘맡은 자들에게 구할 것은 충성’이라는 한 문장을 청소년이 매일 만나는 단톡방 눈치·성적과 인정 욕구·SNS 반응 속에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "The me nobody sees — what is required of a steward is faithfulness",
    "subtitle": "Group-chat nerves, marks and likes — and being faithful in the places no one watches (1 Corinthians 4:1–2)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "So let a man think of us as Christ’s servants and stewards of God’s mysteries. Here, moreover, it is required of stewards that they be found faithful.",
    "verseRef": "1 Corinthians 4:1–2 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · who am I when nobody is watching?",
      "questions": [
        "How different is the me nobody sees from the me my teachers and parents see?",
        "Have you ever hesitated in a group chat, wondering whether you should join in the joke?",
        "Is the me with rising marks and likes the same person as the me with no reaction at all?",
        "Was there anything this week you rushed because ‘who is going to check?’ — homework, tidying, a group project, a small lie?"
      ],
      "activity": "Turn every notification off for thirty minutes and put the phone face down on the desk. Fold a sheet of paper in half. Write ‘the me people see’ on the left and ‘the me nobody sees’ on the right. In each column, write two or three things you actually did in the past week. Then put the two columns side by side and look at them quietly for thirty seconds. Today’s passage is about which of those two columns God is looking at."
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "In 1 Corinthians 4 Paul quietly puts himself back in his place, in front of a church that had been arguing about him and Apollos. ‘So let a man think of us as Christ’s servants and stewards of God’s mysteries.’ A servant here is the rower down in the ship; a steward is the person who looks after somebody else’s property. Both of them belong to a master.",
        "So Paul refuses to let other people’s opinion set his value. The question is not who praised him or who noticed, but what the one who entrusted the work asks for. ‘It is required of stewards that they be found faithful.’ Faithfulness is not the size of the result; it is whether you stayed true to what you were given.",
        "Here is the part we often miss. Faithfulness is not the same as performing for people. It is almost the opposite. It is doing the small thing properly when nobody is watching, and it is refusing the cheap laugh in the group chat that nobody would ever trace back to you. The unseen ten minutes are where faithfulness actually lives.",
        "Paul says ‘let a man think of us’ — literally, let people reckon it. Reckoning is how you add up a person. If I am adding myself up on my friends’ scoreboard, my marks, or the reaction to my posts, my day will swing with every number. If I reckon myself as Christ’s servant, the sum becomes simple: I am a steward, so I can be faithful.",
        "‘Stewards of God’s mysteries’ matters too. The mystery is not something dramatic; it is the gospel. It is knowing Jesus, and letting that fact reach into the ordinary corners of a day. So faithfulness is not the work of unusually holy people. It is the everyday way an ordinary person shows the gospel through the small thing in front of them.",
        "So the question today is not ‘how much was I noticed?’ but ‘was I faithful where I was placed?’ One question can make even an unobserved ten minutes mean something."
      ]
    },
    "story": {
      "heading": "The heart of it · the ten minutes nobody watched",
      "paragraphs": [
        "The last class on Friday ends and three students stay behind for cleaning duty. One stares out of the window. One is busy replying in the group chat. The teacher is in another room.",
        "Minjun picks up the broom. He sweeps between the desks, rinses the cloth and wipes the desks. Nobody is watching. There is nothing to post. Nobody will know. And still he does not rush those ten minutes.",
        "The next week a classmate says, ‘our room was strangely clean last week.’ Nobody knows who did it. But on the bus home that day Minjun feels an odd steadiness. ‘I am someone who does what I am given, even when nobody is looking.’",
        "That is what Paul means: ‘it is required of stewards that they be found faithful.’ We can be faithful because the master sees, even when people do not. And that faithfulness is not fishing for praise. Being entrusted with the work is already enough.",
        "Think of the opposite. If you work hard only when people watch and slack off when they do not, you become two people in one day. Living between those two is exhausting. Today’s passage gathers the two back into one. The me nobody sees is the real me, and that me has been called a steward."
      ],
      "echo": "“Nobody is watching, and I am still the one entrusted with this.” — 1 Corinthians 4:1–2 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one thing you rush when nobody is watching. (Homework, tidying, a small lie, something said in a group chat.)",
        "2. Split it into ‘when people can see’ and ‘when nobody can’, and write what you actually do in each.",
        "3. Rewrite ‘I am Christ’s servant and a steward’ in your own words. For example: ‘I am the person in charge of tidying my room today, and nobody is watching.’",
        "4. Choose your ‘ten minutes nobody sees’ for this week. Write down now what you will do in it — it works far better when it is decided in advance."
      ],
      "mission": "Choose one ‘ten minutes nobody sees’ this week. Put the phone away for those ten minutes and finish one small thing you are responsible for. When it is done, tell nobody; just write one line: ‘Today I was a steward.’ Five of those and faithfulness has started to become a habit."
    },
    "prayer": "God, today I reckoned myself by who saw me and how many marks I got. The me people see and the me nobody sees are so different that I get tired of myself. Today’s passage calls me Christ’s servant and a steward of God’s mysteries, and says that what is required of stewards is faithfulness. Before a God who looks at the heart rather than the size of the result, let me do one small unseen thing properly today. Keep me steady when there is no praise, and let me reckon my day by the place I have been given rather than by anyone’s scoreboard. In Jesus’ name, amen.",
    "tips": [
      "‘What are you like when nobody is watching?’ lands as an interrogation. Go first: ‘I rush my homework when nobody checks.’ The room opens up.",
      "If faithfulness is explained only as ‘trying harder’, the diligent student feels pressure and the tired student feels guilt. Hold on to ‘one small thing, finished’.",
      "When likes and views come up, say that the number is not a value placed on you; it is just how long some people paused that day.",
      "Do not read out what students wrote in the two-column activity. One private line is enough.",
      "This passage lands well in exam season and during group projects. When someone says ‘I am the only one doing the work’, say that faithfulness is not a calculation of who loses; it is finishing the part you were given.",
      "On honesty, ‘all lies are bad’ makes students defensive. Ask first, ‘why did you want to hide it?’",
      "Print the ‘One-page family summary’ below and send it home. Tell parents it is a small story of faithfulness at home, not a way to monitor their child."
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading 1 Corinthians 4:1–2 aloud. If it is hard, the parent reads and the young person repeats ‘it is required of stewards that they be found faithful’.",
        "2) One question (1 minute) — parent: ‘What do you already do on your own, when nobody is watching?’ Answer with ‘that is not easy’, not with praise.",
        "3) Decide together (1 minute) — choose one ‘ten minutes nobody sees’ for your home: shoes tidied, the table wiped, the bins out. Parent and child each take one and write it on a note for the fridge.",
        "4) This week’s promise (30 seconds) — a week later, do not ask who did it. Just ask, ‘was our home a bit easier this week?’ The point is to notice the time spent, not to score the result."
      ],
      "note": "For parents — this is not a way to monitor your child. If you go first with ‘I cut corners too when nobody is looking’, they will not need to defend themselves. Even when you spot something done badly, do not correct it on the spot; do the ‘ten minutes’ you agreed on in front of them. Faithfulness is caught by watching someone, not handed down as an instruction."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the thread of the Sunday message ‘Servants Called to Faithfulness’ (9 December 2026) and unpacks 1 Corinthians 4:1–2 for the youth class. What it holds on to is Paul’s sense of his own place — Christ’s servant and a steward of God’s mysteries — and the single sentence that what is required of stewards is faithfulness. That sentence is read again where teenagers meet it every day: the nerves of a group chat, marks, the hunger to be noticed and the reaction to a post. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-3",
  "seed": true,
  "age": "youth",
  "emoji": "🔗",
  "minutes": 35,
  "passage": "Romans 6:3",
  "passageKo": "로마서 6:3",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "내 편이 없는 것 같아도 — 나는 이미 그리스도 예수와 이어져 있어요",
    "subtitle": "단톡방 눈치·친구 무리 속 소외감·자책 사이에서, 침례로 그리스도와 하나 되었다는 사실을 붙들다 (로마서 6:3)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "무릇 그리스도 예수와 합하여 세례를 받은 우리는 그의 죽으심과 합하여 세례 받은 줄을 알지 못하느뇨",
    "verseRef": "로마서 6:3 (개역한글)",
    "intro": {
      "heading": "도입 · 내 편이 없다고 느낀 순간",
      "questions": [
        "쉬는 시간에 친구들이 모여 웃고 있는데, 나는 어디에 끼어야 할지 몰랐던 적 있나요?",
        "단톡방에서 대화가 빠르게 오갈 때, 한마디 보내려다 지우고 그냥 접은 적 있나요?",
        "‘나만 빼고’ 친해진 것 같은 기분이 들 때, 속으로 어떤 생각이 들었나요? (서운함, 화, ‘내가 이상한가 봐’)",
        "그런 날 집에 와서 ‘내가 뭘 잘못했나’ 하고 혼자 자책한 적 있나요?"
      ],
      "activity": "종이 한 장을 반으로 접습니다. 왼쪽에는 ‘내가 억지로 무리에 맞췄던 순간’, 오른쪽에는 ‘그때 속으로 들었던 말’(예: ‘나는 여기 안 어울려’, ‘괜히 말했나’)을 한 줄씩 적습니다. 다 적으면 종이를 반대쪽으로 뒤집어 놓고 오늘 말씀을 엽니다. 이 활동은 나를 탓하려는 게 아니라, 그 순간 나 혼자 감당하고 있던 마음을 알아차리려는 것입니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 6장은 ‘죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요’(6:2)라는 물음에 이어, 3절에서 세례의 의미를 다시 묻습니다. ‘무릇 그리스도 예수와 합하여 세례를 받은 우리는 그의 죽으심과 합하여 세례 받은 줄을 알지 못하느뇨.’ 바울은 세례를 ‘합하여’라는 한 단어로 풀어 줍니다. 물속에 잠기는 것은 그리스도의 죽으심에 하나로 잠기는 일이라는 것입니다.",
        "여기서 ‘합하여’는 시끄러운 소속의 말이 아닙니다. 내가 누구 편인지, 어느 무리에 속했는지가 아니라, 내가 이미 그리스도 예수와 하나로 이어져 있다는 조용한 사실입니다. 세례는 내가 그 관계를 만들어 낸 것이 아니라, 하나님이 나를 그분께 붙여 주신 표입니다.",
        "우리는 매일 ‘무리 속의 나’를 신경 씁니다. 단톡방에서 내 말이 어색하지 않을지, 나를 빼고 다른 애들끼리 더 친해진 건 아닌지, 점심시간에 누구 옆에 앉아야 할지. 그런데 오늘 말씀은 ‘내가 어디에 끼었나’보다 ‘내가 누구와 하나로 묶였나’를 먼저 보게 합니다.",
        "‘그의 죽으심과 합하여’라는 무거운 표현 속에는 가장 따뜻한 위로가 있습니다. 내가 혼자 끙끙대며 맞추려고 애썼던 관계의 상처, 자책, 실패를 그리스도께서 먼저 짊어지고 끝내셨다는 뜻이기 때문입니다. 그래서 나는 ‘괜찮은 사람’임을 증명하려고 무리에 억지로 맞출 필요가 없습니다.",
        "이 말씀은 ‘함께 어울려야 좋은 신앙인’이라는 압박과도 다릅니다. 주님이 나를 붙여 주신 자리에서, 나는 억지로 웃지 않고서도 이미 속한 사람입니다. 주님 안에 뿌리를 내릴 때 오히려 건강한 거리와 따뜻한 여유가 생깁니다.",
        "요한복음 15:5에서 예수님은 ‘나는 포도나무요 너희는 가지니’라고 하셨습니다. 가지는 혼자 힘으로 나무에 붙은 것이 아닙니다. 나무에 붙어 있는 것만으로 이미 열매의 자리에 있습니다. 오늘의 질문은 ‘누가 나를 챙겨 주나?’가 아니라 ‘나는 누구와 이어져 있나?’입니다. 그 질문 하나면, 혼자 앉은 점심시간에도, 답이 없는 단톡방에도, 나는 이미 어딘가에 속한 사람입니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 세 명이 앉아 있는 점심시간",
      "paragraphs": [
        "수현이는 전학 온 지 세 달 된 고등학생입니다. 이날 점심, 친구 셋이 모여 앉은 자리에 끼어 보려고 말을 걸었지만 대답이 짧게 끝났습니다. 수현이는 괜히 크게 웃다가, 자기 자리로 돌아와 혼자 식판을 받았습니다.",
        "그날 저녁 단톡방에는 다른 친구들이 찍은 사진이 올라왔습니다. ‘나만 없는 사진’이라는 생각에 손가락이 멈췄고, 수현이는 거꾸로 ‘내가 인사도 못 했나, 왜 나는 재미없지’ 하고 자기를 탓하기 시작했습니다.",
        "그 주에 주일학교를 가서 들은 말씀이 로마서 6장 3절이었습니다. ‘그리스도 예수와 합하여 세례를 받은 우리는 그의 죽으심과 합하여 세례 받은 줄을 알지 못하느뇨.’ 선생님은 말했습니다. “네가 속할 자리를 만들어 내는 게 아니라, 이미 주님 안에 붙어 있어.” 수현이는 그 문장 앞에서 잠깐 멈췄습니다.",
        "그날 밤 수현이는 일기를 엽니다. ‘나는 오늘 아무 무리에도 끼지 못했다. 그런데 나는 이미 그리스도 예수와 하나로 이어져 있다고 하셨다.’ 그 한 줄을 쓰고 나니, 이상하게도 내일 누구에게 먼저 인사할지는 그렇게 큰 문제가 아니었습니다.",
        "우리는 ‘소속감’을 사람들에게서 받아야 하는 것으로 배웁니다. 그래서 친구 무리의 눈치에 하루가 흔들립니다. 오늘의 말씀은 그 흔들리는 지도 한가운데에 조용히 서서 이렇게 말합니다. “너는 이미 그리스도 예수와 합하여 이어져 있어.” 그러니 너는 이제, 무리에 끼려고 애쓰기 전에, 주님 안에 있는 자기 자리부터 기억하면 됩니다."
      ],
      "echo": "“나는 이미 그리스도 예수와 합하여 이어져 있어요.” — 로마서 6:3을 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 억지로 무리에 맞추느라 힘들었던 순간을 하나 적어 보세요. (점심시간, 단톡방, 조별 과제, 새 학기 등)",
        "② 그때 속으로 들었던 말을 적어 보세요. (예: ‘나는 안 어울려’, ‘괜히 말했나’, ‘내가 이상한가 봐’)",
        "③ 그 말 옆에 이렇게 다시 써 보세요. ‘무릇 그리스도 예수와 합하여 세례를 받은 우리는…’ 나는 이미 주님과 이어져 있어요.",
        "④ 이번 주에 내가 억지로 맞추던 장면 하나를 떠올려 보고, 그 자리에서 하고 싶은 한 마디를(‘같이 앉아도 돼?’, ‘나 오늘 좀 피곤해서 조용히 있을게’) 적어 보세요."
      ],
      "mission": "이번 주에 하루, 억지로 웃으며 맞추려는 순간이 오면 조용히 심호흡을 한 번 하고 속으로 이렇게 말해 보세요. “나는 이미 그리스도 예수와 하나로 이어져 있어.” 그리고 누구에게도 맞추려 하지 않고도, 내가 있는 자리에서 한 사람에게 먼저 인사해 보세요. 억지로 무리에 들어가는 것과 주님 안에서 한 사람을 사랑하는 것은 다릅니다. 이 말을 일주일 동안 세 번만 해도, 점심시간이 조금 달라집니다."
    },
    "prayer": "주님, 오늘도 친구들 사이에서 내 자리가 어디인지 몰라 마음을 졸였습니다. 괜히 웃고, 괜히 말하고, 집에 와서는 ‘내가 이상한가’ 하고 나를 탓했습니다. 오늘 말씀은 그리스도 예수와 합하여 세례를 받은 우리가 그의 죽으심과 합하여 세례 받았음을 알지 못하느냐고 묻습니다. 내가 무리에 끼려고 만들어 낸 자리가 아니라, 주님이 나를 당신께 붙여 주신 자리로 돌아오게 하소서. 내 편이 없는 것 같은 날에도, 주님이 나를 하나로 묶어 두셨음을 붙들게 하시고, 억지로 맞추지 않고도 한 사람을 진심으로 사랑할 수 있는 마음을 주소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘너 요즘 친구들 사이에서 어떤 것 같아?’ 같은 총평은 반 전체가 조용해지게 만듭니다. 교사가 먼저 ‘나도 고등학교 때 혼자 앉은 점심시간이 제일 무서웠어’라고 말해 주면 문이 열립니다.",
      "‘다 같이 어울려야 좋은 공동체’라는 말로 흘러가지 않게 하세요. 외향적인 학생을 이상형으로 삼게 되면, 조용한 학생이 ‘나는 하나님 앞에서도 잘못됐다’고 느낍니다. ‘조용히 있어도 이미 속한 사람’이라고 분명히 말해 주세요.",
      "‘단톡방’ 이야기가 나오면 단톡방을 없애는 해결책이 아니라, 단톡방 바깥의 내 하루가 ‘내 소속의 전부가 아니다’라는 정도로 붙잡아 주세요. 휴대폰 사용을 다그치지 마세요.",
      "‘그의 죽으심과 합하여’가 무섭게 들리지 않게 ‘내가 지고 있던 죄와 자책을 주님이 먼저 가져가신 것’이라고 번역해 주세요.",
      "이 말씀으로 ‘너는 교회에 붙어 있어야 해’라고 말하면 학생들은 압박을 느낍니다. 반대로 ‘주님이 너를 붙여 두셨으니, 건강한 거리를 두는 것도 괜찮다’고 말해 주세요.",
      "활동에서 학생이 꺼낸 ‘왕따’나 ‘나만 빼고’ 이야기는 교실 앞에서 공유하지 마세요. 점심시간이 특히 힘들다고 말하는 학생에게는 따로 ‘이번 주에 내가 한 번 같이 앉아 보자고 해 볼게’라고 말해 주세요.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘은 아이의 친구 관계를 점검하는 공과가 아니라, 아이가 누구와 이어져 있는지 함께 기억하는 공과’라고 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:3을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “그리스도 예수와 합하여 세례를 받은 우리는”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 학교에서 내 편 같은 사람이 누구야? 반대로 나 혼자 같은 순간은?” 자녀가 말하면 해결책을 주려 하지 말고 “그래서 네가 그랬구나”라고만 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “엄마도/아빠도 학생 때 혼자 있는 점심시간이 제일 어렵더라. 그런데 나는 그때도 이미 주님과 이어져 있었어”라고 자녀의 말을 대신 판단하지 않고 자신의 이야기로 나눕니다. 자녀에게는 “너는 이미 주님과 이어져 있다”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 이번 주에 하루, 온 가족이 식탁에서 각자 “나를 기억해 주는 한 사람”을 한 명씩 말해 봅니다. 그리고 그 사람과 같은 건너편에 계신 주님도 함께 있습니다. 일주일 뒤에 결과대신 ‘이번 주에 조금 덜 외로웠어?’라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이 친구 관계를 캐거나 친구를 평가하는 시간이 아닙니다. 부모가 먼저 “나도 나이 먹어서도 무리에 끼려고 애쓸 때가 있어”라고 말해 주면 아이가 방어하지 않습니다. 아이가 ‘나만 빼고’ 이야기를 꺼내도 ‘그 친구들은 왜 그래?’하고 편을 들기보다 “그래서 많이 속상했겠다”라고 마음을 먼저 받아 주세요. 그리고 아이가 이미 그리스도 안에 속한 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」에 이어, 2026년 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 중고등부 눈높이로 풀었습니다. ‘그리스도 예수와 합하여 세례를 받은 우리는 그의 죽으심과 합하여 세례 받은 줄을 알지 못하느뇨’(로마서 6:3)라는 한 문장을, 청소년이 매일 만나는 단톡방 눈치·친구 무리 속 소외감·자책 속에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "Even when it feels like nobody is on your side — you are already joined to Christ Jesus",
    "subtitle": "Group-chat nerves, the ache of being left out, blaming yourself — holding on to what baptism into Christ means (Romans 6:3)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "Or don’t you know that all of us who were baptised into Christ Jesus were baptised into his death?",
    "verseRef": "Romans 6:3 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · the moment it felt like nobody was on your side",
      "questions": [
        "Have you ever stood at break while a group of friends laughed together, and you could not work out where to stand?",
        "Has a group chat ever moved so fast that you typed a line, deleted it, and left it at that?",
        "When it felt like ‘everyone except me’ had got close, what did you say to yourself? (Hurt, anger, ‘maybe there is something wrong with me.’)",
        "Did you go home that day and blame yourself for something you could not name?"
      ],
      "activity": "Fold a sheet of paper in half. On the left, write one line about a time you tried hard to fit in with a group. On the right, write the sentence you heard inside your head at that moment (for example, ‘I don’t belong here’, ‘I shouldn’t have said anything’). When you are done, turn the paper over and open today’s passage. This activity is not about blaming yourself. It is about noticing what you were carrying on your own."
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Romans 6 has just asked, ‘We who died to sin, how could we live in it any longer?’ (6:2), and in verse 3 Paul goes back to what baptism means. ‘Or don’t you know that all of us who were baptised into Christ Jesus were baptised into his death?’ He explains baptism with one phrase: baptised into. To go under the water is to go under into his death, joined to Christ himself.",
        "‘Baptised into’ is a quiet word about belonging. It is not about who you sit with or which group you are part of. It says you are already joined to Christ Jesus. Baptism is not the relationship you built; it is the sign God gave that he has joined you to him.",
        "We spend every day reading the room: whether the chat is about to go awkward, whether the others have got closer without me, where to sit at lunch. Today’s passage gets us to look at a different question first — not ‘where did I fit in?’ but ‘who am I joined to?’",
        "The heavy-sounding phrase ‘into his death’ is where the comfort hides. It means the guilt, the self-blame, the hurt from broken friendships that you were carrying alone — Christ took them first, and finished them. So you no longer have to prove you are a nice person by forcing yourself into a group.",
        "This is also different from the pressure to be ‘a good Christian who gets on with everyone’. Where the Lord has placed you, you are already someone who belongs — without putting on a laugh. When you are rooted in him, you find a healthy distance and a warmer ease with other people.",
        "In John 15:5 Jesus says, ‘I am the vine; you are the branches.’ The branch does not cling to the tree by its own strength. Just by being joined to the vine, it is already in the place where fruit grows. Today’s question is not ‘who will look out for me?’ but ‘who am I joined to?’ With that one question, a lunch sat alone or a group chat with no reply stops being proof that you belong nowhere."
      ]
    },
    "story": {
      "heading": "The heart of it · three people at the lunch table",
      "paragraphs": [
        "Suhyeon moved school three months ago. At lunch that day she tried to join three friends at their table, but their answers were short. She laughed too loudly, then went back to her own seat and ate alone.",
        "That evening photos appeared in the group chat of the friends who were not there with her. The thought ‘I am the only one not in the photo’ stopped her thumb. Then she started going the other way: ‘Did I say hello wrong? Why am I so boring?’ — blaming herself.",
        "That Sunday at church the passage was Romans 6:3. ‘Or don’t you know that all of us who were baptised into Christ Jesus were baptised into his death?’ Her teacher said, ‘You don’t make your own place to belong. You are already joined to the Lord.’ Suhyeon stopped at that sentence for a moment.",
        "That night she opened her diary. ‘I did not get in with any group today. But he said I am already joined to Christ Jesus.’ After she wrote that one line, saying hello to somebody first tomorrow somehow mattered far less.",
        "We are taught to get our sense of belonging from other people. That is why a group’s mood can sway a whole day. Today’s passage stands quietly in the middle of that and says, ‘You are already joined to Christ Jesus.’ So before you work hard to fit in, you can remember the place you already have in him."
      ],
      "echo": "“I am already joined to Christ Jesus.” — Romans 6:3 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one moment when you were worn out trying to fit in with a group. (Lunchtime, a group chat, a group project, starting a new term.)",
        "2. Write what you heard inside your head at that moment. (For example, ‘I don’t belong here’, ‘I shouldn’t have said anything’, ‘maybe there is something wrong with me.’)",
        "3. Beside it, write this again: ‘All of us who were baptised into Christ Jesus were baptised into his death…’ I am already joined to the Lord.",
        "4. Think of one moment this week when you were forcing yourself to fit in, and write one line you would like to say in that moment. (‘Can I sit with you?’, ‘I’m tired today, I’ll just be quiet for a bit.’)"
      ],
      "mission": "On one day this week, when you catch yourself laughing just to fit in, take one quiet breath and say inside: ‘I am already joined to Christ Jesus.’ Then, without trying to fit in with anyone, say hello to one person from where you are. Forcing your way into a group is not the same as loving one person from the Lord’s side. Say that sentence three times this week and lunchtime will feel a little different."
    },
    "prayer": "Lord, today I worried about where I stand among my friends. I laughed when I did not feel like it, said things I did not mean, and came home blaming myself. Today’s passage asks whether we do not know that all of us who were baptised into Christ Jesus were baptised into his death. Bring me back not to the place I tried to make for myself among friends, but to the place you have joined me to. On days when it feels like nobody is on my side, hold me to the fact that you have joined me to yourself. Give me a heart that can love one person honestly without forcing myself to fit in. In Jesus’ name, amen.",
    "tips": [
      "‘How are things with your friends?’ lands as a whole-class inspection and the room goes quiet. Go first: ‘When I was at school, an empty lunch table was the scariest thing in the building.’ The room opens up.",
      "Do not let it drift into ‘a good community hangs out together’. If the extrovert becomes the ideal, the quiet student hears ‘I am wrong even before God’. Say plainly: ‘You belong even when you are quiet.’",
      "When group chats come up, do not go after phone use. Hold on to this: what happens outside the chat is not the whole of your life, and the chat is not the whole of your belonging.",
      "If ‘baptised into his death’ sounds frightening, translate it as ‘the guilt and self-blame you were carrying — the Lord took them first’.",
      "Do not use this passage to say ‘you must stay attached to church’ — that lands as pressure. Say instead, ‘the Lord has joined you to himself, so it is also all right to keep healthy distance from people who hurt you.’",
      "Do not read out in class what a student wrote about being left out or bullied. For a student who says lunchtime is the hardest part of the week, say privately: ‘Shall I try sitting with you once this week?’",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a check on your child’s friendships; it is about remembering who they are joined to.’"
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:3 aloud. If it is hard, the parent reads and the young person repeats ‘all of us who were baptised into Christ Jesus’.",
        "2) One question (1 minute) — parent: ‘Who feels like someone on your side at school these days? And when do you feel like you are the only one?’ When they answer, do not rush to fix it; just say, ‘So that is how it was for you.’",
        "3) Notice together (1 minute) — the parent goes first: ‘At school an empty lunch table was the hardest part. And still, I was already joined to the Lord.’ Do not judge what your child has said; share your own story instead. Then let them say in their own words: ‘I am already joined to the Lord.’",
        "4) This week’s promise (30 seconds) — one evening at the table, each person names one person who remembers them. And the Lord sits on the other side of the table too. A week later, do not ask for a result; ask only, ‘Did this week feel a little less lonely?’"
      ],
      "note": "For parents — this is not a time to investigate your child’s friendships or judge their friends. If you say first ‘even as an adult I still try to fit in sometimes’, they will not need to defend themselves. If they bring up being left out, do not take sides with ‘why are they like that?’; receive the feeling first — ‘that must have hurt a lot.’ And you can say again and again that they are already someone who belongs in Christ."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin thread ‘Those Baptized into Christ’ (20 December 2026) and unpacks Romans 6:3 for the youth class. It reads the single sentence ‘all of us who were baptised into Christ Jesus were baptised into his death’ again where teenagers meet it every day: the nerves of the group chat, the ache of being left out, and blaming themselves. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-5",
  "seed": true,
  "age": "youth",
  "emoji": "🌿",
  "minutes": 35,
  "passage": "Romans 6:5",
  "passageKo": "로마서 6:5",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "끝난 줄 알았던 자리에서 — 나는 부활에 연합한 사람이에요",
    "subtitle": "연말 번아웃·무기력·‘나 끝났다’ 싶은 밤에, 내 의지가 아니라 그의 죽으심과 부활에 연합한 사실을 붙들다 (로마서 6:5)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "만일 우리가 그의 죽으심을 본받아 연합한 자가 되었으면 또한 그의 부활을 본받아 연합한 자가 되리라",
    "verseRef": "로마서 6:5 (개역한글)",
    "intro": {
      "heading": "도입 · ‘나 이제 끝났다’ 싶은 밤",
      "questions": [
        "이번 학년도 거의 끝나 가는데, ‘올해 나 뭐 한 거지’ 싶은 밤이 있나요?",
        "시험이나 성적, 진로 이야기가 나올 때면 가슴이 조용히 조여 오나요?",
        "SNS에서 다른 친구들의 한 해를 보다가 ‘나는 왜 이 모양이지’ 하고 나를 내려놓은 적 있나요?",
        "아무것도 하기 싫고 침대에서 일어나기조차 힘들었던 날이 이번 달에 있었나요? 그때 머릿속에 들었던 말은 무엇이었나요?"
      ],
      "activity": "종이 한 장을 세로로 반 접습니다. 위 칸에는 ‘올해 나를 가장 지치게 한 것’(시험, 성적, 진로, 친구 관계, SNS 비교 등)을 한 줄로 적고, 아래 칸에는 그때 들었던 ‘나에 대한 말’(예: ‘나는 끝났어’, ‘나는 안 돼’, ‘다른 애들은 다 잘하는데’)을 적습니다. 다 적으면 종이를 뒤집어 놓고 오늘 말씀을 엽니다. 이 활동은 나를 탓하려는 게 아니라, 내가 혼자 들고 있던 말을 하나님 앞에 가져오려는 것입니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 6장은 세례의 의미를 이어서 풀어 갑니다. 3절에서 ‘그리스도 예수와 합하여 세례를 받은 우리는 그의 죽으심과 합하여 세례 받은 줄을 알지 못하느뇨’라고 묻고, 4절에서 ‘새 생명 가운데서 행하게 하려 함이니라’고 말한 뒤, 오늘의 5절에서 이렇게 마무리합니다. ‘만일 우리가 그의 죽으심을 본받아 연합한 자가 되었으면 또한 그의 부활을 본받아 연합한 자가 되리라.’",
        "여기서 핵심은 ‘연합한 자’입니다. 이 단어는 원어로 ‘함께 심겨진’, ‘함께 자라난’이라는 뜻을 품고 있습니다. 접착제로 억지로 붙인 관계가 아니라, 같은 뿌리에서 생명을 나누어 받으며 함께 자라는 하나됨입니다. 그래서 이 연합은 내 기분이나 이번 주 성적에 따라 흔들리지 않습니다.",
        "그의 죽으심을 본받아 연합했으면 그의 부활을 본받아 연합했다는 것은, 이미 그리스도 안에서 시작된 일입니다. 지금 나는 부활의 생명 안에 있습니다. 완성은 나중에 오겠지만, 뿌리는 이미 살아 있습니다.",
        "연말이면 우리는 한 해를 성적표처럼 계산합니다. ‘이만큼 했으니 됐다’, 또는 ‘이만큼밖에 못 했으니 나는 끝났다.’ 그런데 오늘 말씀은 내 성적표가 아니라 그리스도와의 연합을 먼저 보게 합니다. 겨울 정원이 겉으로는 조용해 보여도 땅속에서 봄을 준비하듯, 지금 멈춘 것처럼 보이는 내 시간 속에서도 부활의 생명은 조용히 일하고 있습니다.",
        "그러니 ‘내 의지로 다시 버텨 보자’와 ‘그의 부활에 연합한 자라는 사실을 붙든다’는 하루의 방향이 다릅니다. 의지만으로 버티려 하면 조금만 지쳐도 ‘나는 안 돼’라는 말이 다시 올라옵니다. 그러나 뿌리 되신 주님께 기대면, 무기력한 날조차 ‘나는 이미 부활에 이어져 있다’는 자리에서 숨을 고를 수 있습니다.",
        "오늘의 질문은 ‘내가 올해 뭘 이뤘나?’가 아니라 ‘나는 누구와 함께 심겨졌나?’입니다. 끝난 줄 알았던 자리가 다시 시작되는 이유는, 내가 다시 일어서는 것이 아니라 그리스도의 부활이 내 안에 이미 시작되어 있기 때문입니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 12월의 성적표와 작은 새싹",
      "paragraphs": [
        "고등학교 2학년 지민이는 12월 기말고사 성적표를 들고 집에 왔습니다. 기대했던 것보다 두 과목이 내려갔고, 담임 선생님은 진로 상담 시간에 ‘이번 학기만큼은 좀 더 해야겠다’고 말했습니다.",
        "그날 밤 지민이는 SNS를 열었습니다. 친구들은 하나같이 상장, 합격 소식, 반짝이는 12월을 올리고 있었습니다. 지민이는 핸드폰을 내려놓고 천장을 보며 생각했습니다. ‘나는 올해 뭐 한 게 없네. 이제 끝난 건가.’",
        "다음 날 주일학교에서 선생님은 로마서 6장 5절을 읽어 주었습니다. ‘만일 우리가 그의 죽으심을 본받아 연합한 자가 되었으면 또한 그의 부활을 본받아 연합한 자가 되리라.’ 그리고 창가에 있던 작은 화분을 가리켰습니다. 겨울이라 잎은 적었지만, 흙 속에는 뿌리가 살아 있었다는 것입니다.",
        "선생님은 말했습니다. “네 성적표는 너의 뿌리가 아니야. 네가 예수님과 함께 심겨졌다는 사실이 네 뿌리야. 겨울에는 겉으로 자라지 않는 것처럼 보여도, 뿌리가 살아 있으면 봄에 다시 자란단다.”",
        "그날 밤 지민이는 일기장에 이렇게 적었습니다. ‘올해 내가 이룬 것보다, 나를 부활에 이어 두신 주님이 더 크시다. 나는 끝난 사람이 아니다. 뿌리가 살아 있다.’ 그리고 다음 날 아침, 하루치만큼 다시 책상에 앉았습니다."
      ],
      "echo": "“끝난 줄 알았던 자리에서도, 나는 부활에 연합한 사람이에요.” — 로마서 6:5를 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 연말에 지쳐서 멈추고 싶었던 일을 하나 적어 보세요. (공부, 운동, 친구 관계, 일기, 기도 등)",
        "② 그때 머릿속에 들었던 ‘나에 대한 말’을 적어 보세요. (예: ‘나는 끝났어’, ‘나는 안 돼’, ‘다른 애들은 다 잘하는데’)",
        "③ 그 말 옆에 이렇게 다시 써 보세요. ‘만일 우리가 그의 죽으심을 본받아 연합한 자가 되었으면…’ 나는 부활에 연합한 사람이에요.",
        "④ 이번 주에 다시 일어설 수 있는 아주 작은 한 걸음을 적어 보세요. (예: 오늘 10분 먼저 책상에 앉기, 식탁에서 혼자만의 시간 없이 밥 먹기, 수학 오답 노트 한 장 보기)"
      ],
      "mission": "이번 주에 하루, ‘나는 끝났어’라는 생각이 올라올 때 조용히 심호흡을 한 번 하고 이렇게 말해 보세요. “나는 부활에 연합한 사람이야.” 그리고 아주 작은 한 걸음을 하나만 정해 해 보세요. 의지력을 크게 불태우려 하지 말고, 뿌리가 살아 있음을 믿으며 한 걸음만 떼는 것입니다. 이 말을 일주일 동안 세 번만 해도, 12월의 마음이 조금 달라집니다."
    },
    "prayer": "주님, 한 해가 끝나 가는 자리에서 나는 자꾸만 못 이룬 것들만 세며 ‘나는 끝났다’고 말합니다. 친구들의 반짝이는 한 해를 보며 내가 어디쯤인지 불안해합니다. 그러나 오늘 말씀은 우리가 주님의 죽으심을 본받아 연합한 자가 되었으면 또한 주님의 부활을 본받아 연합한 자가 되었다고 말합니다. 내 의지가 바닥난 날에도, 뿌리 되신 주님이 살아 계심을 믿게 하소서. 끝난 줄 알았던 자리에서 다시 일어설 수 있는 것은 주님의 부활이 내 안에 이미 시작되었기 때문임을 기억하게 하시고, 오늘은 큰 계획 없이 아주 작은 한 걸음만 떼게 도와주소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘올해 뭐 했어?’ 같은 질문은 교실을 얼어붙게 합니다. 교사가 먼저 ‘나도 12월만 되면 못 이룬 것만 세다가 마음이 가라앉곤 해’라고 말해 주면 학생들이 방어를 풉니다.",
      "‘더 열심히 하면 돼’라는 말로 흘러가지 않게 하세요. 번아웃은 의지가 부족해서가 아니라 오래 버텼기 때문에 오는 것이라고 분명히 말해 주세요.",
      "성적·진로 불안이 나오면 해결책(공부법, 진학 정보)을 주려 하지 말고 ‘그래서 많이 지쳤겠다’고 마음을 먼저 받아 주세요.",
      "SNS 비교 이야기에서 휴대폰을 빼앗거나 사용을 다그치지 마세요. ‘다른 사람의 하이라이트와 내 일상의 뒷모습을 비교한 것’이라는 정도로만 짚어 주세요.",
      "‘연합’이라는 단어는 ‘함께 심겨진, 같은 뿌리’라고 번역해 주세요. 화분에 심긴 새싹을 떠올리게 하면 이해가 쉽습니다.",
      "‘끝났다’ 싶은 마음을 숨기고 웃고 있는 학생이 있을 수 있습니다. 활동지에 적은 내용을 앞에서 읽히지 말고, 꼭 필요한 학생에게는 따로 ‘오늘 많이 지쳐 보였어. 힘든 거 있으면 언제든 말해’라고 말해 주세요.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 성적을 점검하는 시간이 아니라, 아이가 실패나 무기력 속에서도 누구와 연결되어 있는지 함께 기억하는 공과’라고 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:5를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “또한 그의 부활을 본받아 연합한 자가 되리라”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 가장 지치게 하는 게 뭐야? ‘나 끝났다’ 싶은 순간이 있었어?” 자녀가 말하면 조언을 하려 하지 말고 “그래서 네가 많이 지쳤겠다”라고만 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “엄마도/아빠도 12월만 되면 못 한 것만 세다가 마음이 가라앉곤 해. 그런데 나는 그럴 때마다 내가 아니라 주님의 부활이 나를 살린다는 걸 기억해”라고 자신의 이야기로 나눕니다. 자녀에게는 “나는 부활에 연합한 사람이다”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 이번 주에 하루, 온 가족이 식탁에서 ‘올해 감사한 작은 것 한 가지’와 ‘내년에 아주 작게 해 볼 한 가지’를 한 명씩 말해 봅니다. 그리고 일주일 뒤에 결과 대신 ‘요 며칠 마음이 좀 가벼워졌어?’라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이의 성적이나 계획을 점검하는 시간이 아닙니다. 부모가 먼저 “나도 한 해 끝에 가면 자꾸 못 한 것만 생각나”라고 말해 주면 아이가 자기 마음을 편하게 꺼냅니다. 아이가 ‘나 아무것도 못 했어’라고 말해도 ‘그게 무슨 소리야’ 하고 부정하거나 ‘내년엔 더 노력해’ 하고 훈계하기보다 “그래서 많이 속상했겠다” 하고 마음을 먼저 받아 주세요. 그리고 아이가 이미 그리스도와 부활에 연합한 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」에 이어, 2026년 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 중고등부 눈높이로 풀었습니다. ‘만일 우리가 그의 죽으심을 본받아 연합한 자가 되었으면 또한 그의 부활을 본받아 연합한 자가 되리라’(로마서 6:5)라는 한 문장을, 연말 시험·성적·진로 불안과 번아웃·무기력, SNS 비교로 ‘나 끝났다’ 싶은 마음 속에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "Where you thought it had ended — you are united with his resurrection",
    "subtitle": "Year-end burnout, apathy and the night ‘I am finished’ feels true — holding on not to willpower but to being united with his death and resurrection (Romans 6:5)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "For if we have become united with him in the likeness of his death, we will also be part of his resurrection;",
    "verseRef": "Romans 6:5 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · the night it feels like ‘I am finished’",
      "questions": [
        "With the school year nearly over, have you had a night when you thought ‘what have I actually done this year?’",
        "Does your chest tighten quietly when exams, marks or plans for the future come up?",
        "Have you looked at everyone else’s year on social media and put yourself down — ‘why am I like this?’",
        "Has there been a day this month when you did not want to do anything and could not even get out of bed? What sentence played in your head?"
      ],
      "activity": "Fold a sheet of paper in half the long way. In the top half, write one line about what tired you out most this year (exams, marks, future plans, friendships, comparing on social media). In the bottom half, write the sentence you heard about yourself at that moment (for example, ‘I am finished’, ‘I am no good’, ‘everyone else is doing fine’). When you are done, turn the paper over and open today’s passage. This activity is not about blaming yourself. It is about bringing the sentence you were carrying alone into God’s presence."
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Romans 6 goes on unpacking what baptism means. Verse 3 asks, ‘Or don’t you know that all of us who were baptised into Christ Jesus were baptised into his death?’, and verse 4 says we are raised so that we ‘might walk in newness of life’. Then verse 5 closes the thought: ‘For if we have become united with him in the likeness of his death, we will also be part of his resurrection.’",
        "The key is the word ‘united’. It carries the sense of being planted together and growing together. It is not a bond glued on from the outside, but a living sharing of the same root. So this union does not move with your mood or this week’s marks.",
        "If we have been united with him in his death, we are also united with him in his resurrection. That is something already begun in Christ. Right now you are in resurrection life. Its completion is still to come, but the root is already alive.",
        "At the end of the year we tend to add ourselves up like a report card. ‘I did this much, so that is fine’ — or ‘I only did this much, so I am finished.’ Today’s passage looks first not at your report card but at your union with Christ. A winter garden looks quiet on the surface, yet under the soil it is preparing for spring. In the time that looks as if it has stopped, resurrection life is quietly at work.",
        "So ‘I will pull myself together by willpower’ and ‘I will hold on to being united with his resurrection’ point a day in different directions. When you try to hold on by willpower alone, one small tired moment brings back ‘I am no good.’ But leaning on the Lord, who is your root, even a listless day becomes a place to breathe — from the ground ‘I am already joined to his resurrection.’",
        "Today’s question is not ‘what did I achieve this year?’ but ‘who am I planted with?’ The reason a place you thought had ended starts again is not that you pick yourself up — it is that Christ’s resurrection has already begun in you."
      ]
    },
    "story": {
      "heading": "The heart of it · the December report and the little sprout",
      "paragraphs": [
        "Jimin, in Year 11, came home with his end-of-term report. Two subjects had dropped further than he expected, and at the careers chat his form tutor said, ‘You will need to push a bit harder next term.’",
        "That night he opened social media. Every friend seemed to be posting a prize, an offer, a sparkling December. He put the phone down and looked at the ceiling. ‘What have I done this year? Is this it for me?’",
        "The next Sunday at church his teacher read Romans 6:5. ‘For if we have become united with him in the likeness of his death, we will also be part of his resurrection.’ Then the teacher pointed to a little pot on the windowsill. It was winter, so there were few leaves — but under the soil the root was alive.",
        "The teacher said, ‘Your report is not your root. Your root is that you have been planted with Jesus. A winter plant looks as if it is not growing, but if the root is alive, it grows again in spring.’",
        "That night Jimin wrote in his diary: ‘The Lord who has joined me to his resurrection is bigger than what I achieved this year. I am not finished. The root is alive.’ And the next morning he sat down at his desk for just one day’s worth. Not all of it. One day’s worth."
      ],
      "echo": "“Even where it felt finished, I am joined to his resurrection.” — Romans 6:5 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one thing you feel too worn out to keep going with at the end of the year. (Study, sport, friendships, a diary, prayer.)",
        "2. Write the sentence about yourself that played in your head at that moment. (For example, ‘I am finished’, ‘I am no good’, ‘everyone else is doing fine.’)",
        "3. Beside it, write this again: ‘If we have become united with him in the likeness of his death…’ I am joined to his resurrection.",
        "4. Write one very small next step that could help you get up again this week. (For example, sitting at your desk ten minutes earlier today, eating a meal without your phone, doing one page of corrections.)"
      ],
      "mission": "On one day this week, when the thought ‘I am finished’ comes up, take one quiet breath and say inside: ‘I am joined to his resurrection.’ Then choose just one small step and do it. Do not try to burn up your willpower — trust that the root is alive, and take one step. Say that sentence three times this week and December will feel a little different."
    },
    "prayer": "Lord, as the year draws to a close I keep counting what I did not do and saying ‘I am finished.’ When I see everyone else’s sparkling year I grow anxious about where I stand. But today’s passage says that if we have become united with him in the likeness of his death, we are also part of his resurrection. On the days my willpower has run out, let me believe that you, my root, are alive. Remind me that I can rise again from the place I thought had ended because your resurrection has already begun in me, and help me take just one very small step today, without grand plans. In Jesus’ name, amen.",
    "tips": [
      "‘What did you do this year?’ freezes a classroom. Go first: ‘December gets me counting what I failed at, and it weighs me down.’ Then they take their guard down.",
      "Do not let it drift into ‘just work harder’. Say plainly that burnout does not come from a lack of willpower; it comes from having held on for a long time.",
      "When exam or future anxiety comes up, do not rush to solutions (study tips, college information). Receive the feeling first: ‘So that has worn you out a lot.’",
      "With social media comparison, do not confiscate phones or lecture about screen time. Naming it as ‘comparing someone else’s highlights with the backstage of your own day’ is enough.",
      "Translate ‘united’ as ‘planted together, the same root’. The little sprout in a pot makes it easy to picture.",
      "Some students may be smiling while hiding the feeling ‘I am finished.’ Do not read out what they wrote on the worksheet. For a student who needs it, say privately: ‘You looked very tired today. If something is hard, you can tell me anytime.’",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a check on marks; it is about remembering together who your child is joined to, even in failure or listlessness.’"
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:5 aloud. If it is hard, the parent reads and the young person repeats ‘we will also be part of his resurrection’.",
        "2) One question (1 minute) — parent: ‘What is tiring you out most these days? Has there been a moment when you thought “I am finished”?’ When they answer, do not rush to advise; just say, ‘So you have been very worn out.’",
        "3) Notice together (1 minute) — the parent goes first: ‘December gets me counting what I did not do and my heart sinks. But I remember that it is not me — the Lord’s resurrection is what keeps me alive.’ Do not judge what your child has said; share your own story instead. Then let them say in their own words: ‘I am joined to his resurrection.’",
        "4) This week’s promise (30 seconds) — one evening at the table, each person names one small thing from this year they are thankful for, and one very small thing they will try next year. A week later, do not ask for a result; ask only, ‘Has your heart felt a little lighter these last few days?’"
      ],
      "note": "For parents — this is not a time to check your child’s marks or plans. If you say first ‘at the end of the year I keep thinking only of what I failed to do’, they will feel free to open up. If they say ‘I did nothing’, do not deny it with ‘don’t say that’ or lecture with ‘try harder next year’. Receive the feeling first — ‘that must have been very disappointing.’ And you can say again and again that they are already someone united with Christ and his resurrection."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin thread ‘Those Baptized into Christ’ (20 December 2026) and unpacks Romans 6:5 for the youth class. It reads the single sentence ‘For if we have become united with him in the likeness of his death, we will also be part of his resurrection’ again in the middle of year-end exams and marks, anxiety about the future, burnout and apathy, and comparing yourself on social media until ‘I am finished’ feels true. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-6",
  "seed": true,
  "age": "youth",
  "emoji": "🔓",
  "minutes": 35,
  "passage": "Romans 6:6",
  "passageKo": "로마서 6:6",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "자꾸 옛날 나로 돌아갈 때 — 나는 더 이상 죄의 종이 아니에요",
    "subtitle": "반복되는 실수 뒤의 자책, 단톡방·SNS 비교, 감정 기복, 미루는 습관 속에서 ‘옛 사람이 십자가에 못 박혔다’는 사실을 다시 붙들다 (로마서 6:6)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "우리가 알거니와 우리 옛 사람이 예수와 함께 십자가에 못 박힌 것은 죄의 몸이 멸하여 다시는 우리가 죄에게 종노릇 하지 아니하려 함이니",
    "verseRef": "로마서 6:6 (개역한글)",
    "intro": {
      "heading": "도입 · ‘또 옛날 나로 돌아갔네’ 싶은 밤",
      "questions": [
        "분명히 다시는 안 그러겠다고 했는데, 또 같은 실수를 한 적 있나요? 그때 가장 먼저 들었던 생각은 무엇인가요?",
        "단톡방이나 SNS에서 친구들과 나를 비교하다가 마음이 가라앉은 적 있나요?",
        "기분이 확 올라왔다가 갑자기 가라앉는 날이 있나요? 그럴 때 나는 주로 어떻게 반응하나요?",
        "해야 할 일을 알면서도 자꾸 미루게 되는 습관이 있나요? 그 뒤에 ‘나는 역시 안 돼’라는 말이 따라오나요?"
      ],
      "activity": "종이 한 장을 반으로 접습니다. 왼쪽에는 ‘요즘 내가 또 반복한 실수나 습관’을 솔직하게 한 줄로 적고, 오른쪽에는 그때 나에게 던진 ‘자책의 말’(예: ‘나는 역시 안 돼’, ‘나는 원래 이런 사람이야’)을 적습니다. 그다음 종이를 뒤집어 놓고 오늘 말씀을 엽니다. 이 활동은 나를 혼내려는 것이 아니라, 내가 혼자 들고 있던 자책의 말을 십자가 앞에 내려놓으려는 것입니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 6장은 세례를 받은 사람이 그리스도와 함께 죽고 함께 사는 삶을 풀어 갑니다. 그 절정에 오늘의 6절이 있습니다. ‘우리가 알거니와 우리 옛 사람이 예수와 함께 십자가에 못 박힌 것은 죄의 몸이 멸하여 다시는 우리가 죄에게 종노릇 하지 아니하려 함이니.’",
        "여기서 ‘옛 사람’은 예수님을 믿기 전의 내가 아니라, 죄의 지배 아래 있던 내 옛 자아입니다. 그 옛 사람은 예수님과 함께 십자가에 못 박혔습니다. 이 말은 내가 힘들 때마다 다시 십자가에 못 박혀야 하는 사람이 아니라, 이미 십자가에서 끝난 사람이라는 뜻입니다.",
        "‘죄의 몸이 멸하여’의 ‘멸하여’는 원어로 ‘효력과 지배력을 잃어 무력해지다’라는 뜻을 품고 있습니다. 죄의 목소리가 아예 안 들리는 것은 아니지만, 이제는 그 목소리에 복종해야만 하는 주종 관계가 끝났다는 말입니다. 그래서 ‘다시는 우리가 죄에게 종노릇 하지 아니하려 함이니’라고 말합니다.",
        "그러니 옛 습관이 다시 올라올 때, 그 순간은 ‘나는 끝났다’는 증거가 아닙니다. 오히려 ‘네가 이제는 종이 아니라는 것을 알라’고 다시 말해 주는 자리입니다. 예전 주인이 아직 문 앞에 서 있을지 몰라도, 더 이상 내 열쇠를 쥐고 있지 않다는 것입니다.",
        "단톡방에서 나를 남과 비교하게 될 때, 기분이 롤러코스터처럼 오르내릴 때, 미루는 습관 뒤에 자책이 밀려올 때 우리는 ‘내가 아직 안 바뀌었나 봐’ 하고 좌절하기 쉽습니다. 그러나 오늘 말씀은 내가 바뀌었는지보다, 예수님이 이미 무엇을 끝내셨는지를 먼저 보게 합니다.",
        "자책은 나를 옛 자리에 묶어 두지만, 십자가를 아는 믿음은 나를 조용히 자유의 자리로 걸어 나오게 합니다. 오늘의 질문은 ‘왜 나는 또 이 모양일까?’가 아니라 ‘나는 누구와 함께 십자가에 못 박혔는가?’입니다. 그 질문 앞에서 우리는 다시 일어설 수 있습니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 또 무너진 밤과 오래된 열쇠",
      "paragraphs": [
        "고등학교 1학년 수아는 밤 11시가 넘어서야 숙제를 마쳤습니다. 하루 종일 ‘조금만 쉬자’며 미뤄 둔 숙제였고, 결국 또 밤을 새우게 되었습니다. 수아는 책상을 보며 한숨을 쉬었습니다. ‘나는 왜 맨날 미루지. 역시 나는 안 될 애야.’",
        "그날 단톡방에는 친구들이 시험 범위 정리 노트를 올리고 있었습니다. 어떤 친구는 ‘벌써 세 번째 정리 끝!’이라고 썼습니다. 수아는 휴대폰을 내려놓고 천장을 보았습니다. ‘다른 애들은 다 잘하는데, 나는 왜 이 모양이지.’ 자책이 꼬리에 꼬리를 물고 이어졌습니다.",
        "주일학교에서 선생님은 로마서 6장 6절을 읽어 주었습니다. ‘우리가 알거니와 우리 옛 사람이 예수와 함께 십자가에 못 박힌 것은 죄의 몸이 멸하여 다시는 우리가 죄에게 종노릇 하지 아니하려 함이니.’ 그리고 책상 위에 있던 오래된 열쇠 한 개를 집어 들어 테이블에 조용히 내려놓았습니다.",
        "선생님은 말했습니다. “이 열쇠는 예전에 나를 힘들게 하던 주인이 쥐고 있던 열쇠였어. 그런데 예수님이 십자가에서 그 주인의 손을 끝내 버리셨단다. 그래서 옛 습관이 문을 두드려도, 문을 열 열쇠는 이제 우리가 아니야. ‘나는 다시 옛날 나야’라고 말하는 대신 ‘나는 더 이상 죄의 종이 아니야’라고 말할 수 있는 거야.”",
        "그날 밤 수아는 일기장에 이렇게 적었습니다. ‘오늘도 미뤘다. 그런데 나는 옛 주인의 종이 아니다. 내일은 5분 먼저 책상에 앉아 보자.’ 그리고 다음 날, 숙제를 미루지 않은 것은 아니었지만, 전날보다 30분 먼저 책상에 앉았습니다. 수아는 그 작은 달라짐이 십자가에서 이미 시작된 자유라는 것을 조금 알 것 같았습니다."
      ],
      "echo": "“자꾸 옛날 나로 돌아가도, 나는 더 이상 죄의 종이 아니에요.” — 로마서 6:6을 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 요즘 내가 또 반복한 실수나 습관을 하나 적어 보세요. (미루기, 휴대폰 오래 보기, 감정대로 말하기, 단톡방·SNS 비교 등)",
        "② 그 뒤에 나에게 던졌던 ‘자책의 말’을 적어 보세요. (예: ‘나는 역시 안 돼’, ‘나는 원래 이런 사람이야’)",
        "③ 그 말 옆에 이렇게 다시 써 보세요. ‘우리 옛 사람이 예수와 함께 십자가에 못 박혔다. 나는 더 이상 죄의 종이 아니에요.’",
        "④ 예수님이 주신 새 자유로 오늘 해 볼 아주 작은 한 가지를 정해 보세요. (예: 숙제 5분 먼저 시작하기, 화가 날 때 한 박자 쉬기, 비교하게 되는 SNS 앱 잠깐 내려놓기)"
      ],
      "mission": "이번 주에 하루, ‘또 옛날 나로 돌아갔어’라는 생각이 밀려올 때 조용히 이렇게 말해 보세요. “나는 더 이상 죄의 종이 아니야.” 그리고 옛 습관을 내 힘으로 완전히 끊어 내려 하지 말고, 아주 작은 한 걸음만 정해 해 보세요. 한 번 넘어졌다고 다시 처음부터 시작하는 것이 아니라, 이미 십자가에서 끝난 자유 위에서 다시 걸어가는 것입니다."
    },
    "prayer": "주님, 분명히 안 그러겠다고 다짐했는데도 또 같은 실수를 하고 마는 저를 봅니다. 단톡방과 SNS에서 친구들과 나를 비교하다 마음이 가라앉고, 기분에 따라 하루가 오르내리며, 해야 할 일을 미루고 나서는 ‘나는 역시 안 돼’ 하고 자책합니다. 그러나 오늘 말씀은 우리 옛 사람이 예수님과 함께 십자가에 못 박혀 다시는 죄에게 종노릇 하지 아니하려 함이라고 말합니다. 넘어진 그 자리에서 저를 끌어올리려 하기보다, 이미 십자가에서 끝내 주신 옛 사람의 판결을 믿게 하소서. 오늘은 큰 결심 대신 아주 작은 한 걸음으로 주님이 주신 새 자유를 걸어 보게 도와주소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘또 실수했어?’라는 말은 십대에게 자신을 더 몰아세우게 합니다. 교사가 먼저 ‘나도 미루는 습관 때문에 늘 자책해’라고 말해 주면 학생들이 솔직하게 마음을 엽니다.",
      "자책을 ‘회개’와 혼동하지 않게 해 주세요. 회개는 하나님을 향해 방향을 바꾸는 것이고, 자책은 나를 향해 소리 지르며 제자리에서 못 나오게 하는 것이라고 설명해 주세요.",
      "반복되는 실수는 의지가 약해서만 생기는 것이 아닙니다. 습관과 환경의 힘도 크다는 것을 인정해 주고, 그래서 말씀은 내 의지가 아니라 십자가에서 이미 끝난 일을 먼저 붙들게 한다고 말해 주세요.",
      "단톡방·SNS 비교 이야기가 나오면 휴대폰을 빼앗거나 사용 시간을 다그치지 마세요. ‘다른 사람의 하이라이트와 내 일상의 뒷모습을 비교한 것’이라는 정도로만 짚어 주세요.",
      "감정 기복이 크다고 느끼는 학생이 있으면 ‘기분이 너를 정하는 게 아니야’라고 말해 주고, 한 박자 쉬고 숨을 고르는 연습을 함께 해 보세요.",
      "‘옛 사람’을 ‘예전의 나쁜 나’가 아니라 ‘옛 주인 아래 있던 나’로 설명해 주세요. 오래된 열쇠를 내려놓은 그림을 떠올리게 하면 이해가 쉽습니다.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 아이의 실수를 점검하는 시간이 아니라, 반복되는 실수 뒤에도 아이가 이미 죄의 종이 아니라는 정체성을 함께 붙드는 공과’라고 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:6을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “다시는 우리가 죄에게 종노릇 하지 아니하려 함이니”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 자꾸 반복하게 되는 건 뭐야? 그 뒤에 ‘나는 왜 또 이러지’ 하는 생각이 들었어?” 자녀가 말하면 훈계하려 하지 말고 “그래서 네가 속상했겠다”고만 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “엄마도/아빠도 미루는 습관 때문에 자주 나를 탓해. 그런데 나는 그럴 때마다 내가 아니라 예수님이 십자가에서 이미 옛 사람을 끝내셨다는 걸 기억해”라고 자신의 이야기로 나눕니다. 자녀에게는 “나는 더 이상 죄의 종이 아니야”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 이번 주에 하루, 온 가족이 식탁에서 ‘요즘 자꾸 반복하는 실수 하나’와 ‘예수님이 주신 자유로 오늘 해 볼 아주 작은 한 가지’를 한 명씩 말해 봅니다. 그리고 일주일 뒤에 결과 대신 ‘요 며칠 내가 예전보다 조금 덜 자책한 것 같아?’라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이의 실수를 점검하거나 훈계하는 시간이 아닙니다. 부모가 먼저 “나도 자꾸 같은 걸 미루면서 내가 싫어질 때가 있어”라고 솔직히 말해 주면 아이가 자기 마음을 편하게 꺼냅니다. 아이가 ‘나는 맨날 같은 실수만 해’라고 말해도 ‘그게 무슨 소리야’ 하고 부정하거나 ‘이번엔 꼭 고쳐라’ 하고 다그치기보다 “그래서 네가 얼마나 답답했겠어” 하고 마음을 먼저 받아 주세요. 그리고 아이가 이미 예수님과 함께 십자가에 못 박혀 죄의 종이 아닌 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」에 이어, 2026년 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 중고등부 눈높이로 풀었습니다. ‘우리가 알거니와 우리 옛 사람이 예수와 함께 십자가에 못 박힌 것은 죄의 몸이 멸하여 다시는 우리가 죄에게 종노릇 하지 아니하려 함이니’(로마서 6:6)라는 한 문장을, 반복되는 실수 뒤의 자책, 단톡방·SNS 비교, 감정 기복, 미루는 습관 속에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "When you slip back into old habits — you are no longer bound to sin",
    "subtitle": "Self-blame after the same mistake, comparing yourself in the group chat and on social media, mood swings and putting things off — holding again to the truth that our old self was crucified (Romans 6:6)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "knowing this, that our old man was crucified with him, that the body of sin might be done away with, so that we would no longer be in bondage to sin.",
    "verseRef": "Romans 6:6 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · the night you feel ‘I am back to my old self’",
      "questions": [
        "Have you ever promised yourself you would never do it again, then made the same mistake — and the first thought that came was ‘I am hopeless’?",
        "Has comparing yourself with friends in the group chat or on social media ever left your heart heavy?",
        "Do you have days when your mood shoots up and then drops without warning? How do you usually react on those days?",
        "Do you have a habit of putting off what you know you should do — and does the sentence ‘I am no good’ follow right after?"
      ],
      "activity": "Fold a sheet of paper in half. On the left, write honestly one line about a mistake or habit you have repeated lately. On the right, write the sentence of self-blame you threw at yourself at that moment (for example, ‘I am no good’, ‘I am just like this’). Then turn the paper over and open today’s passage. This activity is not to scold you. It is to set the sentence of self-blame you were carrying alone down in front of the cross."
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Romans 6 unpacks what baptism means for those who belong to Christ: dying with him and living with him. Verse 6 is the heart of it: ‘knowing this, that our old man was crucified with him, that the body of sin might be done away with, so that we would no longer be in bondage to sin.’",
        "The ‘old man’ here is not simply you before you believed; it is your old self under the rule of sin. That old self was crucified with Jesus. It means you are not someone who has to be crucified all over again every time you stumble — you are someone whose old self has already been finished at the cross.",
        "‘Done away with’ carries the sense of being stripped of power and authority, left helpless. The voice of sin is not silent, but the master–servant relationship that once demanded your obedience is over. That is why the verse says ‘so that we would no longer be in bondage to sin.’",
        "So when an old habit rises again, that moment is not evidence that ‘I am finished.’ It is a place where you are told again, ‘You are no longer a slave.’ The old master may still stand at the door, but he no longer holds your key.",
        "When you compare yourself in the group chat, when your mood swings like a rollercoaster, when self-blame rushes in after putting things off — it is easy to think, ‘I have not really changed.’ But today’s passage looks first not at whether you have changed, but at what Jesus has already finished.",
        "Self-blame keeps you tied to the old place; faith that knows the cross quietly walks you out into freedom. Today’s question is not ‘why am I still like this?’ but ‘who was I crucified with?’ In front of that question, you can get up again."
      ]
    },
    "story": {
      "heading": "The heart of it · another late night and the old key",
      "paragraphs": [
        "Sua, in Year 10, finished her homework only after eleven at night. She had put it off all day, saying ‘just a little rest first’, and once again the night had run out. Looking at her desk, she sighed. ‘Why do I always put it off? I am hopeless.’",
        "In the group chat that evening, friends were posting their revision notes for the exam. One wrote, ‘Third set of notes done already!’ Sua put her phone down and looked at the ceiling. ‘Everyone else is doing fine. What is wrong with me?’ One sentence of self-blame rolled into the next.",
        "At Sunday school the teacher read Romans 6:6: ‘knowing this, that our old man was crucified with him, that the body of sin might be done away with, so that we would no longer be in bondage to sin.’ Then the teacher picked up an old key from the desk and laid it quietly on the table.",
        "The teacher said, ‘This key used to belong to an old master who made my life heavy. But at the cross Jesus finished that master’s hold on me. So when an old habit knocks at the door, the key is no longer in my hand. Instead of saying “I am back to my old self”, you can say “I am no longer a slave to sin.”’",
        "That night Sua wrote in her diary: ‘I put it off again today. But I am not the old master’s slave. Tomorrow I will sit at my desk five minutes earlier.’ The next day she did not suddenly stop putting things off — but she sat down thirty minutes earlier than the day before. Maybe that small difference was the freedom that had already begun at the cross."
      ],
      "echo": "“Even when I slip back into my old self, I am no longer bound to sin.” — Romans 6:6 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one mistake or habit you have repeated lately. (Putting things off, too much time on your phone, speaking out of your emotions, comparing yourself in the group chat or on social media.)",
        "2. Write the sentence of self-blame you threw at yourself afterwards. (For example, ‘I am no good’, ‘I am just like this.’)",
        "3. Beside it, write this again: ‘Our old man was crucified with Jesus. I am no longer a slave to sin.’",
        "4. Choose one very small thing you will try today in the new freedom Jesus has given. (For example, start your homework five minutes earlier, pause for one beat when you feel angry, put the app that makes you compare down for a moment.)"
      ],
      "mission": "On one day this week, when the thought ‘I am back to my old self’ floods in, say quietly to yourself: ‘I am no longer a slave to sin.’ Do not try to break the old habit by willpower alone; choose just one very small step and take it. Falling once does not mean starting all over from the beginning. You are walking again on the freedom that was already finished at the cross."
    },
    "prayer": "Lord, I see myself making the same mistake again after promising I would not. Comparing myself with friends in the group chat and on social media weighs my heart down; my mood carries my day up and down; and after putting things off, I scold myself: ‘I am no good.’ But today’s passage says our old man was crucified with him so that we would no longer be in bondage to sin. Help me not to pull myself up from every fall by my own strength, but to believe the verdict already given to my old self at the cross. And help me to walk one very small step today in the new freedom you give, rather than making a great resolution. In Jesus’ name, amen.",
    "tips": [
      "‘Did you do it again?’ only makes a teenager push themselves harder. Go first: ‘I still get down on myself for putting things off.’ Then they open up honestly.",
      "Do not let self-blame be confused with repentance. Repentance turns you towards God; self-blame shouts at you and keeps you standing in the same spot.",
      "Repeated mistakes are not only a matter of weak willpower — habit and environment play a big part. Acknowledge that, and say that the passage first holds on not to your willpower but to what was already finished at the cross.",
      "When comparing yourself in the group chat or on social media comes up, do not confiscate phones or lecture about screen time. Naming it as ‘comparing someone else’s highlights with the backstage of your own day’ is enough.",
      "For a student who feels their moods swing a lot, say ‘your feelings do not decide who you are’, and practise pausing for one beat and taking a breath together.",
      "Explain ‘old man’ not as ‘my old bad me’ but as ‘the me who was under the old master who held the key’. The picture of the old key being set down makes it easy to understand.",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a check on your child’s mistakes; it is about holding together the identity that even after repeated mistakes, your child is no longer a slave to sin.’"
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:6 aloud. If it is hard, the parent reads and the young person repeats ‘so that we would no longer be in bondage to sin’.",
        "2) One question (1 minute) — parent: ‘What is it you keep repeating these days? And did a thought like “why am I like this again?” come right after?’ When they answer, do not rush to correct; just say, ‘So that has been frustrating for you.’",
        "3) Notice together (1 minute) — the parent goes first: ‘I often get annoyed at myself for putting things off. But at those moments I remember that it is not me — Jesus already finished my old self at the cross.’ Do not judge what your child has said; share your own story instead. Then let them say in their own words: ‘I am no longer a slave to sin.’",
        "4) This week’s promise (30 seconds) — one evening at the table, each person names one mistake they keep repeating and one very small thing they will try today in the freedom Jesus has given. A week later, do not ask for a result; ask only, ‘Have you felt you are blaming yourself a little less these last few days?’"
      ],
      "note": "For parents — this is not a time to check or lecture your child about their mistakes. If you say first ‘I still get annoyed at myself for putting the same thing off’, they will feel free to open up. If they say ‘I just keep making the same mistake’, do not deny it with ‘don’t be silly’ or push with ‘fix it this time’. Receive the feeling first — ‘that must have been so discouraging.’ And you can say again and again that your child was crucified with Jesus and is no longer a slave to sin."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin thread ‘Those Baptized into Christ’ (20 December 2026) and unpacks Romans 6:6 for the youth class. It reads the single sentence ‘knowing this, that our old man was crucified with him, that the body of sin might be done away with, so that we would no longer be in bondage to sin’ again in the middle of self-blame after repeated mistakes, comparing yourself in the group chat and on social media, mood swings, and putting things off. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-7",
  "seed": true,
  "age": "youth",
  "emoji": "🕊️",
  "minutes": 35,
  "passage": "Romans 6:7",
  "passageKo": "로마서 6:7",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "죄에서 벗어났는데 왜 자꾸 정죄감이 올까 — 나는 이미 의롭다 하심을 얻었어요",
    "subtitle": "지난 실수가 자꾸 떠올라 나를 법정에 세울 때, ‘죄에서 벗어나 의롭다 하심을 얻었다’는 선고를 다시 붙들다 (로마서 6:7)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "이는 죽은 자가 죄에서 벗어나 의롭다 하심을 얻었음이니라",
    "verseRef": "로마서 6:7 (개역한글)",
    "intro": {
      "heading": "도입 · 이미 끝난 재판을 또 여는 밤",
      "questions": [
        "지난번에 실수한 일이 갑자기 떠올라 마음이 다시 가라앉았던 적 있나요? 그때 머릿속에 반복된 문장이 무엇이었나요?",
        "시험이나 성적, SNS에서 본 친구의 모습 때문에 ‘나는 왜 이 모양일까’ 하고 나를 탓한 적 있나요?",
        "용서받았다고 믿어도 ‘그래도 나는 안 돼’라는 말이 계속 따라올 때, 나는 그 말을 사실이라고 믿나요, 아니면 소음이라고 여기나요?",
        "내가 누군지 정하는 사람은 나인가요, 친구들의 반응과 성적표인가요, 하나님인가요?"
      ],
      "activity": "종이 한 장을 세로로 반으로 접습니다. 왼쪽에는 ‘자꾸 떠올라 나를 붙잡는 지난 실수’를, 오른쪽에는 ‘그 실수가 떠오를 때 내 머릿속에서 재생되는 정죄감의 문장’을 적습니다. 다음 종이를 뒤집어 놓고, 오늘 말씀에서 하나님이 내려 주신 선고를 소리 내어 읽습니다. 이 활동은 옛 실수를 다시 판결하려는 것이 아니라, 이미 끝난 재판의 판결문을 확인하려는 것입니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 6장은 세례 받은 사람이 그리스도와 함께 죄에 대하여 죽고 함께 사는 삶을 차근차근 풀어 갑니다. 어제 본 6절이 ‘옛 사람이 십자가에 못 박혔다’는 사실을 말했다면, 오늘의 7절은 그 다음 문장입니다. ‘이는 죽은 자가 죄에서 벗어나 의롭다 하심을 얻었음이니라.’",
        "이 짧은 한 문장에는 두 가지가 담겨 있습니다. 첫째는 ‘죄에서 벗어났다’이고, 둘째는 ‘의롭다 하심을 얻었다’입니다. 죽은 사람에게는 죄가 더 이상 주인 노릇을 못 하듯이, 그리스도와 함께 죽은 사람은 죄의 지배에서 풀려났습니다. 그리고 그 자리에서 하나님은 그 사람을 의롭다고 선고하셨습니다.",
        "‘의롭다 하심’은 ‘내가 착해져서 인정받았다’는 뜻이 아닙니다. 법정 용어에 가깝습니다. 재판관이 ‘죄없음’을 선고하듯, 하나님이 예수님이 대신 지신 형벌을 보시고 ‘이 사람은 의롭다’라고 판결하셨다는 뜻입니다. 이미 끝난 판결입니다. 그래서 내가 오늘 기분이 좋지 않거나 어제 실수를 했다고 해서 그 판결이 번복되지는 않습니다.",
        "그렇다면 왜 자꾸 정죄감이 올까요? 대부분은 내 머릿속에서 저절로 재생되는 ‘옛 재판’의 녹음입니다. ‘넌 원래 안 돼’, ‘너는 또 그럴 줄 알았어’라는 목소리는 하나님의 판결문이 아니라, 내가 오랫동안 들어 온 익숙한 소음입니다. 바울은 이렇게 이야기합니다. ‘그러므로 … 죄에 대하여 죽은 우리가 어찌 그 가운데 더 살리요’(롬 6:2) — 무의식적으로 그 재판을 다시 열고 싶은 마음이 들 때, 우리는 이미 내려진 판결문을 꺼내 보면 됩니다.",
        "성령의 책망과 정죄감은 다릅니다. 성령의 책망은 ‘하나님께로 돌아오라’고 부드럽게 방향을 바꾸게 하지만, 정죄감은 ‘너는 이미 끝났다’고 나를 제자리에 못 서게 합니다. 오늘 말씀은 그 둘을 갈라 놓고, 우리가 따라갈 목소리를 분명히 알려 줍니다.",
        "시험을 앞두고 마음이 조급해질 때, SNS에서 다른 사람의 하이라이트와 내 일상을 비교할 때, 지난 실수가 문득 떠올라 나를 다시 법정에 세울 때 — 그 순간에 오늘 말씀은 이렇게 말합니다. ‘그 재판은 이미 끝났어. 너는 죄에서 벗어나 의롭다 하심을 얻은 사람이야.’ 정죄감을 이기려고 더 착해지려 애쓰는 것이 아니라, 이미 받은 선고를 붙들어요."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 끝난 재판과 봉인 푼 봉투",
      "paragraphs": [
        "중학교 2학년 지민이는 시험을 보던 날 아침, 지난달에 친구를 아프게 했던 말이 갑자기 떠올랐습니다. ‘그때 왜 그랬을까. 친구가 아직도 나를 싫어하겠지. 나는 정말 나쁜 애야.’ 아무도 그 이야기를 꺼내지 않았는데, 지민이 머릿속에서는 그날의 장면이 몇 번이고 다시 재생되었습니다.",
        "시험지 위에 이름을 쓰는데도 손이 떨렸습니다. SNS를 열면 친구들이 웃으며 찍은 사진이 올라와 있었고, 지민이는 ‘저 친구들은 나를 잊었겠지’ 하며 한숨을 쉬었습니다. 정죄감은 꼬리에 꼬리를 물고 ‘너는 친구를 아프게 하는 애’라는 이름표를 다시 붙이려 했습니다.",
        "그날 저녁 주일학교 선생님은 로마서 6장 7절을 읽어 주고, 겉봉에 빨간 봉인이 찍힌 봉투를 하나 들어 보였습니다. “이 봉투는 지민이의 지난 실수에 대해 하나님이 내려 주신 판결문이야. 보통은 뜯지 못하게 봉인이 되어 있지? 그런데 예수님이 십자가에서 이 봉인을 대신 끊어 버리셨어. 그래서 안에 뭐라고 적혀 있는지 볼 수 있어.”",
        "봉투 안의 종이에는 이렇게 적혀 있었습니다. ‘죽은 자는 죄에서 벗어나 의롭다 하심을 얻었음이니라.’ 선생님은 말했습니다. “지민아, 정죄감이 다시 와서 너를 법정에 세우려 할 때, 이 판결문을 보여 주면 돼. ‘이 재판은 이미 끝났어’라고. 성령님은 너를 더 착하게 만들려고 채찍질하지 않으셔. 이미 의롭다고 해 주신 사람답게 살라고 부드럽게 이끄실 뿐이야.”",
        "지민이는 집에 와서 그날의 실수가 떠오를 때마다 조용히 이렇게 말해 보았습니다. “나는 죄에서 벗어났고 하나님께 의롭다 하심을 받았어.” 그 말이 실수를 없애 주지는 않았습니다. 하지만 지민이는 다음 주에 그 친구에게 먼저 다가가 “그때 내가 너를 아프게 했어. 미안해”라고 말할 수 있었습니다. 정죄감에 움츠러들지 않고, 이미 받은 용서에서 다음 걸음을 내딛었기 때문입니다."
      ],
      "echo": "“그 재판은 이미 끝났어요. 나는 죄에서 벗어나 의롭다 하심을 얻었어요.” — 로마서 6:7을 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 요즘 자꾸 떠올라 나를 붙잡는 지난 실수 하나를 적어 보세요. (말실수, 거짓말, 게으름, 친구와의 오해 등)",
        "② 그 실수가 떠오를 때 머릿속에서 재생되는 정죄감의 문장을 적어 보세요. (예: ‘나는 안 돼’, ‘나는 원래 이래’, ‘걔는 나를 싫어해’)",
        "③ 그 문장 옆에 오늘 말씀을 이렇게 다시 써 보세요. ‘죽은 자는 죄에서 벗어나 의롭다 하심을 얻었음이니라. 이 재판은 이미 끝났다.’",
        "④ 이미 의롭다고 하심을 받은 사람으로 오늘 할 수 있는 작은 한 가지를 정해 보세요. (예: 미안하다고 말하기, 나를 탓하는 생각이 올라오면 말씀 한 줄 읽기, SNS 비교 잠깐 멈추기)"
      ],
      "mission": "이번 주에 하루, 정죄감이 밀려와 나를 다시 법정에 세우려 할 때 조용히 이렇게 말해 보세요. “이 재판은 이미 끝났어. 나는 죄에서 벗어나 의롭다 하심을 얻었어.” 그리고 정죄감을 없애려고 더 착해지려 애쓰지 말고, 이미 받은 용서에서 오늘 할 수 있는 작은 한 걸음만 떼어 보세요. 용서는 다음 걸음을 시작하게 하는 힘이지, 무거운 짐이 아닙니다."
    },
    "prayer": "하나님, 지난 실수가 자꾸 떠올라 저를 다시 법정에 세우려 할 때, 이미 내려 주신 선고를 붙들게 하소서. 저는 죽은 자처럼 죄에서 벗어났고, 예수님 때문에 의롭다 하심을 얻은 사람입니다. 정죄감의 목소리가 크게 들려도 그 소리가 하나님의 판결문이 아님을 분별하게 하시고, 성령님의 부드러운 이끄심을 따라 오늘 작은 한 걸음을 걷게 도와주소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘용서받았으니 아무렇게나 살아도 돼’라는 말로 들리지 않게 해 주세요. 오늘 말씀은 더 나빠지라는 말이 아니라, 이미 받은 신분에서 다시 시작하라는 말이라고 짚어 주세요.",
      "정죄감을 없애라고 다그치지 마세요. 정죄감은 사라지지 않을 수 있지만, 그 소리를 ‘하나님의 판결문’으로 착각하지 않는 것만으로도 아이는 훨씬 자유로워집니다.",
      "교사가 먼저 ‘나도 몇 년 전 실수가 자주 떠올라 마음이 무거울 때가 있어. 그럴 때 나는 하나님이 아니라 내가 나를 재판하고 있다는 걸 알아’처럼 솔직한 이야기를 나눠 주시면 학생들이 마음을 엽니다.",
      "성령의 책망과 정죄감을 구분해 주세요. 책망은 ‘하나님께로’ 방향을 바꾸게 하고, 정죄감은 ‘나는 안 돼’ 하고 제자리에서 못 서게 합니다.",
      "시험·성적·SNS 비교 이야기가 나오면 ‘너는 성적표가 아니야’라고 단정적으로 말하기보다, ‘그 표가 너를 정하는 건 아니야’라고 함께 되새겨 주세요.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 아이의 지난 실수를 다시 점검하는 시간이 아니라, 이미 끝난 용서의 선고를 함께 확인하는 시간’이라고 설명해 주시면 좋습니다.",
      "봉투와 봉인 종이를 실제로 준비하면 시각적으로 기억에 오래 남습니다. 겉봉에 ‘이미 끝난 재판’이라고 적고, 안에 로마서 6:7을 적어 두는 활동으로 확장해도 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:7을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “죄에서 벗어나 의롭다 하심을 얻었음이니라”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “요즘 자꾸 떠올라 마음을 무겁게 하는 지난 일이 있어? 그때 머릿속에 어떤 말이 반복돼?” 자녀가 말하면 ‘그건 네 잘못이 아니야’ 하고 바로 고쳐 주려 하지 말고, “그 말이 계속 들리면 얼마나 힘들겠어” 하고 마음을 먼저 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “엄마도/아빠도 몇 년 전 실수가 생각날 때 내가 나를 다시 재판할 때가 있어. 그런데 로마서 6:7은 그 재판이 이미 끝났다고 해”라고 자신의 이야기로 나눕니다. 자녀에게는 “나는 죄에서 벗어나 의롭다 하심을 얻었어”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 이번 주에 하루, 온 가족이 식탁에서 ‘자꾸 떠오르는 지난 실수 하나’와 ‘이미 용서받은 사람으로 오늘 해 볼 작은 한 가지’를 한 명씩 말해 봅니다. 그리고 일주일 뒤에 결과 대신 ‘요 며칠 마음이 전보다 조금 가벼워?’라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이의 지난 실수를 다시 꺼내 점검하거나 훈계하는 시간이 아닙니다. 부모가 먼저 “나도 지난 일이 떠올라 나를 탓할 때가 있어”라고 솔직히 말해 주면 아이가 자기 마음을 편하게 꺼냅니다. 아이가 ‘나는 맨날 같은 실수만 해’라고 말해도 ‘그게 무슨 소리야’ 하고 부정하거나 ‘이번엔 꼭 고쳐라’ 하고 다그치기보다 “그래서 네가 얼마나 답답했겠어” 하고 마음을 먼저 받아 주세요. 그리고 아이가 이미 죄에서 벗어나 의롭다 하심을 얻은 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」에 이어, 2026년 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 중고등부 눈높이로 풀었습니다. ‘이는 죽은 자가 죄에서 벗어나 의롭다 하심을 얻었음이니라’(로마서 6:7)라는 한 문장을, 지난 실수가 떠올라 자책하고 SNS에서 나를 비교하며 반복되는 정죄감 속에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "Freed from sin — so why do I still feel condemned? You have already been called righteous",
    "subtitle": "When past mistakes keep coming back to put you on trial, holding again to the verdict that you have been freed from sin and called righteous (Romans 6:7)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "For he who has died has been freed from sin.",
    "verseRef": "Romans 6:7 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · the night you reopen a trial that has already ended",
      "questions": [
        "Has a mistake from a while ago suddenly come back and made your heart sink? What sentence kept repeating in your head?",
        "Have exams, marks or a friend’s post on social media ever made you think, ‘why am I like this?’ and blame yourself?",
        "When ‘but I am still no good’ keeps following you even after you believe you are forgiven, do you treat that sentence as a fact or as noise?",
        "Who decides who you are — you, your friends’ reactions and your report card, or God?"
      ],
      "activity": "Fold a sheet of paper in half lengthways. On the left, write ‘a past mistake that keeps coming back to hold me’. On the right, write ‘the sentence of condemnation that replays in my head when it comes back’. Then turn the paper over and read aloud the verdict God has given you in today’s verse. This activity is not to put your old mistake on trial again; it is to check the verdict of a trial that has already ended."
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Romans 6 walks step by step through what baptism means: those who belong to Christ died to sin with him and now live with him. Yesterday’s verse 6 said that our old self was crucified; today’s verse 7 is the next sentence: ‘For he who has died has been freed from sin.’",
        "This one short sentence holds two things. First, ‘freed from sin’. Second, ‘called righteous’. Just as a dead person can no longer have sin as a master, someone who has died with Christ has been released from sin’s rule. And in that very place God has declared that person righteous.",
        "‘Called righteous’ does not mean ‘I became good enough to be accepted’. It is closer to a courtroom word. Just as a judge pronounces ‘not guilty’, God looked at the penalty Jesus bore in our place and gave the verdict: ‘This person is righteous.’ It is a verdict already given. So it is not overturned because I woke up in a low mood today or made a mistake yesterday.",
        "Then why does condemnation keep coming back? Most of it is an ‘old trial’ recording that replays in my head by itself. The voices ‘you were never any good’, ‘I knew you would do it again’ are not God’s verdict; they are familiar noise I have heard for a long time. Paul says, ‘How shall we, who died to sin, live any longer in it?’ (Romans 6:2) — when we feel like quietly reopening that trial, we can take out the verdict that has already been given.",
        "The conviction of the Holy Spirit and a feeling of condemnation are different. Conviction gently turns us back towards God; condemnation tells us ‘you are finished’ and keeps us from standing up where we are. Today’s passage separates the two and tells us clearly which voice to follow.",
        "When your heart gets restless before an exam, when you compare someone else’s highlight reel on social media with your own ordinary day, when a past mistake suddenly comes back to put you on trial — at that moment today’s verse says: ‘That trial is already over. You have been freed from sin and called righteous.’ We do not fight condemnation by trying harder to be good; we hold on to the verdict we have already received."
      ]
    },
    "story": {
      "heading": "The heart of it · the finished trial and the opened envelope",
      "paragraphs": [
        "On the morning of a test, Jimin in Year 9 suddenly remembered a sentence he had said to a friend last month that hurt him. ‘Why did I say that? He must still hate me. I am a bad friend.’ No one had mentioned it, but in Jimin’s head the scene replayed again and again.",
        "His hand shook as he wrote his name on the answer sheet. On social media, friends had posted photos laughing together, and Jimin sighed: ‘They have probably forgotten me.’ Condemnation went on and on, trying to stick the label ‘the one who hurts his friends’ back on to him.",
        "That evening at Sunday school the teacher read Romans 6:7 and held up an envelope sealed with red wax. ‘This envelope is God’s verdict on Jimin’s past mistake. Normally the seal keeps it shut, doesn’t it? But Jesus broke the seal in your place at the cross. So now you can read what is written inside.’",
        "The paper inside said: ‘For he who has died has been freed from sin.’ The teacher said, ‘Jimin, when condemnation comes back and tries to put you on trial, show it this verdict. Say, “This trial is already over.” The Holy Spirit does not whip you to make you nicer. He gently leads someone who has already been called righteous to live like it.’",
        "At home, whenever the memory of that day came back, Jimin quietly said: ‘I have been freed from sin and called righteous by God.’ The words did not erase the mistake. But the next week Jimin could walk up to that friend first and say, ‘I hurt you that day. I am sorry.’ Condemnation no longer made him shrink back; he took the next step from the forgiveness he had already received."
      ],
      "echo": "“That trial is already over. I have been freed from sin and called righteous.” — Romans 6:7 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one past mistake that keeps coming back to hold you. (A careless word, a lie, laziness, a misunderstanding with a friend.)",
        "2. Write the sentence of condemnation that replays in your head when it comes back. (For example, ‘I am no good’, ‘I have always been like this’, ‘They hate me.’)",
        "3. Beside it, write today’s verse again: ‘For he who has died has been freed from sin. This trial is already over.’",
        "4. Choose one small thing you can do today as someone already called righteous. (For example, say sorry, read one line of the verse when the self-blame comes up, pause the social media comparison for a moment.)"
      ],
      "mission": "On one day this week, when condemnation rushes in and tries to put you on trial again, say quietly to yourself: ‘This trial is already over. I have been freed from sin and called righteous.’ Do not try to get rid of the feeling by being harder on yourself; take just one small step today from the forgiveness you have already received. Forgiveness is the strength to start the next step — it is not a heavy load."
    },
    "prayer": "God, when past mistakes keep coming back and try to put me on trial again, help me hold on to the verdict you have already given. I have died to sin and, because of Jesus, I have been called righteous. Even when the voice of condemnation sounds loud, help me tell that it is not your verdict, and help me walk one small step today following the gentle leading of the Holy Spirit. In Jesus’ name, amen.",
    "tips": [
      "Make sure it does not sound like ‘I am forgiven, so I can do whatever I want.’ Say that today’s verse does not tell you to be worse; it tells you to start again from the identity you have already received.",
      "Do not push students to get rid of condemnation. The feeling may not disappear, but simply not mistaking it for God’s verdict already sets them much freer.",
      "Go first as a teacher: ‘When a mistake from years ago comes back to me, I still feel heavy sometimes. Then I realise it is not God putting me on trial — it is me.’ Honest sharing like this opens students up.",
      "Separate the conviction of the Holy Spirit from condemnation. Conviction turns us ‘towards God’; condemnation says ‘I am no good’ and keeps us standing where we are.",
      "When grades and social media comparison come up, rather than saying bluntly ‘you are not your report card’, repeat together, ‘that sheet does not decide who you are.’",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a time to check your child’s past mistakes again; it is a time to look together at the verdict of forgiveness that has already been given.’",
      "An actual envelope and a paper seal make the image stick. You could extend it into an activity: write ‘a finished trial’ on the outside and Romans 6:7 inside."
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:7 aloud. If it is hard, the parent reads and the young person repeats ‘has been freed from sin’.",
        "2) One question (1 minute) — parent: ‘Is there something from the past that keeps coming back and making your heart heavy? What words repeat in your head when it does?’ When they answer, do not rush to fix it with ‘that was not your fault’; receive the feeling first — ‘that must be so hard when it keeps sounding.’",
        "3) Notice together (1 minute) — the parent goes first: ‘Sometimes a mistake from years ago comes to mind and I put myself on trial again. But Romans 6:7 says that trial is already over.’ Do not judge what your child has said; share your own story instead. Then let them say in their own words: ‘I have been freed from sin and called righteous.’",
        "4) This week’s promise (30 seconds) — one evening at the table, each person names one past mistake that keeps coming back and one small thing they will try today as someone already forgiven. A week later, do not ask for a result; ask only, ‘Has your heart felt a little lighter these last few days?’"
      ],
      "note": "For parents — this is not a time to bring up your child’s past mistakes again to check or lecture them. If you say first ‘mistakes from years ago still come back and I blame myself sometimes’, they will feel free to open up. If they say ‘I just keep making the same mistake’, do not deny it with ‘don’t be silly’ or push with ‘fix it this time’. Receive the feeling first — ‘that must have been so discouraging.’ And you can say again and again that your child has been freed from sin and called righteous."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin thread ‘Those Baptized into Christ’ (20 December 2026) and unpacks Romans 6:7 for the youth class. It reads the single sentence ‘For he who has died has been freed from sin’ again in the middle of self-blame when past mistakes return, comparison on social media, and a condemnation that keeps coming back. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-8",
  "seed": true,
  "age": "youth",
  "emoji": "🌅",
  "minutes": 35,
  "passage": "Romans 6:8",
  "passageKo": "로마서 6:8",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "끝이 아니라 함께 다시 사는 약속 — 내년이 걱정돼도 그분과 함께 살아요",
    "subtitle": "연말 불안과 새해 걱정 앞에서, ‘그리스도와 함께 죽었으면 함께 살 것’이라는 한 문장을 붙들다 (로마서 6:8)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "만일 우리가 그리스도와 함께 죽었으면 또한 그와 함께 살 줄을 믿노니",
    "verseRef": "로마서 6:8 (개역한글)",
    "intro": {
      "heading": "도입 · 연말, 끝을 세는 밤",
      "questions": [
        "이번 한 해를 돌아보면 ‘이건 별로 못 한 것 같아’ 하고 아쉬운 일이 떠오르나요? 그때 마음이 어떻게 되나요?",
        "성적표·친구 관계·진로 때문에 내년이 갑자기 걱정될 때가 있나요? 그 걱정은 보통 하루 중 언제 가장 커지나요?",
        "2027년을 생각하면 설레나요, 부담되나요? 지금 제일 먼저 드는 생각은 무엇인가요?",
        "‘내년에는 잘해야지’ ‘이번에는 꼭 바뀌어야지’ 하며 스스로에게 다짐을 많이 해 보았나요? 그 다짐이 실제로 나를 바꿔 주었나요?"
      ],
      "activity": "종이를 세로로 반으로 접습니다. 왼쪽에는 ‘올해 내려놓고 싶은 무거운 마음’(못 한 것, 후회, 걱정)을 세 가지만 적고, 오른쪽에는 ‘예수님과 함께라면 내년에 걸어가고 싶은 길’을 한 가지 적습니다. 종이를 오른쪽이 위로 오게 접어, 오른쪽 칸만 보이게 합니다. 그리고 오늘 말씀 ‘우리가 그리스도와 함께 죽었으면 또한 그와 함께 살 줄을 믿노니’를 한 번 읽어 봅니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "어제의 7절이 ‘죽은 자는 죄에서 벗어나 의롭다 하심을 얻었음이니라’라고 선언했다면, 오늘의 8절은 그 죽음이 이야기의 끝이 아니라는 말로 이어집니다. ‘만일 우리가 그리스도와 함께 죽었으면 또한 그와 함께 살 줄을 믿노니.’",
        "문장은 ‘만일 ~으면 …믿노니’로 되어 있습니다. 바울은 ‘죽은 사람에게는 죽음이 끝’이라고 말하고 있지 않습니다. 그리스도와 함께 죽은 사람이 이제는 그리스도와 함께 산다는 것, 그것을 믿음으로 붙드는 것이라고 말합니다. 그 ‘함께’가 두 번 나옵니다. 함께 죽었고, 함께 살아요.",
        "여기서 ‘산다’는 것은 내년이 편안해진다는 뜻만은 아닙니다. 예수님과 한 방향으로 걷는다는 뜻입니다. 내가 혼자 세운 계획표를 들고 허둥대는 대신, 오늘 한 걸음을 예수님과 같이 떼는 것입니다. 함께 죽은 사람은 이제 혼자 살 필요가 없습니다.",
        "그래서 ‘죽었다’는 말은 무섭거나 슬픈 말이 아닙니다. 내가 잘해 왔다는 자랑, 못 했다는 낙인 같은 ‘옛 기준표’를 내려놓는 것입니다. 옛 기준표에는 ‘올해 몇 점이었나’ ‘몇 등을 했나’만 적혀 있습니다. 그 표를 내려놓고 보면, 내년은 다시 시작하는 해가 아니라 함께 이어 걸어가는 해가 됩니다.",
        "연말이 되면 우리는 한 해를 숫자로 정리하게 됩니다. 성적, 친구 수, 좋아요, 상 받은 것. 하지만 오늘 말씀은 우리에게 다른 계산을 알려 줍니다. ‘그리스도와 함께 죽었으면 — 함께 살 것이다.’ 이 두 문장 사이가 이제 우리가 서 있는 자리입니다.",
        "새해 목표를 세우는 것은 좋은 일입니다. 다만 그 목표가 ‘그분과 함께’가 아니라 ‘혼자 버티기’가 되면, 하나 틀릴 때마다 마음이 무너집니다. 오늘은 내년을 다 준비하려 하지 말고, 예수님과 함께 오늘 하루를 살아 보세요. 함께 죽은 사람은 함께 사는 사람이에요."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 마지막 페이지를 넘기며",
      "paragraphs": [
        "고등학교 2학년 수아는 12월 마지막 주에 교실 창가에 앉아 달력을 한 장씩 뜯어보았습니다. ‘올해 뭐 한 게 있나.’ 1학기 중간고사는 성적이 안 좋았던 기억만 남았고, 여름방학에 세운 계획은 세운 날에 끝났습니다.",
        "친구들은 ‘내년엔 진로 정해야 한다’고 말했습니다. SNS에는 ‘2027년 목표 10가지’가 올라왔습니다. 수아는 노트에 올해를 돌아보며 ‘올해는 별로 없었어’라는 한 줄을 적고, 다음 줄에 ‘이번엔 꼭 잘해야지’라고 다섯 번을 그리고 밑줄을 그었습니다. 그런데 그 줄이 이상하게 무겁게 느껴졌습니다.",
        "그날 저녁 주일학교 선생님은 마지막 수업에서 로마서 6장 8절을 칠판에 적고, ‘올해를 세는 사람에게 하나님은 뭐라고 하실까’ 하고 물었습니다. 그리고 이렇게 설명했습니다. “하나님은 ‘올해 몇 점이었니’라고 묻지 않으셔. ‘내가 너와 함께 죽었고, 이제 너와 함께 산다’고 말하셔. 수아가 내년에 잘하든 못하든, 그 ‘함께’는 이미 시작되었어.”",
        "수아는 노트에서 ‘이번엔 꼭 잘해야지’를 지우지 않았습니다. 대신 그 옆에 한 줄을 더 적었습니다. ‘헷갈리는 날에도 나는 예수님과 함께 살아요.’ 그러고 나서 지난 한 해를 길게 세지 않고, 내일 아침에 할 작은 일 하나—성경 한 장 읽기, 친구에게 미안하다고 말하기—만 적었습니다.",
        "연말이 끝이 아니라, 함께 다시 사는 약속이었기 때문입니다."
      ],
      "echo": "“함께 죽었으면 함께 살아요.” — 로마서 6:8을 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 올해 내려놓고 싶은 무거운 마음(못 한 것, 후회, 걱정)을 세 가지 적어 보세요.",
        "② 그 마음 중에서 ‘이건 내가 아직 다 안고 있는 거구나’ 하고 느껴지는 것 하나에 동그라미를 쳐 보세요.",
        "③ 오늘 말씀을 이렇게 다시 써 보세요. ‘만일 우리가 그리스도와 함께 죽었으면 또한 그와 함께 살 줄을 믿노니. 나는 혼자 내년을 버티지 않는다.’",
        "④ 예수님과 함께 새해에 걸어가고 싶은 길을 한 가지 적어 보세요. (예: 매일 아침 말씀 한 줄, 친구와 한 달에 한 번 진솔한 대화, 미루던 일 하나 끝내기)"
      ],
      "mission": "이번 주에 하루, 내년 걱정이 밀려올 때 조용히 이렇게 말해 보세요. “나는 그리스도와 함께 죽었고, 함께 살 거예요.” 그리고 그날 하루는 내년을 다 계획하려고 애쓰지 말고, 예수님과 함께 오늘 한 걸음만 떼어 보세요. 끝이 아니라 함께 다시 사는 시작입니다."
    },
    "prayer": "주 예수님, 올해를 돌아보며 마음이 무거워질 때, 제가 주님과 함께 죽은 사람임을 기억하게 하소서. 그리고 내년이 걱정스러워도 저는 주님과 함께 살 줄을 믿습니다. 오늘 한 걸음을 주님과 함께 걷게 하시고, 성적표나 계획표가 아니라 함께 서 있는 이 자리에서 기쁨을 배우게 하소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘함께 죽었으면 함께 살 거다’가 ‘괜찮아질 거다’라는 말이 아니라, ‘예수님과 같은 방향으로 걷게 된다’는 말이라고 짚어 주세요. 내년이 편안해지는 것이 약속의 내용이 아니라, 함께 가는 것이 약속입니다.",
      "새해 목표를 세우지 말라고 하지 마세요. 목표는 좋은 것입니다. 다만 ‘혼자 버티는 목표’가 아니라 ‘함께 걷는 목표’가 되도록 도와주세요. ‘이번엔 꼭’보다 ‘하다가 넘어지면 주님께 다시 일어나 달라고 하자’가 더 오래 견딥니다.",
      "연말 불안이 큰 학생은 성적이나 진로 이야기가 나올 때 표정이 굳어질 수 있습니다. 그럴 때 ‘다 잘될 거야’와 같은 위로는 힘을 잃습니다. 대신 “올해를 숫자로 세는 건 나도 무서워. 그런데 우리는 숫자 하나로 세어질 사람이 아니야”라고 함께 말해 주세요.",
      "‘죽었다’는 표현에 겁먹는 학생이 있습니다. 그 말이 나쁜 사람이 된다는 뜻이 아니라, 나를 재는 옛 기준표를 내려놓는 것이라는 걸, 성경을 읽듯 차분히 풀어 주세요.",
      "선생이 먼저 ‘나도 연말마다 해 놓은 게 없는 것 같아서 마음이 가라앉을 때가 있어. 그때 로마서 6:8을 읽으면 숨이 놓여’처럼 솔직히 나눠 주시면 학생들이 자기 걱정을 꺼내기 쉬워집니다.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 아이의 올해 성과를 점검하는 시간이 아니라, 함께 다시 사는 하나님의 약속을 확인하는 시간’이라고 설명해 주시면 좋습니다.",
      "활동지 오른쪽 칸은 큰 결심이 아니라 ‘함께라면 해 보고 싶은 작은 일’ 한 가지를 적게 해 주세요. 다짐은 작을수록 오래갑니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주일 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 하루 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:8을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “또한 그와 함께 살 줄을 믿노니”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “올해를 돌아보면 ‘이건 아쉬워’ 하는 게 있어? 내년은 어떤 게 제일 걱정돼?” 자녀가 말하면 바로 조언하지 말고 “그래서 마음이 어땠겠어” 하고 먼저 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “나도 연말이 되면 못 한 것만 세게 돼. 그런데 로마서 6:8은 내가 혼자 내년을 버티는 게 아니라고 해. 그리스도와 함께 죽었고 함께 산다고”라고 자신의 이야기로 나눕니다. 자녀에게는 “나는 예수님과 함께 살아요”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 새해 전에 하루, 온 가족이 식탁에서 ‘올해 내려놓고 싶은 것 하나’와 ‘예수님과 함께 새해에 걸어가고 싶은 것 하나’를 한 명씩 말해 봅니다. 그리고 일주일 뒤에 결과 대신 ‘요 며칠 마음이 전보다 조금 가벼워?’라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이의 올해를 점검하거나 성적·진로를 다그치는 시간이 아닙니다. 부모가 먼저 “나도 올해 못 한 게 생각나서 마음이 그래”라고 솔직히 말해 주면 아이가 자기 걱정을 편하게 꺼냅니다. 아이가 ‘내년에 잘할 수 있을까’ 하고 물어도 ‘당연히 잘해야지’ 하고 다그치거나 ‘걱정 마’ 하고 덮기보다 “걱정될 만해. 그래도 함께 가자” 하고 곁에 있어 주세요. 그리고 아이가 예수님과 함께 살아가는 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」에 이어, 2026년 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 중고등부 눈높이로 풀었습니다. ‘만일 우리가 그리스도와 함께 죽었으면 또한 그와 함께 살 줄을 믿노니’(로마서 6:8)라는 한 문장을, 연말 불안과 시험·진로 걱정 앞에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "Not an ending but a promise to live together — when next year worries you, you live with him",
    "subtitle": "Standing in year-end anxiety and next year’s worries, holding the one line: if we died with Christ, we will also live with him (Romans 6:8)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "But if we died with Christ, we believe that we will also live with him,",
    "verseRef": "Romans 6:8 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · the night we count the year’s endings",
      "questions": [
        "Looking back on this year, is there something that makes you think, ‘I didn’t really do much’? How does that feel?",
        "Do marks, friendships or decisions about your future suddenly make next year feel worrying? When in the day does that worry get loudest?",
        "When you think about 2027, do you feel excited or weighed down? What is the first thought that comes?",
        "Have you made lots of resolutions like ‘next year I’ll do better’ or ‘this time I’ll change’? Did those resolutions really change you?"
      ],
      "activity": "Fold a sheet of paper lengthways. On the left, write three ‘heavy things I want to put down from this year’ (things undone, regrets, worries). On the right, write one ‘road I want to walk next year with Jesus’. Fold the paper so that only the right side shows. Then read today’s verse once: ‘If we died with Christ, we believe that we will also live with him.’"
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Yesterday’s verse 7 declared, ‘For he who has died has been freed from sin.’ Today’s verse 8 carries on by saying that the death is not the end of the story: ‘But if we died with Christ, we believe that we will also live with him.’",
        "The sentence is shaped ‘if … then we believe’. Paul is not saying that death is the end for a dead person. He says that someone who has died with Christ now lives with Christ, and that this is what faith holds on to. ‘With’ appears twice: with him we died, and with him we will live.",
        "Here ‘live’ does not only mean that next year will be easier. It means walking in the same direction as Jesus. Instead of hurrying about with my own plan in hand, it is taking today’s one step together with him. Someone who has died with him no longer has to live alone.",
        "So ‘died’ is not a frightening or sad word. It is laying down the old scoreboard — the pride in what I have done well and the label for what I have not. The old scoreboard only has ‘what marks did you get this year’ and ‘what place did you come’ on it. When we put that board down, next year is not a year that starts over; it is a year that carries on walking together.",
        "At the end of the year we tend to add the year up in numbers: marks, number of friends, likes, prizes. But today’s verse gives us a different sum. ‘If we died with Christ — we will also live with him.’ The space between those two sentences is where we now stand.",
        "Making new year goals is a good thing. But if the goal becomes ‘holding on alone’ rather than ‘walking with him’, then every mistake knocks the heart down. Today, do not try to prepare all of next year; live today with Jesus. Someone who died with him is someone who lives with him."
      ]
    },
    "story": {
      "heading": "The heart of it · turning the last page of the calendar",
      "paragraphs": [
        "In the last week of December, Sua in Year 12 sat by the classroom window and tore the calendar page by page. ‘What did I actually do this year?’ The first-term exams had left only the memory of a bad mark, and the plan she made in the summer holidays had ended on the day she made it.",
        "Friends said, ‘We have to decide our path next year.’ On social media there were posts of ‘10 goals for 2027’. Sua wrote one line in her notebook as she looked back: ‘This year was not much.’ On the next line she wrote ‘this time I will really do well’ five times and underlined it. But that line felt strangely heavy.",
        "That evening at Sunday school the teacher wrote Romans 6:8 on the board in the last lesson and asked, ‘What does God say to someone who is adding up their year?’ Then she explained: ‘God does not ask, “How many marks did you get this year?” He says, “I died with you, and now I live with you.” Whether Sua does well next year or not, that “with” has already begun.’",
        "Sua did not erase ‘this time I will really do well’. Instead she added one more line beside it: ‘On days when I get confused, I still live with Jesus.’ Then, instead of counting the year long, she wrote down just one small thing for tomorrow morning — read one chapter of the Bible, say sorry to a friend.",
        "Because the end of the year was not an ending, but a promise to live together again."
      ],
      "echo": "“If we died with him, we will also live with him.” — Romans 6:8 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write three heavy things from this year that you want to put down (things undone, regrets, worries).",
        "2. Circle the one among them that makes you feel, ‘I am still carrying this.’",
        "3. Write today’s verse again like this: ‘If we died with Christ, we believe that we will also live with him. I am not holding on to next year alone.’",
        "4. Write one road you want to walk next year with Jesus. (For example: one line of the Bible each morning, one honest conversation with a friend each month, finishing one thing you have been putting off.)"
      ],
      "mission": "On one day this week, when next year’s worries rush in, say quietly to yourself: ‘I have died with Christ, and I will live with him.’ And that day, do not try to plan all of next year — just take one step today with Jesus. It is not an ending; it is the beginning of living together again."
    },
    "prayer": "Lord Jesus, when I look back on this year and my heart feels heavy, help me remember that I have died with you. And even when next year worries me, I believe that I will live with you. Help me walk today’s one step with you, and teach me joy in standing together with you rather than in a report card or a plan. In Jesus’ name, amen.",
    "tips": [
      "Make sure ‘died with him, so we will live with him’ is not heard as ‘everything will be fine’. It means walking in the same direction as Jesus. The promise is not that next year becomes comfortable; the promise is that we go together.",
      "Do not tell students not to make new year goals. Goals are good. Just help them to be ‘goals we walk together’ rather than ‘goals I hold on to alone’. ‘If I fall, I’ll ask the Lord to lift me up again’ lasts longer than ‘this time I really will’.",
      "A student with strong year-end anxiety may go stiff when marks or future paths come up. Comfort such as ‘it will all work out’ loses its strength then. Instead, say together: ‘Counting the year in numbers frightens me too. But we are not people who are summed up by one number.’",
      "Some students are afraid of the word ‘died’. Unpack calmly, as you would read the Bible, that it does not mean becoming a bad person; it means putting down the old scoreboard that measures you.",
      "Go first as a teacher: ‘Every year-end I feel down because it seems I have not done much. Then reading Romans 6:8 lets me breathe.’ Honest sharing like this makes it easier for students to bring out their own worries.",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a time to check your child’s results this year; it is a time to look together at God’s promise to live together again.’",
      "For the right-hand box of the worksheet, have them write one small thing they would like to try ‘if we are together’, not a big resolution. The smaller the promise, the longer it lasts."
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "One page to finish Sunday’s lesson at home. Print it, put it on the fridge, and take three minutes a day.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:8 aloud. If it is hard, the parent reads and the young person repeats ‘we believe that we will also live with him’.",
        "2) One question (1 minute) — parent: ‘Looking back on this year, is there something you feel “oh, I wish I had done that”? What worries you most about next year?’ When they answer, do not advise straight away; receive the feeling first — ‘that must have felt hard.’",
        "3) Notice together (1 minute) — the parent goes first: ‘At year-end I start counting only what I did not do. But Romans 6:8 says I am not holding on to next year alone — I died with Christ and I will live with him.’ Share your own story instead of judging what your child has said. Then let them say in their own words: ‘I live with Jesus.’",
        "4) This week’s promise (30 seconds) — one day before the new year, each person at the table names one thing they want to put down from this year and one thing they want to walk toward with Jesus next year. A week later, do not ask for a result; ask only, ‘Has your heart felt a little lighter these last few days?’"
      ],
      "note": "For parents — this is not a time to check your child’s year or to push them about marks and futures. If you say first ‘I also think of what I did not do this year and it makes me feel a certain way’, they will feel free to open up. If they ask ‘can I really do well next year?’, do not push with ‘of course you must do well’ or cover it with ‘don’t worry’. Stay beside them: ‘It makes sense to worry. Still, let’s go together.’ And you can say again and again that your child is someone who lives with Jesus."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin thread ‘Those Baptized into Christ’ (20 December 2026) and unpacks Romans 6:8 for the youth class. It reads the single sentence ‘But if we died with Christ, we believe that we will also live with him’ again in the middle of year-end anxiety and worries about exams and the road ahead. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-9",
  "seed": true,
  "age": "youth",
  "emoji": "🕯️",
  "minutes": 35,
  "passage": "Romans 6:9",
  "passageKo": "로마서 6:9",
  "source": "주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "다시 죽지 않으시는 분 — 또 무너질까 봐 걱정되는 밤에도",
    "subtitle": "크리스마스 이브, ‘또 같은 자리에서 넘어지면 어쩌지’ 하는 두려움 앞에서 ‘다시 죽지 아니하시고 사망이 다시 그를 주장하지 못한다’는 한 문장을 붙들다 (로마서 6:9)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "이는 그리스도께서 죽은 자 가운데서 사셨으매 다시 죽지 아니하시고 사망이 다시 그를 주장하지 못할 줄을 앎이로라",
    "verseRef": "로마서 6:9 (개역한글)",
    "intro": {
      "heading": "도입 · 크리스마스 이브, 다시 무너질까 봐",
      "questions": [
        "올해 ‘이번엔 달라지겠지’ 하고 마음을 먹었는데 또 같은 자리에서 넘어졌던 때가 있나요? 그때 제일 먼저 드는 생각은 무엇이었나요?",
        "‘나는 원래 이래’ ‘평생 이럴 것 같아’ 하는 체념이 밀려올 때가 있나요? 그런 생각은 보통 어떤 순간에 커지나요?",
        "크리스마스 이브에는 왜인지 다른 사람들은 다 즐거워 보이고 나만 비어 보일 때가 있나요? 오늘 밤 당신의 마음은 어떤가요?",
        "새해가 사흘 앞으로 다가왔는데, 내년에도 또 무너지면 어쩌지 하는 걱정이 드나요? 그 걱정을 솔직히 말해 본다면 무엇인가요?"
      ],
      "activity": "작은 촛불 모양 종이를 하나 나눠 줍니다. 촛불의 불꽃 안에는 ‘또 무너질까 봐 걱정되는 것’을 한 가지 적고, 촛대 부분에는 ‘다시 죽지 않으시는 예수님’이라는 한 줄을 적습니다. 종이를 접지 말고 세워서 책상 위에 둡니다. 작은 촛불 하나도 어둠을 밝히듯, 오늘 말씀 ‘다시 죽지 아니하시고 사망이 다시 그를 주장하지 못할 줄을 앎이로라’를 천천히 한 번 읽어 봅니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "어제의 8절은 ‘그리스도와 함께 죽었으면 또한 그와 함께 살 줄을 믿노니’라고 말했습니다. 오늘의 9절은 그 ‘함께 사는 생명’이 어떤 생명인지 알려 줍니다. ‘이는 그리스도께서 죽은 자 가운데서 사셨으매 다시 죽지 아니하시고 사망이 다시 그를 주장하지 못할 줄을 앎이로라.’",
        "문장에 ‘다시’가 두 번 나옵니다. ‘다시 죽지 아니하시고’, ‘사망이 다시 그를 주장하지 못할 줄’. 예수님은 한 번 죽으셨다가 다시 살아나셨고, 이제는 다시 죽지 않으십니다. 죽음이 예수님을 다시 붙잡을 권리가 없습니다.",
        "이것이 ‘잠깐 버티는 힘’과 ‘다시 죽지 않는 생명’의 차이입니다. 기분이 좋아서, 잠을 푹 자서, 분위기가 따뜻해서 버티는 힘은 기분과 체력이 떨어지면 사라집니다. 하지만 부활하신 예수님의 생명은 감정의 날씨를 따라 오르내리지 않습니다.",
        "우리가 정말 지치는 이유는 한 번 넘어진 사건 자체가 아닙니다. ‘이 싸움은 끝이 없나 봐’라는 체념입니다. 오늘 말씀은 그 체념의 근거를 무너뜨립니다. 내 의지가 아니라, 다시 죽지 않으시는 그리스도의 생명이 붙들고 있다는 것 — 그것이 우리가 다시 일어서는 이유입니다.",
        "그러니 ‘또 무너질까 봐’ 떠는 마음은 죄가 아닙니다. 성탄 이브의 우리는 다 그런 마음을 안고 삽니다. 다만 그 마음이 마지막 말을 하도록 두지 말고, 오늘 말씀을 더 오래 보게 하세요. 나를 판결하는 것은 내 감정의 말이 아니라, ‘사망이 다시 그를 주장하지 못한다’는 말씀입니다.",
        "오늘 하루는 넘어지지 않으려고 이를 악무는 날이 아니라, 다시 일어나게 하시는 주님의 생명에 기대는 날입니다. 내가 강해져서가 아니라, 그분이 다시 죽지 않으셔서 오늘도 우리는 희망을 가집니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 작은 촛불 하나가 꺼지지 않는다면",
      "paragraphs": [
        "고등학교 1학년 도윤은 12월 24일 저녁, 성탄 예배를 마치고 버스를 타고 집에 가고 있었습니다. 차창에 번지는 빗방울 너머로 가로등 불빛이 흔들렸고, 차 안에는 선물 봉투를 든 사람들이 조용히 앉아 있었습니다. 도윤의 가방에는 이번 학기 중간고사 성적표가 접힌 채 들어 있었습니다.",
        "도윤은 2학기 초에 ‘이번엔 아침 기도도 해 보고, 수업에도 집중해 보자’고 진짜로 마음을 먹었었습니다. 그런데 10월이 지나면서 또 늦잠을 자고, 또 핸드폰을 붙들고, 또 시험을 망쳤습니다. ‘역시 나는 안 돼.’ 그 문장이 12월 내내 머릿속에 울렸습니다. 내년이 시작되면 또 같은 자리에서 넘어질 것 같아서, 새해가 오는 것조차 겁이 났습니다.",
        "그날 밤 주일학교 선생님이 보낸 짧은 문자에 로마서 6장 9절이 있었습니다. ‘이는 그리스도께서 죽은 자 가운데서 사셨으매 다시 죽지 아니하시고 사망이 다시 그를 주장하지 못할 줄을 앎이로라.’ 도윤은 그 문장을 소리 내어 읽었습니다. ‘다시 죽지 아니하시고… 사망이 다시 그를 주장하지 못할 줄을…’ ‘다시’가 두 번 나온다는 생각에 이상하게 눈물이 났습니다. 예수님은 잠깐 살아나셨다가 다시 꺼지는 불이 아니라는 생각이 들었습니다.",
        "도윤은 책상 위에 어머니가 놓아 둔 작은 초에 불을 붙여 보았습니다. 초는 금세 녹아 내리는데, 불꽃은 흔들려도 꺼지지 않았습니다. ‘내 마음은 이 초처럼 자꾸 녹아 내리지만, 나를 붙드시는 생명은 이 불꽃처럼 다시 죽지 않으시는구나.’ 도윤은 성적표를 찢지 않고 책상 위에 두었습니다. 대신 그 옆에 한 줄을 적었습니다. ‘2027년에도 내가 넘어질 수 있어. 그러나 다시 일으켜 세우시는 분은 다시 죽지 않으신다.’",
        "그날 밤 도윤은 새 학기 계획표를 다시 세우지 않았습니다. 대신 내일 아침에 할 한 가지만 적었습니다. ‘눈을 뜨면, 주님 오늘 한 걸음만 같이 가요 하고 말하기.’ 다시 무너지지 않는 나를 만드는 것이 아니라, 다시 살아나게 하시는 주님께 오늘을 맡기는 시작이었습니다."
      ],
      "echo": "“다시 죽지 않으시는 예수님, 그분의 생명이 나를 붙들고 있어요.” — 로마서 6:9를 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① ‘또 무너질까 봐’ 걱정됐던 일을 떠올려 보고 한 가지 적어 보세요. (예: 시험을 또 망칠까 봐, 친구와 또 싸울까 봐, 핸드폰 약속을 또 어길까 봐)",
        "② 그 걱정 앞에서 ‘역시 나는 이래’ 하고 체념했던 순간이 있나요? 그 문장 대신 ‘사망이 다시 그를 주장하지 못한다’는 말씀을 옆에 적어 봅니다.",
        "③ 오늘 말씀을 이렇게 다시 써 보세요. ‘그리스도는 죽은 자 가운데서 사셨으매 다시 죽지 아니하시고, 사망이 다시 그를 주장하지 못한다. 나는 다시 일어나게 하시는 그 생명 안에 있다.’",
        "④ 영원히 이기신 예수님과 함께 오늘 해 볼 한 가지를 적어 보세요. (예: 오늘 밤 촛불 앞에서 감사한 것 세 가지 적기, 무서울 때 주님 이름 부르기, 크리스마스 이브에 가족에게 따뜻하게 말 한마디 건네기)"
      ],
      "mission": "성탄 이브와 새해 첫주 사이에 한 번, ‘또 무너질까 봐’ 걱정이 몰려올 때 조용히 이렇게 말해 보세요. “나는 다시 일어나게 하시는 분 안에 있어요. 사망이 그분을 주장하지 못하듯, 내 결말도 그분이 쥐고 계십니다.” 그리고 가장 작은 한 가지(초 한 번 켜기, 짧은 기도 한 줄, 한 사람에게 따뜻하게 말하기)를 해 보세요."
    },
    "prayer": "주 예수님, 올해 넘어졌던 자리들을 기억하며 ‘또 무너지면 어쩌지’ 하는 걱정이 몰려올 때, 다시 죽지 아니하시고 사망이 다시 주장하지 못하는 주님의 생명을 바라보게 하소서. 내 감정과 의지가 흔들려도, 다시 일으켜 세우시는 주님의 손을 믿습니다. 오늘 밤 이 작은 촛불처럼, 저도 주님의 꺼지지 않는 생명을 들고 새해로 한 걸음씩 걸어가게 하소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘다시 죽지 않으신다’는 말씀이 ‘내가 다시는 실수하지 않게 된다’는 뜻이 아니라고 짚어 주세요. 실수는 다시 생길 수 있습니다. 약속의 내용은 ‘사망과 실패가 내 결말을 정하지 못한다’는 것입니다.",
      "‘또 무너질까 봐 두려운 마음’을 죄처럼 다루지 마세요. 성가시게 여기지 말고, 두려움이 있다는 사실 자체를 함께 나눠 주세요. ‘휴대폰·시험·친구 관계’처럼 구체적인 걱정을 이름 붙여 보게 하면 말하기 쉬워집니다.",
      "체념(‘역시 나는 이래’)은 반복될수록 굳어집니다. 그 문장이 들릴 때 “그건 내 마음이 하는 말이지, 하나님이 하신 말씀이 아니야” 하고 함께 소리 내어 말해 보게 하세요.",
      "‘잠깐 버티는 힘’과 ‘다시 죽지 않는 생명’을 나란히 판서해 주세요. 기분·체력·의지는 날마다 달라지지만, 주님의 생명은 달라지지 않습니다. 작은 촛불 예화는 이 차이를 설명하기에 좋습니다.",
      "크리스마스 이브에 유독 외롭거나 가족 문제로 마음이 무거운 학생이 있을 수 있습니다. 그런 학생에게는 ‘오늘 밤 꼭 즐거워해야 한다’는 압박을 주지 말고, “조용한 밤일수록 주님은 가까이 계셔”라고 함께 말해 주세요.",
      "선생이 먼저 ‘나도 올해 이 계획 저 계획 세웠다가 또 무너졌어. 그런데 새해를 세는 것보다, 다시 일으켜 세우시는 주님을 세는 게 낫더라’처럼 솔직히 나눠 주시면 학생들이 자기 넘어짐을 편하게 꺼냅니다.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 아이의 올해 실적을 점검하는 시간이 아니라, 다시 넘어져도 일으켜 세우시는 예수님의 생명을 함께 확인하는 시간’이라고 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "성탄 이브, 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 오늘 밤 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:9를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “다시 죽지 아니하시고”와 “사망이 다시 그를 주장하지 못할 줄을 앎이로라”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “올해 ‘또 무너질까 봐’ 걱정됐던 게 있어? 내년은 어떤 게 제일 걱정돼?” 자녀가 말하면 바로 조언하지 말고 “그래서 마음이 어땠겠어” 하고 먼저 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “나도 올해 ‘이번엔 다르게 해 보자’ 했는데 또 무너질 때가 있었어. 그런데 로마서 6:9는 예수님이 다시 죽지 않으시고 사망이 다시 주장하지 못한다고 해. 내가 다시 일어설 힘은 내 의지가 아니라 그 생명이야”라고 자신의 이야기로 나눕니다. 자녀에게는 “다시 죽지 않으시는 예수님이 나를 붙들고 계세요”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 성탄 이브나 새해 첫날 저녁, 온 가족이 작은 촛불 하나를 켜고 ‘올해 또 무너졌던 일’과 ‘다시 일으켜 주신 일’을 한 명씩 말해 봅니다. 일주일 뒤에 결과 대신 ‘요 며칠 마음이 전보다 조금 가벼워?’라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이의 올해를 점검하거나 성적·태도를 다그치는 시간이 아닙니다. 부모가 먼저 “나도 올해 또 무너진 것 같아서 마음이 그래”라고 솔직히 말해 주면 아이가 자기 걱정을 편하게 꺼냅니다. 아이가 ‘내년에도 또 이러면 어쩌지’ 하고 물어도 ‘이번엔 잘해야지’ 하고 다그치거나 ‘걱정 마’ 하고 덮기보다 “그런 마음이 드는 게 당연해. 그래도 다시 일으켜 세우시는 분이 계셔” 하고 곁에 있어 주세요. 그리고 아이가 다시 죽지 않으시는 예수님 안에 붙들린 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 이어, 12월 24일 크리스마스 이브에 중고등부 눈높이로 로마서 6:9를 풀었습니다. ‘그리스도께서 죽은 자 가운데서 사셨으매 다시 죽지 아니하시고 사망이 다시 그를 주장하지 못할 줄을 앎이로라’(로마서 6:9)라는 한 문장을, ‘또 무너질까 봐’ 걱정되는 연말과 새해 앞에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "He dies no more — even on the night you fear falling back",
    "subtitle": "On Christmas Eve, standing in the fear of falling back in the same place, holding the one line: Christ dies no more, and death no longer has dominion over him (Romans 6:9)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "knowing that Christ, being raised from the dead, dies no more. Death no longer has dominion over him!",
    "verseRef": "Romans 6:9 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · Christmas Eve, afraid of falling back",
      "questions": [
        "Was there a time this year when you resolved ‘this time it will be different’ and then fell in the same place again? What was the first thought that came?",
        "Does a resignation like ‘I am just like this’ or ‘it will always be this way’ ever wash over you? At what moments does that thought get loudest?",
        "On Christmas Eve, does it ever feel as though everyone else is cheerful and only you feel empty? How is your heart tonight?",
        "The new year is three days away — do you worry that you will fall again next year too? What would it be if you said that worry out loud?"
      ],
      "activity": "Give each person a small paper candle shape. In the flame, write one thing you are afraid of falling back into; on the candlestick, write the line ‘Jesus dies no more’. Stand it on the desk without folding it. Just as one small candle lights up the dark, read today’s verse slowly once: ‘knowing that Christ, being raised from the dead, dies no more. Death no longer has dominion over him!’"
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Yesterday’s verse 8 said, ‘If we died with Christ, we believe that we will also live with him.’ Today’s verse 9 tells us what kind of life that shared life is: ‘knowing that Christ, being raised from the dead, dies no more. Death no longer has dominion over him!’",
        "The word ‘no more’ sounds twice: dies no more, and death no longer has dominion. Jesus died once and was raised, and now he does not die again. Death has no right left to grab hold of him again.",
        "This is the difference between ‘a strength that braces for a while’ and ‘a life that dies no more’. Strength that comes from a good mood, a full night’s sleep or a warm atmosphere fades when mood and energy drop. But the life of the risen Christ does not rise and fall with the weather of our feelings.",
        "What really wears us out is not the single fall itself. It is the resignation that says, ‘this fight will never end.’ Today’s verse pulls that resignation down at the root. It is not my will that holds me up, but the life of Christ who dies no more — that is the reason we can get up again.",
        "So a heart that trembles, afraid of falling back, is not a sin. Every one of us carries something like that on Christmas Eve. But do not let that fear have the last word; let today’s verse be looked at longer. What reads out a verdict over me is not the voice of my feelings, but the word that ‘death no longer has dominion over him’.",
        "Today is not a day to clench our teeth and try never to fall again. It is a day to lean on the Lord’s life that raises us up again. Not because I become strong, but because he dies no more, we still have hope today."
      ]
    },
    "story": {
      "heading": "The heart of it · if one small candle will not go out",
      "paragraphs": [
        "On the evening of 24 December, Doyun in Year 10 was on the bus home after the Christmas service. Streetlight blurred behind the raindrops on the window, and people with gift bags sat quietly. In his bag was a folded report card from the mid-term exams.",
        "At the start of the second term Doyun had really meant it: ‘This time I will pray in the morning and focus in class.’ But as October passed he slept late again, held his phone again, and failed the exams again. ‘I am hopeless after all.’ That sentence echoed all through December. The thought that he would fall in the same place again when the new year began made the new year itself frightening.",
        "That night a short message from his Sunday school teacher held Romans 6:9: ‘knowing that Christ, being raised from the dead, dies no more. Death no longer has dominion over him!’ Doyun read it aloud. ‘Dies no more… death no longer has dominion over him…’ He noticed that ‘no more’ came twice, and strangely his eyes filled with tears. It struck him that Jesus was not a flame that came back for a moment and then went out again.",
        "Doyun lit a small candle his mother had left on his desk. The wax melted down quickly, but the flame, though it swayed, did not go out. ‘My heart melts down like this candle, but the life that holds me is like this flame — it dies no more.’ He did not tear up the report card; he left it on the desk and wrote one line beside it: ‘In 2027 I may fall again. But the one who raises me up dies no more.’",
        "That night Doyun did not draw up a new plan for the term. He wrote just one thing for the next morning: ‘When I open my eyes, say, Lord, walk just one step with me today.’ It was not the start of making a me who never falls again, but of handing today to the Lord who raises the fallen."
      ],
      "echo": "“Jesus dies no more — and his life is holding me.” — Romans 6:9 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Think of something you were afraid of falling back into and write one of them down. (For example: failing the exams again, falling out with a friend again, breaking my phone promise again.)",
        "2. Was there a moment when you resigned yourself, ‘that’s just me’? Beside it, write the verse instead: ‘death no longer has dominion over him.’",
        "3. Write today’s verse again like this: ‘Christ, being raised from the dead, dies no more. Death no longer has dominion over him. I am in the life that raises me up again.’",
        "4. Write one thing you will do today with Jesus, who has conquered death for ever. (For example: write three things to thank God for by candlelight tonight, call on Jesus’ name when afraid, say one warm word to your family on Christmas Eve.)"
      ],
      "mission": "Once between Christmas Eve and the first week of the new year, when the worry of falling back rushes in, say quietly: ‘I am in the one who raises me up again. As death could not hold him, my ending is in his hands.’ Then do the smallest thing — light a candle once, pray one short line, say one warm word to someone."
    },
    "prayer": "Lord Jesus, when I remember the places I fell this year and the worry ‘what if I fall again’ rushes in, help me look at your life — raised, dying no more, with death no longer having dominion over you. Even when my feelings and my will shake, I trust the hand that raises me up again. Like this small candle tonight, let me carry your unending life and walk one step at a time into the new year. In Jesus’ name, amen.",
    "tips": [
      "Make it clear that ‘he dies no more’ does not mean ‘I will never make a mistake again’. Mistakes can still come. The promise is that failure and death do not get to decide your ending.",
      "Do not treat the fear of falling back as a sin. Do not be impatient with it; let the fact that it is there be shared. Naming specific worries — phone, exams, friendships — makes it easier to speak.",
      "Resignation (‘that’s just me’) hardens as it repeats. When the sentence is heard, have them say it aloud together: ‘That is what my heart says, not what God has said.’",
      "Put ‘strength that braces for a while’ and ‘a life that dies no more’ side by side on the board. Mood, energy and will change from day to day; the Lord’s life does not. The small candle is a good way to show the difference.",
      "Some students may feel especially lonely on Christmas Eve, or heavy because of things at home. To them, do not add the pressure that tonight must be cheerful; say together, ‘The quieter the night, the closer the Lord is.’",
      "Go first as a teacher: ‘I made plans again this year and fell again. But counting the new year matters less than counting on the Lord who raises me up.’ Honest sharing like this makes it easier for students to bring out their own falls.",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a time to check your child’s results this year; it is a time to look together at the life of Jesus who raises us up even when we fall again.’"
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "A Christmas Eve corner to finish Sunday’s lesson at home on one page. Print it, put it on the fridge, and take three minutes tonight.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:9 aloud. If it is hard, the parent reads and the young person repeats only ‘dies no more’ and ‘death no longer has dominion over him’.",
        "2) One question (1 minute) — parent: ‘Is there something this year you were afraid of falling back into? What worries you most about next year?’ When they answer, do not advise straight away; receive the feeling first — ‘that must have felt hard.’",
        "3) Notice together (1 minute) — the parent goes first: ‘I also meant “this time it will be different” and fell again. But Romans 6:9 says Jesus dies no more and death no longer has dominion over him. The strength to get up again is not my will but his life.’ Share your own story. Then let your child say in their own words: ‘Jesus, who dies no more, is holding me.’",
        "4) This week’s promise (30 seconds) — on Christmas Eve or New Year’s Day evening, light one small candle together and let each person name one place they fell this year and one way they were raised up again. A week later, do not ask for a result; ask only, ‘Has your heart felt a little lighter these last few days?’"
      ],
      "note": "For parents — this is not a time to check your child’s year or push them about marks and behaviour. If you say first ‘I feel as if I fell again this year too’, they will feel free to open up. If they ask ‘what if I am like this again next year?’, do not push with ‘you must do better this time’ or cover it with ‘don’t worry’. Stay beside them: ‘It makes sense to feel that. Still, there is one who raises you up again.’ And you can say again and again that your child is held in the life of Jesus who dies no more."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the thread of the bulletin ‘Those Baptized into Christ’ (20 December 2026) and unpacks Romans 6:9 for the youth class on Christmas Eve, 24 December 2026. It reads the single sentence ‘knowing that Christ, being raised from the dead, dies no more. Death no longer has dominion over him!’ again in the middle of the worry of falling back again at year-end and before the new year. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-10",
  "seed": true,
  "age": "youth",
  "emoji": "🎁",
  "minutes": 35,
  "passage": "Romans 6:10",
  "passageKo": "로마서 6:10",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "단번에 끝난 일 — 자꾸 돌아오는 지난 미련 앞에서",
    "subtitle": "연말, 지난 실수가 자꾸 떠오르는 밤에 ‘죄에 대하여 단번에 죽으심이요 하나님께 대하여 살으심이니’라는 한 문장을 붙들다 (로마서 6:10)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "그의 죽으심은 죄에 대하여 단번에 죽으심이요 그의 살으심은 하나님께 대하여 살으심이니",
    "verseRef": "로마서 6:10 (개역한글)",
    "intro": {
      "heading": "도입 · 크리스마스, 지난 실수가 다시 문을 두드릴 때",
      "questions": [
        "연말이 되면 올해 했던 실수나 후회가 자꾸 떠오를 때가 있나요? 올해 가장 자주 떠오르는 장면은 무엇인가요?",
        "이미 지나간 일인데도 ‘그때 내가 왜 그랬을까’ 하고 그 자리에서 시험을 다시 보는 것처럼 마음이 무거워질 때가 있나요?",
        "친구의 SNS나 성적표를 보며 ‘나는 한 해 동안 뭐 한 게 없네’ 하고 비교하게 되는 순간은 언제인가요?",
        "새해가 며칠 남지 않았는데, ‘또 같은 실수를 하면 어쩌지’ 하는 두려움이 있나요? 솔직히 말해 본다면 무엇인가요?"
      ],
      "activity": "작은 종이 한 장을 반으로 접습니다. 한쪽에는 ‘자꾸 돌아오는 지난 미련’을 한 가지 적고, 다른 쪽에는 ‘예수님이 단번에 끝내신 일’을 한 줄 적습니다. 접은 선을 따라 반으로 찢어 봅니다. 찢어진 ‘미련’ 쪽은 쓰레기통에 버리고, ‘예수님이 끝내신 일’ 쪽은 오늘 하루 주머니나 필통에 넣어 둡니다. 그리고 오늘 말씀 ‘그의 죽으심은 죄에 대하여 단번에 죽으심이요 그의 살으심은 하나님께 대하여 살으심이니’를 천천히 한 번 읽어 봅니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "어제 9절은 ‘다시 죽지 아니하시고 사망이 다시 그를 주장하지 못할 줄을 앎이로라’라고 말했습니다. 오늘의 10절은 그 죽으심과 살으심이 각각 어떤 것이었는지 한 줄로 정리해 줍니다. ‘그의 죽으심은 죄에 대하여 단번에 죽으심이요 그의 살으심은 하나님께 대하여 살으심이니.’",
        "문장이 두 갈래로 나뉩니다. 앞은 ‘죄에 대하여 — 단번에 죽으심’, 뒤는 ‘하나님께 대하여 — 살으심’입니다. 예수님이 십자가에서 죄의 문제를 끝내신 것은 한 번으로 충분했습니다. 반복할 필요도, 우리가 무언가를 더 보태어 완성할 필요도 없습니다. ‘단번에’라는 말이 그 문을 닫아 놓습니다.",
        "그런데 우리는 자주 그 문을 다시 열어 봅니다. 연말만 되면 지난 실수가 필름처럼 돌아오고, ‘그때 내가 왜 그랬을까’, ‘올해도 별로 나아진 게 없네’ 하는 자책이 따라옵니다. 친구의 SNS를 보면 나만 제자리에 있는 것 같고, 새해가 가까워지면 ‘또 같은 자리에서 넘어지면 어쩌지’ 하는 두려움이 올라옵니다.",
        "10절은 그 미련 앞에서 방향을 바꾸게 합니다. ‘죄에 대하여’는 이미 단번에 끝났으니, 이제 우리의 시선은 ‘하나님께 대하여 살으심’으로 옮겨 가야 합니다. 예수님의 생명이 하나님을 향해 살아 있듯, 세례 받아 그분과 합한 우리도 하나님을 향해 살아 있는 사람이 되었습니다(로마서 6:11).",
        "자책은 회개가 아닙니다. 회개는 죄를 하나님께 가져가 ‘단번에 끝내 주셔서 감사합니다’ 하고 방향을 돌리는 것이고, 자책은 이미 끝난 재판을 혼자 다시 여는 일입니다. 오늘 말씀은 우리가 다시 재판을 열지 않고, 이미 주어진 ‘죄에 대하여 죽었음’ 위에 서게 합니다.",
        "오늘 하루는 올해를 다시 채점하는 날이 아니라, 단번에 끝난 은혜 위에서 하나님께 대하여 새로 사는 날입니다. 내일의 나를 걱정하기보다, 오늘 이 순간 하나님을 향해 한 걸음을 내딛게 하세요."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 지우지 못한 문자 한 통",
      "paragraphs": [
        "크리스마스 아침, 고등학교 2학년 하린은 거실 소파에 앉아 휴대폰을 뒤적이고 있었습니다. 가족들은 아침 성탄 예배를 다녀와 따뜻한 음료를 나누고 있었지만, 하린의 눈에는 지난 11월 단톡방에서 친구에게 상처 주는 말을 보냈던 화면이 자꾸 떠올랐습니다. 결국 얼굴 붉히고 사과했지만, 그 뒤로 친구가 조금 멀어진 것 같아 마음이 계속 무거웠습니다.",
        "‘내가 그때 왜 그랬을까. 올해 한 해 동안 나는 뭐 한 게 없어. 친구들은 스토리에 골프장도, 여행도 올리는데 나는….’ 하린은 손가락으로 지난 대화를 캡처한 사진을 다시 열어 보았습니다. 이미 끝난 일인데도, 마음속 법정은 그날 밤마다 다시 열렸습니다.",
        "그때 거실 식탁 위, 어머니가 펼쳐 둔 성경책에 표시된 구절이 눈에 들어왔습니다. ‘그의 죽으심은 죄에 대하여 단번에 죽으심이요 그의 살으심은 하나님께 대하여 살으심이니’(로마서 6:10). ‘단번에’라는 단어에서 하린의 손이 멈췄습니다. ‘한 번으로 끝났다는 건가? 그런데 왜 나는 계속 그 문을 열고 있는 거지?’",
        "하린은 노트를 꺼내 두 칸을 그렸습니다. 왼쪽에 ‘자꾸 돌아오는 미련’을 적고, 오른쪽에 ‘예수님이 단번에 끝내신 일’을 적었습니다. 왼쪽 칸에 그것을 적는 것만으로도 마음이 무거웠지만, 오른쪽에 ‘죄에 대하여 단번에 죽으심’이라고 쓰는 순간 이상하게 숨이 조금 쉬어졌습니다. ‘내가 더 뭐라도 해야 끝나는 게 아니라, 이미 끝내 주셨구나.’",
        "그날 하린은 친구에게 짧은 메시지를 보냈습니다. ‘요즘 잘 지내? 크리스마스 잘 보내!’ 다시 친했던 때로 돌아가지 않더라도, 하린은 오늘 하나님 앞에서 새로 시작하기로 했습니다. 미련은 문 밖에서 노크했지만, 하린은 열어 주지 않았습니다. 문 안에는 이미 단번에 끝난 평화가 있었습니다."
      ],
      "echo": "“죄에 대하여는 단번에 끝, 하나님께 대하여는 오늘 다시” — 로마서 6:10을 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 연말이 되면 자꾸 돌아오는 지난 실수나 미련을 하나 적어 보세요. (예: 단톡방에서 상처 준 말, 시험 망친 일, 부모님께 짜증 낸 일)",
        "② 그 일 앞에서 ‘그때 내가 왜 그랬을까’ 하고 자신을 탓했던 문장을 적어 보고, 그 옆에 ‘죄에 대하여 단번에 죽으심이요’를 적어 봅니다.",
        "③ 오늘 말씀을 이렇게 다시 써 보세요. ‘예수님의 죽으심은 죄에 대하여 단번에 끝났고, 그의 살으심은 하나님께 대하여 살으심이다. 나는 더 이상 그 재판을 다시 열지 않는다.’",
        "④ 오늘 하나님과 새로 시작할 한 가지를 적어 보세요. (예: 마음에 걸린 친구에게 짧게 안부 보내기, 오늘 감사한 일 세 가지 적기, 올해 실수한 일은 접어 두고 내일 한 가지 작은 계획 세우기)"
      ],
      "mission": "연말에 지난 실수가 떠오를 때, 그 화면을 한 번 더 열어 보지 말고 이렇게 말해 보세요. “그건 단번에 끝났어요. 나는 오늘 하나님을 향해 살아요.” 그리고 오늘 한 가지, 하나님께 대하여 사는 작은 선택(감사 한 줄 적기, 한 사람에게 따뜻하게 말하기, 성경 한 절 읽기)을 해 보세요."
    },
    "prayer": "주 예수님, 연말이 되면 지난 실수와 미련이 자꾸 돌아와 마음이 무거워집니다. 그러나 주님의 죽으심은 죄에 대하여 단번에 끝난 일이고, 주님은 하나님께 대하여 다시 살아 계십니다. 이미 끝난 재판을 다시 열지 않게 하시고, 오늘 하나님을 향해 한 걸음 내딛는 새 사람으로 살게 하소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘단번에’라는 말을 꼭 붙잡아 주세요. 예수님의 죽으심은 ‘여러 번’이 아니라 ‘한 번’으로 충분했습니다. 학생들이 ‘죄송합니다, 다시는 안 그러겠습니다’로 은혜를 다시 얻으려 하지 않도록, 이미 끝난 일 위에서 새로 시작하는 것임을 분명히 말해 주세요.",
      "자책과 회개를 구별해 주세요. 자책은 ‘나는 안 돼’ 하고 끝나지만, 회개는 ‘죄에 대하여 죽으신 예수님께’ 방향을 돌립니다.",
      "연말·성탄 시즌에는 SNS 속 친구들의 ‘잘 보이는’ 한 해와 자신을 비교하며 마음이 작아지기 쉽습니다. 비교의 마음을 나무라지 말고 ‘나도 그런 마음이 든다’고 함께 나눠 주세요.",
      "지난 실수를 공개적으로 고백하도록 압박하지 마세요. 비밀스러운 실수는 하나님 앞에서만 내려놓게 하고, 필요하면 개인적으로 기도해 주세요.",
      "‘미련 쪽 찢기’는 상징 활동입니다. 찢는 것에 부담이 있는 학생은 접어서 상자에 넣기로 대신하게 하세요.",
      "선생이 먼저 ‘나도 올해 이런 실수를 자꾸 다시 떠올리며 나를 탔었다’는 솔직한 이야기를 나눠 주시면 학생들이 자기 이야기를 편하게 꺼냅니다.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 아이가 올해 실수를 반성하는 시간이 아니라, 단번에 끝난 은혜 안에서 새로 시작하는 시간’이라고 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "크리스마스, 공과를 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 오늘 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:10을 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “단번에 죽으심이요”와 “하나님께 대하여 살으심이니”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “올해 자꾸 떠오르는 실수나 미련이 있어? 새해가 가까워서 드는 걱정도 괜찮아.” 자녀가 말하면 조언하지 말고 “그랬구나, 마음이 어땠겠어” 하고 먼저 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “나도 올해 실수가 자꾸 떠올라 나를 탔는데, 로마서 6:10은 예수님의 죽으심이 죄에 대하여 단번에 끝났다고 해. 그런데 나는 지난 일을 계속 다시 꺼내서 혼자 재판을 열었더라”라고 자기 이야기로 나눕니다. 자녀에게는 “죄에 대하여는 단번에 끝, 하나님께 대하여는 오늘 다시”를 자기 말로 한 번 말해 보게 합니다.",
        "④ 이번 주 약속 (30초) — 크리스마스 저녁이나 연말 마지막 날, 온 가족이 ‘올해의 미련’ 한 가지를 종이에 적어 접어 두고, ‘예수님이 단번에 끝내신 일’을 함께 소리 내어 읽습니다. 일주일 뒤에는 채점하듯 묻지 말고 “요 며칠 마음이 좀 가벼워?”라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이의 올해 실수를 반성하게 하거나 성적·행동을 다그치는 시간이 아닙니다. 부모가 먼저 “나도 올해 지난 일이 자꾸 떠올라서 마음이 그래”라고 솔직히 말해 주면 아이가 자기 미련을 편하게 꺼냅니다. 아이가 ‘내년에 또 실수하면 어쩌지’ 하고 물어도 ‘이번엔 잘해야지’ 하고 다그치거나 ‘걱정 마’ 하고 덮기보다 “그런 마음이 드는 게 당연해. 그래도 예수님은 죄에 대하여 단번에 끝내 주셨어” 하고 곁에 있어 주세요. 그리고 아이가 이미 새로 시작한 사람이라는 사실을 반복해서 말해 주셔도 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」와 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 이어, 12월 25일 크리스마스에 중고등부 눈높이로 로마서 6:10을 풀었습니다. ‘그의 죽으심은 죄에 대하여 단번에 죽으심이요 그의 살으심은 하나님께 대하여 살으심이니’(로마서 6:10)라는 한 문장을, 연말의 후회와 새해의 두려움 앞에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "Finished once for all — when old regrets keep knocking",
    "subtitle": "At the end of the year, when old mistakes keep coming back at night, holding the line: he died to sin once, and lives to God (Romans 6:10)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "For the death that he died, he died to sin one time; but the life that he lives, he lives to God.",
    "verseRef": "Romans 6:10 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · Christmas Day, when old mistakes knock again",
      "questions": [
        "At the end of the year, do old mistakes and regrets often come back to you? What is the scene from this year that keeps returning?",
        "Do you ever feel heavy re-running a moment you cannot change — ‘why did I do that?’ — as if you were sitting the exam again?",
        "When do you find yourself comparing with a friend’s social media or report card and thinking, ‘I have not done anything this year’?",
        "The new year is only days away — do you worry you will make the same mistake again? What would that worry be, said out loud?"
      ],
      "activity": "Fold a small sheet of paper in half. On one side write ‘the old regret that keeps coming back’; on the other write ‘what Jesus finished once for all’. Tear the sheet along the fold. Put the ‘regret’ half in the bin and keep the ‘finished’ half in a pocket or pencil case for the day. Then read today’s verse slowly once: ‘For the death that he died, he died to sin one time; but the life that he lives, he lives to God.’"
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Yesterday’s verse 9 said, ‘knowing that Christ, being raised from the dead, dies no more. Death no longer has dominion over him!’ Today’s verse 10 sums up in one line what his death and his life each were: ‘For the death that he died, he died to sin one time; but the life that he lives, he lives to God.’",
        "The sentence has two halves. The first is ‘to sin — once for all’; the second is ‘to God — lives’. When Jesus dealt with sin on the cross, once was enough. It does not need repeating, and we do not add anything to finish it. The word ‘one time’ closes that door.",
        "Yet we keep opening the door again. At year-end old mistakes replay like a film, and self-blame follows: ‘why did I do that?’, ‘I have not grown at all this year.’ Watching friends’ social media makes it feel as though only I am standing still, and as the new year comes close the fear rises: ‘what if I fall in the same place again?’",
        "Verse 10 turns us around in front of that regret. ‘To sin’ is already finished, once for all; now our eyes move to ‘the life he lives to God’. As his life is alive towards God, so we who are joined to him in baptism have become people alive towards God (Romans 6:11).",
        "Self-blame is not repentance. Repentance brings the sin to God, says ‘thank you that you finished it once for all’, and turns around. Self-blame reopens by ourselves a trial that is already over. Today’s verse lets us stand on the verdict already given — dead to sin — instead of opening the court again.",
        "Today is not a day to mark this year again. It is a day to live fresh towards God on the grace finished once for all. Rather than worrying about tomorrow’s me, take one small step towards God today."
      ]
    },
    "story": {
      "heading": "The heart of it · the message she could not delete",
      "paragraphs": [
        "On Christmas morning, Harin in Year 11 was sitting on the sofa scrolling her phone. The family had come back from the Christmas service and were sharing hot drinks, but her eyes kept going back to a screen from November: the group chat where she had sent a message that hurt a friend. She had said sorry, and they had made up, but the friend seemed a little further away since then, and her heart stayed heavy.",
        "‘Why did I do that then? I have not managed anything this year. My friends post golf and holidays on their stories, and I…’ She opened the screenshot of the old chat again. It was already over, yet the courtroom in her heart sat again every night.",
        "Then her eyes fell on a verse marked in the Bible her mother had left open on the dining table: ‘For the death that he died, he died to sin one time; but the life that he lives, he lives to God’ (Romans 6:10). Her hand stopped at the words ‘one time’. ‘Does that mean it is finished once? Then why do I keep opening that door?’",
        "Harin took out a notebook and drew two boxes. On the left she wrote ‘the regret that keeps coming back’; on the right, ‘what Jesus finished once for all’. Writing the left box made her heart heavy, but as she wrote ‘he died to sin one time’ on the right, strangely she could breathe a little. ‘It does not end when I do something more. He has already finished it.’",
        "That day Harin sent her friend a short message: ‘How are you doing these days? Merry Christmas!’ It might not return to how things were, but today she chose to start fresh before God. Regret knocked at the door, but she did not open it. Inside the door was a peace that had already been finished once for all."
      ],
      "echo": "“Once for all to sin, today and every day to God” — Romans 6:10 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one old mistake or regret that keeps coming back at the end of the year, (for example: a word that hurt someone in a group chat, an exam I failed, snapping at my parents).",
        "2. Write the sentence you said to yourself in blame — ‘why did I do that?’ — and beside it write ‘he died to sin one time’.",
        "3. Write today’s verse again like this: ‘His death for sin was finished once for all, and his life is lived to God. I do not open that trial again.’",
        "4. Write one thing you will start afresh with God today, (for example: send a friend a short hello, write three things to thank God for today, fold away a mistake from this year and make one small plan for tomorrow)."
      ],
      "mission": "When old mistakes come back this year-end, do not open the screen again; say quietly: ‘That was finished once for all. Today I live towards God.’ Then make one small choice towards God today — write one line of thanks, say one warm word to someone, read one verse."
    },
    "prayer": "Lord Jesus, at the end of the year old mistakes and regrets keep returning and my heart is heavy. But your death for sin was finished once for all, and you are alive to God. Keep me from opening a trial that is over, and let me live today as a new person taking one step towards God. In Jesus’ name, amen.",
    "tips": [
      "Hold on to the words ‘one time’. The death of Jesus was enough once, not many times. Make it clear that they do not earn grace again by saying ‘sorry, I will never do it again’; they start afresh on what is already finished.",
      "Tell self-blame apart from repentance. Self-blame ends in ‘I am no good’; repentance turns towards the Jesus who died to sin.",
      "At Christmas and year-end, comparing with friends’ ‘good-looking’ year on social media makes the heart small. Do not scold the comparison; share that you feel it too.",
      "Do not press anyone to confess a private mistake aloud. Secret things are laid down before God alone; pray with them privately if needed.",
      "Tearing the ‘regret’ half is a symbolic act. A student who is not comfortable tearing can fold it and put it in a box instead.",
      "Go first as a teacher: ‘I too kept replaying a mistake this year and blaming myself.’ Sharing that honestly makes it easier for students to bring out their own story.",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a time for your child to be sorry about this year’s mistakes, but a time to start fresh inside grace finished once for all.’"
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "A Christmas corner to finish Sunday’s lesson at home on one page. Print it, put it on the fridge, and take three minutes today.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:10 aloud. If it is hard, the parent reads and the young person repeats only ‘died to sin one time’ and ‘lives to God’.",
        "2) One question (1 minute) — parent: ‘Is there a mistake or regret that keeps coming back this year? Any worry now the new year is close is fine too.’ When they answer, do not advise; receive the feeling first — ‘that must have been hard.’",
        "3) Notice together (1 minute) — the parent goes first: ‘I kept replaying a mistake this year and blaming myself, but Romans 6:10 says his death for sin was finished once for all. I had been opening a trial all by myself.’ Share your own story. Then let your child say in their own words: ‘Once for all to sin, today to God.’",
        "4) This week’s promise (30 seconds) — on Christmas evening or the last day of the year, each person writes one regret from the year on a slip of paper and folds it away, and the family reads together what Jesus finished once for all. A week later, do not ask for a result; ask only, ‘Has your heart felt a little lighter these last few days?’"
      ],
      "note": "For parents — this is not a time to make your child feel sorry about this year or push them about marks and behaviour. If you say first ‘I feel as if a mistake from this year keeps coming back too’, they will feel free to open up. If they ask ‘what if I make the same mistake again next year?’, do not push with ‘you must do better this time’ or cover it with ‘don’t worry’. Stay beside them: ‘It makes sense to feel that. Still, Jesus finished it once for all for sin.’ And you can say again and again that your child has already started fresh."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the thread of the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin ‘Those Baptized into Christ’ (20 December 2026), and unpacks Romans 6:10 for the youth class on Christmas Day, 25 December 2026. It reads the single sentence ‘For the death that he died, he died to sin one time; but the life that he lives, he lives to God’ (Romans 6:10) again in front of year-end regret and the fear of a new year. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
},
{
  "id": "seed-romans-6-12",
  "seed": true,
  "age": "youth",
  "emoji": "🚗",
  "minutes": 35,
  "passage": "Romans 6:12",
  "passageKo": "로마서 6:12",
  "source": "주일설교 「죄에 대하여 죽다」(2026-12-13) · 주보 「침례로 그리스도에게 합한 자들」(2026-12-20)",
  "ko": {
    "title": "주말마다 무너지는 나 — 죄에게 내 몸의 운전대를 넘기지 않아요",
    "subtitle": "주말 아침, 침대와 휴대폰에 끌려가는 내 몸 — ‘죄로 너희 죽을 몸에 왕노릇하지 못하게 하여’라는 한 문장을 붙들다 (로마서 6:12)",
    "audience": "중고등부 14~19세 · 35분",
    "verse": "그러므로 너희는 죄로 너희 죽을 몸에 왕노릇하지 못하게 하여 몸의 사욕을 순종치 말고",
    "verseRef": "로마서 6:12 (개역한글)",
    "intro": {
      "heading": "도입 · 주말 아침, 내 몸이 먼저 움직일 때",
      "questions": [
        "주말 아침에 눈을 뜨자마자 손이 먼저 가는 것은 무엇인가요? 휴대폰, 이불 속, 다시 눕기… 솔직히 말해 보면요?",
        "평일에는 잘하다가 주말이면 무너지는 나만의 패턴이 있나요? (늦잠, 할 일 미루기, 밤새 게임·숏폼)",
        "‘나중에 하지 뭐’ 하면서 미루다가 밤이 되어 버린 경험이 있나요? 그때 마음은 어땠어요?",
        "그렇게 하루를 보내고 나면 ‘나는 왜 이럴까’ 하고 나를 탓하게 되는데, 그 자책은 도움이 되나요?"
      ],
      "activity": "작은 종이를 가운데서 접어 운전대 모양으로 오려 봅니다. 왼쪽에는 ‘오늘 내 몸을 끌고 가려는 것’(예: 이불, 휴대폰, 숏폼, 미루기)을 한 가지 적고, 오른쪽에는 ‘예수님께 드릴 운전대’라고 씁니다. 그리고 오늘 말씀 ‘그러므로 너희는 죄로 너희 죽을 몸에 왕노릇하지 못하게 하여 몸의 사욕을 순종치 말고’를 천천히 한 번 읽어 봅니다. 오늘 하루 그 종이를 책상 위에 올려 둡니다."
    },
    "word": {
      "heading": "오늘의 말씀",
      "explain": [
        "로마서 6장은 ‘죄에 대하여 죽고 하나님께 대하여 사는 삶’을 이어서 말합니다. 어제의 10절과 11절은 예수님이 죄에 대하여 단번에 죽으시고 하나님께 대하여 살아 계시듯, 우리도 죄에 대하여는 죽은 자요 하나님께 대하여는 살아 있는 자로 여기라고 했습니다. 그리고 오늘의 12절은 그 사실을 오늘의 몸으로 이어 줍니다. ‘그러므로 너희는 죄로 너희 죽을 몸에 왕노릇하지 못하게 하여 몸의 사욕을 순종치 말고.’",
        "‘왕노릇’이라는 말이 핵심입니다. 여기서 죄는 내 안에 없앨 수 없는 부분이 아니라, 왕 자리에 앉으려 하는 세력이에요. 왕이 되면 내 몸이 그 말을 듣습니다. 손이 먼저 휴대폰으로 가고, 눈이 다시 화면을 붙잡고, ‘이따 하지’ 하는 목소리에 다리가 침대를 떠나지 않지요. 순종은 거창한 것만이 아니라, 몸이 그 목소리를 따라 움직이는 것입니다.",
        "그런데 바울은 ‘너희가 죄를 없애라’가 아니라 ‘죄로 왕노릇하지 못하게 하여’라고 합니다. 이 말은 죄가 자주 문을 두드린다고 해서, 그 문을 열어 왕좌에 앉히면 안 된다는 뜻이에요. 주말 아침에 이불 속에만 있으라는 생각이 밀려오는 건 이상한 일이 아닙니다. 그러나 그 생각이 내 하루의 왕이 되게 할지는 내가 정할 수 있습니다.",
        "주말에 무너지기 쉬운 것은 우리 몸이 가장 약한 자리이기 때문입니다. 피곤이 밀려오고, 시간표가 사라지고, 아무도 보는 사람이 없어요. 그때 죄는 ‘쉬어도 돼, 조금만 더’라는 다정한 목소리로 다가옵니다. 우리는 그 목소리를 ‘그냥 쉬는 것’과 ‘몸의 사욕에 끌려가는 것’으로 구별해야 합니다. 쉼은 하나님도 주신 것이지만, 그 쉼이 나를 먹고 하루를 통째로 삼키면 그것은 더 이상 쉼이 아니지요.",
        "그러면 어떻게 ‘왕노릇하지 못하게’ 할 수 있을까요? 12절은 ‘몸의 사욕을 순종치 말고’라고 말합니다. 정답은 작고 구체적인 몸의 선택입니다. 침대에서 먼저 발을 내려놓기, 휴대폰을 손 닿지 않는 곳에 두기, 물 한 잔 마시고 씻기, 할 일 하나만 5분 시작하기. 이런 작은 순종이 죄의 왕좌를 조금씩 흔듭니다.",
        "그리고 실패한 날에도 다시 재판을 열지 마세요. 어제 로마서 6:10이 ‘죄에 대하여 단번에 죽으심’이라고 했듯, 우리가 주님께 가면 다시 일어설 문은 이미 열려 있습니다. 주말이 무너져도 월요일 아침에 다시 주님께 운전대를 드리면 됩니다. 자책은 운전대를 죄에게 다시 넘기는 일이지만, 회개는 운전대를 주님께 돌려드리는 일입니다."
      ]
    },
    "story": {
      "heading": "핵심 이야기 · 주말 아침의 운전대",
      "paragraphs": [
        "토요일 아침 11시. 중학교 2학년 도윤이는 눈을 떴지만 이불에서 나오지 않았습니다. 스마트폰을 집어 들고 숏폼을 하나 넘겼습니다. 하나만 보려고 했는데, 다음 것, 다음 것, 창밖은 어느새 점심 볕이었습니다. ‘오늘은 숙제도 있고, 방도 정리해야 하는데…’ 알면서도 손이 멈추지 않았습니다.",
        "‘월요일부터 하면 되지 뭐.’ 도윤이는 그렇게 말하며 간식을 집어 들었습니다. 그러다 문득 지난주 수요일 예배 때 들은 말씀이 떠올랐습니다. ‘죄로 너희 죽을 몸에 왕노릇하지 못하게 하여.’ ‘왕노릇? 내 몸에 왕이 있어? 그럼 지금 내 휴대폰이 왕인가?’",
        "도윤이는 책상을 내려다보았습니다. 이불 위의 휴대폰이 꼭 작은 왕관처럼 보였습니다. ‘내가 이걸 내려놓는 게 쉬운 일이 아니구나.’ 도윤이는 알람 시계를 꺼내 휴대폰을 대신 거실 식탁에 내려놓았습니다. 그리고 침대에서 발을 내려놓았습니다. ‘하나님, 오늘 이 몸, 제가 제 손으로 안 끌고 갈게요. 주님이 운전대 잡아 주세요.’",
        "도윤이는 세수하고 물 한 잔을 마셨습니다. 그리고 숙제 중 가장 싫은 것 하나만 5분 타이머를 맞추고 시작했습니다. 5분이 지나자 손이 조금 풀렸습니다. 그날 도윤이는 숙제를 다 끝내지는 못했지만, 점심 전에 책상을 정리하고 오후에는 가족과 산책을 했습니다. 하루가 완전히 달라지지는 않았지만, 운전대는 도윤이 손에 있었습니다.",
        "저녁에 도윤이는 일기를 한 줄 적었습니다. ‘오늘 내 몸이 죄에게 왕 자리를 내주지 않게 해 주셔서 감사합니다. 주말에도 하나님이 운전대를 잡고 계십니다.’ 주말마다 무너지는 나였지만, 이번 주말 도윤이는 예수님께 운전대를 드렸습니다."
      ],
      "echo": "“왕 자리는 하나뿐 — 오늘 그 자리에 누구를 앉히는가” — 로마서 6:12를 한 줄로"
    },
    "worksheet": {
      "heading": "활동지 · 미션",
      "items": [
        "① 주말 아침에 내 몸을 먼저 끌고 가는 것이 무엇인지 하나 적어 보세요. (예: 이불 속 늦잠, 손이 가는 휴대폰, 미루기, 밤새 숏폼·게임)",
        "② 그 유혹이 나에게 속삭이는 말을 적어 보고, 그 옆에 ‘죄로 너희 죽을 몸에 왕노릇하지 못하게 하여’를 적어 봅니다.",
        "③ 오늘 말씀을 이렇게 다시 써 보세요. ‘내 몸의 운전대는 예수님께 있다. 나는 몸의 사욕에 순종하지 않고, 오늘 작은 좋은 일 하나로 주님께 순종한다.’",
        "④ 오늘 내 몸으로 해 볼 작은 좋은 일을 하나 적어 보세요. (예: 아침에 물 한 잔 마시기, 휴대폰 거실에 두기, 숙제 5분 시작하기, 가족에게 먼저 인사하기)"
      ],
      "mission": "주말 아침, 손이 먼저 휴대폰으로 가려 할 때 잠깐 멈춰 이렇게 말해 보세요. “오늘 내 몸의 운전대는 예수님께 있어요.” 그리고 물 한 잔을 마시거나 세수하기, 이불 정리하기처럼 몸으로 할 수 있는 작은 순종 하나를 먼저 해 보세요. 무너진 날에는 스스로를 탓하지 말고, “주님, 다시 운전대 잡아 주세요” 하고 그 자리에서 다시 시작하세요."
    },
    "prayer": "주 예수님, 주말만 되면 무너지는 제 몸을 아시는 주님 앞에 섭니다. 이불과 휴대폰, 미루는 마음이 제 몸의 왕 자리에 앉으려 할 때, 죄로 왕노릇하지 못하게 하소서. 오늘 제 몸으로 작은 순종 하나를 해 보게 하시고, 넘어져도 다시 운전대를 주님께 드리는 제가 되게 하소서. 예수님 이름으로 기도합니다. 아멘.",
    "tips": [
      "‘왕노릇’이라는 단어를 학생들의 언어로 풀어 주세요. ‘왕이 되면 내 몸이 그 말을 듣는다. 그런데 그 왕 자리는 하나뿐이다’라고 말해 주시면 이해가 쉬워요.",
      "‘쉼’과 ‘사욕에 끌려감’을 구별해 주세요. 쉬는 것 자체를 죄라고 말하지 마시고, 그 쉼이 나를 삼켜 하루를 다 가져갈 때 이야기해 주세요. ‘너는 왜 이불에서 안 나오니’가 아니라 ‘오늘 이불이 네 몸의 왕이 되게 할래?’라고 물어 주시면 좋습니다.",
      "작은 순종을 강조해 주세요. 거창한 결심(주말 계획표, 새벽 기도)보다 ‘물 한 잔, 세수, 5분 시작’처럼 몸으로 할 수 있는 것이 먼저입니다. 학생들에게 오늘 꼭 한 가지 작은 순종을 정하게 해 주세요.",
      "자책과 회개를 구별해 주세요. 주말을 망치고 ‘나는 왜 이럴까’ 하며 자책하는 학생에게 ‘그 말은 운전대를 다시 죄에게 넘기는 말이야. 지금 주님께 다시 드려 보자’라고 다정하게 이끌어 주세요.",
      "휴대폰·숏폼·게임 이야기는 부끄러움이 아니라 공감으로 다뤄 주세요. 선생님도 ‘나도 주말에 숏폼을 30분씩 보다가 놀란 적이 있어’ 하고 솔직하게 나누면 학생들이 마음을 열어요.",
      "휴대폰을 내려놓는 게 학업이나 가족 기대 압박으로 느껴지지 않게 해 주세요. ‘공부 잘하려고’가 아니라 ‘내 몸의 운전대를 주님께 드리려고’라는 동기로 말해 주세요.",
      "아래 ‘가정용 1장 요약’을 인쇄해 가정에 보내 주세요. 부모님께는 ‘오늘 공과는 아이를 주말에 게으르다고 다그치는 시간이 아니라, 내 몸의 운전대를 예수님께 드리는 작은 선택을 연습하는 시간’이라고 설명해 주시면 좋습니다."
    ],
    "family": {
      "heading": "가정용 1장 요약 · 부모와 자녀가 함께하는 3분 나눔",
      "lead": "주말을 집에서 한 장으로 마무리하는 코너예요. 인쇄해서 냉장고에 붙여 두고, 오늘 3분만 함께 나눠 보세요.",
      "points": [
        "① 함께 읽기 (30초) — 로마서 6:12를 한 사람씩 소리 내어 읽습니다. 어려우면 부모가 읽고, 자녀는 “죄로 너희 죽을 몸에 왕노릇하지 못하게 하여”만 따라 읽습니다.",
        "② 한 가지 묻기 (1분) — 부모: “주말 아침에 네 몸을 먼저 끌고 가는 게 뭐야? 이불, 휴대폰, 아니면 미루기?” 자녀가 말하면 훈계하지 말고 “그래, 그건 나도 그래” 하고 먼저 받아 줍니다.",
        "③ 함께 확인하기 (1분) — 부모가 먼저 “나도 주말에 휴대폰하다가 하루를 다 보낸 적이 있어. 그런데 로마서 6:12는 내 몸에 죄가 왕노릇하지 못하게 하라고 하더라. 왕 자리는 하나니까, 오늘 내가 그 자리에 누구를 앉힐지 정하는 거야”라고 자기 이야기로 나눕니다. 자녀에게는 “왕 자리는 하나뿐 — 오늘 그 자리에 누구를 앉힐래?”라고 물어 보게 합니다.",
        "④ 이번 주 약속 (30초) — 온 가족이 이번 주 작은 좋은 일 하나를 정해 종이에 적어 냉장고에 붙입니다. (예: 아침에 물 한 잔 마시기, 식사 전에 감사 한 줄 말하기, 주말에 휴대폰 거실에 두기) 잘했는지 채점하지 말고, 일주일 뒤 “이번 주에 그거 해 봤어? 어땠어?”라고만 물어봅니다."
      ],
      "note": "부모님께 — 이 나눔은 아이를 주말에 게을렀다고 탓하거나 계획표를 더 촘촘하게 짜게 하려는 시간이 아닙니다. 부모가 먼저 “나도 주말에 이불 속에서 휴대폰 보다가 하루를 보낸 적이 있어”라고 솔직히 말해 주면 아이가 자기 이야기를 편하게 꺼냅니다. 아이가 ‘월요일부터 하면 되지’라고 말해도 ‘이번엔 꼭 지켜야지’ 하고 다그치기보다 “그런 마음이 드는 게 당연해. 그런데 오늘 이 몸의 운전대를 누구에게 줄래?” 하고 곁에 있어 주세요. 아이가 작은 좋은 일 하나를 해 냈을 때는 결과보다 “그걸 해냈구나, 기특하다” 하고 그 순종을 알아봐 주시면 좋습니다."
    },
    "root": {
      "heading": "이 공과의 말씀 뿌리",
      "body": "2026년 12월 13일 주일설교 「죄에 대하여 죽다」와 12월 20일 주보 「침례로 그리스도에게 합한 자들」이 짚는 흐름을 이어, 12월 26일 중고등부 눈높이로 로마서 6:12를 풀었습니다. ‘그러므로 너희는 죄로 너희 죽을 몸에 왕노릇하지 못하게 하여 몸의 사욕을 순종치 말고’(로마서 6:12)라는 한 문장을, 주말마다 무너지는 청소년의 현실 앞에서 다시 읽고자 했습니다. 본문은 개역한글(1961, 퍼블릭 도메인)과 World English Bible(British Edition)이라 저작권 걱정 없이 인쇄·수정할 수 있습니다."
    }
  },
  "en": {
    "title": "When weekends undo your routine — don’t hand sin the steering wheel",
    "subtitle": "Saturday morning, when bed and phone pull your body along — holding the line ‘don’t let sin reign in your mortal body’ (Romans 6:12)",
    "audience": "Youth 14–19 · 35 minutes",
    "verse": "Therefore don’t let sin reign in your mortal body, that you should obey it in its lusts.",
    "verseRef": "Romans 6:12 (World English Bible, British Edition)",
    "intro": {
      "heading": "Opening · Saturday morning, when your body moves first",
      "questions": [
        "On a Saturday morning, when you open your eyes, what does your hand reach for first? Your phone, more duvet, lying back down — honestly?",
        "Is there a pattern in how you fall apart at the weekend when weekdays go well? (a lie-in, putting things off, gaming or short videos till late)",
        "Have you ever said ‘I’ll do it later’ and found the day has gone by nightfall? How did that feel?",
        "After a day like that, do you start blaming yourself — ‘why am I like this’? Does the blame actually help?"
      ],
      "activity": "Fold a small sheet of paper and cut out a steering-wheel shape. On the left write one thing pulling your body today (e.g. the duvet, the phone, short videos, putting things off); on the right write ‘the wheel I hand to Jesus’. Then read today’s verse slowly once: ‘Therefore don’t let sin reign in your mortal body, that you should obey it in its lusts.’ Prop the paper on your desk for the rest of the day."
    },
    "word": {
      "heading": "Today’s passage",
      "explain": [
        "Romans 6 goes on speaking about a life dead to sin and alive to God. Yesterday’s verses 10 and 11 said that as Christ died to sin once for all and lives to God, so we are to count ourselves dead to sin and alive to God. Today’s verse 12 brings that truth down to today’s body: ‘Therefore don’t let sin reign in your mortal body, that you should obey it in its lusts.’",
        "The key word is ‘reign’. Sin here is not a piece of you to be cut out; it is a power trying to take the throne. When it reigns, your body listens to it. Your hand reaches for the phone first, your eyes latch on to the screen again, and at the voice that says ‘later’ your legs will not leave the bed. Obedience is often not some huge act; it is the body moving when that voice calls.",
        "Yet Paul does not say ‘get rid of sin’; he says ‘don’t let sin reign’. Sin may knock at the door many times — that is not strange. What matters is that you do not open the door and seat it on the throne. On a Saturday morning the thought ‘stay under the duvet’ may wash over you; whether that thought becomes the king of your day is something you can decide.",
        "Weekends are fragile because the body is at its weakest point. Tiredness catches up, the timetable disappears, and nobody is watching. Then sin comes with a kind voice: ‘You deserve a rest — a little longer.’ We have to tell ‘just resting’ apart from ‘being dragged by the lusts of the body’. Rest is a gift of God too, but when rest eats you and swallows the whole day, it is no longer rest.",
        "So how do we stop sin reigning? Verse 12 says, ‘don’t obey it in its lusts.’ The answer is small, concrete choices of the body: put your feet on the floor first, leave the phone out of reach, drink a glass of water and wash, start the one task for five minutes. Such small obedience loosens the throne little by little.",
        "And on the day you fall, do not open the trial again. As yesterday’s Romans 6:10 said, ‘he died to sin one time’ — the door to stand up again is already open when you come to the Lord. If the weekend falls apart, hand the wheel back to Jesus on Monday morning. Self-blame hands the wheel to sin again; repentance gives the wheel back to the Lord."
      ]
    },
    "story": {
      "heading": "The heart of it · the wheel on a Saturday morning",
      "paragraphs": [
        "Saturday, 11 a.m. Doyun in Year 9 had woken up but had not left the duvet. He picked up his phone and swiped one short video. He had meant to watch just one, then the next, then the next — daylight through the window said lunch already. ‘I have homework and I should tidy my room…’ He knew, yet his hand did not stop.",
        "‘I’ll start on Monday.’ Doyun said it and picked up a snack. Then a line from last Wednesday’s service came back to him: ‘Don’t let sin reign in your mortal body.’ ‘Reign? Is there a king over my body? Then is my phone the king right now?’",
        "Doyun looked down at the desk. The phone on the duvet looked like a small crown. ‘This is not an easy thing to put down.’ He took out his alarm clock, put the phone away on the living-room table instead, and put his feet down off the bed. ‘God, I won’t drag this body along by my own hand today. Please take the wheel.’",
        "Doyun washed his face and drank a glass of water. Then he set a five-minute timer and started the one piece of homework he liked least. After five minutes his hand had loosened up a little. That day he did not finish all the homework, but he tidied his desk before lunch and took a walk with his family in the afternoon. The day had not changed completely — but the wheel was in Doyun’s hands.",
        "In the evening Doyun wrote one line in his journal: ‘Thank you for not letting my body give the king’s seat to sin today. Even on a weekend you are holding the wheel.’ He was someone who fell apart every weekend, but this weekend Doyun handed the wheel to Jesus."
      ],
      "echo": "“There is only one throne — who sits in it today?” — Romans 6:12 in one line"
    },
    "worksheet": {
      "heading": "Worksheet and mission",
      "items": [
        "1. Write one thing that pulls your body along first on a Saturday morning, (for example: a lie-in under the duvet, the phone your hand keeps reaching for, putting things off, short videos or games late at night).",
        "2. Write what that temptation whispers to you, and beside it write ‘don’t let sin reign in your mortal body’.",
        "3. Write today’s verse again like this: ‘The wheel of my body belongs to Jesus. I will not obey the lusts of my body; today I obey the Lord with one small good thing.’",
        "4. Write one small good thing you will do with your body today, (for example: drink a glass of water in the morning, leave your phone on the living-room table, start homework for five minutes, say hello to your family first)."
      ],
      "mission": "On a Saturday morning, when your hand heads for the phone, pause and say quietly: ‘The wheel of my body belongs to Jesus today.’ Then do one small obedience your body can do — drink a glass of water, wash your face, tidy the duvet. On a day you fall apart, do not blame yourself; say ‘Lord, take the wheel again’ and begin from there."
    },
    "prayer": "Lord Jesus, you know this body that falls apart at the weekend. When the duvet and the phone and the habit of putting things off try to take the king’s seat of my body, don’t let sin reign over me. Let me do one small obedience with my body today, and when I fall, let me hand the wheel back to you again. In Jesus’ name, amen.",
    "tips": [
      "Unpack ‘reign’ in the students’ own language: ‘When something is king, your body listens to it. And there is only one throne.’ That lands more easily.",
      "Distinguish rest from being dragged by the lusts. Do not call resting in itself sin; talk about the time your rest begins to swallow the day. Rather than ‘why won’t you get out of bed’, ask ‘will you let the duvet be the king of your body today?’",
      "Stress small obedience. A small thing the body can do — a glass of water, washing your face, starting for five minutes — comes before a grand resolution (a weekend timetable, dawn prayer). Let every student choose one small obedience today.",
      "Tell self-blame apart from repentance. To a student who has wrecked a weekend and says ‘why am I like this’, say gently: ‘That sentence hands the wheel back to sin. Let’s hand it to the Lord again now.’",
      "Talk about phones, short videos and games with sympathy, not shame. Sharing honestly — ‘I too have lost half an hour to short videos on a weekend’ — opens students up.",
      "Make sure putting the phone down does not feel like exam pressure or family expectation. Frame the motive as ‘I hand the wheel of my body to the Lord’, not ‘I want better marks’.",
      "Print the ‘One-page family summary’ below and send it home. Tell parents: ‘Today’s lesson is not a time to scold your child for being lazy at the weekend, but to practise a small choice that hands the wheel of the body to Jesus.’"
    ],
    "family": {
      "heading": "One-page family summary · three minutes together",
      "lead": "A corner to finish the weekend at home on one page. Print it, put it on the fridge, and take three minutes together today.",
      "points": [
        "1) Read together (30 seconds) — take turns reading Romans 6:12 aloud. If it is hard, the parent reads and the young person repeats only ‘don’t let sin reign in your mortal body’.",
        "2) One question (1 minute) — parent: ‘On a Saturday morning, what pulls your body along first — the duvet, your phone, or putting things off?’ When they answer, do not lecture; receive it first — ‘me too.’",
        "3) Notice together (1 minute) — the parent goes first: ‘I lost a whole day to my phone on a weekend once. But Romans 6:12 says not to let sin reign in my body. There is only one throne — today I get to choose who sits in it.’ Share your own story. Then let your child answer: ‘There is only one throne — who will you put in it today?’",
        "4) This week’s promise (30 seconds) — as a family, choose one small good thing for this week and write it on a slip for the fridge (for example: drink a glass of water in the morning, say one line of thanks before a meal, leave phones on the living-room table at the weekend). Do not mark it; a week later ask only, ‘Did you give that a go this week? How was it?’"
      ],
      "note": "For parents — this is not a time to scold your child for being lazy at the weekend or to make their timetable tighter. If you say first ‘I lost a day in bed with my phone once too’, they will feel free to open up. If they say ‘I’ll start on Monday’, do not push with ‘you’d better keep it this time’; stay beside them: ‘It makes sense to feel that. But whose hands will you put the wheel of your body into today?’ When they manage one small good thing, notice the obedience — ‘you did that, well done’ — rather than the result."
    },
    "root": {
      "heading": "Where this lesson comes from",
      "body": "This lesson follows the thread of the Sunday message ‘Died to Sin’ (13 December 2026) and the bulletin ‘Those Baptized into Christ’ (20 December 2026), and unpacks Romans 6:12 for the youth class on Saturday, 26 December 2026. It reads the single sentence ‘Therefore don’t let sin reign in your mortal body, that you should obey it in its lusts’ (Romans 6:12) again in front of the reality of young people who fall apart every weekend. The text is 개역한글 (Korean, 1961, public domain) and the World English Bible, British Edition, so any church may print and adapt it freely."
    }
  }
}
];
