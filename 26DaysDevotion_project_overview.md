# 26DaysDevotion — 專案完整掃描報告

> 掃描時間：2026-03-07（最後更新：2026-03-07 17:58）  
> 本地路徑：`/Users/ngtsangleong/Projects/26DaysDevotion`

---

## 📋 基本資訊

| 項目 | 內容 |
|------|------|
| **專案名稱** | 26DaysDevotion |
| **package.json name** | `26-days-devotion` |
| **版本** | `0.0.0` |
| **App ID (Capacitor)** | `com.albertleong.26daysdevotion` ✅ |
| **App Name (Capacitor)** | `26DaysDevotion` ✅ |
| **Git Remote** | `https://github.com/nalbertleongng/26DaysDevotion.git` ✅ |
| **目前 Branch** | `main` |

---

## ✅ 重新命名完成狀態

| 項目 | 狀態 |
|------|------|
| `package.json` name | ✅ `26-days-devotion` |
| `index.html` title / og:title | ✅ `26DaysDevotion` |
| `capacitor.config.ts` appName | ✅ `26DaysDevotion` |
| `capacitor.config.ts` appId | ✅ `com.albertleong.26daysdevotion` |
| Git Remote URL | ✅ `github.com/nalbertleongng/26DaysDevotion` |

> [!IMPORTANT]
> iOS/Android 原生專案中的 Bundle ID 可能需要手動在 Xcode / Android Studio 中同步更新，以確保與新 `appId` 一致。

---

## 🛠️ 技術架構

| 技術 | 版本 |
|------|------|
| **Framework** | React 18.3 |
| **語言** | TypeScript 5.8 |
| **建構工具** | Vite 5.4 |
| **行動裝置** | Capacitor 8（iOS + Android）|
| **Capacitor 外掛** | `@capacitor/browser` 8.0（用於原生平台開啟 YouTube）|
| **UI 元件** | shadcn/ui（Radix UI 為底，49 個 UI 元件）|
| **動畫** | Framer Motion 12 |
| **路由** | React Router DOM 6 |
| **資料查詢** | TanStack React Query 5 |
| **樣式** | Tailwind CSS 3.4 |
| **測試** | Vitest 4 + Testing Library |
| **開發 Port** | `8080`（Vite config 設定）|
| **路徑別名** | `@` → `./src` |

---

## 📁 專案結構

```
26DaysDevotion/
├── src/
│   ├── App.tsx                    # 路由設定（/, /privacy-policy, *）
│   ├── App.css                    # 全域 #root 樣式
│   ├── App.test.tsx               # App 測試
│   ├── main.tsx                   # 應用程式進入點
│   ├── index.css                  # 全域樣式（主題色彩、動畫）
│   ├── simple.test.ts             # 簡單測試
│   ├── vite-env.d.ts              # Vite 型別宣告
│   ├── pages/
│   │   ├── Index.tsx              # 首頁 → 直接渲染 JourneyMap
│   │   ├── NotFound.tsx           # 404 頁面
│   │   └── PrivacyPolicy.tsx      # 隱私政策頁面
│   ├── components/
│   │   ├── JourneyMap.tsx         # 主地圖元件（核心）
│   │   ├── DayMarker.tsx          # 地圖上的天數標記點
│   │   ├── DayModal.tsx           # 天數詳情彈出視窗
│   │   ├── WelcomeScreen.tsx      # 首次進入歡迎畫面
│   │   ├── ProgressBar.tsx        # 旅程進度面板（未使用，可移除）
│   │   ├── TreasureMarker.tsx     # 地圖上的寶藏標記
│   │   ├── TreasureModal.tsx      # 寶藏發現彈出視窗
│   │   ├── TreasureChestModal.tsx # 我的寶藏箱（未使用，可移除）
│   │   ├── NavLink.tsx            # 導覽連結元件
│   │   └── ui/                    # shadcn/ui 元件庫（49 個元件）
│   ├── data/
│   │   ├── journeyData.ts         # 26天旅程資料（主要內容）
│   │   └── treasureData.ts        # 寶藏資料（6個）
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── test/
│   │   └── setupTests.ts          # 測試設定
│   └── assets/
│       ├── journey-map.jpg        # 地圖圖片 第1部分（4364×3088，約 3.0 MB）
│       ├── journey-map-2.jpg      # 地圖圖片 第2部分（4364×3088，約 2.7 MB）
│       ├── journey-map_old.jpg    # 舊地圖圖片（備份）
│       └── journey-map-2_old.jpg  # 舊地圖圖片（備份）
├── index.html                     # 標題：26DaysDevotion
├── package.json
├── capacitor.config.ts
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── components.json                # shadcn/ui 設定
├── privacy-policy.md              # 隱私政策原始文件
├── youtube_id/                    # YouTube ID 相關資料
├── public/                        # 公開靜態資源
├── dist/                          # 建構輸出目錄
└── android/ & ios/                # Capacitor 原生專案
```

