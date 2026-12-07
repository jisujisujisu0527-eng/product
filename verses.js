/* dailybible.uk — daily verse data (step 1)
   Scripture quotations are from the World English Bible, British Edition (public domain),
   a revision of the American Standard Version. Slight typographic normalisation only
   (quotation marks at the start and end of a verse, verse-initial connectives).
   To add a verse, append an object to window.DAILY_VERSES; the daily rotation picks it up.
   Fields: ref, refKo, text (English), reflection / reflectionKo (one applied line),
   prayer / prayerKo (one-line prayer), moods (which moods this verse suits). */
window.VERSE_SOURCE = "World English Bible, British Edition (public domain)";
window.DAILY_VERSES = [
  {
    "ref": "Psalm 23:1",
    "refKo": "시편 23:1",
    "text": "The LORD is my shepherd; I shall lack nothing.",
    "reflection": "Whatever today asks of you, you are not walking it alone — the shepherd goes ahead.",
    "reflectionKo": "오늘 하루를 혼자 이끌고 가지 않아도 괜찮아요. 목자이신 주님이 앞서 걸으십니다.",
    "prayer": "Lord, be my shepherd today, and teach me to follow where you lead. Amen.",
    "prayerKo": "주님, 오늘도 저의 목자가 되어 주시고, 주님이 인도하시는 길을 따라가게 하소서. 아멘.",
    "moods": [
      "anxious",
      "grateful"
    ]
  },
  {
    "ref": "John 3:16",
    "refKo": "요한복음 3:16",
    "text": "For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.",
    "reflection": "Love came first — before you had anything to bring.",
    "reflectionKo": "사랑은 먼저 왔어요. 내가 뭔가 내어놓기 전에 이미.",
    "prayer": "Father, thank you for a love I did not earn. Help me live as someone who is loved. Amen.",
    "prayerKo": "하나님 아버지, 제가 받을 자격도 없는 사랑을 주셔서 감사합니다. 사랑받는 사람답게 오늘을 살게 하소서. 아멘.",
    "moods": [
      "grateful",
      "joyful"
    ]
  },
  {
    "ref": "Psalm 46:1",
    "refKo": "시편 46:1",
    "text": "God is our refuge and strength, a very present help in trouble.",
    "reflection": "Trouble is real, and so is the refuge. Both can be true on the same day.",
    "reflectionKo": "힘든 일은 실제고, 피난처도 실제예요. 같은 날 둘 다 사실일 수 있습니다.",
    "prayer": "God, be the shelter I run to when the day gets loud. Amen.",
    "prayerKo": "하나님, 하루가 시끄러울 때 제가 달려갈 피난처가 되어 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Isaiah 41:10",
    "refKo": "이사야 41:10",
    "text": "Don’t be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.",
    "reflection": "Fear is answered here not with an explanation but with a presence.",
    "reflectionKo": "두려움에 대한 답은 설명이 아니라 함께 계심이에요.",
    "prayer": "God, hold me with your right hand when I am afraid. Amen.",
    "prayerKo": "하나님, 두려울 때 오른손으로 붙드시는 주님을 신뢰하게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Matthew 11:28",
    "refKo": "마태복음 11:28",
    "text": "Come to me, all you who labour and are heavily burdened, and I will give you rest.",
    "reflection": "The invitation is not to try harder but to come nearer.",
    "reflectionKo": "이 초대는 더 애쓰라는 것이 아니라 더 가까이 오라는 것이에요.",
    "prayer": "Jesus, I bring my tired heart and rest here with you. Amen.",
    "prayerKo": "예수님, 지친 마음을 주님 앞에 내려놓고 여기서 쉬게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 119:105",
    "refKo": "시편 119:105",
    "text": "Your word is a lamp to my feet, and a light for my path.",
    "reflection": "The lamp shows the next step, not the whole road. That is enough for today.",
    "reflectionKo": "등불은 전체 길이 아니라 다음 걸음을 비춥니다. 오늘은 그것으로 충분해요.",
    "prayer": "Lord, light my next step and make me willing to take it. Amen.",
    "prayerKo": "주님, 제 다음 걸음을 비추시고 기꺼이 걷게 하소서. 아멘.",
    "moods": [
      "anxious",
      "grateful"
    ]
  },
  {
    "ref": "Proverbs 3:5-6",
    "refKo": "잠언 3:5-6",
    "text": "Trust in the LORD with all your heart, and don’t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight.",
    "reflection": "Trust grows when we stop demanding the whole map before the first step.",
    "reflectionKo": "첫걸음을 떼기 전에 지도를 다 요구하지 않을 때 신뢰가 자라요.",
    "prayer": "Lord, straighten the path as I walk it with you. Amen.",
    "prayerKo": "주님, 주님과 함께 걷는 길을 곧게 하여 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Philippians 4:6-7",
    "refKo": "빌립보서 4:6-7",
    "text": "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.",
    "reflection": "Peace comes as a guard, not as an answer to every question.",
    "reflectionKo": "평안은 모든 질문에 대한 답이 아니라 마음을 지키는 파수꾼으로 옵니다.",
    "prayer": "God, guard my heart and my mind with your peace today. Amen.",
    "prayerKo": "하나님, 오늘 주님의 평안으로 제 마음과 생각을 지켜 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "1 Peter 5:7",
    "refKo": "베드로전서 5:7",
    "text": "Cast all your worries on him, because he cares for you.",
    "reflection": "You can hand it over because someone is already holding you.",
    "reflectionKo": "내려놓을 수 있는 이유는 이미 누군가 나를 붙들고 계시기 때문이에요.",
    "prayer": "Lord, take my worries; they are too heavy for me. Amen.",
    "prayerKo": "주님, 제 걱정을 받아 주세요. 저에게는 너무 무거워요. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 34:18",
    "refKo": "시편 34:18",
    "text": "The LORD is near to those who have a broken heart, and saves those who have a crushed spirit.",
    "reflection": "He is not put off by a broken heart; he moves closer to it.",
    "reflectionKo": "하나님은 깨진 마음을 꺼리지 않으시고 오히려 가까이 오십니다.",
    "prayer": "Lord, come near to my broken heart today. Amen.",
    "prayerKo": "주님, 오늘 제 깨어진 마음 가까이 와 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Jeremiah 29:11",
    "refKo": "예레미야 29:11",
    "text": "I know the thoughts that I think towards you, says the LORD, thoughts of peace and not of evil, to give you hope and a future.",
    "reflection": "God’s plans are not a trap; even a waiting season has a future inside it.",
    "reflectionKo": "하나님의 계획은 함정이 아니에요. 기다리는 시간 안에도 미래가 들어 있습니다.",
    "prayer": "Lord, I trust the future you are preparing, even when I cannot see it. Amen.",
    "prayerKo": "주님, 보이지 않아도 주님이 준비하시는 미래를 신뢰합니다. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Romans 8:28",
    "refKo": "로마서 8:28",
    "text": "We know that all things work together for good for those who love God, for those who are called according to his purpose.",
    "reflection": "Nothing in today is wasted; God is at work in the parts you cannot piece together.",
    "reflectionKo": "오늘의 어떤 일도 헛되지 않아요. 이해되지 않는 부분에서도 하나님이 일하십니다.",
    "prayer": "Father, weave even the hard threads of this day into good. Amen.",
    "prayerKo": "아버지, 오늘의 힘든 실들까지도 선하게 엮어 주소서. 아멘.",
    "moods": [
      "anxious",
      "grateful"
    ]
  },
  {
    "ref": "Joshua 1:9",
    "refKo": "여호수아 1:9",
    "text": "Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for the LORD your God is with you wherever you go.",
    "reflection": "Courage is a command with a promise attached: you will not go alone.",
    "reflectionKo": "담대하라는 말에는 약속이 붙어 있어요. 혼자가 아니라는 약속이요.",
    "prayer": "God, make me brave because you are with me, not because I am strong. Amen.",
    "prayerKo": "하나님, 제가 강해서가 아니라 주님이 함께하셔서 담대하게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Isaiah 40:31",
    "refKo": "이사야 40:31",
    "text": "Those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.",
    "reflection": "Waiting is not wasted time; it is where strength is renewed.",
    "reflectionKo": "기다림은 낭비되는 시간이 아니라 힘이 새로워지는 자리예요.",
    "prayer": "Lord, renew me while I wait for you. Amen.",
    "prayerKo": "주님, 기다리는 동안 저를 새롭게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 130:5",
    "refKo": "시편 130:5",
    "text": "I wait for the LORD. My soul waits. I hope in his word.",
    "reflection": "Waiting on God is not idleness; it is looking in the right direction.",
    "reflectionKo": "주님을 기다리는 일은 가만히 있는 게 아니라 올바른 곳을 바라보는 거예요.",
    "prayer": "Lord, I wait for you; let your word be enough while I wait. Amen.",
    "prayerKo": "주님을 기다립니다. 기다리는 동안 주님의 말씀으로 충분하게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 27:1",
    "refKo": "시편 27:1",
    "text": "The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?",
    "reflection": "When the Lord is your light, the shadows do not get the last word.",
    "reflectionKo": "주님이 빛이시면 어둠이 마지막 말을 하지 못해요.",
    "prayer": "Lord, be my light and my salvation; quiet my fear. Amen.",
    "prayerKo": "주님, 저의 빛과 구원이 되셔서 두려움을 잠잠하게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Isaiah 26:3",
    "refKo": "이사야 26:3",
    "text": "You will keep whoever’s mind is steadfast in perfect peace, because he trusts in you.",
    "reflection": "A steady mind is a place you can choose, not a mood that finds you.",
    "reflectionKo": "흔들리지 않는 마음은 어느 날 찾아오는 기분이 아니라 내가 정하는 자리예요.",
    "prayer": "Lord, keep my mind fixed on you and give me your peace. Amen.",
    "prayerKo": "주님, 제 마음을 주님께 고정하시고 평안을 허락하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "John 14:27",
    "refKo": "요한복음 14:27",
    "text": "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful.",
    "reflection": "His peace is not produced by a good day; it is given before the day starts.",
    "reflectionKo": "주님의 평안은 하루가 잘 풀려서 오는 게 아니라 하루가 시작되기 전에 주어집니다.",
    "prayer": "Jesus, give me your peace in place of my fears today. Amen.",
    "prayerKo": "예수님, 오늘 제 두려움 자리에 주님의 평화를 넣어 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 62:1-2",
    "refKo": "시편 62:1-2",
    "text": "My soul rests in God alone. My salvation is from him. He alone is my rock, my salvation, and my fortress. I will never be greatly shaken.",
    "reflection": "One soul, one rest, one rock. It is simpler than we make it.",
    "reflectionKo": "한 영혼, 한 쉼, 한 반석. 우리가 어렵게 만드는 것보다 단순해요.",
    "prayer": "Lord, let my soul rest in you alone. Amen.",
    "prayerKo": "주님, 제 영혼이 오직 주님 안에서 쉬게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 91:1-2",
    "refKo": "시편 91:1-2",
    "text": "He who dwells in the secret place of the Most High will rest in the shadow of the Almighty. I will say of the LORD, “He is my refuge and my fortress; my God, in whom I trust.”",
    "reflection": "The secret place is not a location; it is the habit of turning to him.",
    "reflectionKo": "비밀한 곳은 장소가 아니라 하나님께 방향을 돌리는 습관이에요.",
    "prayer": "God, be my refuge and my fortress this week. Amen.",
    "prayerKo": "하나님, 이번 주에도 저의 피난처요 요새가 되어 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 121:1-2",
    "refKo": "시편 121:1-2",
    "text": "I will lift up my eyes to the hills. Where does my help come from? My help comes from the LORD, who made heaven and earth.",
    "reflection": "Help does not come from the scenery; it comes from the One who made it.",
    "reflectionKo": "도움은 풍경에서 오지 않고, 그 풍경을 지으신 분에게서 옵니다.",
    "prayer": "Maker of heaven and earth, look after me today. Amen.",
    "prayerKo": "천지를 지으신 하나님, 오늘 저를 돌봐 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 55:22",
    "refKo": "시편 55:22",
    "text": "Cast your burden on the LORD and he will sustain you. He will never allow the righteous to be moved.",
    "reflection": "You were not made to carry it alone all the way to the end.",
    "reflectionKo": "끝까지 혼자 짊어지도록 만들어진 게 아니에요.",
    "prayer": "Lord, take this burden and hold me up. Amen.",
    "prayerKo": "주님, 이 무거운 짐을 맡으시고 저를 떠받쳐 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Deuteronomy 31:6",
    "refKo": "신명기 31:6",
    "text": "Be strong and courageous. Don’t be afraid or scared of them, for the LORD your God himself is who goes with you. He will not fail you nor forsake you.",
    "reflection": "Courage is possible because he never leaves the room.",
    "reflectionKo": "주님이 자리를 뜨지 않으시기 때문에 용기를 낼 수 있어요.",
    "prayer": "God, go with me and never let me go. Amen.",
    "prayerKo": "하나님, 함께 가 주시고 저를 놓지 마소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 145:18",
    "refKo": "시편 145:18",
    "text": "The LORD is near to all those who call on him, to all who call on him in truth.",
    "reflection": "He is not far off and busy; he is near to anyone who calls.",
    "reflectionKo": "하나님은 멀리서 바쁘신 게 아니라 부르는 사람 곁에 가까이 계세요.",
    "prayer": "Lord, I am calling on you now; be near. Amen.",
    "prayerKo": "주님, 지금 주님을 부릅니다. 가까이 계셔 주세요. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "James 1:5",
    "refKo": "야고보서 1:5",
    "text": "But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.",
    "reflection": "Not knowing is not a failure; it is an invitation to ask.",
    "reflectionKo": "모르는 것은 실패가 아니라 물어보라는 초대예요.",
    "prayer": "Lord, give me wisdom for what I cannot work out. Amen.",
    "prayerKo": "주님, 제가 알 수 없는 일에 지혜를 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 46:10",
    "refKo": "시편 46:10",
    "text": "Be still, and know that I am God.",
    "reflection": "Stillness is not doing nothing; it is remembering who is in charge.",
    "reflectionKo": "고요함은 아무것도 안 하는 게 아니라 누가 주인인지 기억하는 거예요.",
    "prayer": "Lord, quiet my heart so that I can remember you. Amen.",
    "prayerKo": "주님, 제 마음을 고요하게 하여 주님을 기억하게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Isaiah 43:2",
    "refKo": "이사야 43:2",
    "text": "When you pass through the waters, I will be with you, and through the rivers, they will not overflow you. When you walk through the fire, you will not be burnt, and flame will not scorch you.",
    "reflection": "He does not promise a road without water, but his presence through it.",
    "reflectionKo": "물이 없는 길을 약속하신 게 아니라 함께 건너 주시겠다고 약속하셨어요.",
    "prayer": "Lord, walk with me through the deep water. Amen.",
    "prayerKo": "주님, 깊은 물을 건너는 저와 함께 걸어 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "2 Timothy 1:7",
    "refKo": "디모데후서 1:7",
    "text": "For God didn’t give us a spirit of fear, but of power, love, and self-control.",
    "reflection": "Fear is not the gear God gave you for today.",
    "reflectionKo": "두려움은 하나님이 오늘을 위해 주신 장비가 아니에요.",
    "prayer": "God, give me power, love, and a sound mind today. Amen.",
    "prayerKo": "하나님, 오늘 저에게 능력과 사랑과 절제하는 마음을 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Ephesians 6:10",
    "refKo": "에베소서 6:10",
    "text": "Finally, be strong in the Lord and in the strength of his might.",
    "reflection": "Be strong in the Lord — that is a place to stand, not a feeling to find.",
    "reflectionKo": "주님 안에서 강하라는 것은 기분이 아니라 서는 자리예요.",
    "prayer": "Lord, keep me in your strength today. Amen.",
    "prayerKo": "주님, 오늘 저를 주님의 능력 안에 있게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Lamentations 3:22-23",
    "refKo": "예레미야애가 3:22-23",
    "text": "Because of the LORD’s loving kindnesses we are not consumed, for his mercies don’t fail. They are new every morning. Great is your faithfulness.",
    "reflection": "Mercy is new every morning, which means today’s supply is for today.",
    "reflectionKo": "자비는 아침마다 새로워져요. 오늘의 분량은 오늘 주어집니다.",
    "prayer": "Great is your faithfulness, Lord; I begin again in it. Amen.",
    "prayerKo": "주님의 신실하심이 큽니다. 그 위에서 오늘을 다시 시작합니다. 아멘.",
    "moods": [
      "grateful",
      "joyful"
    ]
  },
  {
    "ref": "Psalm 103:12",
    "refKo": "시편 103:12",
    "text": "As far as the east is from the west, so far has he removed our transgressions from us.",
    "reflection": "Forgiven sin is not kept nearby; it is taken out of reach.",
    "reflectionKo": "용서된 죄는 가까이 보관되지 않고 손이 닿지 않는 곳으로 옮겨집니다.",
    "prayer": "Thank you for removing what I could never fix. Amen.",
    "prayerKo": "제가 고칠 수 없던 것까지 옮겨 주셔서 감사합니다. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Psalm 51:10",
    "refKo": "시편 51:10",
    "text": "Create in me a clean heart, O God. Renew a right spirit within me.",
    "reflection": "A clean heart is something you ask for, not something you manufacture.",
    "reflectionKo": "깨끗한 마음은 내가 만들어내는 게 아니라 구해서 받는 거예요.",
    "prayer": "Create in me a clean heart, O God. Amen.",
    "prayerKo": "하나님이여, 제 안에 깨끗한 마음을 창조하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Ephesians 2:8-9",
    "refKo": "에베소서 2:8-9",
    "text": "By grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast.",
    "reflection": "Grace settles the score, so you can stop keeping one.",
    "reflectionKo": "은혜가 셈을 끝냈으니 이제 우리가 셈하지 않아도 됩니다.",
    "prayer": "Thank you for grace I cannot earn and cannot lose. Amen.",
    "prayerKo": "얻을 수도 잃을 수도 없는 은혜를 주셔서 감사합니다. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Romans 5:8",
    "refKo": "로마서 5:8",
    "text": "But God commends his own love towards us, in that while we were yet sinners, Christ died for us.",
    "reflection": "He did not wait for you to be ready before loving you.",
    "reflectionKo": "하나님은 저를 사랑하시려고 준비될 때까지 기다리지 않으셨어요.",
    "prayer": "Lord, thank you for loving me before I turned to you. Amen.",
    "prayerKo": "주님, 제가 돌아서기 전에 사랑해 주셔서 감사합니다. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "1 John 4:18",
    "refKo": "요한일서 4:18",
    "text": "There is no fear in love; but perfect love casts out fear, because fear has punishment. He who fears is not made perfect in love.",
    "reflection": "Fear cannot be shouted down; it is emptied out by love.",
    "reflectionKo": "두려움은 소리쳐 이길 수 없어요. 사랑으로 비워집니다.",
    "prayer": "Lord, fill me with your love until fear loses its grip. Amen.",
    "prayerKo": "주님, 주님의 사랑으로 제 두려움이 힘을 잃게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Romans 8:38-39",
    "refKo": "로마서 8:38-39",
    "text": "For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God’s love which is in Christ Jesus our Lord.",
    "reflection": "There is no distance you can fall that is farther than his love can reach.",
    "reflectionKo": "주님의 사랑이 닿지 못할 만큼 멀리 떨어질 곳은 없어요.",
    "prayer": "Thank you that nothing today can separate me from your love. Amen.",
    "prayerKo": "오늘 어떤 일도 주님의 사랑에서 저를 떼어놓을 수 없음을 감사합니다. 아멘.",
    "moods": [
      "grateful",
      "anxious"
    ]
  },
  {
    "ref": "Hebrews 13:8",
    "refKo": "히브리서 13:8",
    "text": "Jesus Christ is the same yesterday, today, and forever.",
    "reflection": "Everything else changed this year. He did not.",
    "reflectionKo": "올해 많은 것이 바뀌었지만 주님은 바뀌지 않으셨어요.",
    "prayer": "Jesus, thank you for staying steady when everything else moves. Amen.",
    "prayerKo": "예수님, 모든 것이 흔들릴 때 한결같으신 주님께 감사합니다. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Zephaniah 3:17",
    "refKo": "스바냐 3:17",
    "text": "The LORD, your God, is amongst you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing.",
    "reflection": "He is not tapping his foot waiting for you; he is singing over you.",
    "reflectionKo": "하나님은 조급하게 기다리지 않으세요. 오히려 당신을 두고 노래하십니다.",
    "prayer": "Lord, let me hear your joy over me today. Amen.",
    "prayerKo": "주님, 오늘 저를 기뻐하시는 주님의 노래를 듣게 하소서. 아멘.",
    "moods": [
      "grateful",
      "joyful"
    ]
  },
  {
    "ref": "Psalm 16:8",
    "refKo": "시편 16:8",
    "text": "I have set the LORD always before me. Because he is at my right hand, I shall not be moved.",
    "reflection": "What you keep in front of you decides how steady you stay.",
    "reflectionKo": "무엇을 앞에 두느냐가 얼마나 흔들리지 않을지를 정해요.",
    "prayer": "Lord, stay before me in everything I do today. Amen.",
    "prayerKo": "주님, 오늘 제 모든 일에서 제 앞에 계셔 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Psalm 118:24",
    "refKo": "시편 118:24",
    "text": "This is the day that the LORD has made. We will rejoice and be glad in it!",
    "reflection": "The day is given, not owed. Join the rejoicing instead of waiting for it.",
    "reflectionKo": "오늘은 받은 날이에요, 당연히 온 날이 아니고요. 기쁨은 기다리는 게 아니라 함께하는 거예요.",
    "prayer": "This is your day, Lord. Gladden my heart in it. Amen.",
    "prayerKo": "주님의 날인 오늘, 제 마음을 기쁘게 하소서. 아멘.",
    "moods": [
      "joyful"
    ]
  },
  {
    "ref": "Psalm 37:4",
    "refKo": "시편 37:4",
    "text": "Delight yourself in the LORD, and he will give you the desires of your heart.",
    "reflection": "Delight often changes what we want before it changes what we have.",
    "reflectionKo": "기뻐하는 마음은 가진 것을 바꾸기 전에 바라는 것을 먼저 바꿔요.",
    "prayer": "Lord, be my delight today. Amen.",
    "prayerKo": "주님, 오늘 저의 기쁨이 되어 주소서. 아멘.",
    "moods": [
      "joyful"
    ]
  },
  {
    "ref": "Psalm 139:14",
    "refKo": "시편 139:14",
    "text": "I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well.",
    "reflection": "You are not a rough draft of someone else. You are wonderfully made as you are.",
    "reflectionKo": "나는 누군가의 초안이 아니에요. 있는 그대로 놀랍게 지어졌습니다.",
    "prayer": "Thank you for making me on purpose, exactly as I am. Amen.",
    "prayerKo": "저를 의도하셔서 지으신 하나님께 감사합니다. 아멘.",
    "moods": [
      "grateful",
      "joyful"
    ]
  },
  {
    "ref": "Nehemiah 8:10",
    "refKo": "느헤미야 8:10",
    "text": "Go your way. Eat the fat, drink the sweet, and send portions to him for whom nothing is prepared, for today is holy to our Lord. Don’t be grieved, for the joy of the LORD is your strength.",
    "reflection": "The joy of the Lord is not a reward for a good day; it is strength for a hard one.",
    "reflectionKo": "주님의 기쁨은 좋은 하루의 상이 아니라 힘든 하루의 힘이에요.",
    "prayer": "Lord, be my strength today by being my joy. Amen.",
    "prayerKo": "주님, 오늘 저의 기쁨이 되셔서 제 힘이 되어 주소서. 아멘.",
    "moods": [
      "joyful",
      "anxious"
    ]
  },
  {
    "ref": "1 Thessalonians 5:16-18",
    "refKo": "데살로니가전서 5:16-18",
    "text": "Always rejoice. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus towards you.",
    "reflection": "Three habits for a hard day: rejoice, pray, give thanks.",
    "reflectionKo": "힘든 날에 필요한 세 가지 습관: 기뻐하기, 기도하기, 감사하기.",
    "prayer": "Lord, teach me thankfulness in ordinary things today. Amen.",
    "prayerKo": "주님, 오늘 평범한 일에서도 감사를 배우게 하소서. 아멘.",
    "moods": [
      "grateful",
      "joyful"
    ]
  },
  {
    "ref": "Romans 15:13",
    "refKo": "로마서 15:13",
    "text": "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.",
    "reflection": "Hope is a gift of the Spirit, so it does not depend on how today looks.",
    "reflectionKo": "소망은 성령의 선물이라서 오늘의 상황에 좌우되지 않아요.",
    "prayer": "God of hope, fill me with joy and peace as I trust you. Amen.",
    "prayerKo": "소망의 하나님, 주님을 신뢰할 때 기쁨과 평강으로 충만하게 하소서. 아멘.",
    "moods": [
      "anxious",
      "joyful"
    ]
  },
  {
    "ref": "Galatians 5:22-23",
    "refKo": "갈라디아서 5:22-23",
    "text": "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law.",
    "reflection": "Fruit grows slowly and quietly. Ask for it, then give it time.",
    "reflectionKo": "열매는 천천히 조용히 자라요. 구하고, 시간을 들여봅시다.",
    "prayer": "Spirit, grow your fruit in me, even slowly. Amen.",
    "prayerKo": "성령님, 느리더라도 제 안에 성령의 열매를 자라게 하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Micah 6:8",
    "refKo": "미가 6:8",
    "text": "He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?",
    "reflection": "What God asks is quieter than it looks: justice, mercy, humility.",
    "reflectionKo": "하나님이 구하시는 것은 생각보다 조용한 것들이에요. 정의, 자비, 겸손.",
    "prayer": "Lord, make my life fair, merciful, and humble today. Amen.",
    "prayerKo": "주님, 오늘 제 삶이 공평하고 자비롭고 겸손하게 하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Ephesians 4:32",
    "refKo": "에베소서 4:32",
    "text": "And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.",
    "reflection": "Forgiveness is not amnesia; it is choosing not to charge it again.",
    "reflectionKo": "용서는 잊는 것이 아니라 다시 청구하지 않기로 정하는 거예요.",
    "prayer": "Lord, make me kind and quick to forgive today. Amen.",
    "prayerKo": "주님, 오늘 친절하고 쉽게 용서하는 사람이 되게 하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Colossians 3:23",
    "refKo": "골로새서 3:23",
    "text": "Whatever you do, work heartily, as for the Lord and not for men.",
    "reflection": "The work stays the same; it is who you work for that changes it.",
    "reflectionKo": "일은 같아도 누구를 위해 하는지가 달라지면 일이 달라져요.",
    "prayer": "Lord, let today’s work be done for you. Amen.",
    "prayerKo": "주님, 오늘의 일을 주님을 위해 하게 하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Romans 5:20",
    "refKo": "로마서 5:20",
    "text": "The law came in besides, that the trespass might abound; but where sin abounded, grace abounded more exceedingly.",
    "reflection": "The darker the day, the brighter grace shines — you are not turned away.",
    "reflectionKo": "날이 어두울수록 은혜는 더 밝게 비쳐요. 오늘 무너졌어도 주님은 당신을 밀어내지 않으세요.",
    "prayer": "Lord, where I have failed, let your grace be greater still, and lift me up to walk again. Amen.",
    "prayerKo": "주님, 제가 실패한 그 자리에서 은혜가 더욱 넘치게 하시고, 다시 일어나 걷게 하소서. 아멘.",
    "moods": [
      "anxious",
      "grateful"
    ]
  },
  {
    "ref": "Matthew 5:16",
    "refKo": "마태복음 5:16",
    "text": "Even so, let your light shine before men, that they may see your good works and glorify your Father who is in heaven.",
    "reflection": "Light does not argue with the dark; it simply shines where it is.",
    "reflectionKo": "빛은 어둠과 논쟁하지 않아요. 있는 자리에서 그냥 비춥니다.",
    "prayer": "Lord, let my life point people to you today. Amen.",
    "prayerKo": "주님, 오늘 저의 삶이 사람들을 주님께로 가리키게 하소서. 아멘.",
    "moods": [
      "joyful"
    ]
  },
  {
    "ref": "Hebrews 11:1",
    "refKo": "히브리서 11:1",
    "text": "Now faith is assurance of things hoped for, proof of things not seen.",
    "reflection": "Faith is not the absence of evidence; it is confidence in the One who is faithful.",
    "reflectionKo": "믿음은 증거가 없는 게 아니라 신실하신 분에 대한 확신이에요.",
    "prayer": "Lord, strengthen my faith where I cannot see. Amen.",
    "prayerKo": "주님, 보이지 않는 곳에서 저의 믿음을 굳게 하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "Philippians 4:13",
    "refKo": "빌립보서 4:13",
    "text": "I can do all things through Christ who strengthens me.",
    "reflection": "The strength here is not your willpower; it is Christ at work in you.",
    "reflectionKo": "여기서 말하는 힘은 내 의지력이 아니라 내 안에서 일하시는 그리스도예요.",
    "prayer": "Christ, be my strength in what feels too heavy today. Amen.",
    "prayerKo": "그리스도여, 오늘 감당하기 무거운 일 앞에서 저의 힘이 되어 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "2 Corinthians 5:17",
    "refKo": "고린도후서 5:17",
    "text": "Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new.",
    "reflection": "Your past is not your name any more; you are the new thing he made.",
    "reflectionKo": "제 과거는 더 이상 제 이름이 아니에요. 주님이 새로 만드신 사람입니다.",
    "prayer": "Lord, help me live like the new creation I am. Amen.",
    "prayerKo": "주님, 새로 지으신 사람답게 오늘을 살게 하소서. 아멘.",
    "moods": [
      "joyful",
      "grateful"
    ]
  },
  {
    "ref": "John 15:5",
    "refKo": "요한복음 15:5",
    "text": "I am the vine. You are the branches. He who remains in me and I in him bears much fruit, for apart from me you can do nothing.",
    "reflection": "Staying close to him matters more than producing more.",
    "reflectionKo": "더 많이 맺는 것보다 주님께 붙어 있는 것이 먼저예요.",
    "prayer": "Jesus, keep me close to you today. Amen.",
    "prayerKo": "예수님, 오늘 저를 주님 가까이에 붙어 있게 하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "Romans 12:2",
    "refKo": "로마서 12:2",
    "text": "Don’t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God.",
    "reflection": "A renewed mind changes how the world looks, not the other way round.",
    "reflectionKo": "새로워진 마음이 세상을 보는 눈을 바꿔요. 그 반대가 아니라요.",
    "prayer": "Lord, renew my thinking today. Amen.",
    "prayerKo": "주님, 오늘 제 생각을 새롭게 하소서. 아멘.",
    "moods": [
      "grateful"
    ]
  },
  {
    "ref": "2 Corinthians 12:9",
    "refKo": "고린도후서 12:9",
    "text": "My grace is sufficient for you, for my power is made perfect in weakness.",
    "reflection": "Weakness is not a disqualification; it is where grace shows up best.",
    "reflectionKo": "약함은 자격 박탈이 아니라 은혜가 가장 잘 드러나는 자리예요.",
    "prayer": "Lord, let your grace be enough for my weakness today. Amen.",
    "prayerKo": "주님, 오늘 제 약함 위에 은혜가 충분하게 하소서. 아멘.",
    "moods": [
      "anxious",
      "grateful"
    ]
  },
  {
    "ref": "Revelation 21:4",
    "refKo": "요한계시록 21:4",
    "text": "He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain any more. The first things have passed away.",
    "reflection": "Every tear is counted, and there is a day when all of them are wiped away.",
    "reflectionKo": "모든 눈물은 세어졌고, 다 닦기는 날이 있습니다.",
    "prayer": "Lord, hold me now with the promise of that day. Amen.",
    "prayerKo": "주님, 그날의 약속으로 지금 저를 붙들어 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "John 8:12",
    "refKo": "요한복음 8:12",
    "text": "I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.",
    "reflection": "You do not have to find your own way in the dark; you can follow the light.",
    "reflectionKo": "어둠 속에서 길을 스스로 찾지 않아도 돼요. 빛을 따라가면 됩니다.",
    "prayer": "Jesus, light of the world, guide me today. Amen.",
    "prayerKo": "세상의 빛이신 예수님, 오늘 저를 인도하소서. 아멘.",
    "moods": [
      "anxious"
    ]
  },
  {
    "ref": "1 Corinthians 13:13",
    "refKo": "고린도전서 13:13",
    "text": "But now faith, hope, and love remain—these three. The greatest of these is love.",
    "reflection": "Faith and hope carry us, but love is what lasts.",
    "reflectionKo": "믿음과 소망이 우리를 붙들지만 마지막까지 남는 것은 사랑이에요.",
    "prayer": "Lord, let love be the last word of my day. Amen.",
    "prayerKo": "주님, 제 하루의 마지막 말이 사랑이 되게 하소서. 아멘.",
    "moods": [
      "grateful",
      "joyful"
    ]
  },
  {
    "ref": "Matthew 6:33",
    "refKo": "마태복음 6:33",
    "text": "But seek first God’s Kingdom and his righteousness; and all these things will be given to you as well.",
    "reflection": "Put first things first, and the rest finds its place.",
    "reflectionKo": "먼저 것들을 먼저 두면 나머지는 제자리를 찾아요.",
    "prayer": "Father, set my priorities straight today. Amen.",
    "prayerKo": "아버지, 오늘 제 우선순위를 바로 세워 주소서. 아멘.",
    "moods": [
      "anxious"
    ]
  }
];

