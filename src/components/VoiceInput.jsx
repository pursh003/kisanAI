import { useEffect, useRef, useState } from 'react'

export default function VoiceInput({ onResult }) {
  const [listening, setListening] = useState(false)
  const [supported, setSupported] = useState(false)
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      setSupported(true)
      const recognition = new SpeechRecognition()
      recognition.lang = 'en-US'
      recognition.interimResults = false
      recognition.maxAlternatives = 1
      recognition.onresult = (e) => {
        const text = e.results[0][0].transcript
        onResult?.(text)
      }
      recognition.onend = () => setListening(false)
      recognition.onerror = () => setListening(false)
      recognitionRef.current = recognition
    }
  }, [onResult])

  const toggle = () => {
    if (!supported) return
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
    } else {
      setListening(true)
      recognitionRef.current?.start()
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button onClick={toggle} disabled={!supported} style={{
        background: listening ? '#ef4444' : '#16a34a', color: '#fff', border: 0, borderRadius: 20, padding: '6px 12px', cursor: 'pointer'
      }}>
        {listening ? 'Stop' : 'Speak'}
      </button>
      {!supported && <small>Voice unsupported in this browser</small>}
    </div>
  )
}
