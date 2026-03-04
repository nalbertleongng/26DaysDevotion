export interface JourneyDay {
  day: number;
  title: string;
  location: string;
  description: string;
  scripture: string;
  position: { x: number; y: number };
  phase: 'heart' | 'prayer' | 'scripture' | 'life';
  map: 1 | 2;
  youtubeVideoId?: string;
}

export const journeyPhases = {
  heart: { name: '靈修心態與啟程', range: '第1-6天', color: 'coral' },
  prayer: { name: '禱告深化與對話', range: '第8-13天', color: 'gold' },
  scripture: { name: '讀經默想與更新', range: '第15-20天', color: 'lavender' },
  life: { name: '生命操練與恆契', range: '第22-26天', color: 'mint' },
};

export const journeyDays: JourneyDay[] =
  [
    {
      "day": 1,
      "title": "靈修的意義",
      "location": "心靈對齊廣場",
      "description": "讓我們領取這趟旅程的地圖，學習如何對準生命的導航系統，與神的心對齊。",
      "scripture": "路加福音 10:42",
      "position": {
        "x": 26.5,
        "y": 19.5
      },
      "phase": "heart",
      "map": 1,
      "youtubeVideoId": "eodIiFv3bzc"
    },
    {
      "day": 2,
      "title": "關係主導的靈修",
      "location": "愛慕花園",
      "description": "離開冰冷的任務，進入溫暖的「愛慕花園」，追尋一切不是因看必須，而是因為愛。",
      "scripture": "何西阿書 6:6",
      "position": {
        "x": 17.3,
        "y": 36.1
      },
      "phase": "heart",
      "map": 1,
      "youtubeVideoId": "htWZnJN6QK4"
    },
    {
      "day": 3,
      "title": "靈修日記操練",
      "location": "回憶溪谷",
      "description": "用靈修日記記錄神的作為和說話，讓每點水滴匯集成回憶溪谷。",
      "scripture": "詩篇 143:5-6",
      "position": {
        "x": 16.8,
        "y": 51.7
      },
      "phase": "heart",
      "map": 1,
      "youtubeVideoId": "y7EY7IZyQyc"
    },
    {
      "day": 4,
      "title": "回應神愛的邀請",
      "location": "恩典之泉",
      "description": "這裡清澈甘甜的泉水不是人挖掘的，而是神早已為人預備，主動邀請我們來暢飲。",
      "scripture": "約翰一書 4:10",
      "position": {
        "x": 18.5,
        "y": 64.8
      },
      "phase": "heart",
      "map": 1,
      "youtubeVideoId": "EHncntv-jJ0"
    },
    {
      "day": 5,
      "title": "愛神的四向度",
      "location": "萬輪四向交匯點",
      "description": "這裡有四條大道通往同一個目的地——愛神。讓我們從「盡心、盡性、盡意、盡力」四個向度，全面地實踐愛神。",
      "scripture": "馬可福音 12:30",
      "position": {
        "x": 19.4,
        "y": 84
      },
      "phase": "heart",
      "map": 1,
      "youtubeVideoId": "PmHusnSxkVQ"
    },
    {
      "day": 6,
      "title": "安靜操練",
      "location": "靜心湖",
      "description": "離開喧囂來到「靜心湖」，學習關掉外在和內在的噪音，單單享受與神的同在。",
      "scripture": "彼得前書 3:4",
      "position": {
        "x": 48.4,
        "y": 88.2
      },
      "phase": "heart",
      "map": 1,
      "youtubeVideoId": "goR3lXp_0Xs"
    },
    {
      "day": 7,
      "title": "到教會敬拜",
      "location": "教會",
      "description": "恭嘉你完成了第一周的旅程，記得到教會敬拜主",
      "scripture": "詩篇 42:1-2",
      "position": {
        "x": 38.1,
        "y": 55
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": ""
    },
    {
      "day": 8,
      "title": "認識禱告的對象",
      "location": "天父之家",
      "description": "讓心靈重新對焦禱告的對象，禱告的首要不是「說甚麼」，而是知道「對誰說」。",
      "scripture": "路加福音 11:2",
      "position": {
        "x": 48,
        "y": 36.4
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": "DUIwcyplpbA"
    },
    {
      "day": 9,
      "title": "從「對神說話」到「與神對話」",
      "location": "雙向對話咖啡館",
      "description": "將禱告從獨白到交流，與天父親密的雙向對話，在意衪的感受，聆聽衪的回應。",
      "scripture": "何利來書 33:3",
      "position": {
        "x": 50.4,
        "y": 19.3
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": "d2rQf43UZKQ"
    },
    {
      "day": 10,
      "title": "與神對話操練",
      "location": "天際步徑",
      "description": "這條步徑引領我們向上攀登，野越發開闊，沿途立著神話語的標記，讓我們藉與神對話不再定睛於腳下的崎嶇，而在於神的屬性。",
      "scripture": "詩篇 103:8-11",
      "position": {
        "x": 60,
        "y": 7.1
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": "V3gAsxtoGk8"
    },
    {
      "day": 11,
      "title": "用神話語禱告",
      "location": "應許軍械庫",
      "description": "參觀神的「應許軍械庫」，領取祂賜給我們最強大的屬靈武器——祂自己的話語。",
      "scripture": "哥林多後書 1:20",
      "position": {
        "x": 69.8,
        "y": 23
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": "HzZBm-Vcs8w"
    },
    {
      "day": 12,
      "title": "聖靈裡禱告",
      "location": "聖靈主題樂園",
      "description": "將在「聖靈主題樂園」逗留兩天，並入住園內八星級酒店「聖靈山莊」，先體驗三大遊樂設施：有「信心飛躍—雲霄過山車」讓聖靈接管禱告方向、「奧秘探險—聖靈城堡」藉著聖靈說出各樣的奧祕、「活水湧流—激流」讓聖靈活水泉源湧流。",
      "scripture": "猶大書1:20",
      "position": {
        "x": 80.2,
        "y": 31.6
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": "fhl4Tzzvd3g"
    },
    {
      "day": 13,
      "title": "用靈禱告操練",
      "location": "聖靈主題樂園",
      "description": "繼續在「聖靈主題樂園」體驗餘下三大遊樂設施：有「讚美飛揚—音樂旋轉木馬」讓聖靈點燃那自由真實的敬拜、「屬靈爭戰—雷射場」讓聖靈啟動那精準有能力禱告、「禱告不息—摩天輪」讓聖靈帶領那持續不斷的禱告連結。",
      "scripture": "以弗所書 6:18",
      "position": {
        "x": 65.4,
        "y": 78.9
      },
      "phase": "prayer",
      "map": 1,
      "youtubeVideoId": "ZCUL_PlnXYo"
    },
    {
      "day": 14,
      "title": "到教會敬拜",
      "location": "教會",
      "description": "恭嘉你完成了第二周的旅程，記得到教會敬拜主",
      "scripture": "教會講道",
      "position": {
        "x": 54.4,
        "y": 67.9
      },
      "phase": "scripture",
      "map": 1,
      "youtubeVideoId": ""
    },
    {
      "day": 15,
      "title": "默想神話語",
      "location": "真理默想長廊",
      "description": "真理默想長廊是沉浸式的體驗空間，學習放慢腳步，駐足停留，反覆咀嚼，讓真理深植心內。",
      "scripture": "約書亞記 1:8",
      "position": {
        "x": 50.2,
        "y": 26.5
      },
      "phase": "scripture",
      "map": 2,
      "youtubeVideoId": "qdv16ryJSvI"
    },
    {
      "day": 16,
      "title": "唱出神的話語",
      "location": "詩篇公園",
      "description": "在優美的詩篇公園裡，用詩章把神的話語豐豐富富的存在心裏，讓經文與我們的情感、想像力互動，帶來全新的領受。",
      "scripture": "歌羅西書 3:16",
      "position": {
        "x": 33.8,
        "y": 24.6
      },
      "phase": "scripture",
      "map": 2,
      "youtubeVideoId": "BhMezXIzEC8"
    },
    {
      "day": 17,
      "title": "默想唱經文操練",
      "location": "心弦音樂廳",
      "description": "不僅讓神的話語進入頭腦，透過默想和唱出來更觸動我們的心弦。",
      "scripture": "詩篇 23:1-3",
      "position": {
        "x": 22.3,
        "y": 29.8
      },
      "phase": "scripture",
      "map": 2,
      "youtubeVideoId": "Y8IUc3pSn08"
    },
    {
      "day": 18,
      "title": "悔罪得更新恩典",
      "location": "更新親王醫院",
      "description": "在更新親王醫院，面對生命的光照，領受赦免與醫治，讓靈命得著真正的更新。",
      "scripture": "馬太福音 9:12-13",
      "position": {
        "x": 22.4,
        "y": 40.4
      },
      "phase": "scripture",
      "map": 2,
      "youtubeVideoId": "bvZE3BgDvF8"
    },
    {
      "day": 19,
      "title": "清除心靈雜草",
      "location": "關鎖的花園",
      "description": "屬於我們的心靈花園，拔除「肉體情慾、眼目情慾、今生驕傲」這些雜草，有一口井總是被封閉不被污染，是專給王所享用的花園。",
      "scripture": "雅各 4:12",
      "position": {
        "x": 23,
        "y": 57.1
      },
      "phase": "scripture",
      "map": 2,
      "youtubeVideoId": "WWzv7ZQnlsM"
    },
    {
      "day": 20,
      "title": "省察心靈操練",
      "location": "光明透視鏡",
      "description": "進入溫暖的光明透視廳，在神接納的愛中，勇敢地進行心靈省察。這光不是為了灼傷我們，而是為了帶來潔淨與自由。",
      "scripture": "約翰福音 8:11",
      "position": {
        "x": 22.5,
        "y": 73.1
      },
      "phase": "scripture",
      "map": 2,
      "youtubeVideoId": "NI3OmOQb1bY"
    },
    {
      "day": 21,
      "title": "教會崇拜",
      "location": "教會",
      "description": "恭嘉你完成了第二周的旅程，記得到教會敬拜主",
      "scripture": "教會講道",
      "position": {
        "x": 26.6,
        "y": 85.9
      },
      "phase": "life",
      "map": 2,
      "youtubeVideoId": ""
    },
    {
      "day": 22,
      "title": "回顧感恩操練",
      "location": "回眸恩典沙灘",
      "description": "透過回顧沙灘上的足跡，發現隱藏的恩典，看見曾被懷抱著渡過的恩典之路。",
      "scripture": "帖撒羅尼迦前書 5:18",
      "position": {
        "x": 65.5,
        "y": 18.3
      },
      "phase": "life",
      "map": 2,
      "youtubeVideoId": "4aWoO1a33fg"
    },
    {
      "day": 23,
      "title": "獨處讚美操練",
      "location": "頌讚瀑布",
      "description": "來到隱藏的秘境「頌讚瀑布」，讚美是何等有力量的一道活泉，如瀑布不止息奔流。",
      "scripture": "詩篇 63:3-4",
      "position": {
        "x": 83.4,
        "y": 34.4
      },
      "phase": "life",
      "map": 2,
      "youtubeVideoId": "LRlz7oZvlZ8"
    },
    {
      "day": 24,
      "title": "投入大自然操練",
      "location": "創造園林",
      "description": "放鬆投入大自然，透過神的創造——天空、飛鳥、野花、螞蟻等，經歷神在萬有中",
      "scripture": "詩篇 19:1",
      "position": {
        "x": 83.8,
        "y": 69.3
      },
      "phase": "life",
      "map": 2,
      "youtubeVideoId": "20HsfCcU0eE"
    },
    {
      "day": 25,
      "title": "童女預備好油",
      "location": "童女燈油預備所",
      "description": "檢查我們的燈與油，學習做聰明的童女，在每一天的生活中持續與聖靈的關係，預備迎接新郎",
      "scripture": "馬太福音 25:4",
      "position": {
        "x": 73,
        "y": 68.1
      },
      "phase": "life",
      "map": 2,
      "youtubeVideoId": "xfij1CiE4Wo"
    },
    {
      "day": 26,
      "title": "與聖靈同工活在真理中",
      "location": "恆契朝聖路",
      "description": "「恆契」意思是持久堅持與神契合。朝聖路不是一次性，所以旅程不是結束，而是化為生活常態，在每個處境下與神新穌的相遇，與聖靈同工，活在真理中",
      "scripture": "詩篇 84:5-7",
      "position": {
        "x": 61,
        "y": 69
      },
      "phase": "life",
      "map": 2,
      "youtubeVideoId": "spwXIpJeB7Y"
    }
  ];