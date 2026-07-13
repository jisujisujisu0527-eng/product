// genesis-data.js
// 창세기 애니메이션 아카이브 데이터
// blog-data.js와 동일한 패턴을 따름 (id, videoId, ko/en 다국어 구조)
// 새 챕터를 추가할 때는 이 배열에 객체만 추가하면 됩니다.

const genesisChapters = [
    {
        id: 1,
        chapter: 1,
        verseRange: "창세기 1:1-2:3",
        videoId: "REPLACE_WITH_YOUTUBE_ID", // 유튜브 영상 ID (embed용)
        thumbnail: "", // 대표 썸네일 이미지 경로 (선택)
        characters: ["하나님"],
        ko: {
            title: "천지창조",
            excerpt: "하나님이 6일 동안 세상을 창조하시고 일곱째 날에 안식하신 이야기.",
            summary: "빛과 어둠, 하늘과 땅, 바다와 육지, 해와 달과 별, 동식물, 그리고 사람을 창조하신 창조의 순서를 다룹니다.",
            meditation: "우리가 사는 세상이 우연이 아니라 질서 있게 계획된 창조물이라는 사실을 묵상해봅시다."
        },
        en: {
            title: "The Creation",
            excerpt: "God creates the world in six days and rests on the seventh.",
            summary: "Covers the order of creation: light and darkness, sky and land, sea and earth, sun moon and stars, plants and animals, and humanity.",
            meditation: "Reflect on how the world we live in was not an accident, but an orderly, intentional creation."
        }
    },
    {
        id: 2,
        chapter: 2,
        verseRange: "창세기 2:4-25",
        videoId: "REPLACE_WITH_YOUTUBE_ID",
        thumbnail: "",
        characters: ["하나님", "아담", "하와"],
        ko: {
            title: "에덴동산과 아담, 하와",
            excerpt: "하나님이 아담을 흙으로 지으시고 에덴동산에 두시며, 하와를 만드신 이야기.",
            summary: "에덴동산의 모습, 아담에게 동물의 이름을 짓게 하신 일, 하와의 창조 과정을 다룹니다.",
            meditation: "사람과 사람 사이의 관계, 그리고 돕는 배필의 의미를 함께 생각해봅시다."
        },
        en: {
            title: "The Garden of Eden, Adam and Eve",
            excerpt: "God forms Adam from dust, places him in Eden, and creates Eve.",
            summary: "Covers the garden of Eden, Adam naming the animals, and the creation of Eve as a companion.",
            meditation: "Consider the meaning of companionship and relationship as God designed it."
        }
    },
    {
        id: 3,
        chapter: 3,
        verseRange: "창세기 3:1-24",
        videoId: "REPLACE_WITH_YOUTUBE_ID",
        thumbnail: "",
        characters: ["아담", "하와", "뱀"],
        ko: {
            title: "타락과 에덴동산에서의 추방",
            excerpt: "뱀의 유혹으로 선악과를 먹은 아담과 하와가 에덴동산에서 쫓겨난 이야기.",
            summary: "선악과를 먹은 죄의 결과와 그로 인한 하나님과 인간 관계의 단절, 그리고 회복의 약속을 다룹니다.",
            meditation: "죄가 가져오는 결과와 동시에 하나님이 예비하신 회복의 약속을 함께 묵상해봅시다."
        },
        en: {
            title: "The Fall and Expulsion from Eden",
            excerpt: "Tempted by the serpent, Adam and Eve eat the forbidden fruit and are banished from Eden.",
            summary: "Covers the consequences of sin, the broken relationship between God and humanity, and the promise of future restoration.",
            meditation: "Reflect on the consequences of sin alongside the promise of restoration God had already prepared."
        }
    }
];

// blog-data.js와 동일한 언어 폴백 로직
genesisChapters.forEach(item => {
    ['es', 'fr'].forEach(lang => {
        if (!item[lang]) {
            item[lang] = item['en'];
        }
    });
});