---

## 🗺️ 路由設定

| 路徑 | 頁面 | 說明 |
|------|------|------|
| `/` | `Index.tsx` | 主地圖頁面 |
| `/privacy-policy` | `PrivacyPolicy.tsx` | 隱私政策 |
| `*` | `NotFound.tsx` | 404 頁面 |

---

## 🧩 核心元件說明

### `JourneyMap.tsx`
主控元件，管理整體狀態：
- 顯示 2 張地圖圖片（4364×3088，比例 ≈ 1.413:1），可切換（Map 1 / Map 2）
- 地圖容器使用 `aspect-ratio: 4364/3088` 確保與圖片比例一致
- 外層容器使用 `h-[100dvh]` + `overflow-auto` 讓地圖在小螢幕可滾動查看
- 渲染 `DayMarker`（26個天數節點）
- 渲染 `TreasureMarker`（6個寶藏）
- 控制 `WelcomeScreen`、`DayModal`、`TreasureModal`
- 左上角顯示標題「與神一對一」
- **localStorage 存儲：**
  - `journeyProgress` → 已完成天數陣列
  - `journeyVisited` → 是否已訪問過
  - `foundTreasures` → 已找到寶藏 ID 陣列

### `DayMarker.tsx`
地圖上的天數標記點：
- 使用百分比定位 (`left: x%, top: y%`) 貼合地圖背景
- 支援三種狀態：已完成（綠色✓）、活動中（脈動光暈）、鎖定
- 支援拖曳模式（開發用途，用於調整位置）
- 依據四大階段 (`heart`/`prayer`/`scripture`/`life`) 顯示不同顏色
- Hover 時顯示地點名稱浮動標籤

### `DayModal.tsx`
天數詳情彈窗：
- 顯示：天數標題、所在階段、地點名稱、默想經文、描述
- YouTube 影片播放：
  - **Web 端**：使用 iframe 嵌入播放
  - **原生平台 (iOS/Android)**：顯示縮圖 + 播放按鈕，點擊後透過 `@capacitor/browser` 外開 YouTube
- 靈修筆記輸入（自動儲存至 `localStorage` `journeyNotes`，聚焦時高度擴展至 16rem）
- 標記完成 / 取消完成按鈕

### `WelcomeScreen.tsx`
首次進入畫面，顯示：
- 標題「與神一對一」
- 4個階段說明卡片
- 「開始旅程」按鈕

### `ProgressBar.tsx`（目前未使用）
- 顯示完成天數 / 26 及百分比進度條
- 100% 完成時顯示慶祝文字

### `TreasureChestModal.tsx`（目前未使用）
- 展示所有寶藏收藏（6個）
- 已找到者顯示聖經金句，未找到者顯示鎖定狀態

---

## 🎨 設計系統（index.css）

### 主題色彩（HSL 格式）

| Token | 用途 |
|-------|------|
| `--background` | 淡青色背景 (175 35% 85%) |
| `--primary` | 金琥珀色主色 (40 85% 55%) |
| `--secondary` | 柔珊瑚粉 (15 70% 75%) |
| `--accent` | 薰衣草紫 (280 40% 80%) |
| `--journey-mint` | 薄荷綠 (160 45% 80%) |

### 自訂動畫