window.VERSE_MISSIONS = [
  {
    "en": "Smile first at the person you meet, and mean it.",
    "ko": "오늘 처음 만나는 사람에게 먼저 웃어 보세요. 마음을 담아서요."
  },
  {
    "en": "Send one message of encouragement to someone who is carrying a lot.",
    "ko": "무거운 짐을 지고 있는 분께 격려의 메시지 한 통을 보내 보세요."
  },
  {
    "en": "Thank someone who helps you quietly and is rarely noticed.",
    "ko": "조용히 나를 돕고 있지만 잘 드러나지 않는 분께 감사를 전해 보세요."
  },
  {
    "en": "Pray for one person by name before you check your phone.",
    "ko": "휴대폰을 보기 전에 한 사람의 이름을 부르며 기도해 보세요."
  },
  {
    "en": "Give something away today that you could easily keep.",
    "ko": "오늘 쉽게 가질 수 있는 것을 하나 나누어 보세요."
  },
  {
    "en": "Ask one honest question and listen without interrupting.",
    "ko": "정직한 질문을 하나 던지고, 끊지 않고 들어 주세요."
  },
  {
    "en": "Say sorry where you have been slow to say it.",
    "ko": "미루어 둔 사과가 있다면 오늘 말해 보세요."
  },
  {
    "en": "Write down three things you are thankful for, however small.",
    "ko": "작은 것이라도 감사한 일 세 가지를 적어 보세요."
  },
  {
    "en": "Spend ten quiet minutes without a screen.",
    "ko": "화면 없이 조용한 열 분을 보내 보세요."
  },
  {
    "en": "Do the small good thing you keep putting off.",
    "ko": "자꾸 미뤄 둔 작은 선한 일을 오늘 해 보세요."
  },
  {
    "en": "Text a friend you have not spoken to in a while.",
    "ko": "오랜만인 친구에게 안부를 전해 보세요."
  },
  {
    "en": "Serve one person today without telling anyone.",
    "ko": "오늘 한 사람을 위해 아무에게도 말하지 않고 섬겨 보세요."
  }
];
