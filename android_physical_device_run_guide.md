# Android 實體裝置運行指南

本文件記錄了如何將 **26DaysDevotion** 專案部署並運行在透過 USB 連接的實體 Android 手機上。

## 前置準備
1. **手機設定**：確保手機已開啟「開發者選項」並啟用「USB 偵偵」（USB Debugging）。
2. **連線**：使用傳輸線將手機連接至電腦。
3. **環境變數**：確保電腦已安裝 Android SDK。

## 執行步驟

### 1. 確認裝置連線
首先，偵測電腦是否已識別您的手機：
```bash
# 使用 adb 工具列出已連接的裝置
~/Library/Android/sdk/platform-tools/adb devices
```
*註：您的裝置 ID 應列在其中（例如 `45736a53`）。*

### 2. 建置網頁程式碼
將 React 原始碼編譯為生產環境使用的靜態檔案：
```bash
npm run build
```

### 3. 同步至 Android 平台
將 `dist` 資料夾中的檔案同步到 Android 原生專案容器中，並更新外掛：
```bash
npx cap sync android
```

### 4. 部署並運行在指定手機
使用 Capacitor 指令將應用程式安裝到您的實體手機上：
```bash
# --target 後方接您的裝置 ID
npx cap run android --target 45736a53
```

## 常見問題
- **找不到 adb 指令**：請確保路徑正確（例如本文使用的是絕對路徑 `~/Library/Android/sdk/platform-tools/adb`）。
- **裝置離線**：請檢查手機螢幕，是否跳出「允許 USB 偵偵」的授權視窗，點擊「允許」。
- **Gradle 報錯**：通常是因為專案路徑包含空格或 Android Studio 設定問題，請確保環境配置正確。

---
*最後更新：2026-03-07*