| 動畫名稱 | 說明 |
|---------|------|
| `float` | 上下浮動效果 |
| `pulse-glow` | 脈動光暈（活動標記用） |
| `bounce-in` | 彈入效果 |
| `sparkle` | 閃爍效果 |

---

## 📊 資料結構

### `JourneyDay` 介面

```typescript
interface JourneyDay {
  day: number;
  title: string;
  location: string;
  description: string;
  scripture: string;
  position: { x: number; y: number }; // 地圖上的百分比位置
  phase: 'heart' | 'prayer' | 'scripture' | 'life';
  map: 1 | 2;
  youtubeVideoId?: string;
}
```

### `Treasure` 介面

```typescript
interface Treasure {
  id: string;
  map: 1 | 2;
  position: { x: number; y: number };
  scripture: string;
  reference: string;
}
```

### 旅程四大階段

| 階段 Key | 名稱 | 範圍 | 顏色 |
|---------|------|------|------|
| `heart` | 靈修心態與啟程 | 第1-6天 | coral |
| `prayer` | 禱告深化與對話 | 第8-13天 | gold |
| `scripture` | 讀經默想與更新 | 第15-20天 | lavender |
| `life` | 生命操練與恆契 | 第22-26天 | mint |

---

## 📅 26天旅程內容（完整清單）

### 🗺️ 地圖一（第1-14天）

#### 第一階段：靈修心態與啟程（第1-6天）

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 1 | 心靈對齊廣場 | 靈修的意義 | 路加福音 10:42 | ✅ |
| 2 | 愛慕花園 | 關係主導的靈修 | 何西阿書 6:6 | ✅ |
| 3 | 回憶溪谷 | 靈修日記操練 | 詩篇 143:5-6 | ✅ |
| 4 | 恩典之泉 | 回應神愛的邀請 | 約翰一書 4:10 | ✅ |
| 5 | 萬輪四向交匯點 | 愛神的四向度 | 馬可福音 12:30 | ✅ |
| 6 | 靜心湖 | 安靜操練 | 彼得前書 3:4 | ✅ |

#### 特別天：到教會敬拜

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 7 | 教會 | 到教會敬拜 | 詩篇 42:1-2 | ❌ |

#### 第二階段：禱告深化與對話（第8-13天）

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 8 | 天父之家 | 認識禱告的對象 | 路加福音 11:2 | ✅ |
| 9 | 雙向對話咖啡館 | 從「對神說話」到「與神對話」 | 何利來書 33:3 | ✅ |
| 10 | 天際步徑 | 與神對話操練 | 詩篇 103:8-11 | ✅ |
| 11 | 應許軍械庫 | 用神話語禱告 | 哥林多後書 1:20 | ✅ |
| 12 | 聖靈主題樂園 | 聖靈裡禱告 | 猶大書 1:20 | ✅ |
| 13 | 聖靈主題樂園 | 用靈禱告操練 | 以弗所書 6:18 | ✅ |

#### 特別天：到教會敬拜

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 14 | 教會 | 到教會敬拜 | 教會講道 | ❌ |

---

### 🗺️ 地圖二（第15-26天）

#### 第三階段：讀經默想與更新（第15-20天）

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 15 | 真理默想長廊 | 默想神話語 | 約書亞記 1:8 | ✅ |
| 16 | 詩篇公園 | 唱出神的話語 | 歌羅西書 3:16 | ✅ |
| 17 | 心弦音樂廳 | 默想唱經文操練 | 詩篇 23:1-3 | ✅ |
| 18 | 更新親王醫院 | 悔罪得更新恩典 | 馬太福音 9:12-13 | ✅ |
| 19 | 關鎖的花園 | 清除心靈雜草 | 雅各 4:12 | ✅ |
| 20 | 光明透視鏡 | 省察心靈操練 | 約翰福音 8:11 | ✅ |

#### 特別天：到教會敬拜

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 21 | 教會 | 教會崇拜 | 教會講道 | ❌ |

#### 第四階段：生命操練與恆契（第22-26天）

