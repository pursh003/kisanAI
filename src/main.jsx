import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Minimal i18n setup with English and Hindi
const resources = {
  en: {
    translation: {
      appName: 'AI Crop Advisor',
      nav: {
        dashboard: 'Dashboard',
        recommend: 'Recommend',
        diagnose: 'Diagnose',
        weather: 'Weather',
        market: 'Market',
        settings: 'Settings'
      },
      actions: { submit: 'Submit', upload: 'Upload', start: 'Start', stop: 'Stop', send: 'Send' },
      dashboard: { welcome: 'Welcome, Farmer!', quickActions: 'Quick Actions' },
      recommend: { title: 'Crop Recommendation', getAdvice: 'Get Advice', soil: 'Soil & Conditions', results: 'Recommendations' },
      diagnosing: { title: 'Diagnose Crop Disease', chooseImage: 'Choose Field Image', notes: 'Notes (optional)' },
      weather: { title: 'Weather & Forecast' },
      market: { title: 'Market Prices' },
      settings: { title: 'Settings', language: 'Language' },
    },
  },
  hi: {
    translation: {
      appName: 'एआई फसल सलाहकार',
      nav: {
        dashboard: 'डैशबोर्ड',
        recommend: 'सिफारिश',
        diagnosing: 'रोग पहचान',
        weather: 'मौसम',
        market: 'बाज़ार',
        settings: 'सेटिंग्स'
      },
      actions: { submit: 'जमा करें', upload: 'अपलोड', start: 'शुरू', stop: 'रोकें', send: 'भेजें' },
      dashboard: { welcome: 'स्वागत है, किसान!', quickActions: 'त्वरित क्रियाएँ' },
      recommend: { title: 'फसल सिफारिश', getAdvice: 'सलाह प्राप्त करें', soil: 'मिट्टी और परिस्थितियाँ', results: 'सिफारिशें' },
      diagnosing: { title: 'फसल रोग पहचान', chooseImage: 'खेत की छवि चुनें', notes: 'टिप्पणियाँ (वैकल्पिक)' },
      weather: { title: 'मौसम और पूर्वानुमान' },
      market: { title: 'बाज़ार भाव' },
      settings: { title: 'सेटिंग्स', language: 'भाषा' },
    },
  },
}

if (!i18next.isInitialized) {
  i18next
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
      detection: { order: ['querystring', 'localStorage', 'navigator'], caches: ['localStorage'] },
    })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nextProvider i18n={i18next}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </I18nextProvider>
  </StrictMode>,
)
