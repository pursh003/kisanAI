import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher.jsx'

const linkStyle = ({ isActive }) => ({
  padding: '10px 14px',
  borderRadius: 9999,
  color: isActive ? '#0b1220' : 'var(--text)',
  background: isActive ? 'linear-gradient(180deg, var(--accent-3), var(--accent))' : 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.08)',
  textDecoration: 'none',
  boxShadow: isActive ? '0 6px 0 #0b6b3a' : '0 0 0 transparent',
  marginRight: 12,
  display: 'inline-flex',
  alignItems: 'center',
  whiteSpace: 'nowrap',
})

export default function Navbar() {
  const { t } = useTranslation()
  return (
    <header className="nav-3d" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 16px', position: 'sticky', top: 16, margin: '16px auto',
      maxWidth: 1200,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="/vite.svg" alt="logo" width={28} height={28} />
        <strong>{t('appName')}</strong>
      </div>
      <nav style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', marginLeft: 24 }}>
        <NavLink to="/dashboard" style={linkStyle}>{t('nav.dashboard')}</NavLink>
        <NavLink to="/recommend" style={linkStyle}>{t('nav.recommend')}</NavLink>
        <NavLink to="/diagnose" style={linkStyle}>{t('nav.diagnose')}</NavLink>
        <NavLink to="/weather" style={linkStyle}>{t('nav.weather')}</NavLink>
        <NavLink to="/market" style={linkStyle}>{t('nav.market')}</NavLink>
        <NavLink to="/settings" style={linkStyle}>{t('nav.settings')}</NavLink>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="badge-kisan">
          <span className="badge-dot" />
          KisanAI
        </span>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
