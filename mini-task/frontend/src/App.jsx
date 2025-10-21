import React, { useEffect, useMemo, useRef, useState } from "react";
import { checkHealth, extractKeywords } from "./api";

function App() {
  const [healthMsg, setHealthMsg] = useState("");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 单列对话记录（按时间顺序）；user在右侧，assistant在左侧
  // 元素形态：{ role: "user", text: string } 或 { role: "assistant", keywords: string[] }
  const [history, setHistory] = useState([]);

  // 自动滚动到底
  const scrollRef = useRef(null);
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  const handleHealth = async () => {
    setHealthMsg("Checking...");
    try {
      const data = await checkHealth();
      setHealthMsg(data?.status === "ok" ? "Backend is healthy ✅" : "Backend issue ❌");
    } catch (e) {
      setHealthMsg(`Health check error: ${e.message}`);
    }
  };

  const handleExtract = async () => {
    if (!input.trim()) return;
    setLoading(true);
    // 先推入用户消息
    const userMsg = { role: "user", text: input };
    setHistory((h) => [...h, userMsg]);

    try {
      const data = await extractKeywords(input);
      const botMsg = { role: "assistant", keywords: data.keywords || [] };
      setHistory((h) => [...h, botMsg]);
      setInput("");
    } catch (e) {
      setHistory((h) => [...h, { role: "assistant", keywords: [`Error: ${e.message}`] }]);
    } finally {
      setLoading(false);
    }
  };

  // 样式：尽量微信感，左灰右绿
  const styles = useMemo(
    () => ({
      page: {
        fontFamily: "Inter, system-ui, Arial, sans-serif",
        padding: 16,
        maxWidth: 900,
        margin: "0 auto",
        lineHeight: 1.5,
      },
      headerRow: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 8,
      },
      divider: { height: 1, background: "#e5e7eb", margin: "8px 0 12px" },
      chatWrap: {
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        background: "#fafafa",
        padding: 12,
        height: 380,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      },
      scroller: {
        overflowY: "auto",
        padding: 4,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      },
      row: {
        width: "100%",
        display: "flex",
      },
      bubbleUser: {
        maxWidth: "75%",
        marginLeft: "auto",
        background: "#95ec69", // 微信绿
        color: "#0b1f03",
        border: "1px solid #7ed957",
        borderRadius: "12px 12px 4px 12px",
        padding: "8px 12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      },
      bubbleBot: {
        maxWidth: "75%",
        marginRight: "auto",
        background: "#ffffff",
        color: "#111827",
        border: "1px solid #e5e7eb",
        borderRadius: "12px 12px 12px 4px",
        padding: "8px 12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      },
      meta: { fontSize: 12, color: "#8b8f97", marginBottom: 4 },
      inputArea: { marginTop: 12, display: "grid", gap: 8 },
      textarea: {
        width: "100%",
        padding: 12,
        borderRadius: 8,
        border: "1px solid #ddd",
        fontFamily: "inherit",
        background: "#fff",
      },
      btn: {
        padding: "10px 14px",
        borderRadius: 8,
        border: "1px solid #ddd",
        background: "#fff",
        cursor: "pointer",
      },
      btnDisabled: {
        opacity: 0.6,
        cursor: "not-allowed",
      },
    }),
    []
  );

  return (
    <div style={styles.page}>
      {/* 顶部健康检查 */}
      <div style={styles.headerRow}>
        <button
          onClick={handleHealth}
          style={styles.btn}
          title="Call /health"
        >
          Check Backend Health
        </button>
        <span style={{ color: healthMsg.includes("✅") ? "green" : "#555" }}>
          {healthMsg || "→ 点击按钮进行健康检查"}
        </span>
      </div>

      <div style={styles.divider} />

      <div style={{ textAlign: "center", fontWeight: 600, marginBottom: 6 }}>
        Chat History
      </div>

      {/* 单列对话区（像微信：一条接一条） */}
      <div style={styles.chatWrap}>
        <div ref={scrollRef} style={styles.scroller}>
          {history.map((m, i) => {
            if (m.role === "user") {
              return (
                <div key={i} style={{ ...styles.row, justifyContent: "flex-end" }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ ...styles.meta }}>you</div>
                    <div style={styles.bubbleUser}>{m.text}</div>
                  </div>
                </div>
              );
            }
            // assistant
            return (
              <div key={i} style={{ ...styles.row, justifyContent: "flex-start" }}>
                <div style={{ textAlign: "left" }}>
                  <div style={{ ...styles.meta }}>keywords</div>
                  <div style={styles.bubbleBot}>
                    {/* 使用浏览器自带项目符号，避免出现“..john” */}
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {(m.keywords || []).map((k, idx) => (
                        <li key={idx}>{k}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 输入区 */}
      <div style={styles.inputArea}>
        <textarea
          placeholder="输入你的经历 / 简历内容（英文更易提取）"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
          style={styles.textarea}
        />
        <button
          onClick={handleExtract}
          disabled={loading || !input.trim()}
          style={{ ...styles.btn, ...(loading || !input.trim() ? styles.btnDisabled : {}) }}
        >
          {loading ? "Extracting..." : "Extract Keywords"}
        </button>
      </div>
    </div>
  );
}

export default App;
