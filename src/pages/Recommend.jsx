import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import useAppStore from '../store/useAppStore.js'

// Extra, static crop suggestions to show alongside API results
const EXTRA_CROPS = [
  {
    crop: 'Maize',
    yield: '3.8 t/ha',
    profit: '₹28,000/ha',
    sustainability: 'High',
    reason: 'Suitable for a wide range of pH and moderate moisture levels; good market demand.'
  },
  {
    crop: 'Millet (Pearl)',
    yield: '2.1 t/ha',
    profit: '₹18,000/ha',
    sustainability: 'Very High',
    reason: 'Drought-tolerant; performs well in low fertility soils and low rainfall areas.'
  },
  {
    crop: 'Soybean',
    yield: '2.9 t/ha',
    profit: '₹24,000/ha',
    sustainability: 'High',
    reason: 'Legume that fixes nitrogen, improving soil fertility for subsequent crops.'
  },
  {
    crop: 'Chickpea',
    yield: '1.6 t/ha',
    profit: '₹20,000/ha',
    sustainability: 'High',
    reason: 'Excellent rabi legume; fits well after cereals and helps break pest cycles.'
  },
  {
    crop: 'Groundnut',
    yield: '1.8 t/ha',
    profit: '₹22,000/ha',
    sustainability: 'Medium',
    reason: 'Performs well in sandy loam soils with moderate rainfall; adds organic matter.'
  },
  {
    crop: 'Cotton',
    yield: '1.2 t/ha',
    profit: '₹35,000/ha',
    sustainability: 'Medium',
    reason: 'Viable in black soils with good potassium; strong cash crop if water is adequate.'
  }
]

export default function Recommend() {
  const { t } = useTranslation()
  const { recommendCrops, recommendations, loading } = useAppStore()
  const [form, setForm] = useState({
    ph: '', moisture: '', nitrogen: '', phosphorus: '', potassium: '',
    location: '', area: '', pastCrops: '',
  })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    await recommendCrops(form)
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <h2>{t('recommend.title')}</h2>
      <form onSubmit={submit} style={{ display: 'grid', gap: 12, border: '1px solid #e2e8f0', padding: 12, borderRadius: 12 }}>
        <fieldset style={{ border: 0 }}>
          <legend style={{ fontWeight: 600 }}>{t('recommend.soil')}</legend>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
            <input name="ph" value={form.ph} onChange={onChange} placeholder="pH" />
            <input name="moisture" value={form.moisture} onChange={onChange} placeholder="Moisture %" />
            <input name="nitrogen" value={form.nitrogen} onChange={onChange} placeholder="Nitrogen" />
            <input name="phosphorus" value={form.phosphorus} onChange={onChange} placeholder="Phosphorus" />
            <input name="potassium" value={form.potassium} onChange={onChange} placeholder="Potassium" />
          </div>
        </fieldset>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
          <input name="location" value={form.location} onChange={onChange} placeholder="Location" />
          <input name="area" value={form.area} onChange={onChange} placeholder="Area (acre/ha)" />
          <input name="pastCrops" value={form.pastCrops} onChange={onChange} placeholder="Past Crops" />
        </div>
        <button type="submit" disabled={loading} style={{ background: '#16a34a', color: '#fff', border: 0, padding: '8px 12px', borderRadius: 8 }}>
          {loading ? 'Loading…' : t('recommend.getAdvice')}
        </button>
      </form>

      <section>
        <h3>{t('recommend.results')}</h3>
        {recommendations.length === 0 && <p style={{ color: '#64748b' }}>No recommendations yet. Submit the form above.</p>}
        <div style={{ display: 'grid', gap: 12 }}>
          {recommendations.map((r, idx) => (
            <div key={idx} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12 }}>
              <strong>{r.crop}</strong>
              <div style={{ fontSize: 14, color: '#334155' }}>Yield: {r.yield} | Profit: {r.profit} | Sustainability: {r.sustainability}</div>
              <div style={{ fontSize: 12, color: '#475569' }}>{r.reason}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional static suggestions, shown regardless of API results */}
      <section>
        <h3>Additional suggestions</h3>
        <div style={{ display: 'grid', gap: 12 }}>
          {EXTRA_CROPS.map((r, idx) => (
            <div key={`extra-${idx}`} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12, background: '#fafafa' }}>
              <strong>{r.crop}</strong>
              <div style={{ fontSize: 14, color: '#334155' }}>Yield: {r.yield} | Profit: {r.profit} | Sustainability: {r.sustainability}</div>
              <div style={{ fontSize: 12, color: '#475569' }}>{r.reason}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
