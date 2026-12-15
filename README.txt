智慧值班排班系統｜網頁版 V2（可安裝 PWA）

本版沿用 V1 的排班功能，新增：
- PWA 網頁應用程式設定（manifest）。
- Service Worker 靜態資源快取，首次連線載入後可離線開啟。
- iPhone／Android／電腦加入主畫面或安裝。
- 手機圖示與啟動畫面所需圖檔。
- 網路狀態提示。
- 原有 localStorage 資料儲存、CSV 匯出、JSON 備份／還原。

一、先在電腦測試
1. 解壓縮 ZIP。
2. 將整個資料夾放到靜態網站主機，必須以 HTTPS 網址開啟（localhost 開發測試除外）。
3. 不要只單獨上傳 index.html；manifest、sw.js 和圖示也要一起上傳。
4. 首次開啟時保持網路連線，讓瀏覽器完成離線快取。

二、部署到 GitHub Pages（免費靜態託管）
1. 登入 GitHub，建立一個新的 Public repository，例如 smart-shift-roster。
2. 將本 ZIP 解壓縮後的所有檔案上傳到 repository 根目錄。
3. 進入 repository 的 Settings → Pages。
4. 在 Build and deployment 選擇 Deploy from a branch。
5. Branch 選 main，資料夾選 /(root)，按 Save。
6. 等待 GitHub Pages 完成部署，取得 GitHub 提供的 HTTPS 網址。
7. 用該 HTTPS 網址開啟網頁；之後可加入手機主畫面。

三、手機安裝
iPhone／iPad：
1. 使用 Safari 開啟已部署的 HTTPS 網址。
2. 點選「分享」圖示。
3. 選擇「加入主畫面」。
4. 按「加入」。之後可從主畫面像 APP 一樣開啟。

Android：
1. 使用 Chrome 開啟 HTTPS 網址。
2. 點選「安裝應用程式」或瀏覽器選單中的「加到主畫面」。
3. 依畫面指示完成安裝。

電腦：
Chrome／Edge 開啟網站後，若瀏覽器顯示安裝圖示，可點選安裝。

重要限制與資料安全：
- 我已建立可部署的 PWA 網頁檔案，但尚未替你上傳到 GitHub 或取得公開網址；部署需要你自己的 GitHub 帳號及操作授權。
- 資料存在每一台裝置自己的瀏覽器 localStorage，不會跨裝置同步。若要換裝置，請先在舊裝置匯出 JSON，再於新裝置還原。
- 清除網站資料、重設瀏覽器或移除瀏覽器設定可能造成資料遺失，請定期備份。
- 首次載入必須連線；完成快取後可離線開啟。若更新網頁版本，可能需重新連線載入新版。
- 排班開始日前週末的既有值班資料尚未納入，跨起始日前週末的第一週連續性請人工確認。
- 本版為 PWA 網頁，不是已上架 App Store 或 Google Play 的原生 APP。
