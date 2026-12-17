#!/usr/bin/env python3
"""Appends the 13th youth lesson (1 Corinthians 4:1-2) to sunday-school-data.js.

Kept as a one-off helper so the JSON stays escaped correctly; delete freely.
"""

import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PATH = os.path.join(ROOT, "sunday-school-data.js")

lesson = {
    "id": "seed-1cor-4-1-2",
    "seed": True,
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
}

src = open(PATH, encoding="utf-8").read().rstrip()
assert src.endswith("];"), src[-40:]
body = src[: -len("];")].rstrip()
assert body.endswith("}")
text = body + ",\n" + json.dumps(lesson, ensure_ascii=False, indent=2) + "\n];\n"
open(PATH, "w", encoding="utf-8").write(text)
print("appended; lessons now:", text.count('"id": "seed-'))
