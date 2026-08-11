import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Analyze from './pages/Analyze'
import History from './pages/History'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'
import IntroAnimation from './components/IntroAnimation'

const INTRO_SESSION_KEY = 'interntrust_intro_played'

function AppContent() {
  const location = useLocation()

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    const alreadyPlayed = sessionStorage.getItem(INTRO_SESSION_KEY)
    return location.pathname === '/' && !alreadyPlayed
  })

  const handleIntroComplete = () => {
    sessionStorage.setItem(INTRO_SESSION_KEY, 'true')
    setShowIntro(false)
  }

  return (
    <>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App