| 天 | 地點 | 標題 | 默想經文 | YouTube |
|----|------|------|---------|---------|
| 22 | 回眸恩典沙灘 | 回顧感恩操練 | 帖撒羅尼迦前書 5:18 | ✅ |
| 23 | 頌讚瀑布 | 獨處讚美操練 | 詩篇 63:3-4 | ✅ |
| 24 | 創造園林 | 投入大自然操練 | 詩篇 19:1 | ✅ |
| 25 | 童女燈油預備所 | 童女預備好油 | 馬太福音 25:4 | ✅ |
| 26 | 恆契朝聖路 | 與聖靈同工活在真理中 | 詩篇 84:5-7 | ✅ |

---

## 💎 寶藏資料（隱藏聖經金句）

| ID | 地圖 | 聖經金句 | 經文出處 |
|----|------|---------|---------|
| t1 | 地圖1 | 得智慧勝過得銀子，其利益強如精金。 | 箴言 3:14 |
| t2 | 地圖1 | 你的話是我腳前的燈，是我路上的光。 | 詩篇 119:105 |
| t3 | 地圖1 | 你要專心仰賴耶和華，不可倚靠自己的聰明。 | 箴言 3:5 |
| t4 | 地圖2 | 喜樂的心乃是良藥，憂傷的靈使骨枯乾。 | 箴言 17:22 |
| t5 | 地圖2 | 應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。 | 腓立比書 4:6 |
| t6 | 地圖2 | 神為愛他的人所預備的，是眼睛未曾看見，耳朵未曾聽見，人心也未曾想到的。 | 哥林多前書 2:9 |

---

## 🔧 建構與開發指令

```bash
# 啟動開發伺服器（Port 8080）
npm run dev

# 建構生產版本
npm run build

# 建構開發版本
npm run build:dev

# 預覽生產版本
npm run preview

# 執行測試
npm run test

# 執行帶 UI 的測試
npm run test:ui

# Lint 檢查
npm run lint

# 同步至 iOS（建構後執行）
npm run build && npx cap sync ios
```

---

## 📱 Capacitor 行動裝置設定

```typescript
// capacitor.config.ts
{
  appId: 'com.albertleong.26daysdevotion',  // ✅ 已更新
  appName: '26DaysDevotion',
  webDir: 'dist',
  ios: { contentInset: 'automatic' },
  android: { allowMixedContent: true, backgroundColor: '#ffffff' },
  plugins: { SplashScreen: { launchAutoHide: true } }
}
```

### 已安裝的 Capacitor 外掛

| 外掛 | 用途 |
|------|------|
| `@capacitor/browser` | 在原生平台開啟外部 YouTube 連結 |

---

## 📌 Git 狀態

| 項目 | 內容 |
|------|------|
| **Remote** | `https://github.com/nalbertleongng/26DaysDevotion.git` |
| **目前 Branch** | `main` |
| **最新 Commit** | `youtube problem try fix 1` |

### 最近 5 次 Commits

1. `ad7460b` youtube problem try fix 1
2. `f7a8b9f` first commit
3. `04cf10a` first commit
4. `49b204e` feat: 新增隱私權政策頁面、整合 YouTube 影片播放功能並更新應用程式名稱。
5. `b4d5247` feat: 新增隱私權政策頁面、整合 YouTube 影片播放功能並更新應用程式名稱。

---

## ⚠️ 注意事項

1. **地圖圖片比例**：圖片為 4364×3088 (≈ 1.413:1)，**非 16:9**，地圖容器需使用 `aspect-ratio: 4364/3088`。
2. **App.css**：`#root` 已移除 Vite 預設的 `max-width: 1280px` 限制，改為 `width: 100%; padding: 0`。
3. **YouTube 原生播放**：iOS WKWebView 不支援 iframe 嵌入 YouTube（Error 153），因此原生平台改用 `@capacitor/browser` 在外部瀏覽器開啟。
4. **背景音樂已移除**：`BackgroundMusic.tsx` 和所有 `bgm*.mp3` 檔案已刪除。
5. **未使用的元件**：`ProgressBar.tsx` 和 `TreasureChestModal.tsx` 仍在檔案中但未被引用，可視需要清理。
