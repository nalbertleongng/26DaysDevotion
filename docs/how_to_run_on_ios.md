# 在 iOS 裝置上運行 26DaysDevotion

本指南說明如何在 iOS 裝置（iPhone / iPad）上運行 **26DaysDevotion** 專案。

---

## 環境需求

| 工具 | 說明 |
|------|------|
| **Mac 電腦** | iOS 開發必須使用 macOS |
| **Xcode** | 16.x 以上（從 App Store 安裝） |
| **Node.js** | 18.x 以上 |
| **npm** | 9.x 以上 |
| **Apple 開發者帳號** | 免費帳號即可（用於簽署，7 天有效） |

---

## 步驟

### 1. 進入專案目錄並安裝依賴

```bash
cd /path/to/26DaysDevotion
npm install
```

### 2. 建構網頁程式碼

```bash
npm run build
```

> 此指令將 React 程式碼編譯至 `dist/` 目錄。

### 3. 同步至 iOS 平台

```bash
npx cap sync ios
```

> 此指令將 `dist/` 中的檔案複製至 `ios/` 原生專案，並更新 Capacitor 外掛。

### 4. 開啟 Xcode 專案

```bash
npx cap open ios
```

Xcode 會自動開啟 `ios/App/App.xcworkspace`（注意是 `.xcworkspace`，不是 `.xcodeproj`）。

### 5. 設定簽署（Signing）

在 Xcode 中：

1. 左側專案導航欄點擊最上方的 **App** 專案
2. 選擇 **Signing & Capabilities** 分頁
3. 勾選 **Automatically manage signing**
4. 在 **Team** 下拉選單中選擇你的 Apple ID
5. 確認 **Bundle Identifier** 為 `com.albertleong.26daysdevotion`

> 如果出現簽署錯誤，請確認你的 Apple ID 已在 Xcode → Settings → Accounts 中登入。

### 6. 選擇目標裝置

在 Xcode 工具列上方，選擇執行目標：

- **模擬器**：從裝置列表中選擇任一 iPhone/iPad 模擬器
- **實體裝置**：用 USB 連接 iPhone/iPad，從列表中選擇你的裝置

### 7. 執行

點擊 Xcode 左上角的 **▶ 播放按鈕**（或按 `⌘ + R`）。

- **模擬器**：iOS 模擬器會自動啟動並安裝 App
- **實體裝置**：App 會安裝到你的 iPhone/iPad 上

> 首次在實體裝置執行時，需要在 iPhone/iPad 上前往 **設定 → 一般 → VPN 與裝置管理**，信任開發者憑證。

---

## 直接在模擬器執行（指令列快捷）

也可以不開啟 Xcode，直接透過指令列在模擬器執行：

```bash
# 建構 + 同步 + 開啟模擬器
npm run build && npx cap sync ios && npx cap run ios
```

> `npx cap run ios` 會列出可用的模擬器供選擇。

---

## 常見問題

**Q: `npx cap sync ios` 找不到 iOS 平台？**
A: 確認 `ios/` 目錄存在。如果不存在，執行 `npx cap add ios` 新增 iOS 平台。

**Q: Xcode 簽署失敗 "Failed to create provisioning profile"？**
A: 請確認 Bundle Identifier (`com.albertleong.26daysdevotion`) 未被他人註冊。如果已註冊，需更換一個唯一的 Bundle ID。

**Q: 影片無法播放？**
A: iOS WKWebView 不支援 iframe 嵌入 YouTube。App 會自動使用 `@capacitor/browser` 在外部瀏覽器開啟 YouTube 影片。

**Q: 免費開發者帳號的限制？**
A: 免費帳號簽署的 App 有效期為 **7 天**，過期後需重新安裝。付費開發者帳號有效期為 1 年。

**Q: 縮放功能在 iOS 上無法使用？**
A: WKWebView 的縮放行為與 Android WebView 不同。如果遇到問題，請參考 `docs/ios_zoom_analysis.md`。

---

*最後更新：2026-08-05*
