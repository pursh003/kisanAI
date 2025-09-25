import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMemo, useState } from 'react'
import ChatWidget from '../components/ChatWidget.jsx'
import ThreeDCarousel from '../components/ThreeDCarousel.jsx'

export default function Dashboard() {
  const { t } = useTranslation()
  const [assistantQuery, setAssistantQuery] = useState('')

  const carouselImages = useMemo(() => ([
    'https://images.pexels.com/photos/296230/pexels-photo-296230.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
    'https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
    'https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
  ]), [])

  const q = (assistantQuery || '').trim() || 'farming best practices'
  const enc = encodeURIComponent(q)
  const webLinks = [
    { name: 'Google', url: `https://www.google.com/search?q=${enc}` },
    { name: 'YouTube', url: `https://www.youtube.com/results?search_query=${enc}` },
    { name: 'Wikipedia', url: `https://en.wikipedia.org/w/index.php?search=${enc}` },
    { name: 'News', url: `https://news.google.com/search?q=${enc}` },
  ]

  const copyLink = async (text) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const el = document.createElement('textarea')
        el.value = text
        el.style.position = 'fixed'
        el.style.top = '-1000px'
        document.body.appendChild(el)
        el.focus(); el.select(); document.execCommand('copy')
        document.body.removeChild(el)
      }
    } catch {}
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <ThreeDCarousel
        images={carouselImages}
        height={240}
        interval={3800}
      />

      <h2>{t('dashboard.welcome')}</h2>
      <div>
        <h3 style={{ marginBottom: 8 }}>{t('dashboard.quickActions')}</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/recommend"><button className="btn-3d"> {t('nav.recommend')}</button></Link>
          <Link to="/diagnose"><button className="btn-3d"> {t('nav.diagnose')}</button></Link>
          <Link to="/weather"><button className="btn-3d"> {t('nav.weather')}</button></Link>
          <Link to="/market"><button className="btn-3d"> {t('nav.market')}</button></Link>
        </div>
      </div>

      <div>
        <h3>Assistant</h3>
        <ChatWidget onSend={(text) => {
          // TODO: connect to backend chat later
          console.log('User asked:', text)
        }} />
      </div>

      {/* Online Assistant: quick web links (no API keys) */}
      <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12, display: 'grid', gap: 10 }}>
        <h3>Online Assistant</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            value={assistantQuery}
            onChange={(e) => setAssistantQuery(e.target.value)}
            placeholder="Ask or search (e.g., best fertilizer for tomatoes)"
            style={{ flex: 1, minWidth: 240, padding: '8px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }}
          />
          <span style={{ color: '#64748b', fontSize: 12 }}>Query: <b style={{ color: '#0f172a' }}>{q}</b></span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
          {webLinks.map((w, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="btn-3d" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px',
                textDecoration: 'none', color: '#0f172a', background: '#fff', flex: 1
              }}>
                {w.name}
              </a>
              <button onClick={() => copyLink(w.url)} className="btn-3d" style={{ padding: '8px 10px' }}>Copy</button>
            </div>
          ))}
        </div>
        <small style={{ color: '#64748b' }}>Opens search in a new tab. No external API calls from this app.</small>
      </div>
    </div>
  )
}