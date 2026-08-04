# 26DaysDevotion — 專案完整掃描報告

> 掃描時間：2026-03-07（最後更新：2026-08-05）  
> 本地路徑：`/Users/ngtsangleong/github_sync/26DayDevotion_202607/26DaysDevotion`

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
| **語言** | TypeScript 5.8.3 |
| **建構工具** | Vite 5.4.19（使用 `@vitejs/plugin-react-swc`） |
| **行動裝置** | Capacitor 8（iOS + Android） |
| **Capacitor 外掛** | `@capacitor/browser` 8.0（用於原生平台開啟 YouTube） |
| **UI 元件** | shadcn/ui（Radix UI 為底，46 個 UI 元件 + 4 個輔助檔案） |
| **動畫** | Framer Motion 12.24.8 |
| **路由** | React Router DOM 6.30.1 |
| **資料查詢** | TanStack React Query 5.83.0 |
| **樣式** | Tailwind CSS 3.4.17 |
| **測試** | Vitest 4.0.17 + Testing Library |
| **開發 Port** | `8080`（Vite config 設定） |
| **路徑別名** | `@` → `./src` |
| **縮放/平移** | `react-zoom-pan-pinch` 3.7.0 |
| **表單驗證** | `react-hook-form` 7.61.1 + `zod` 3.25.76 |
| **Toast 通知** | `sonner` 1.7.4 + shadcn/ui toast |
| **主題** | `next-themes` 0.3.0 |
| **圖示** | `lucide-react` 0.462.0 |

### 其他值得注意的依賴

| 依賴 | 用途 |
|------|------|
| `@tailwindcss/typography` | Tailwind 排版外掛 |
| `lovable-tagger` | 開發模式下的組件標記工具 |
| `date-fns` | 日期處理 |
| `cmdk` | 命令面板 |
| `recharts` | 圖表 |
| `embla-carousel-react` | 輪播元件 |
| `input-otp` | OTP 輸入 |
| `react-day-picker` | 日期選擇器 |
| `react-resizable-panels` | 可調整大小的面板 |
| `vaul` | 抽屜元件 |

---

## 📁 專案結構

