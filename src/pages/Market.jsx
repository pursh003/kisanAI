import { useEffect, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { getMarketPrices } from '../services/api.js'

export default function Market() {
  const { t } = useTranslation()
  const [crop, setCrop] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [sort, setSort] = useState('none') // none | priceAsc | priceDesc
  const [trend, setTrend] = useState('all') // all | up | down | steady
  const [onlineQuery, setOnlineQuery] = useState('')

  const fetchPrices = async () => {
    setLoading(true)
    try {
      const res = await getMarketPrices(crop || 'rice')
      setData(Array.isArray(res) ? res : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPrices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const shown = useMemo(() => {
    let rows = Array.isArray(data) ? [...data] : []
    if (trend !== 'all') rows = rows.filter(r => r?.trend === trend)
    if (sort === 'priceAsc') rows.sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
    if (sort === 'priceDesc') rows.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    return rows
  }, [data, sort, trend])

  const q = (onlineQuery || crop || 'wheat').trim()
  const enc = encodeURIComponent(q)
  const marketplaces = [
    { name: 'Google Shopping', url: `https://www.google.com/search?tbm=shop&q=${enc}` },
    { name: 'Amazon', url: `https://www.amazon.in/s?k=${enc}` },
    { name: 'Flipkart', url: `https://www.flipkart.com/search?q=${enc}` },
    { name: 'BigBasket', url: `https://www.bigbasket.com/ps/?q=${enc}` },
    { name: 'JioMart', url: `https://www.jiomart.com/catalogsearch/result?q=${enc}` },
    { name: 'IndiaMART', url: `https://dir.indiamart.com/search.mp?ss=${enc}` },
  ]

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <h2>{t('market.title')}</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <input value={crop} onChange={(e) => setCrop(e.target.value)} placeholder="Crop (e.g., wheat)" style={{ flex: 1, minWidth: 180, padding: '8px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <button onClick={fetchPrices} disabled={loading} style={{ background: '#16a34a', color: '#fff', border: 0, padding: '8px 12px', borderRadius: 8 }}>{loading ? 'Loading…' : 'Refresh'}</button>
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ border: '1px solid #e2e8f0', background: '#fff', padding: '8px 10px', borderRadius: 8 }}>
          <option value="none">Sort: None</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
        </select>
        <select value={trend} onChange={(e) => setTrend(e.target.value)} style={{ border: '1px solid #e2e8f0', background: '#fff', padding: '8px 10px', borderRadius: 8 }}>
          <option value="all">Trend: All</option>
          <option value="up">Up</option>
          <option value="steady">Steady</option>
          <option value="down">Down</option>
        </select>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {shown.length === 0 && !loading && (
          <div style={{ color: '#64748b' }}>No data to display.</div>
        )}
        {shown.map((row, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 8, border: '1px solid #e2e8f0', borderRadius: 8, padding: 8 }}>
            <div><strong>{row.market}</strong></div>
            <div>Price: ₹{row.price}/quintal</div>
            <div style={{ color: row.trend === 'up' ? '#16a34a' : row.trend === 'down' ? '#ef4444' : '#64748b' }}>Trend: {row.trend}</div>
          </div>
        ))}
      </div>

      {/* Online Marketplaces (no API keys) */}
      <section style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12, display: 'grid', gap: 10 }}>
        <h3>Online Marketplaces</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <input value={onlineQuery} onChange={(e) => setOnlineQuery(e.target.value)} placeholder="Search term (defaults to crop above)" style={{ flex: 1, minWidth: 220, padding: '8px 10px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
          <span style={{ color: '#64748b', fontSize: 12 }}>Showing links for: <b style={{ color: '#0f172a' }}>{q}</b></span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
          {marketplaces.map((m, i) => (
            <a key={i} href={m.url} target="_blank" rel="noopener noreferrer" className="btn-3d" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 12px',
              textDecoration: 'none', color: '#0f172a', background: '#fff'
            }}>
              {m.name}
            </a>
          ))}
        </div>
        <small style={{ color: '#64748b' }}>These links open in a new tab and search the marketplace for your query. No data is sent to external APIs from this app.</small>
      </section>
    </div>
  )
}
