/* dailybible.uk — Bible people data (step 2: Bible People / 성경 인물 도감)
   One entry per person. Add an object to window.BIBLE_PEOPLE and it appears on
   /bible-people on the next deploy.
   Shape: { id, emoji, testament: 'ot' | 'nt', era: {en,ko}, name: {en,ko},
            tagline: {en,ko}, traits: {en:[3], ko:[3]},
            story: {en:[paragraphs], ko:[paragraphs]},
            keyVerse: { ref, refKo, en, ko },
            firstRead: {en, ko}  (where to start reading) }
   English quotations are from the World English Bible, British Edition (public domain). */

window.BIBLE_PEOPLE = {
  version: 1,

  people: [
    {
      id: 'noah',
      emoji: '🚢',
      testament: 'ot',
      era: { en: 'The flood', ko: '홍수 시대' },
      name: { en: 'Noah', ko: '노아' },
      tagline: { en: 'The man who built a boat in the desert', ko: '사막에서 배를 만든 사람' },
      traits: {
        en: ['Obedient', 'Patient', 'Trusting'],
        ko: ['순종', '인내', '신뢰']
      },
      story: {
        en: [
          'Noah lived in a world that had turned away from God. God told him to build a huge ark out of gopher wood and to bring his family and a pair of every kind of animal into it. Noah could not see any rain, but he built it anyway — and did everything just as God commanded him.',
          'The rain came for forty days and forty nights. When the water went down, God set a rainbow in the cloud as a sign of his covenant: never again would a flood destroy the earth. Noah’s story is a picture of trusting God even when the plan does not make sense yet.'
        ],
        ko: [
          '노아는 하나님을 떠난 세상에 살았어요. 하나님은 그에게 잣나무로 큰 방주를 만들고 가족과 모든 동물을 한 쌍씩 태우라고 하셨어요. 비가 올 기미는 보이지 않았지만 노아는 말씀대로 방주를 지었고, 하나님이 명하신 대로 다 행했어요.',
          '비가 사십 일 밤낮으로 내렸어요. 물이 줄어든 뒤 하나님은 무지개를 구름에 두시고 다시는 홍수로 땅을 멸하지 않겠다는 언약의 표로 삼으셨어요. 노아의 이야기는 아직 이해되지 않는 계획이라도 하나님을 신뢰하는 모습을 보여 줍니다.'
        ]
      },
      keyVerse: {
        ref: 'Genesis 9:13',
        refKo: '창세기 9:13',
        en: 'I set my rainbow in the cloud, and it will be a sign of a covenant between me and the earth.',
        ko: '내가 내 무지개를 구름 속에 두었나니 이것이 나와 땅 사이에 영원한 언약의 증거니라.'
      },
      firstRead: { en: 'Genesis 6–9', ko: '창세기 6–9장' }
    },
    {
      id: 'abraham',
      emoji: '⭐',
      testament: 'ot',
      era: { en: 'The fathers of faith', ko: '믿음의 조상' },
      name: { en: 'Abraham', ko: '아브라함' },
      tagline: { en: 'The friend of God who left everything behind', ko: '모든 것을 두고 떠난 하나님의 벗' },
      traits: {
        en: ['Faithful', 'Generous', 'Brave'],
        ko: ['믿음', '너그러움', '용기']
      },
      story: {
        en: [
          'God told Abram to leave his country and his father’s house for a land he had never seen, promising to make him a great nation. Abram went, not knowing where he was going, and God counted his faith as righteousness.',
          'Year after year the promise seemed impossible — he and Sarah had no child. Yet God kept his word, and Isaac was born. Abraham learned that God’s promises are worth waiting for, and that nothing is too hard for the Lord.'
        ],
        ko: [
          '하나님은 아브람에게 고향과 아버지의 집을 떠나 한 번도 가 보지 못한 땅으로 가라고 하시며 큰 민족을 이루게 하겠다고 약속하셨어요. 아브람은 어디로 가는지도 모른 채 떠났고, 하나님은 그의 믿음을 의로 여기셨어요.',
          '해가 지나도 약속은 이루어지지 않는 듯 보였어요. 사라와 아브라함에게는 자녀가 없었지요. 그러나 하나님은 약속을 지키셔서 이삭이 태어났어요. 아브라함은 하나님의 약속은 기다릴 가치가 있고, 주님께 불가능한 일은 없다는 것을 배웠습니다.'
        ]
      },
      keyVerse: {
        ref: 'Genesis 15:6',
        refKo: '창세기 15:6',
        en: 'He believed in the LORD, who credited it to him for righteousness.',
        ko: '아브람이 여호와를 믿으니 여호와께서 이를 그의 의로 여기시고'
      },
      firstRead: { en: 'Genesis 12; 15; 22', ko: '창세기 12장, 15장, 22장' }
    },
    {
      id: 'moses',
      emoji: '🪄',
      testament: 'ot',
      era: { en: 'Exodus', ko: '출애굽' },
      name: { en: 'Moses', ko: '모세' },
      tagline: { en: 'The shepherd God called from a burning bush', ko: '불타는 떨기나무에서 부르심을 받은 목자' },
      traits: {
        en: ['Courageous', 'Humble', 'Persistent'],
        ko: ['용기', '겸손', '끈기']
      },
      story: {
        en: [
          'Moses was rescued from the Nile as a baby and raised in Pharaoh’s palace, but he never forgot his people. After forty years in the desert, God spoke to him from a bush that burned without burning up and sent him back to Egypt: ‘I will send you to Pharaoh.’',
          'With God’s power Moses led Israel out of slavery through ten plagues and the divided sea. On Mount Sinai he received the Ten Commandments. Moses was not a great speaker, but he learned to say yes to God and to let God do the impossible.'
        ],
        ko: [
          '모세는 갓난아기 때 나일 강에서 구출되어 바로의 궁정에서 자랐지만 자기 백성을 잊지 않았어요. 사십 년을 광야에서 목자로 지낸 뒤, 하나님은 타지 않는 떨기나무 가운데서 그에게 말씀하시고 그를 이집트로 보내셨어요. “내가 너를 바로에게 보내노라.”',
          '하나님의 능력으로 모세는 열 가지 재앙과 갈라진 바다를 지나 이스라엘을 노예 생활에서 이끌어 냈어요. 시내 산에서 그는 십계명을 받았습니다. 말을 잘하는 사람은 아니었지만, 하나님께 “예”라고 답하고 하나님이 불가능한 일을 하시도록 맡기는 법을 배웠어요.'
        ]
      },
      keyVerse: {
        ref: 'Exodus 3:10',
        refKo: '출애굽기 3:10',
        en: 'Come now therefore, and I will send you to Pharaoh, that you may bring my people, the children of Israel, out of Egypt.',
        ko: '이제 내가 너를 바로에게 보내어 너로 내 백성 이스라엘 자손을 애굽에서 인도하여 내게 하리라'
      },
      firstRead: { en: 'Exodus 2–4; 14; 20', ko: '출애굽기 2–4장, 14장, 20장' }
    },
    {
      id: 'joshua',
      emoji: '🎺',
      testament: 'ot',
      era: { en: 'Entering the promised land', ko: '약속의 땅으로' },
      name: { en: 'Joshua', ko: '여호수아' },
      tagline: { en: 'The leader who trusted God at Jericho', ko: '여리고에서 하나님을 신뢰한 지도자' },
      traits: {
        en: ['Brave', 'Obedient', 'Loyal'],
        ko: ['용감함', '순종', '충성']
      },
      story: {
        en: [
          'Joshua served beside Moses and was one of the two spies who came back from Canaan saying, ‘God will give it to us.’ When Moses died, God told Joshua to lead Israel across the Jordan — and told him three times to be strong and courageous.',
          'At Jericho, God gave a strange plan: march around the city once a day for six days, seven times on the seventh, then shout. Joshua obeyed, the walls fell, and Israel took the land. His life shows that courage is not being unafraid, but trusting that God is with you.'
        ],
        ko: [
          '여호수아는 모세를 가까이서 섬겼고, 가나안 땅을 정탐하고 돌아와 “하나님이 그 땅을 우리에게 주실 것이다”라고 말한 두 정탐꾼 중 하나였어요. 모세가 죽은 뒤 하나님은 여호수아에게 이스라엘을 이끌고 요단을 건너라고 하시며 세 번이나 “강하고 담대하라”고 말씀하셨어요.',
          '여리고에서는 이상한 계획을 주셨어요. 엿새 동안 하루에 한 번 성을 돌고, 이레째에는 일곱 번 돈 뒤 외치라는 것이었지요. 여호수아가 순종하자 성벽이 무너졌고 이스라엘은 그 땅을 얻었어요. 용기는 두려움이 없는 것이 아니라 하나님이 함께하심을 믿는 것임을 보여 줍니다.'
        ]
      },
      keyVerse: {
        ref: 'Joshua 1:9',
        refKo: '여호수아 1:9',
        en: 'Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for the LORD your God is with you wherever you go.',
        ko: '내가 네게 명령한 것이 아니냐 강하고 담대하라 두려워하지 말며 놀라지 말라 네가 어디로 가든지 네 하나님 여호와가 너와 함께 하느니라'
      },
      firstRead: { en: 'Joshua 1; 6', ko: '여호수아 1장, 6장' }
    },
    {
      id: 'david',
      emoji: '🎯',
      testament: 'ot',
      era: { en: 'The kingdom', ko: '왕국 시대' },
      name: { en: 'David', ko: '다윗' },
      tagline: { en: 'The shepherd boy who became king', ko: '목동 소년에서 왕이 된 사람' },
      traits: {
        en: ['Courageous', 'Musical', 'Honest'],
        ko: ['용기', '찬양', '정직']
      },
      story: {
        en: [
          'David was the youngest son, left to look after sheep while his brothers went to war. When the giant Goliath mocked Israel’s God, David took five smooth stones and a sling and ran towards him — not because he was strong, but because the battle belongs to the LORD.',
          'David became a great king, a poet and a musician, but he also failed badly and knew what it was to say sorry to God. The psalms he wrote show us that we can bring God our fear, our anger, our thanks and our songs.'
        ],
        ko: [
          '다윗은 막내아들로, 형들이 전쟁에 나간 동안 양을 돌보았어요. 거인 골리앗이 이스라엘의 하나님을 모욕하자 다윗은 매끄러운 돌 다섯 개와 물매를 들고 그에게 달려갔어요. 힘이 세서가 아니라, 싸움은 여호와께 속한 것이기 때문이었지요.',
          '다윗은 위대한 왕이자 시인이요 음악가가 되었지만 크게 실수도 했고, 하나님께 용서를 구하는 법을 알았어요. 그가 쓴 시편은 우리의 두려움과 분노, 감사와 노래를 하나님께 가져가도 된다는 것을 보여 줍니다.'
        ]
      },
      keyVerse: {
        ref: '1 Samuel 17:45',
        refKo: '사무엘상 17:45',
        en: 'You come to me with a sword, with a spear, and with a javelin; but I come to you in the name of the LORD of Armies, the God of the armies of Israel, whom you have defied.',
        ko: '너는 칼과 창과 단창으로 내게 나아오거니와 나는 만군의 여호와 곧 네가 모욕하는 이스라엘 군대의 하나님의 이름으로 네게 나아가노라'
      },
      firstRead: { en: '1 Samuel 16–17; Psalm 23', ko: '사무엘상 16–17장, 시편 23편' }
    },
    {
      id: 'solomon',
      emoji: '👑',
      testament: 'ot',
      era: { en: 'The kingdom', ko: '왕국 시대' },
      name: { en: 'Solomon', ko: '솔로몬' },
      tagline: { en: 'The king who asked for wisdom', ko: '지혜를 구한 왕' },
      traits: {
        en: ['Wise', 'Thoughtful', 'Builder'],
        ko: ['지혜', '분별', '건축']
      },
      story: {
        en: [
          'Solomon became king when he was still young, and God appeared to him in a dream and said, ‘Ask what I should give you.’ He did not ask for money or long life but for an understanding heart to judge God’s people. God was pleased, and gave him wisdom and riches as well.',
          'People came from far away to hear his wisdom, and he built the temple in Jerusalem. His story reminds us that the best thing to ask God for is a heart that can tell right from wrong — and that wisdom is for serving others, not for showing off.'
        ],
        ko: [
          '솔로몬은 아직 젊었을 때 왕이 되었고, 하나님은 꿈에 나타나셔서 “내가 네게 무엇을 줄꼬 너는 구하라”고 하셨어요. 그는 돈이나 긴 수명이 아니라 하나님의 백성을 다스릴 분별하는 마음을 구했어요. 하나님이 기뻐하시고 지혜와 재물도 함께 주셨습니다.',
          '지혜를 들으러 먼 곳에서 사람들이 찾아왔고, 그는 예루살렘에 성전을 지었어요. 그의 이야기는 하나님께 가장 좋은 것을 구하는 것이 옳고 그름을 분별하는 마음이며, 지혜는 자랑이 아니라 섬김을 위해 쓰인다는 것을 가르쳐 줍니다.'
        ]
      },
      keyVerse: {
        ref: '1 Kings 3:12',
        refKo: '열왕기상 3:12',
        en: 'Behold, I have given you a wise and understanding heart, so that there has been no one like you before you, and after you none will arise like you.',
        ko: '내가 네 말대로 하여 네게 지혜롭고 총명한 마음을 주노니 너의 앞에도 네 뒤에도 너와 같은 자가 없으리라'
      },
      firstRead: { en: '1 Kings 3; 6', ko: '열왕기상 3장, 6장' }
    },
    {
      id: 'elijah',
      emoji: '🔥',
      testament: 'ot',
      era: { en: 'The prophets', ko: '선지자 시대' },
      name: { en: 'Elijah', ko: '엘리야' },
      tagline: { en: 'The prophet who called down fire', ko: '불을 내리게 한 선지자' },
      traits: {
        en: ['Bold', 'Prayerful', 'Faithful'],
        ko: ['담대함', '기도', '신실함']
      },
      story: {
        en: [
          'Elijah stood alone for God in a land where most people worshipped idols. At Mount Carmel he challenged the prophets of Baal: ‘The God who answers by fire, let him be God.’ He prayed a short prayer, and the LORD’s fire fell and consumed the whole offering.',
          'Elijah also knew fear and exhaustion — after the great victory he ran into the desert and asked to die. God met him there with food, rest and a gentle whisper. In the end Elijah did not die: he went up to heaven in a whirlwind.'
        ],
        ko: [
          '엘리야는 대부분의 사람이 우상을 섬기던 땅에서 홀로 하나님의 편에 섰어요. 갈멜 산에서 그는 바알의 선지자들에게 도전했지요. “불로 응답하시는 하나님이 곧 하나님이시니라.” 그는 짧게 기도했고 여호와의 불이 내려와 제물을 다 태웠어요.',
          '엘리야도 두려움과 지침을 알았어요. 큰 승리 뒤에 그는 광야로 도망쳐 죽기를 구했지요. 하나님은 그곳에서 음식과 쉼, 그리고 조용하고 세미한 음성으로 그를 만나 주셨어요. 마지막에 엘리야는 죽지 않고 회오리바람을 타고 하늘로 올라갔습니다.'
        ]
      },
      keyVerse: {
        ref: '1 Kings 18:38',
        refKo: '열왕기상 18:38',
        en: 'Then the LORD’s fire fell, and consumed the burnt offering, the wood, the stones, and the dust, and licked up the water that was in the trench.',
        ko: '이에 여호와의 불이 내려서 번제물과 나무와 돌과 흙을 태우고 또 도랑의 물을 핥은지라'
      },
      firstRead: { en: '1 Kings 17–19', ko: '열왕기상 17–19장' }
    },
    {
      id: 'jonah',
      emoji: '🐋',
      testament: 'ot',
      era: { en: 'The prophets', ko: '선지자 시대' },
      name: { en: 'Jonah', ko: '요나' },
      tagline: { en: 'The prophet who learned about second chances', ko: '두 번째 기회를 배운 선지자' },
      traits: {
        en: ['Honest', 'Stubborn', 'Learned mercy'],
        ko: ['솔직함', '고집', '자비를 배움']
      },
      story: {
        en: [
          'God sent Jonah to Nineveh, a city full of wickedness, but Jonah ran the other way and boarded a ship. A great storm came, the sailors threw him overboard, and a great fish swallowed him. From inside the fish Jonah prayed, and God gave him another chance.',
          'This time Jonah went and preached, and the whole city turned to God. But Jonah was angry that God had mercy on his enemies. God’s last word to him is a question: ‘Should I not pity Nineveh?’ The book ends there, leaving us to answer too.'
        ],
        ko: [
          '하나님은 요나를 악한 도시 니느웨로 보내셨지만, 요나는 반대 방향으로 도망쳐 배를 탔어요. 큰 폭풍이 일고 선원들이 그를 바다에 던지자 큰 물고기가 그를 삼켰지요. 요나는 물고기 뱃속에서 기도했고, 하나님은 그에게 다시 기회를 주셨어요.',
          '이번에는 요나가 가서 외쳤고 온 도시가 하나님께 돌아섰어요. 그러나 요나는 하나님이 자기 원수에게 자비를 베푸신 것에 화가 났어요. 하나님의 마지막 말씀은 질문입니다. “내가 니느웨를 불쌍히 여기지 아니하겠느냐?” 이 책은 우리에게도 같은 질문을 남깁니다.'
        ]
      },
      keyVerse: {
        ref: 'Jonah 1:17',
        refKo: '요나 1:17',
        en: 'The LORD prepared a great fish to swallow up Jonah, and Jonah was in the belly of the fish three days and three nights.',
        ko: '여호와께서 큰 물고기를 예비하사 요나를 삼키게 하셨으므로 요나가 삼 일 밤낮으로 그 물고기 뱃속에 있으니라'
      },
      firstRead: { en: 'Jonah 1–4', ko: '요나 1–4장' }
    },
    {
      id: 'esther',
      emoji: '💜',
      testament: 'ot',
      era: { en: 'Exile in Persia', ko: '페르시아 포로 시대' },
      name: { en: 'Esther', ko: '에스더' },
      tagline: { en: 'The queen who spoke up for her people', ko: '자기 백성을 위해 나선 왕후' },
      traits: {
        en: ['Brave', 'Wise', 'Loyal'],
        ko: ['용기', '지혜', '충성']
      },
      story: {
        en: [
          'Esther was an orphan raised by her cousin Mordecai, and she became queen of Persia. When a plot was made to destroy all the Jews, Mordecai asked her to speak to the king — even though going to him uninvited could mean death.',
          'After three days of fasting and prayer Esther dressed in her royal robes and went in. The king held out his golden sceptre, and she invited him and Haman to a banquet — then told the truth. Her people were saved, and the feast of Purim still remembers it.'
        ],
        ko: [
          '에스더는 사촌 모르드개가 키운 고아였고, 페르시아의 왕후가 되었어요. 모든 유대인을 죽이려는 음모가 꾸며지자 모르드개는 그녀에게 왕에게 나아가 말하라고 했어요. 부르심 없이 왕에게 가면 죽을 수도 있었지요.',
          '사흘 동안 금식하고 기도한 뒤 에스더는 왕복을 입고 나아갔어요. 왕이 금 규를 내밀자 그녀는 왕과 하만을 잔치에 초대하고, 그 자리에서 진실을 말했어요. 백성은 구원받았고, 그 일은 지금도 부림절로 기억됩니다.'
        ]
      },
      keyVerse: {
        ref: 'Esther 4:14',
        refKo: '에스더 4:14',
        en: 'Who knows if you haven’t come to the kingdom for such a time as this?',
        ko: '네가 이 때를 위하여 왕후의 자리를 얻은 것이 아닌지 누가 알겠느냐'
      },
      firstRead: { en: 'Esther 2; 4–7', ko: '에스더 2장, 4–7장' }
    },
    {
      id: 'daniel',
      emoji: '🦁',
      testament: 'ot',
      era: { en: 'Exile in Babylon', ko: '바벨론 포로 시대' },
      name: { en: 'Daniel', ko: '다니엘' },
      tagline: { en: 'Faithful in a foreign land', ko: '낯선 땅에서도 신실한 사람' },
      traits: {
        en: ['Faithful', 'Prayerful', 'Wise'],
        ko: ['신실', '기도', '지혜']
      },
      story: {
        en: [
          'Daniel was taken from Jerusalem to Babylon as a young man. He chose not to eat the king’s food, and God gave him wisdom and understanding far beyond the other young men. He served several kings honestly and never stopped praying to his God.',
          'When a new law made praying to anyone but the king a crime, Daniel opened his window towards Jerusalem and prayed three times a day as always. He was thrown into the lions’ den — and God sent his angel to shut the lions’ mouths.'
        ],
        ko: [
          '다니엘은 젊은 나이에 예루살렘에서 바벨론으로 끌려갔어요. 그는 왕이 주는 음식을 먹지 않기로 마음을 정했고, 하나님은 다른 젊은이들보다 훨씬 뛰어난 지혜와 총명을 주셨어요. 그는 여러 왕을 정직하게 섬기면서도 하나님께 기도하기를 멈추지 않았습니다.',
          '왕 외에는 누구에게도 기도하지 말라는 법이 생겼을 때, 다니엘은 늘 하던 대로 예루살렘을 향해 창문을 열고 하루 세 번 기도했어요. 그는 사자 굴에 던져졌지만, 하나님이 천사를 보내 사자들의 입을 막으셨어요.'
        ]
      },
      keyVerse: {
        ref: 'Daniel 6:23',
        refKo: '다니엘 6:23',
        en: 'So Daniel was taken up out of the den, and no kind of harm was found on him, because he had trusted in his God.',
        ko: '다니엘이 구덩이에서 끌려 나온지라 온 몸에 상한 데가 조금도 없었으니 이는 그가 자기 하나님을 의뢰함이었더라'
      },
      firstRead: { en: 'Daniel 1; 6', ko: '다니엘 1장, 6장' }
    },
    {
      id: 'mary',
      emoji: '🌷',
      testament: 'nt',
      era: { en: 'The birth of Jesus', ko: '예수님의 탄생' },
      name: { en: 'Mary', ko: '마리아' },
      tagline: { en: 'The young woman who said yes to God', ko: '하나님께 “예”라고 답한 소녀' },
      traits: {
        en: ['Willing', 'Thoughtful', 'Faithful'],
        ko: ['순종', '깊이 생각함', '믿음']
      },
      story: {
        en: [
          'Mary was a young woman in Nazareth, promised to be married to Joseph. The angel Gabriel told her she would have a son called Jesus, the Son of the Most High. Her answer was simple and brave: ‘Behold, the servant of the Lord; let it be done to me according to your word.’',
          'She gave birth to Jesus in Bethlehem and laid him in a manger. She pondered these things in her heart, followed him to the cross, and was with the disciples praying after his resurrection. Her song, the Magnificat, praises the God who lifts up the humble.'
        ],
        ko: [
          '마리아는 나사렛의 젊은 처녀로 요셉과 약혼한 상태였어요. 천사 가브리엘이 찾아와 가장 높으신 이의 아들 예수를 낳을 것이라고 알렸지요. 그녀의 대답은 단순하고 용기 있었어요. “주의 여종이오니 말씀대로 내게 이루어지이다.”',
          '그녀는 베들레헴에서 예수님을 낳아 구유에 뉘었어요. 그 일을 마음에 깊이 새겼고, 십자가까지 따랐으며, 부활 후에는 제자들과 함께 기도했어요. 그녀의 노래 ‘마니피캇’은 낮은 자를 높이시는 하나님을 찬양합니다.'
        ]
      },
      keyVerse: {
        ref: 'Luke 1:38',
        refKo: '누가복음 1:38',
        en: 'Behold, the servant of the Lord; let it be done to me according to your word.',
        ko: '주의 여종이오니 말씀대로 내게 이루어지이다'
      },
      firstRead: { en: 'Luke 1–2', ko: '누가복음 1–2장' }
    },
    {
      id: 'paul',
      emoji: '✉️',
      testament: 'nt',
      era: { en: 'The early church', ko: '초대 교회' },
      name: { en: 'Paul', ko: '바울' },
      tagline: { en: 'The enemy who became an apostle', ko: '원수에서 사도가 된 사람' },
      traits: {
        en: ['Transformed', 'Bold', 'Persistent'],
        ko: ['변화', '담대함', '끈기']
      },
      story: {
        en: [
          'Paul (also called Saul) once hunted Christians and stood by while Stephen was killed. Then, on the road to Damascus, a light from heaven flashed around him and Jesus spoke to him. In three days his whole life turned around.',
          'He became the apostle to the nations, travelling by land and sea to plant churches, and writing letters that are read in churches today. He was beaten, shipwrecked and imprisoned, yet wrote, ‘I can do all things through Christ, who strengthens me.’'
        ],
        ko: [
          '바울(사울)은 한때 그리스도인들을 잡아들이던 사람이었고, 스데반이 죽임을 당할 때 곁에 서 있었어요. 그런데 다메섹으로 가는 길에 하늘에서 큰 빛이 비치고 예수님이 그에게 말씀하셨어요. 사흘 만에 그의 삶은 완전히 뒤바뀌었습니다.',
          '그는 이방인의 사도가 되어 육로와 바다를 다니며 교회를 세웠고, 오늘도 교회에서 읽히는 편지들을 썼어요. 매를 맞고 배가 부서지고 감옥에 갇히면서도 이렇게 썼습니다. “내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라.”'
        ]
      },
      keyVerse: {
        ref: 'Acts 9:15',
        refKo: '사도행전 9:15',
        en: 'Go your way, for he is my chosen vessel to bear my name before the nations and kings, and the children of Israel.',
        ko: '가라 이 사람은 내 이름을 이방인과 임금들과 이스라엘 자손들에게 전하기 위하여 택한 나의 그릇이라'
      },
      firstRead: { en: 'Acts 9; Philippians 4', ko: '사도행전 9장, 빌립보서 4장' }
    },
    {
      id: 'peter',
      emoji: '🔑',
      testament: 'nt',
      era: { en: 'The twelve disciples', ko: '열두 제자' },
      name: { en: 'Peter', ko: '베드로' },
      tagline: { en: 'The disciple who fell, and was lifted up again', ko: '넘어진 뒤에 다시 일으켜진 제자' },
      traits: {
        en: ['Restored', 'Bold', 'Shepherd-hearted'],
        ko: ['회복', '담대함', '목자의 마음']
      },
      story: {
        en: [
          'Peter was a fisherman on the Sea of Galilee when Jesus called him: ‘Come after me, and I will make you fishers for men.’ He was the first to confess, ‘You are the Christ, the Son of the living God,’ and he stepped out of the boat and walked on the water towards Jesus — until the wind frightened him and he began to sink.',
          'On the night Jesus was arrested, Peter followed at a distance and three times said he did not know him. Then the rooster crowed, and he went out and wept bitterly. Yet the risen Lord did not cast him off. By the Sea of Tiberias Jesus asked him three times, ‘Do you love me?’ and gave his work back to him: ‘Feed my sheep.’ Where sin abounded, grace abounded more exceedingly — and on the day of Pentecost Peter preached, and the church was born.'
        ],
        ko: [
          '베드로는 갈릴리 바다에서 고기잡이를 하던 사람이었어요. 예수님이 그를 부르시며 “나를 따라오라 내가 너희로 사람을 낚는 어부가 되게 하리라” 하셨지요. 그는 “주는 그리스도시요 살아 계신 하나님의 아들이시니이다”라고 가장 먼저 고백했고, 배에서 내려 물 위로 예수님께 걸어갔어요. 바람이 두려워지기 전까지는요.',
          '예수님이 잡히신 그 밤, 베드로는 멀찍이 따라가며 세 번이나 주님을 모른다고 했어요. 그때 닭이 울었고 그는 밖에 나가 심히 통곡했습니다. 그러나 부활하신 주님은 그를 버리지 않으셨어요. 디베랴 바닷가에서 세 번 “네가 나를 사랑하느냐” 물으시고 다시 사명을 맡기셨지요. “내 양을 먹이라.” 죄가 더한 곳에 은혜가 더욱 넘쳤고, 베드로는 오순절에 복음을 전해 초대 교회의 기둥이 되었어요.'
        ]
      },
      keyVerse: {
        ref: 'Romans 5:20',
        refKo: '로마서 5:20',
        en: 'The law came in besides, that the trespass might abound; but where sin abounded, grace abounded more exceedingly.',
        ko: '율법이 들어온 것은 범죄를 더하게 하려 함이라 그러나 죄가 더한 곳에 은혜가 더욱 넘쳤나니'
      },
      firstRead: { en: 'Luke 22; John 21; Acts 2', ko: '누가복음 22장, 요한복음 21장, 사도행전 2장' }
    }
  ]
};
