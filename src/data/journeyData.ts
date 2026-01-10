export interface JourneyDay {
  day: number;
  title: string;
  location: string;
  description: string;
  scripture: string;
  position: { x: number; y: number };
  phase: 'heart' | 'prayer' | 'scripture' | 'life';
  map: 1 | 2;
}

export const journeyPhases = {
  heart: { name: '靈修心態與啟程', range: '第1-6天', color: 'coral' },
  prayer: { name: '禱告深化與對話', range: '第8-13天', color: 'gold' },
  scripture: { name: '讀經默想與更新', range: '第15-20天', color: 'lavender' },
  life: { name: '生命操練與恆毅', range: '第22-26天', color: 'mint' },
};

export const journeyDays: JourneyDay[] =
  [
    {
      "day": 1,
      "title": "靈修的意義",
      "location": "心靈對話廣場",
      "description": "讓我們嘗試靈修週期起始的作為 and 靈魂系統與喜樂生命",
      "scripture": "路加福音 10:42",
      "position": {
        "x": 29.3,
        "y": 19.4
      },
      "phase": "heart",
      "map": 1
    },
    {
      "day": 2,
      "title": "關係主導的靈修",
      "location": "愛慕花園",
      "description": "進入溫暖的「愛慕花園」，追尋一切不是因看必須，而是因為愛",
      "scripture": "何西阿書 6:6",
      "position": {
        "x": 22.9,
        "y": 38.2
      },
      "phase": "heart",
      "map": 1
    },
    {
      "day": 3,
      "title": "靈修日記操練",
      "location": "回憶溪谷",
      "description": "用靈修日記記錄神的作為和祝語，讓每一點水滴集成回憶溪谷",
      "scripture": "詩篇 143:5-6",
      "position": {
        "x": 20.6,
        "y": 51.9
      },
      "phase": "heart",
      "map": 1
    },
    {
      "day": 4,
      "title": "回應神愛的邀請",
      "location": "恩典之泉",
      "description": "這裡滿溢著甜甜的泉水，不是人尋祂的；而是神早已為人預備",
      "scripture": "約翰一書 4:10",
      "position": {
        "x": 19.7,
        "y": 64.9
      },
      "phase": "heart",
      "map": 1
    },
    {
      "day": 5,
      "title": "愛神的四向度",
      "location": "萬輪四向交匯點",
      "description": "這裡有四條大道通往同一個目的地——愛神",
      "scripture": "馬可福音 12:30",
      "position": {
        "x": 23.2,
        "y": 82.7
      },
      "phase": "heart",
      "map": 1
    },
    {
      "day": 6,
      "title": "安靜操練",
      "location": "靜心湖",
      "description": "學習靜聽外在和內在的鋼琴，單單享受與神的同在",
      "scripture": "彼得前書 3:4",
      "position": {
        "x": 48.1,
        "y": 87.5
      },
      "phase": "heart",
      "map": 1
    },
    {
      "day": 7,
      "title": "愛慕對廣場",
      "location": "愛慕對廣場",
      "description": "在這裡學習對神的愛慕",
      "scripture": "詩篇 42:1-2",
      "position": {
        "x": 40.4,
        "y": 55.6
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 8,
      "title": "認識禱告的對象",
      "location": "天父之家",
      "description": "到天父家中認識禱告專情等著我們的主，帶來知道「內殿說」",
      "scripture": "路加福音 11:2",
      "position": {
        "x": 48,
        "y": 36.4
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 9,
      "title": "從「對神說話」到「與神對話」",
      "location": "雙向對話咖啡館",
      "description": "學習如何在安靜中與天父親密的雙向對話",
      "scripture": "何利來書 33:3",
      "position": {
        "x": 50.5,
        "y": 18.9
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 10,
      "title": "與神對話操練",
      "location": "大廟台旁",
      "description": "捕捉靈裡閃過的意念，沿途立「溝通石柱」的對話記錄",
      "scripture": "詩篇 103:8-11",
      "position": {
        "x": 59.7,
        "y": 11.8
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 11,
      "title": "用神話語禱告",
      "location": "應許草楼",
      "description": "參觀神的「應許草楼」，獲得屬於一種自己的話語",
      "scripture": "哥林多後書 1:20",
      "position": {
        "x": 64.9,
        "y": 23.7
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 12,
      "title": "聖靈裡禱告",
      "location": "聖靈主題樂園",
      "description": "進入住國內八星級酒店「聖靈山莊」，體驗三大遊樂設施",
      "scripture": "以弗所書 6:18",
      "position": {
        "x": 75.6,
        "y": 38.9
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 13,
      "title": "用靈禱告操練",
      "location": "聖靈主題樂園",
      "description": "靈禱告不是一時的禱告，讓聖靈帶領每時刻禱告不息的禱告生活",
      "scripture": "以弗所書 6:18",
      "position": {
        "x": 66.3,
        "y": 81.3
      },
      "phase": "prayer",
      "map": 1
    },
    {
      "day": 14,
      "title": "聖靈導遊",
      "location": "聖靈遊園巴士",
      "description": "讓聖靈帶領你遊覽整個園區",
      "scripture": "約翰福音 16:13",
      "position": {
        "x": 54.7,
        "y": 68.4
      },
      "phase": "scripture",
      "map": 1
    },
    {
      "day": 15,
      "title": "默想神話語",
      "location": "真理默想長廊",
      "description": "在真理默想長廊中，學習用神的話語深入默想，反覆思想、真誠深究心意",
      "scripture": "約書亞記 1:8",
      "position": {
        "x": 51.4,
        "y": 26.2
      },
      "phase": "scripture",
      "map": 2
    },
    {
      "day": 16,
      "title": "唱出神的話語",
      "location": "詩篇公園",
      "description": "在優美的詩篇公園裡，用詩章把神的話語變成音樂存在心裡",
      "scripture": "歌羅西書 3:16",
      "position": {
        "x": 33.3,
        "y": 25.2
      },
      "phase": "scripture",
      "map": 2
    },
    {
      "day": 17,
      "title": "默想唱經文操練",
      "location": "心弦音樂廳",
      "description": "不僅讓神的話語進入頭腦，透過默想和唱出來更觸動我們的心弦",
      "scripture": "詩篇 23:1-3",
      "position": {
        "x": 22.3,
        "y": 29.8
      },
      "phase": "scripture",
      "map": 2
    },
    {
      "day": 18,
      "title": "悔罪得更新恩典",
      "location": "更新殿王醫院",
      "description": "在更新殿王醫院，面對生命的光照，領受救恩與醫治，讓靈命得著真正的更新",
      "scripture": "馬太福音 9:12-13",
      "position": {
        "x": 22.4,
        "y": 40.4
      },
      "phase": "scripture",
      "map": 2
    },
    {
      "day": 19,
      "title": "清除心靈雜草",
      "location": "蘭圃的花園",
      "description": "進入我們的心靈花園，拔除「肉體情慾、眼目情慾、今生驕傲」這些雜草",
      "scripture": "雅各 4:12",
      "position": {
        "x": 23,
        "y": 57.1
      },
      "phase": "scripture",
      "map": 2
    },
    {
      "day": 20,
      "title": "省察心靈操練",
      "location": "光明透視鏡",
      "description": "進入溫暖的光明透視鏡，讓我們接受神行省察之旅，這並不是為了定罪",
      "scripture": "約翰福音 8:11",
      "position": {
        "x": 22.5,
        "y": 73.1
      },
      "phase": "scripture",
      "map": 2
    },
    {
      "day": 21,
      "title": "每日「天天靈糧」",
      "location": "教會",
      "description": "每聽「八點半」進深操練，在教會中與弟兄姊妹一起追求成長",
      "scripture": "使徒行傳 2:42",
      "position": {
        "x": 30.6,
        "y": 86.5
      },
      "phase": "life",
      "map": 2
    },
    {
      "day": 22,
      "title": "回顧感恩操練",
      "location": "回眸恩典沙灘",
      "description": "邀請你回顧恩典沙灘上的足印，看見恩典無處不在，真且具體懷抱著渡過的恩典之路",
      "scripture": "帖撒羅尼迦前書 5:18",
      "position": {
        "x": 65.5,
        "y": 18.3
      },
      "phase": "life",
      "map": 2
    },
    {
      "day": 23,
      "title": "獨處讚美操練",
      "location": "頌讚瀑布",
      "description": "來到頌讚瀑布前用「讚美的門」進入神的同在，如瀑布不止息湧流",
      "scripture": "詩篇 63:3-4",
      "position": {
        "x": 75.1,
        "y": 34.9
      },
      "phase": "life",
      "map": 2
    },
    {
      "day": 24,
      "title": "投入大自然操練",
      "location": "創造園林",
      "description": "歡迎投入大自然，遠離神的創造——天空、飛鳥、野花、鳥鶚等，經歷神在萬有中",
      "scripture": "詩篇 19:1",
      "position": {
        "x": 78.6,
        "y": 69.4
      },
      "phase": "life",
      "map": 2
    },
    {
      "day": 25,
      "title": "童女預備好油",
      "location": "童女燈油預備所",
      "description": "學習聰明的童女預備好油，在每一天的生活中持續與聖靈的關係預備迎接新郎",
      "scripture": "馬太福音 25:4",
      "position": {
        "x": 66.5,
        "y": 66.4
      },
      "phase": "life",
      "map": 2
    },
    {
      "day": 26,
      "title": "與聖靈同工活在真理中",
      "location": "盟契朝聖路",
      "description": "朝聖路不是一次性，所以旅程不是結束，而是化為生活常態，在每個處境下與神對話的相遇",
      "scripture": "詩篇 84:5-7",
      "position": {
        "x": 53.9,
        "y": 65.6
      },
      "phase": "life",
      "map": 2
    }
  ];
