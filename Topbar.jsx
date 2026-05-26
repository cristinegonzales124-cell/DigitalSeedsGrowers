import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Topbar({ onMenuClick }) {
  const [dd, setDd] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-5 py-2.5" style={{ background: '#F6F5F1', borderBottom: '1px solid #e8e5df' }}>
      <button
        onClick={onMenuClick}
        className="flex items-center justify-center text-lg rounded-xl"
        style={{ background: '#fff', border: '1px solid #e8e5df', padding: '7px 10px', cursor: 'pointer', fontFamily: 'inherit' }}
      >
        ☰
      </button>

      <div className="flex items-center gap-3.5">
        {/* Notification */}
        <div className="relative">
          <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: 20, padding: 4 }}>🔔</button>
          <span className="absolute top-0 right-0 flex items-center justify-center text-white font-bold" style={{ width: 16, height: 16, background: '#dc2626', borderRadius: '50%', fontSize: 10 }}>3</span>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setDd(d => !d)}
            className="flex items-center gap-2"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <div className="flex items-center justify-center text-lg rounded-full" style={{ width: 36, height: 36, background: '#DDE8D7', border: '2px solid #7DA36B', flexShrink: 0 }}>👩</div>
            <div className="text-left">
              <div style={{ fontWeight: 700, fontSize: 14, color: '#1E1E1E' }}>Future VA</div>
              <div style={{ fontSize: 12, color: '#7DA36B' }}>Keep growing! 🌱</div>
            </div>
            <span style={{ fontSize: 11, color: '#aaa' }}>▼</span>
          </button>

          <AnimatePresence>
            {dd && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute right-0 bg-white rounded-xl py-2"
                style={{ top: '110%', minWidth: 150, boxShadow: '0 8px 30px rgba(0,0,0,0.12)', zIndex: 100 }}
              >
                {['My Profile', 'Settings', 'Sign Out'].map(item => (
                  <button
                    key={item}
                    onClick={() => setDd(false)}
                    className="block w-full text-left px-3.5 py-2.5 text-sm rounded-lg hover:bg-gray-100"
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1E1E1E', fontFamily: 'inherit' }}
                  >
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
