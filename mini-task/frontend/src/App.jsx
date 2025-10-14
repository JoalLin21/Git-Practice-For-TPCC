import { useEffect, useRef, useState } from 'react'
import { health, extractKeywords } from './api'

export default function App() {
  const [healthStatus, setHealthStatus] = useState('')
  const [input, setInput] = useState('')
  const [chat, setChat] = useState([])
  const [loading, setLoading] = useState(false)

  // 用于自动滚动到底部
  const chatWindowRef = useRef(null)
  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight
    }
  }, [chat])

  async function onHealthCheck() {
    try {
      const data = await health()
      setHealthStatus(data.status === 'ok' ? 'Backend is healthy ✅' : 'Backend not OK ❌')
    } catch {
      setHealthStatus('Health check failed ❌')
    }
  }

  async function onExtract() {
    const text = input.trim()
    if (!text) return

    setChat(prev => [...prev, { role: 'user', type: 'text', content: text }])
    setLoading(true)
    try {
      const { keywords } = await extractKeywords(text)
      setChat(prev => [...prev, { role: 'bot', type: 'keywords', content: keywords }])
      setInput('')
    } catch {
      setChat(prev => [...prev, { role: 'bot', type: 'text', content: 'Extraction failed. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>TPCC Mini Task</h1>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <button onClick={onHealthCheck}>Check Backend Health</button>
          <span className="badge">{healthStatus}</span>
        </div>
      </div>

      <div className="card">
        <h3>Chat History</h3>

        {/* 固定高度 + 滚动容器 */}
        <div className="chat-window" ref={chatWindowRef}>
          <div className="chat">
            {chat.map((m, idx) => (
              <div key={idx} className={`msg ${m.role}`}>
                <div className="bubble">
                  {m.type === 'text' && (
                    <div>
                      <strong>{m.role === 'user' ? 'You:' : 'Bot:'}</strong> {m.content}
                    </div>
                  )}

                  {m.type === 'keywords' && (
                    <div className="keywords">
                      <strong>Keywords:</strong>
                      <ul>
                        {m.content.map((k, i) => (<li key={i}>{k}</li>))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <textarea
            placeholder="输入你的经历 (e.g., Developed backend APIs using Python and FastAPI on AWS.)"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <div className="row" style={{ marginTop: 8 }}>
            <button onClick={onExtract} disabled={loading}>
              {loading ? 'Extracting…' : 'Extract Keywords'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
