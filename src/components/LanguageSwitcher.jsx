import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = i18n.resolvedLanguage || i18n.language || 'en'
  const toggle = () => i18n.changeLanguage(current === 'en' ? 'hi' : 'en')
  return (
    <button onClick={toggle} style={{
      border: '1px solid #e2e8f0', background: '#fff', padding: '6px 10px', borderRadius: 8, cursor: 'pointer'
    }}>
      {current === 'en' ? 'हिन्दी' : 'English'}
    </button>
  )
}