```
26DaysDevotion/
├── src/
│   ├── App.tsx                    # 路由設定（/, /privacy-policy, *）+ QueryClientProvider + TooltipProvider
│   ├── App.css                    # 全域 #root 樣式（含 Vite 預設殘留樣式）
│   ├── App.test.tsx               # App 煙霧測試
│   ├── main.tsx                   # 應用程式進入點
│   ├── index.css                  # 全域樣式（主題色彩、動畫、safe-area）
│   ├── simple.test.ts             # 簡單數學測試（確認 Vitest 運作）
│   ├── vite-env.d.ts              # Vite 型別宣告
│   ├── pages/
│   │   ├── Index.tsx              # 首頁 → 直接渲染 JourneyMap
│   │   ├── NotFound.tsx           # 404 頁面
│   │   └── PrivacyPolicy.tsx      # 隱私政策頁面（使用 ScrollArea）
│   ├── components/
│   │   ├── JourneyMap.tsx         # 主地圖元件（核心）— 含縮放/平移/換地圖
│   │   ├── DayMarker.tsx          # 地圖上的天數標記點（含拖曳支援）
│   │   ├── DayModal.tsx           # 天數詳情彈出視窗
│   │   ├── WelcomeScreen.tsx      # 首次進入歡迎畫面
│   │   ├── ProgressBar.tsx        # 旅程進度面板（未使用，可移除）
│   │   ├── TreasureMarker.tsx     # 地圖上的寶藏標記（含動畫粒子）
│   │   ├── TreasureModal.tsx      # 寶藏發現彈出視窗
│   │   ├── TreasureChestModal.tsx # 我的寶藏箱（未使用，可移除）
│   │   ├── NavLink.tsx            # 導覽連結元件（未使用，可移除）
│   │   └── ui/                    # shadcn/ui 元件庫（46 個元件 + toaster/sonner/use-toast）
│   ├── data/
│   │   ├── journeyData.ts         # 26天旅程資料（主要內容）+ journeyPhases
│   │   └── treasureData.ts        # 寶藏資料（6個，每地圖3個）
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts               # cn() 工具函數（clsx + tailwind-merge）
│   ├── test/
│   │   └── setupTests.ts          # 測試設定（jest-dom + matchMedia mock）
│   └── assets/
│       ├── journey-map.jpg        # 地圖圖片 第1部分（4364×3088，約 3.0 MB）
│       ├── journey-map-2.jpg      # 地圖圖片 第2部分（4364×3088，約 2.7 MB）
│       ├── journey-map_old.jpg    # 舊地圖圖片備份（約 372 KB）
│       └── journey-map-2_old.jpg  # 舊地圖圖片備份（約 331 KB）
├── index.html                     # 標題：26DaysDevotion，含 iOS meta tags
├── package.json
├── package-lock.json              # npm lockfile
├── bun.lockb                      # Bun lockfile（支援雙套件管理器）
├── capacitor.config.ts
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── eslint.config.js               # ESLint v9 flat config
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── components.json                # shadcn/ui 設定
├── privacy-policy.md              # 隱私政策原始文件
├── README.md                      # Lovable 起始模板 README
├── android_physical_device_run_guide.md  # Android 實體裝置部署指南
├── run_in_Android_walkthrough.md         # Android 模擬器部署步驟
├── map_scrolling_analysis.md             # Android 地圖滾動問題分析
├── ios_zoom_analysis.md                  # iOS 縮放行為分析
├── youtube_id/                    # YouTube ID 對照 CSV
│   └── youtube_videos.csv
├── public/                        # 公開靜態資源
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
├── dist/                          # 建構輸出目錄（gitignored）
└── android/ & ios/                # Capacitor 原生專案
```

---

## 🗺️ 路由設定

| 路徑 | 頁面 | 說明 |
|------|------|------|
| `/` | `Index.tsx` | 主地圖頁面 |
| `/privacy-policy` | `PrivacyPolicy.tsx` | 隱私政策 |
| `*` | `NotFound.tsx` | 404 頁面 |

App 包裹在 `QueryClientProvider`、`TooltipProvider`、`BrowserRouter` 中，並同時掛載 shadcn/ui `<Toaster />` 和 `<Sonner />` 兩套 toast 系統。

---

## 🧩 核心元件說明

### `JourneyMap.tsx`
主控元件，管理整體狀態：

- 顯示 2 張地圖圖片（4364×3088，比例 ≈ 1.413:1），可切換（地圖一 / 地圖二）
- 地圖切換使用左右箭頭按鈕 + 底部圓點指示器（「地圖 X/2」）
- 地圖切換時使用 `AnimatePresence` + framer-motion opacity 過渡（0.5s）
- **縮放/平移**：使用 `react-zoom-pan-pinch` 的 `TransformWrapper` / `TransformComponent`
  - 縮放範圍：0.5x – 4x
  - 支援雙擊縮放、滾輪縮放、拖曳平移
  - 右上角浮動面板顯示縮放控制按鈕（+, −, 重置）
- 渲染 `DayMarker`（26個天數節點），使用 `pointer-events-none` 容器 + `pointer-events-auto` 子元素模式
- 渲染 `TreasureMarker`（6個寶藏），已找到的寶藏自動隱藏
- 控制 `WelcomeScreen`、`DayModal`、`TreasureModal`
- 左上角固定顯示標題徽章「與神一對一」/「26天靈命成長之旅」
- `localDays` 狀態支援 HMR 開發時動態同步旅程資料
- **localStorage 存儲：**
  - `journeyProgress` → 已完成天數陣列
  - `journeyVisited` → 是否已訪問過
  - `foundTreasures` → 已找到寶藏 ID 陣列

