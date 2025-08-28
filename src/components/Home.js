import React, { useState, useEffect } from 'react';
import { getCurrentUser, fetchAuthSession, signOut, signInWithRedirect } from 'aws-amplify/auth';

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.log('用戶未登入:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      // 觸發 Hosted UI 全域登出，Cognito 會重導回 redirectSignOut
      await signOut();
      setUser(null);
    } catch (error) {
      console.error('登出錯誤:', error);
      alert('登出發生錯誤：' + (error?.message || String(error)) + '\n請以無痕模式測試或暫停瀏覽器擴充程式後再試。');
    }
  };

  const handleGetToken = async () => {
    try {
      const session = await fetchAuthSession();
      const idToken = session.tokens?.idToken?.toString();
      const accessToken = session.tokens?.accessToken?.toString();
      
      console.log('ID Token:', idToken);
      console.log('Access Token:', accessToken);
      
      alert('Token 已獲取並顯示在控制台中！');
    } catch (error) {
      console.error('獲取 Token 錯誤:', error);
      alert('獲取 Token 失敗: ' + (error?.message || String(error)));
    }
  };

  const handleHostedUiLogin = () => {
    signInWithRedirect();
  };

  const callEchoApi = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL; // 例如 https://xxxxx.execute-api.ap-east-1.amazonaws.com/prod
      if (!apiUrl) {
        alert('未設定 REACT_APP_API_URL');
        return;
      }
      const session = await fetchAuthSession();
      const idToken = session.tokens?.idToken?.toString();
      if (!idToken) {
        alert('尚未取得 id token，請先登入');
        return;
      }
      const res = await fetch(`${apiUrl.replace(/\/$/, '')}/echo`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${idToken}`,
          'Accept': 'application/json'
        }
      });
      const json = await res.json();
      console.log('Echo API response:', json);
      alert(json?.message || '已呼叫後端');
    } catch (e) {
      console.error('呼叫 Echo API 失敗:', e);
      alert('呼叫 Echo API 失敗: ' + (e?.message || String(e)));
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <h2>載入中...</h2>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container">
        <div className="card">
          <h1>歡迎使用 Cognito 登入演示</h1>
          <p>此版本使用 Cognito Hosted UI（重導式登入）。</p>

          <button className="button" onClick={handleHostedUiLogin}>
            使用 Cognito Hosted UI 登入
          </button>

          <div style={{ marginTop: '30px', textAlign: 'left' }}>
            <h3>提示：</h3>
            <ul>
              <li>請確認 `src/amplify-config.js` 已正確設定 domain/scopes/redirect。</li>
              <li>回調與登出 URL 必須與 Cognito App client 設定完全一致。</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>歡迎回來！</h1>
        <p>您已成功登入 AWS Cognito。</p>
        
        <div style={{ marginBottom: '20px' }}>
          <h3>用戶信息：</h3>
          <p><strong>用戶名：</strong> {user.username}</p>
          <p><strong>用戶 ID：</strong> {user.userId}</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <button className="button" onClick={handleGetToken} style={{ marginRight: '10px' }}>
            獲取 JWT Token
          </button>
          <button className="button" onClick={callEchoApi} style={{ marginRight: '10px' }}>
            呼叫 Echo API（帶 id token）
          </button>
          <button className="button" onClick={handleSignOut} style={{ backgroundColor: '#dc3545' }}>
            登出
          </button>
        </div>

        <div style={{ marginTop: '20px', textAlign: 'left' }}>
          <h3>功能說明：</h3>
          <ul>
            <li><strong>獲取 JWT Token：</strong> 點擊按鈕獲取當前的 ID Token 和 Access Token</li>
            <li><strong>登出：</strong> 走 Hosted UI 全域登出並重導回應用</li>
            <li><strong>自動會話管理：</strong> Amplify 會自動處理 token 刷新</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
