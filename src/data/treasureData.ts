export interface Treasure {
    id: string;
    map: 1 | 2;
    position: { x: number; y: number };
    scripture: string;
    reference: string;
}

export const treasures: Treasure[] = [
    // Map 1 Treasures
    {
        id: 't1',
        map: 1,
        position: { x: 35, y: 15 },
        scripture: '得智慧勝過得銀子，其利益強如精金。',
        reference: '箴言 3:14'
    },
    {
        id: 't2',
        map: 1,
        position: { x: 75, y: 60 },
        scripture: '你的話是我腳前的燈，是我路上的光。',
        reference: '詩篇 119:105'
    },
    {
        id: 't3',
        map: 1,
        position: { x: 10, y: 75 },
        scripture: '你要專心仰賴耶和華，不可倚靠自己的聰明。',
        reference: '箴言 3:5'
    },

    // Map 2 Treasures
    {
        id: 't4',
        map: 2,
        position: { x: 15, y: 20 },
        scripture: '喜樂的心乃是良藥，憂傷的靈使骨枯乾。',
        reference: '箴言 17:22'
    },
    {
        id: 't5',
        map: 2,
        position: { x: 85, y: 25 },
        scripture: '應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。',
        reference: '腓立比書 4:6'
    },
    {
        id: 't6',
        map: 2,
        position: { x: 50, y: 85 },
        scripture: '神為愛他的人所預備的，是眼睛未曾看見，耳朵未曾聽見，人心也未曾想到的。',
        reference: '哥林多前書 2:9'
    }
];
