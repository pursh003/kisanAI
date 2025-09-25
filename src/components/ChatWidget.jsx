import { useState, useEffect } from 'react'
import VoiceInput from './VoiceInput.jsx'
import { getWeather } from '../services/api.js'

export default function ChatWidget({ onSend }) {
  const STORAGE_KEY = 'chat_messages'
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setMessages(parsed)
      }
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {}
  }, [messages])

  const addAssistant = (content) => {
    setMessages((prev) => [...prev, { role: 'assistant', content, ts: Date.now() }])
  }

  const replyFor = async (value) => {
    const v = value.toLowerCase()

    // Greetings
    if (/(^|\b)(hi|hello|hey)(\b|!|\.|$)/.test(v)) {
      return "Hello! I can help with weather, crop recommendations, disease diagnosis and market prices. Try asking: 'weather today'."
    }

    // Weather (uses mock API for safety)
    if (v.includes('weather')) {
      try {
        const w = await getWeather('your-area')
        return `Current weather: ${w.current.temp}°C, ${w.current.condition}.`
      } catch {
        return 'Sorry, I could not get the weather right now.'
      }
    }

    // Help
    if (v.includes('help')) {
      return "You can say: 'weather today', 'recommend crops', 'market prices', or 'diagnose disease'."
    }

    // Default
    return "Got it. I will keep improving to answer more! Try 'weather today'."
  }

  const send = async (content) => {
    const value = (content ?? text).trim()
    if (!value || busy) return
    const next = [...messages, { role: 'user', content: value, ts: Date.now() }]
    setMessages(next)
    setText('')
    onSend?.(value, next)

    setBusy(true)
    try {
      const resp = await replyFor(value)
      addAssistant(resp)
    } catch {
      addAssistant('Something went wrong while processing your request.')
    } finally {
      setBusy(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="card-3d" style={{ borderRadius: 12, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="scroll-smooth" style={{ maxHeight: 220, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {messages.length === 0 && <small style={{ color: 'var(--muted)' }}>Ask about crops, soil, or market…</small>}
        {messages.map((m, idx) => (
          <div key={idx} className="bubble-3d" style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', background: m.role === 'user' ? 'linear-gradient(180deg, var(--accent-3), var(--accent))' : 'rgba(255,255,255,0.06)', color: m.role === 'user' ? '#0b1220' : 'var(--text)', padding: '8px 12px', borderRadius: 12 }}>
            {m.content}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input className="input-3d" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type your question" style={{ flex: 1 }} />
        <button className="btn-3d" onClick={() => send()} disabled={busy}>{busy ? '...' : 'Send'}</button>
        <VoiceInput onResult={(t) => send(t)} />
      </div>
    </div>
  )
}
