import React, { useState } from 'react';
import { checkHealth, extractKeywords } from './api';
import './App.css';

function App() {
  const [healthStatus, setHealthStatus] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleHealthCheck = async () => {
    try {
      const response = await checkHealth();
      if (response.status === 'ok') {
        setHealthStatus('Backend is healthy ✅');
      } else {
        setHealthStatus('Backend returned unexpected status ⚠️');
      }
    } catch (error) {
      setHealthStatus('Backend is not responding ❌');
      console.error('Health check failed:', error);
    }
  };

  const handleExtractKeywords = async () => {
    if (!inputText.trim()) {
      alert('请输入内容');
      return;
    }

    setLoading(true);

    // 添加用户消息到聊天历史
    const userMessage = {
      type: 'user',
      content: inputText
    };
    setChatHistory(prev => [...prev, userMessage]);

    try {
      const response = await extractKeywords(inputText);
      
      // 添加机器人回复到聊天历史
      const botMessage = {
        type: 'bot',
        keywords: response.keywords
      };
      setChatHistory(prev => [...prev, botMessage]);
      
      // 清空输入框
      setInputText('');
    } catch (error) {
      console.error('Keyword extraction failed:', error);
      const errorMessage = {
        type: 'error',
        content: '关键词提取失败，请稍后重试'
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <button 
          className="health-check-btn" 
          onClick={handleHealthCheck}
        >
          Check Backend Health
        </button>
        {healthStatus && (
          <span className="health-status">{healthStatus}</span>
        )}
      </div>

      <div className="chat-section">
        <h2>Chat History</h2>
        <div className="chat-history">
          {chatHistory.length === 0 ? (
            <div className="empty-chat">暂无聊天记录</div>
          ) : (
            chatHistory.map((message, index) => (
              <div key={index} className={`message ${message.type}`}>
                {message.type === 'user' && (
                  <div className="user-message">
                    <div className="message-label">My experience:</div>
                    <div className="message-content">{message.content}</div>
                  </div>
                )}
                {message.type === 'bot' && (
                  <div className="bot-message">
                    <div className="message-label">Keywords:</div>
                    <ul className="keywords-list">
                      {message.keywords.map((keyword, idx) => (
                        <li key={idx}>• {keyword}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {message.type === 'error' && (
                  <div className="error-message">{message.content}</div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="input-section">
        <textarea
          className="text-input"
          placeholder="输入你的经历..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
        />
        <button 
          className="extract-btn" 
          onClick={handleExtractKeywords}
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Extract Keywords'}
        </button>
      </div>
    </div>
  );
}

export default App;