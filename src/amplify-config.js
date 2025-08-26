import { Amplify } from 'aws-amplify';

// 你可以在 .env 檔設定以下變數（推薦）：
// REACT_APP_COGNITO_USER_POOL_ID=<你的 User Pool ID，如 ap-east-1_XXXXXXXXX>
// REACT_APP_COGNITO_USER_POOL_CLIENT_ID=<你的 App client (web) 的 Client ID>
// REACT_APP_COGNITO_DOMAIN=<你的 Hosted UI 網域，不含 https://，如 myapp-demo.auth.ap-east-1.amazoncognito.com>
// REACT_APP_COGNITO_REDIRECT_SIGN_IN=<登入成功回調網址，如 http://localhost:3000/>
// REACT_APP_COGNITO_REDIRECT_SIGN_OUT=<登出後回調網址，如 http://localhost:3000/>

// 若未透過 .env 設定，以下為占位預設值，請依實際環境填入：
const userPoolId = process.env.REACT_APP_COGNITO_USER_POOL_ID || 'ap-<region>_<your_user_pool_id>'; // 例：ap-east-1_XXXXXXXXX
const userPoolClientId = process.env.REACT_APP_COGNITO_USER_POOL_CLIENT_ID || '<your_user_pool_app_client_id>'; // 例：1h57kf5cpq17m0eml12EXAMPLE
const domain = process.env.REACT_APP_COGNITO_DOMAIN || '<your_cognito_domain>.auth.<region>.amazoncognito.com'; // 例：myapp-demo.auth.ap-east-1.amazoncognito.com（不含 https://）
const redirectSignIn = process.env.REACT_APP_COGNITO_REDIRECT_SIGN_IN || 'http://localhost:3000/'; // 與 Cognito App client 的 Callback URLs 完全一致
const redirectSignOut = process.env.REACT_APP_COGNITO_REDIRECT_SIGN_OUT || 'http://localhost:3000/'; // 與 Cognito App client 的 Sign-out URLs 完全一致

const amplifyConfig = {
  Auth: {
    Cognito: {
      userPoolId,
      userPoolClientId,
      loginWith: {
        oauth: {
          domain, // 不要包含 https://
          scopes: ['openid', 'email', 'profile'], // 需要更多權限可自行增加
          redirectSignIn: [redirectSignIn], // 建議使用陣列形式
          redirectSignOut: [redirectSignOut],
          responseType: 'code' // Authorization code grant（推薦）
        }
      }
    }
  }
};

Amplify.configure(amplifyConfig);

export default amplifyConfig;
