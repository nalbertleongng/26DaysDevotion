# 在電腦上運行 26DaysDevotion

本指南說明如何在電腦（macOS / Windows / Linux）上以瀏覽器模式運行 **26DaysDevotion** 專案。

---

## 環境需求

| 工具 | 最低版本 | 說明 |
|------|---------|------|
| **Node.js** | 18.x 以上 | JavaScript 執行環境 |
| **npm** | 9.x 以上（隨 Node.js 安裝） | 套件管理器 |

### 安裝 Node.js

如果尚未安裝，請至 [nodejs.org](https://nodejs.org/) 下載 LTS 版本。

安裝完成後，在終端機（Terminal）確認版本：
```bash
node --version   # 應顯示 v18.x 以上
npm --version    # 應顯示 9.x 以上
```

---

## 步驟

### 1. 進入專案目錄

```bash
cd /path/to/26DaysDevotion
```

### 2. 安裝依賴套件

```bash
npm install
```

> 此指令會根據 `package-lock.json` 安裝所有需要的套件至 `node_modules/`。

### 3. 啟動開發伺服器

```bash
npm run dev
```

開發伺服器會在 **Port 8080** 啟動：

```
  VITE v5.4.19  ready in xxx ms

  ➜  Local:   http://localhost:8080/
  ➜  Network: http://192.168.x.x:8080/
```

在瀏覽器中開啟 `http://localhost:8080/` 即可看到應用程式。

- 程式碼修改會**自動熱更新**（Hot Module Replacement），無需手動刷新。

---

## 其他指令

### 建構生產版本

```bash
npm run build
```

輸出至 `dist/` 目錄，可供部署至靜態伺服器。

### 預覽生產版本

```bash
npm run preview
```

在本機預覽建構後的結果。

### 執行測試

```bash
npm run test
```

### 程式碼檢查

```bash
npm run lint
```

---

## 專案結構簡介

| 路徑 | 說明 |
|------|------|
| `src/pages/` | 頁面組件（Index, PrivacyPolicy, NotFound） |
| `src/components/` | 核心組件（JourneyMap, DayMarker, DayModal 等） |
| `src/data/` | 旅程與寶藏資料 |
| `src/assets/` | 地圖圖片 |
| `docs/` | 專案文件 |

詳見 `CLAUDE.md` 或 `docs/26DaysDevotion_project_overview.md`。

---

## 常見問題

**Q: `npm install` 報錯？**
A: 請確認 Node.js 版本為 18 以上。可嘗試刪除 `node_modules/` 後重新執行 `npm install`。

**Q: Port 8080 被佔用？**
A: 可修改 `vite.config.ts` 中的 `server.port` 設定，或關閉佔用該埠的程式。

**Q: 頁面顯示不正常？**
A: 請確認使用最新版 Chrome / Firefox / Safari / Edge 瀏覽器。React 18 需要現代瀏覽器支援。

---

*最後更新：2026-08-05*
