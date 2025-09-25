const BASE_URL = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

// Recommend crops
export async function recommendCropsAPI(payload) {
  const res = await fetch(`${BASE_URL}/api/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Recommend failed')
  return res.json()
}

// Diagnose disease (image upload)
export async function diagnoseDiseaseAPI(file, { notes } = {}) {
  const form = new FormData()
  form.append('file', file)
  if (notes) form.append('notes', notes)
  const res = await fetch(`${BASE_URL}/api/diagnose`, { method: 'POST', body: form })
  if (!res.ok) throw new Error('Diagnose failed')
  return res.json()
}

// Weather
export async function getWeather(location) {
  const q = encodeURIComponent(location || 'your-area')
  const res = await fetch(`${BASE_URL}/api/weather?location=${q}`)
  if (!res.ok) throw new Error('Weather failed')
  return res.json()
}

// Market prices
export async function getMarketPrices(crop) {
  const q = encodeURIComponent(crop || 'rice')
  const res = await fetch(`${BASE_URL}/api/market?crop=${q}`)
  if (!res.ok) throw new Error('Market failed')
  return res.json()
}