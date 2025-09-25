import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../components/LanguageSwitcher.jsx'

export default function Settings() {
  const { t } = useTranslation()
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <h2>{t('settings.title')}</h2>
      <div style={{ border: '1px solid #e2e8f0', padding: 12, borderRadius: 12 }}>
        <div style={{ marginBottom: 8, fontWeight: 600 }}>{t('settings.language')}</div>
        <LanguageSwitcher />
      </div>
      <div style={{ border: '1px solid #e2e8f0', padding: 12, borderRadius: 12 }}>
        <div style={{ fontWeight: 600 }}>Offline mode</div>
        <p style={{ color: '#475569' }}>Add to home screen for offline access. Data sync will require connectivity.</p>
      </div>
    </div>
  )
}
