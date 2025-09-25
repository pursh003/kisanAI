import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ImageUploader from '../components/ImageUploader.jsx'
import useAppStore from '../store/useAppStore.js'

export default function Diagnose() {
  const { t } = useTranslation()
  const { diagnoseDisease, diagnosis, loading } = useAppStore()
  const [file, setFile] = useState(null)
  const [notes, setNotes] = useState('')

  const submit = async () => {
    if (!file) return
    await diagnoseDisease(file, { notes })
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <h2>{t('diagnose.title')}</h2>
      <div style={{ display: 'grid', gap: 12, border: '1px solid #e2e8f0', padding: 12, borderRadius: 12 }}>
        <ImageUploader onChange={setFile} />
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t('diagnose.notes')} rows={3} style={{ padding: 8, borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <button onClick={submit} disabled={!file || loading} style={{ background: '#16a34a', color: '#fff', border: 0, padding: '8px 12px', borderRadius: 8 }}>
          {loading ? 'Analyzing…' : 'Analyze'}
        </button>
      </div>

      {diagnosis && (
        <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 12 }}>
          <strong>Result:</strong>
          <div style={{ marginTop: 6 }}>{diagnosis.summary}</div>
          <ul>
            {diagnosis.actions?.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
