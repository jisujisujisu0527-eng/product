/* dailybible.uk — the UK Word Post Office (/postcards)
   ----------------------------------------------------
   Four hand-painted postcards and the verses a visitor may put on them.
   Add a card: drop the 16:9 picture in /images/postcards/{id}.jpg and its
   400x225 thumb at /images/postcards/{id}-thumb.jpg, then add the object at the
   TOP of POSTCARD_CARDS. Add a verse: copy it from verses.js so the words match
   the verse page exactly (the slug is the /verse/{slug} page).

   Fields: id, image, thumb, place, name/nameKo (a short caption).
   Verses: ref, refKo, text, textKo (World English Bible British Edition and
   개역한글, both public domain), slug (/verse/slug). */

window.POSTCARD_CARDS = [
  {
    "id": "london-rain",
    "image": "/images/postcards/london-rain.jpg",
    "thumb": "/images/postcards/london-rain-thumb.jpg",
    "name": "Rain on the window",
    "nameKo": "비 내리는 런던 창가",
    "place": "London",
    "placeKo": "런던"
  },
  {
    "id": "thames-lanterns",
    "image": "/images/postcards/thames-lanterns.jpg",
    "thumb": "/images/postcards/thames-lanterns-thumb.jpg",
    "name": "Lanterns on the Thames",
    "nameKo": "템스강의 등불",
    "place": "London",
    "placeKo": "런던"
  },
  {
    "id": "bench-light",
    "image": "/images/postcards/bench-light.jpg",
    "thumb": "/images/postcards/bench-light-thumb.jpg",
    "name": "A lamp on a wet bench",
    "nameKo": "비 그친 벤치의 등불",
    "place": "Cotswolds",
    "placeKo": "코츠월드"
  },
  {
    "id": "sunset-window",
    "image": "/images/postcards/sunset-window.jpg",
    "thumb": "/images/postcards/sunset-window-thumb.jpg",
    "name": "Light at the window",
    "nameKo": "창가의 저녁 빛",
    "place": "Manchester",
    "placeKo": "맨체스터"
  }
];

window.POSTCARD_VERSES = [
  {
    "ref": "Romans 5:15",
    "refKo": "로마서 5:15",
    "text": "But the free gift isn’t like the trespass. For if by the trespass of the one the many died, much more did the grace of God and the gift by the grace of the one man, Jesus Christ, abound to the many.",
    "textKo": "그러나 이 은사는 그 범죄와 같지 아니하니 곧 한 사람의 범죄를 인하여 많은 사람이 죽었은즉 더욱 하나님의 은혜와 또는 한 사람 예수 그리스도의 은혜로 말미암은 선물이 많은 사람에게 넘쳤느니라",
    "slug": "romans-5-15"
  },
  {
    "ref": "Romans 5:16",
    "refKo": "로마서 5:16",
    "text": "The gift is not as through one who sinned; for the judgement came by one to condemnation, but the free gift followed many trespasses to justification.",
    "textKo": "또 이 선물은 범죄한 한 사람으로 말미암은 것과 같지 아니하니 심판은 한 사람을 인하여 정죄에 이르렀으나 은사는 많은 범죄를 인하여 의롭다 하심에 이름이니라",
    "slug": "romans-5-16"
  },
  {
    "ref": "Romans 5:17",
    "refKo": "로마서 5:17",
    "text": "For if by the trespass of the one, death reigned through the one; much more will those who receive the abundance of grace and of the gift of righteousness reign in life through the one, Jesus Christ.",
    "textKo": "한 사람의 범죄를 인하여 사망이 그 한 사람으로 말미암아 왕노릇 하였은즉 더욱 은혜와 의의 선물을 넘치게 받는 자들이 한 분 예수 그리스도로 말미암아 생명 안에서 왕노릇 하리로다",
    "slug": "romans-5-17"
  },
  {
    "ref": "Psalm 23:1",
    "refKo": "시편 23:1",
    "text": "The LORD is my shepherd; I shall lack nothing.",
    "textKo": "여호와는 나의 목자시니 내가 부족함이 없으리로다",
    "slug": "psalm-23-1"
  },
  {
    "ref": "Matthew 11:28",
    "refKo": "마태복음 11:28",
    "text": "Come to me, all you who labour and are heavily burdened, and I will give you rest.",
    "textKo": "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라",
    "slug": "matthew-11-28"
  },
  {
    "ref": "Isaiah 40:31",
    "refKo": "이사야 40:31",
    "text": "Those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.",
    "textKo": "오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리의 날개치며 올라감 같을 것이요 달음박질하여도 곤비치 아니하겠고 걸어가도 피곤치 아니하리로다",
    "slug": "isaiah-40-31"
  },
  {
    "ref": "Psalm 130:5",
    "refKo": "시편 130:5",
    "text": "I wait for the LORD. My soul waits. I hope in his word.",
    "textKo": "나 곧 내 영혼이 여호와를 기다리며 내가 그 말씀을 바라는도다",
    "slug": "psalm-130-5"
  },
  {
    "ref": "John 14:27",
    "refKo": "요한복음 14:27",
    "text": "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful.",
    "textKo": "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것 같지 아니하니라 너희는 마음에 근심도 말고 두려워하지도 말라",
    "slug": "john-14-27"
  },
  {
    "ref": "1 Peter 5:7",
    "refKo": "베드로전서 5:7",
    "text": "Cast all your worries on him, because he cares for you.",
    "textKo": "너희 염려를 다 주께 맡겨 버리라 이는 저가 너희를 권고하심이니라",
    "slug": "1-peter-5-7"
  },
  {
    "ref": "Hebrews 13:8",
    "refKo": "히브리서 13:8",
    "text": "Jesus Christ is the same yesterday, today, and forever.",
    "textKo": "예수 그리스도는 어제나 오늘이나 영원토록 동일하시니라",
    "slug": "hebrews-13-8"
  }
];