### `DayMarker.tsx`
地圖上的天數標記點：

- 使用百分比定位 (`left: x%, top: y%`) 貼合地圖背景，`translate(-50%, -50%)` 置中
- 支援三種狀態：已完成（綠色✓）、活動中（脈動光暈 + 階段顏色）、鎖定（淡化）
- 依據四大階段 (`heart`/`prayer`/`scripture`/`life`) 顯示不同顏色
- Hover 時放大 1.2x 並顯示地點名稱浮動標籤（`MapPin` 圖示）
- Spring 入場動畫：`stiffness: 260, damping: 20`，延遲與天數成正比（`day * 0.05s`）
- **拖曳模式**（開發用途）：接受 `isDraggable` / `onDragEnd` props，啟用 framer-motion drag，在 `.map-content-container` 內計算新百分比位置。目前渲染中未啟用拖曳

### `DayModal.tsx`
天數詳情彈窗：

- 標題區：漸層橫幅（primary→secondary），顯示階段名稱+範圍、天數、標題
- 顯示區塊：地點名稱、默想經文、描述
- YouTube 影片播放：
  - **Web 端**：使用 iframe 嵌入播放（`playsinline=1&rel=0`）
  - **原生平台 (iOS/Android)**：顯示縮圖 + 播放按鈕，點擊後透過 `@capacitor/browser` 外開 YouTube
- 靈修筆記輸入：自動儲存至 `localStorage` `journeyNotes`（`{ [dayNumber]: noteText }`），聚焦時高度從 8rem 動畫擴展至 16rem
- 標記完成 / 取消完成按鈕（綠色 RotateCcw / 琥珀色 Check 圖示）
- Spring 進出動畫：`damping: 25, stiffness: 300`，scale 0.8→1

### `WelcomeScreen.tsx`
首次進入畫面，顯示：

- 全螢幕固定覆蓋，漸層背景（teal → background → mint）
- 徽章「26天靈命成長之旅」
- 標題「與神一對一」（4xl/5xl，粗體）
- 副標題「踏上探索信仰的奇妙旅程」
- 4個階段說明卡片（2×2 網格，各 0.1s 延遲動畫入場）
- 「開始旅程」按鈕（Sparkles 圖示，琥珀色，`shadow-glow`）
- 頁尾文字：「點擊地圖上的標記，開始你的每日探索」
- 離開動畫：opacity 0.5s 淡出

### `TreasureMarker.tsx`
地圖上的寶藏標記：

- 脈動黃色光暈動畫（scale 1-1.5, opacity 0.3-0.7）
- Sparkles 圖示 + 兩個微小星形粒子動畫
- 已找到的寶藏自動隱藏（`return null`）

### `TreasureModal.tsx`
發現寶藏時彈出的視窗：

- 金黃色主題
- 標題「發現寶藏！」
- 顯示聖經金句（引號格式）及經文出處
- 「收藏寶藏」關閉按鈕

### `ProgressBar.tsx`（目前未使用）
- 顯示完成天數 / 26 及百分比進度條
- 漸層動畫進度條（coral → amber → lavender）
- 100% 完成時顯示 Trophy 圖示及慶祝文字

### `TreasureChestModal.tsx`（目前未使用）
- 展示所有寶藏收藏（6個），80vh 高度，2 欄網格
- 已找到者顯示聖經金句，未找到者顯示鎖定狀態
- 頁首顯示進度計數器

### `NavLink.tsx`（目前未使用）
- react-router-dom `NavLink` 的向下相容包裝器
- 支援舊式 `activeClassName` / `pendingClassName` props 模式

---

## 🎨 設計系統（index.css）

### 主題色彩（HSL 格式）

