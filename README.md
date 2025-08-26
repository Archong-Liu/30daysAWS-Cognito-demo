# Cognito 登入演示前端 (Amplify 版本)

這是一個使用 AWS Amplify 的 React 前端應用，用於演示 AWS Cognito 的登入流程。

## 功能

- 使用 AWS Amplify 的內建認證器進行登入
- 自動處理 OAuth 流程和 token 管理
- 顯示用戶信息和 JWT Token
- 安全的登出功能
- 自動會話刷新

## 安裝和運行

1. 安裝依賴：
```bash
npm install
```

2. 啟動開發服務器：
```bash
npm start
```

3. 在瀏覽器中打開 `http://localhost:3000`

## 配置

在使用此應用之前，你需要：

1. **設置 AWS Cognito User Pool**
   - 創建 User Pool
   - 配置 App Client
   - 設置回調 URL 為 `http://localhost:3000/`

2. **更新 Amplify 配置**
   在 `src/amplify-config.js` 中更新以下配置：
   ```javascript
   const amplifyConfig = {
     Auth: {
       region: 'ap-east-1',
       userPoolId: 'ap-east-1_xxxxxxxxx', // 你的 User Pool ID
       userPoolWebClientId: '3ojl660k5q0d5l5ut1etheifkc', // 你的 Client ID
       oauth: {
         domain: 'myapp-demo.auth.ap-east-1.amazoncognito.com',
         scope: ['openid', 'email', 'profile'],
         redirectSignIn: 'http://localhost:3000/',
         redirectSignOut: 'http://localhost:3000/',
         responseType: 'code'
       }
     }
   };
   ```

## 項目結構

```
cognito-demo/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Home.js          # 主頁面組件
│   ├── App.js               # 主應用組件
│   ├── App.css              # 應用樣式
│   ├── index.js             # 應用入口
│   ├── index.css            # 全局樣式
│   └── amplify-config.js    # Amplify 配置
├── package.json
└── README.md
```

## 主要功能

### 1. 自動認證流程
- Amplify 自動處理 OAuth 重定向
- 無需手動處理授權碼交換
- 自動管理 JWT Token

### 2. 用戶會話管理
- 自動檢查用戶登入狀態
- 會話持久化
- 自動 token 刷新

### 3. 安全功能
- 安全的登出
- Token 驗證
- 用戶信息顯示

## 使用說明

1. **登入**：使用 Amplify 的內建認證器進行登入
2. **查看用戶信息**：登入後會顯示用戶詳細信息
3. **獲取 Token**：點擊「獲取 JWT Token」按鈕查看當前的 token
4. **登出**：點擊「登出」按鈕安全退出

## 優勢

相比手動實現 OAuth 流程，使用 Amplify 的優勢：

- **更安全**：自動處理 token 存儲和刷新
- **更簡單**：無需手動處理重定向和回調
- **更可靠**：AWS 官方維護的庫
- **更完整**：包含完整的認證 UI 組件

## 注意事項

- 確保 Cognito User Pool 的 App Client 設置正確的回調 URL
- 在生產環境中，應該使用 HTTPS
- Amplify 會自動處理 token 存儲，無需手動管理

## 下一步

要進一步擴展此應用，你可以：

1. 添加用戶註冊功能
2. 實現密碼重置
3. 添加社交登入（Google、Facebook 等）
4. 集成其他 AWS 服務（API Gateway、Lambda 等）
