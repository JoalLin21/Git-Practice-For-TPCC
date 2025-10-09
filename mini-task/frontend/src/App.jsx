import React, { useState, useRef } from "react";
import { checkHealth, extractKeywords } from "./api";

export default function App() {
  const [started, setStarted] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([]); // {role:"user", text} or {role:"bot", list:[]}
  const sending = useRef(false);

  const onStart = async () => {
    setStatusMsg("...");
    try {
      const data = await checkHealth();
      // 映射 {status:"ok"} → "status okay"
      const okText = data?.status === "ok" ? "status okay" : JSON.stringify(data);
      setStatusMsg(okText);
      setStarted(true); // 按钮与状态“停靠”到左下角
    } catch (e) {
      setStatusMsg("request error");
      setStarted(true);
    }
  };

  const onSend = async () => {
    const text = input.trim();
    if (!text || sending.current) return;
    sending.current = true;
    setInput("");
    // 先把用户消息放入 chat
    setChat((c) => [...c, { role: "user", text }]);
    try {
      const data = await extractKeywords(text);
      const list = Array.isArray(data?.keywords) ? data.keywords : [];
      setChat((c) => [...c, { role: "bot", list }]);
    } catch (e) {
      setChat((c) => [...c, { role: "bot", list: ["(error) extract failed"] }]);
    } finally {
      sending.current = false;
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      onSend();
    }
  };

  return (
    <div className="page">
      {/* 左下角：Start + 状态 */}
      <div className={`dock ${started ? "show" : ""}`}>
        <button className="center-btn" onClick={onStart}>Start Resumai！</button>
        {statusMsg && <div className="result">{statusMsg}</div>}
      </div>

      {/* 中央：聊天界面（只有 start 后显示） */}
      <div className={`chat-wrap ${started ? "show" : ""}`}>
        <h2 className="chat-title">Keyword Extractor</h2>
        <div className="chat-box">
          {chat.length === 0 && <div className="placeholder">Send an English sentence to extract keywords.</div>}
          {chat.map((item, idx) =>
            item.role === "user" ? (
              <div key={idx} className="bubble user">
                <div className="label">You</div>
                <div>{item.text}</div>
              </div>
            ) : (
              <div key={idx} className="bubble bot">
                <div className="label">Keywords</div>
                {item.list.length ? (
                  <ul>{item.list.map((kw, k) => <li key={k}>• {kw}</li>)}</ul>
                ) : (
                  <div>(no keywords)</div>
                )}
              </div>
            )
          )}
        </div>

        <div className="composer">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type English text here... (Cmd/Ctrl + Enter to send)"
            rows={3}
          />
          <button onClick={onSend} disabled={!input.trim() || sending.current}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}