| Token | 用途 | HSL 值 |
|------|------|--------|
| `--background` | 淡青色背景 | 175 35% 85% |
| `--foreground` | 深棕色前景文字 | 25 30% 20% |
| `--primary` | 金琥珀色主色 | 40 85% 55% |
| `--secondary` | 柔珊瑚粉 | 15 70% 75% |
| `--accent` | 薰衣草紫 | 280 40% 80% |
| `--muted` | 柔和背景 | 175 25% 90% |
| `--radius` | 圓角 | 1rem |

### 旅程專屬色彩 Token

| Token | HSL 值 |
|------|--------|
| `--journey-teal` | 175 40% 75% |
| `--journey-gold` | 40 85% 55% |
| `--journey-coral` | 15 70% 70% |
| `--journey-lavender` | 280 40% 80% |
| `--journey-mint` | 160 45% 80% |
| `--journey-cream` | 45 60% 95% |

### 標記色彩 Token

| Token | 用途 | HSL 值 |
|------|------|--------|
| `--marker-active` | 活動中標記 | 40 90% 50% |
| `--marker-completed` | 已完成標記 | 145 60% 45% |
| `--marker-locked` | 鎖定標記 | 175 15% 70% |

### 陰影 Token

| Token | 用途 |
|------|------|
| `--shadow-warm` | 暖色調陰影 |
| `--shadow-glow` | 發光效果陰影 |
| `--shadow-card` | 卡片陰影 |

### 自訂動畫

| 動畫名稱 | 說明 |
|---------|------|
| `float` | 上下浮動效果（0 → -8px → 0，3s 循環） |
| `pulse-glow` | 脈動光暈（活動標記用，2s 循環） |
| `bounce-in` | 彈入效果（0 → 1.1 → 1，0.5s） |
| `sparkle` | 閃爍效果（旋轉+縮放+透明度，1.5s 循環） |

### Safe Area 支援

CSS `env(safe-area-inset-*)` 應用於 `body` padding，支援 iOS 瀏海/底部手勢區域。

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
| 9 | 雙向對話咖啡館 | 從「對神說話」到「與神對話」 | 耶利米書 33:3 | ✅ |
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
| 19 | 關鎖的花園 | 清除心靈雜草 | 雅各書 4:12 | ✅ |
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

## 🏗️ 建構與開發工具

### Vite 設定
- 使用 `@vitejs/plugin-react-swc`（SWC 編譯，比 Babel 更快）
- 開發模式下使用 `lovable-tagger` 進行組件標記
- Dev Server：`host: "::"`（支援 IPv6），Port `8080`
- 路徑別名：`@` → `./src`

### 套件管理器
- `package-lock.json`（npm）和 `bun.lockb`（Bun）同時存在
- 支援 npm 或 Bun 進行套件安裝

### TypeScript 設定
- `tsconfig.json`：參考 `tsconfig.app.json` 和 `tsconfig.node.json`
- App 設定：target ES2020，module ESNext，JSX react-jsx
- 寬鬆嚴格度：`strict: false`，`noImplicitAny: false`，`noUnusedLocals: false`
- Node 設定（vite.config.ts）：`strict: true`

### ESLint
- ESLint v9 flat config 格式
- 使用 `@eslint/js` + `typescript-eslint` + `react-hooks` + `react-refresh`
- `no-unused-vars` 已關閉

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

### index.html iOS 設定
- `<meta name="apple-mobile-web-app-capable" content="yes">`
- `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">`
- `<meta name="viewport" ... viewport-fit=cover>`（支援全螢幕顯示）

---

## 📌 Git 狀態

| 項目 | 內容 |
|------|------|
| **Remote** | `https://github.com/nalbertleongng/26DaysDevotion.git` |
| **目前 Branch** | `main` |
| **最新 Commit** | `2ffe9d3` — 加入 放大縮小按鈕 |

### 最近 5 次 Commits

