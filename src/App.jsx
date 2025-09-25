import { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Recommend from './pages/Recommend.jsx'
import Diagnose from './pages/Diagnose.jsx'
import Weather from './pages/Weather.jsx'
import Market from './pages/Market.jsx'
import Settings from './pages/Settings.jsx'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="app-main">
        <Suspense fallback={<div>Loading…</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/recommend" element={<Recommend />} />
            <Route path="/diagnose" element={<Diagnose />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/market" element={<Market />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<div style={{ padding: 16 }}>Page not found</div>} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}

export default App
