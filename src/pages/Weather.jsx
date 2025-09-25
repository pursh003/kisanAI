import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getWeather } from '../services/api.js'

export default function Weather() {
  const { t } = useTranslation()
  const [location, setLocation] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [coords, setCoords] = useState(null) // { lat, lon } | null
  const [onlineQuery, setOnlineQuery] = useState('')

  const fetchWeather = async () => {
    setLoading(true)
    try {
      const res = await getWeather(location || 'your-area')
      setData(res)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather()
    // Best-effort geolocation for map centering; does not affect weather fetch
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords || {}
          if (typeof latitude === 'number' && typeof longitude === 'number') {
            setCoords({ lat: latitude, lon: longitude })
          }
        },
        () => { /* ignore errors to avoid breaking UI */ },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 600000 }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Build Google Maps embed URL without API key
  const mapSrc = (() => {
    try {
      if (coords && typeof coords.lat === 'number' && typeof coords.lon === 'number') {
        return `https://www.google.com/maps?q=${coords.lat},${coords.lon}&z=10&output=embed`
      }
      const q = encodeURIComponent(location || 'your area')
      return `https://www.google.com/maps?q=${q}&z=10&output=embed`
    } catch {
      return 'about:blank'
    }
  })()

  // Online weather links (no API keys). Prefill with geolocation if input is empty.
  const coordLabel = coords && typeof coords.lat === 'number' && typeof coords.lon === 'number'
    ? `${coords.lat.toFixed(4)},${coords.lon.toFixed(4)}`
    : ''
  const q = (onlineQuery || location || coordLabel || 'your area').trim()
  const enc = encodeURIComponent(q)
  const weatherSites = [
    { name: 'Google Weather', url: `https://www.google.com/search?q=weather+${enc}` },
    { name: 'Weather.com', url: `https://weather.com/search/enhancedlocalsearch?where=${enc}` },
    { name: 'AccuWeather', url: `https://www.accuweather.com/en/search-locations?query=${enc}` },
    { name: 'Windy', url: `https://www.windy.com/?search=${enc}` },
    { name: 'Meteoblue', url: `https://www.meteoblue.com/en/weather/search?query=${enc}` },
    { name: 'IMD (India)', url: `https://www.google.com/search?q=${enc}+site:mausam.imd.gov.in` },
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
        el.focus()
        el.select()
        document.execCommand('copy')
        document.body.removeChild(el)
      }
      // Optional: could add a toast here in the future
    } catch {
      // Silently ignore to avoid runtime errors
    }
  }

  return (
    <div className="weather-grid" style={{ display: 'grid', gap: 16 }}>
      <h2>{t('weather.title')}</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 12 }}>
        {/* Left: Weather controls + data */}
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
            <button onClick={fetchWeather} disabled={loading} style={{ background: '#16a34a', color: '#fff', border: 0, padding: '8px 12px', borderRadius: 8 }}>{loading ? 'Loading…' : 'Refresh'}</button>
          </div>

          {data && (
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12, display: 'grid', gap: 8 }}>
              <div><strong>Now:</strong> {data.current.temp}°C, {data.current.condition}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8 }}>
                {data.forecast.map((d, i) => (
                  <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 8 }}>
                    <div style={{ fontWeight: 600 }}>{d.day}</div>
                    <div>{d.min}°C - {d.max}°C</div>
                    <div style={{ fontSize: 12, color: '#475569' }}>{d.condition}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Online Weather (no API keys) */}
          <section style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12, display: 'grid', gap: 10 }}>
            <h3>Online Weather</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <input value={onlineQuery} onChange={(e) => setOnlineQuery(e.target.value)} placeholder="Search place (defaults to typed location or your GPS)" style={{ flex: 1, minWidth: 220, padding: '8px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
              <span style={{ color: '#64748b', fontSize: 12 }}>Searching for: <b style={{ color: '#0f172a' }}>{q}</b></span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
              {weatherSites.map((m, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="btn-3d" style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px',
                    textDecoration: 'none', color: '#0f172a', background: '#fff', flex: 1
                  }}>
                    {m.name}
                  </a>
                  <button onClick={() => copyLink(m.url)} className="btn-3d" style={{ padding: '8px 10px' }}>Copy</button>
                </div>
              ))}
            </div>
            <small style={{ color: '#64748b' }}>Opens official weather sites in a new tab using your query. No external API calls from this app.</small>
          </section>
        </div>

        {/* Right: Small sidebar map */}
        <aside style={{ border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', height: 280 }}>
          <div style={{ padding: '8px 10px', borderBottom: '1px solid #e2e8f0', fontWeight: 600 }}>Map</div>
          <iframe
            title="map"
            src={mapSrc}
            style={{ width: '100%', height: '100%', border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </aside>
      </div>

      {/* Responsive fallback: stack columns on small screens */}
      <style>{`
        @media (max-width: 780px) {
          .weather-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