1. `2ffe9d3` 加入 放大縮小按鈕
2. `ff4a7d0` android screen big problem fixed
3. `66c9d2c` 為android 手機調正前，commit
4. `74ba3bf` 移除背景音樂，換頁按鍵更改位置
5. `ad7460b` youtube problem try fix 1

### 完整 Commit 歷史（15 次）

6. `f7a8b9f` first commit
7. `04cf10a` first commit
8. `49b204e` feat: 新增隱私權政策頁面、整合 YouTube 影片播放功能並更新應用程式名稱。
9. `b4d5247` feat: 新增隱私權政策頁面、整合 YouTube 影片播放功能並更新應用程式名稱。
10. `a0ac6fe` add youtube
11. `6fa16ef` 加入音樂，寶箱收集經文
12. `2c3086d` 修正文字，移除測試時用的按鍵，放大筆記輸入框。
13. `8ae86d3` 新增android 手機版
14. `effb503` Ios ipad and iphone 位置調整完成
15. `0288fa7` 完成day point 按鈕 位置調整

---

## 📄 專案文件

| 文件 | 說明 |
|------|------|
| `26DaysDevotion_project_overview.md` | 本專案完整掃描報告 |
| `README.md` | Lovable 起始模板 README（未自訂） |
| `privacy-policy.md` | 隱私政策全文（最後更新 2026-01-25） |
| `android_physical_device_run_guide.md` | Android 實體裝置透過 USB/ADB 部署指南 |
| `run_in_Android_walkthrough.md` | Android 模擬器建構與部署步驟 |
| `map_scrolling_analysis.md` | Android 地圖左側無法滾動問題分析（flex justify-center 導致內容偏移至負空間） |
| `ios_zoom_analysis.md` | iOS 縮放行為分析（WKWebView vs Android WebView 差異） |

---

## ⚠️ 注意事項

1. **地圖圖片比例**：圖片為 4364×3088 (≈ 1.413:1)，**非 16:9**，地圖容器需使用 `aspect-ratio: 4364/3088`。
2. **App.css**：`#root` 已移除 Vite 預設的 `max-width: 1280px` 限制，改為 `width: 100%; padding: 0`。檔案仍含 Vite 樣板殘留樣式（`.logo`、`.card`、`.read-the-docs`），可考慮清理。
3. **YouTube 原生播放**：iOS WKWebView 不支援 iframe 嵌入 YouTube（Error 153），因此原生平台改用 `@capacitor/browser` 在外部瀏覽器開啟。
4. **背景音樂已完全移除**：`BackgroundMusic.tsx` 和所有 `bgm*.mp3` 檔案已刪除，`src/assets/` 中不再有任何音訊檔案。
5. **未使用的元件**（死碼，可視需要清理）：
   - `ProgressBar.tsx` — 進度條元件
   - `TreasureChestModal.tsx` — 寶藏收藏總覽
   - `NavLink.tsx` — react-router-dom 向下相容包裝器
6. **縮放/平移**：使用 `react-zoom-pan-pinch` 實現地圖縮放（0.5x-4x）與平移，雙擊/滾輪/按鈕三種操作方式。
7. **雙套件管理器支援**：`package-lock.json`（npm）和 `bun.lockb`（Bun）同時存在，可使用任一管理器。
8. **lovable-tagger**：開發模式下載入的組件標記外掛，由 Lovable 平台自動注入。
9. **index.html iOS 支援**：已加入 `apple-mobile-web-app-capable`、`apple-mobile-web-app-status-bar-style` 和 `viewport-fit=cover` 以支援 iOS 全螢幕 PWA 模式。
10. **無 CI/CD**：專案沒有 `.github/` 目錄，無 GitHub Actions 或其他自動化流程。
11. **無 CLAUDE.md**：專案根目錄沒有 CLAUDE.md 設定檔。
12. **測試覆蓋率低**：僅有 2 個基礎測試（App 煙霧測試 + 數學運算確認），無實際功能測試。
