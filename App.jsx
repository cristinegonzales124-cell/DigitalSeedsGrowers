import { useState, useEffect, useCallback, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import Toast from './components/Toast.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Journey from './pages/Journey.jsx'
import Niche from './pages/Niche.jsx'
import Resources from './pages/Resources.jsx'
import Apply from './pages/Apply.jsx'
import Interview from './pages/Interview.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import Community from './pages/Community.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { JOURNEY_ITEMS, QUOTES } from './data/index.js'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024)
  const [toast, setToast] = useState('')
  const [journeyChecked, setJourneyChecked] = useLocalStorage('dsg_journey', {})
  const [nicheProgress, setNicheProgress] = useLocalStorage('dsg_niche', {})
  const [applications, setApplications] = useLocalStorage('dsg_apps', [])
  const quoteRef = useRef(QUOTES[Math.floor(Math.random() * QUOTES.length)])

  useEffect(() => {
    const handleResize = () => setSidebarOpen(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3200)
  }, [])

  const journeyDone = JOURNEY_ITEMS.filter(i => journeyChecked[i.id]).length

  const pageProps = {
    toast: showToast,
    journeyChecked,
    setJourneyChecked,
    nicheProgress,
    setNicheProgress,
    applications,
    setApplications,
    journeyDone,
    journeyTotal: JOURNEY_ITEMS.length,
    quote: quoteRef.current,
  }

  return (
    <div className="flex min-h-screen" style={{ background: '#F6F5F1' }}>
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <motion.div
        animate={{ marginLeft: sidebarOpen ? 260 : 0 }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="flex-1 flex flex-col min-h-screen"
        style={{ minWidth: 0 }}
      >
        <Topbar onMenuClick={() => setSidebarOpen(o => !o)} />

        <main className="flex-1 p-6 pb-16 w-full max-w-screen-xl">
          <Routes>
            <Route path="/" element={<Dashboard {...pageProps} />} />
            <Route path="/journey" element={<Journey {...pageProps} />} />
            <Route path="/niche" element={<Niche {...pageProps} />} />
            <Route path="/resources" element={<Resources {...pageProps} />} />
            <Route path="/apply" element={<Apply {...pageProps} />} />
            <Route path="/interview" element={<Interview {...pageProps} />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
            <Route path="/community" element={<Community />} />
          </Routes>
        </main>
      </motion.div>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}
