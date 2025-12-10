# 🚀 GitHub Pages 部署指南

## 步驟一：準備 GitHub 帳號

1. 前往 [GitHub](https://github.com) 註冊或登入帳號
2. 確認你的 email 已經驗證

## 步驟二：創建新的儲存庫（Repository）

### 方法 A：使用 GitHub 網站

1. 登入 GitHub 後，點擊右上角的 `+` 號
2. 選擇 `New repository`
3. 填寫資訊：
   - **Repository name**: `dengue-fever-prevention`（或任何你喜歡的名稱）
   - **Description**: `登革熱防範資訊網 - 守護健康從了解開始`
   - **Public** 選項打勾（這樣才能使用 GitHub Pages）
   - **不要**勾選 "Add a README file"（我們已經有了）
4. 點擊 `Create repository`

### 方法 B：使用 GitHub CLI（需要安裝 gh）

```bash
gh repo create dengue-fever-prevention --public --description "登革熱防範資訊網"
```

## 步驟三：連接本地與遠端儲存庫

複製 GitHub 給你的 repository URL（類似：`https://github.com/你的用戶名/dengue-fever-prevention.git`）

在終端機執行：

```bash
cd "/Users/yangyijia/Downloads/VSCode/登革熱防治"

# 添加遠端儲存庫（請替換成你的 URL）
git remote add origin https://github.com/你的用戶名/dengue-fever-prevention.git

# 驗證遠端儲存庫
git remote -v

# 推送到 GitHub
git push -u origin main
```

## 步驟四：啟用 GitHub Pages

1. 進入你的儲存庫頁面
2. 點擊 `Settings`（設定）
3. 在左側選單找到 `Pages`
4. 在 **Source** 區域：
   - Branch: 選擇 `main`
   - Folder: 選擇 `/ (root)`
5. 點擊 `Save`
6. 等待 1-2 分鐘，頁面會顯示你的網站 URL：
   - `https://你的用戶名.github.io/dengue-fever-prevention/`

## 步驟五：測試網站

1. 點擊 GitHub Pages 提供的 URL
2. 確認所有功能正常：
   - ✅ 頁面切換
   - ✅ 動畫效果
   - ✅ 數據圖表
   - ✅ 回到頂部按鈕
   - ✅ 團隊成員卡片

## 🔄 後續更新流程

當你修改了檔案後，使用以下指令更新網站：

```bash
cd "/Users/yangyijia/Downloads/VSCode/登革熱防治"

# 查看修改的檔案
git status

# 添加所有修改
git add .

# 提交修改（請寫清楚修改內容）
git commit -m "描述你的修改內容"

# 推送到 GitHub
git push

# 等待 1-2 分鐘，網站會自動更新
```

## 📱 自訂網域（選用）

如果你有自己的網域，可以在 GitHub Pages 設定中：

1. 在 **Custom domain** 輸入你的網域
2. 在你的網域供應商設定 DNS：
   - 添加 CNAME 記錄指向 `你的用戶名.github.io`
3. 勾選 **Enforce HTTPS**

## 🐛 常見問題

### Q: 推送時要求輸入密碼？

從 2021 年起，GitHub 不再支援密碼驗證。你需要：

1. 使用 **Personal Access Token (PAT)**：
   - GitHub → Settings → Developer settings → Personal access tokens → Generate new token
   - 選擇 `repo` 權限
   - 複製 token（只會顯示一次！）
   - 推送時用 token 替代密碼

2. 或使用 **SSH**：
   ```bash
   # 生成 SSH key
   ssh-keygen -t ed25519 -C "your-email@example.com"
   
   # 複製 public key
   cat ~/.ssh/id_ed25519.pub
   
   # 到 GitHub → Settings → SSH and GPG keys → New SSH key
   # 貼上你的 public key
   
   # 修改 remote URL
   git remote set-url origin git@github.com:你的用戶名/dengue-fever-prevention.git
   ```

### Q: 網站顯示 404？

- 確認 GitHub Pages 已啟用
- 確認 branch 選擇正確（main）
- 等待 2-5 分鐘讓 GitHub 部署完成
- 檢查 repository 是 Public

### Q: CSS/JS 沒有載入？

- 確認 `index.html` 中的路徑都是相對路徑
- 目前的設定已經正確，CSS 內嵌在 HTML 中
- JS 檔案使用相對路徑：`script.js`、`dengue-data.js`

### Q: Chart.js 圖表不顯示？

- 確認網路連線正常（Chart.js 使用 CDN）
- 如果想要離線版本，下載 Chart.js 並放在專案中
- 修改 `<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>` 為本地檔案

## 📊 監控網站流量（選用）

可以加入 Google Analytics 來追蹤訪客：

```html
<!-- 在 </head> 前加入 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🎉 完成！

恭喜！你的登革熱防範資訊網現在已經在網路上公開了！

**分享你的網站：**
- 📧 Email 給朋友
- 📱 社群媒體分享
- 🎓 提交給老師或學校

---

如有任何問題，歡迎查看 [GitHub Pages 官方文件](https://docs.github.com/en/pages)
