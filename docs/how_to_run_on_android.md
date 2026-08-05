# 在 Android 裝置上運行 26DaysDevotion

本指南說明如何在 Android 裝置（模擬器或實體手機）上運行 **26DaysDevotion** 專案。

---

## 環境需求

| 工具 | 說明 |
|------|------|
| **Node.js** | 18.x 以上 |
| **npm** | 9.x 以上 |
| **Android Studio** | Hedgehog (2023.1.1) 以上 |
| **Android SDK** | API 24 (Android 7.0) 以上 |

### 安裝 Android Studio

1. 前往 [developer.android.com/studio](https://developer.android.com/studio) 下載安裝
2. 安裝時選擇 **Default** 設定，會自動安裝最新 SDK
3. 完成後開啟 Android Studio，在 **SDK Manager** 中確認至少裝有 API 36 的 SDK Platform

### 設定環境變數（選用）

macOS / Linux 在 `~/.zshrc` 或 `~/.bashrc` 中加入：
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

---

## 方式一：在 Android 模擬器執行

### 1. 進入專案目錄並安裝依賴

```bash
cd /path/to/26DaysDevotion
npm install
```

### 2. 建構網頁程式碼

```bash
npm run build
```

### 3. 同步至 Android 平台

```bash
npx cap sync android
```

> 將 `dist/` 檔案同步至 `android/` 原生專案。

### 4. 建立模擬器（首次）

開啟 Android Studio，點擊右上角 **Device Manager** → **Create device**：

1. 選擇手機型號（建議 Pixel 6 或以上）
2. 選擇系統映像（建議 API 36，x86_64）
3. 完成建立後關閉

### 5. 執行

```bash
npx cap run android
```

> 指令會列出所有可用的模擬器和實體裝置，選擇目標即可。

或者用 Android Studio 開啟 `android/` 目錄，點擊 **▶ 執行**。

---

## 方式二：在實體 Android 手機執行

### 前置準備：手機設定

1. 前往 **設定 → 關於手機 → 軟體資訊**
2. 連續點擊 **版本號碼** 7 次，啟用 **開發者選項**
3. 回到 **設定 → 系統 → 開發者選項**
4. 開啟 **USB 偵錯**（USB Debugging）

### 步驟

1. 使用 USB 傳輸線將手機連接至電腦
2. 手機彈出「允許 USB 偵錯」時，點擊 **允許**

3. **確認裝置連線：**
   ```bash
   adb devices
   ```
   應顯示你的裝置（例如 `45736a53    device`）

4. **建構並同步：**
   ```bash
   npm run build
   npx cap sync android
   ```

5. **部署至指定手機：**
   ```bash
   npx cap run android --target 45736a53
   ```
   > `--target` 後方為 `adb devices` 顯示的裝置 ID

---

## 直接在 Android Studio 執行

如果不使用指令列，也可以全程在 Android Studio 操作：

1. 執行 `npm run build && npx cap sync android`
2. 開啟 Android Studio
3. **File → Open** → 選擇專案中的 `android/` 目錄
4. 等待 Gradle 同步完成
5. 點擊工具列 **▶ Run**（或按 `Ctrl + R`）
6. 選擇目標裝置並執行

---

## 常見問題

**Q: `adb` 指令找不到？**
A: 使用完整路徑：
- macOS: `~/Library/Android/sdk/platform-tools/adb`
- Windows: `C:\Users\<使用者>\AppData\Local\Android\Sdk\platform-tools\adb.exe`
- Linux: `~/Android/Sdk/platform-tools/adb`

或將 platform-tools 加入 PATH 環境變數。

**Q: 裝置顯示 `offline`？**
A: 請檢查手機螢幕，是否跳出「允許 USB 偵錯」的授權視窗。點擊「允許」後再試。

**Q: Gradle 報錯？**
A: 常見原因：
- 專案路徑包含中文或空格 → 移到不含空格的路徑
- JDK 版本不相容 → Android Studio 會自動管理 JDK，使用內建的即可
- 網路問題無法下載依賴 → 確認網路連線正常

**Q: 模擬器啟動失敗？**
A: 請確認：
- CPU 支援虛擬化技術（Intel VT-x / AMD SVM）
- BIOS 中已啟用虛擬化
- macOS 上不要同時開啟 Docker 和 Android 模擬器（可能衝突）

**Q: APK 安裝失敗？**
A: 請檢查手機：
- 儲存空間是否足夠
- 是否已允許「安裝未知來源應用程式」
- 現有版本是否衝突（先解除安裝舊版）

**Q: 地圖無法向左滾動？**
A: 請參考 `docs/map_scrolling_analysis.md` 中的分析。

---

*最後更新：2026-08-05*
