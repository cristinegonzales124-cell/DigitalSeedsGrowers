import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'

const NAV = [
  { path: '/', label: 'Dashboard', icon: '🏠' },
  { path: '/journey', label: 'My Journey', icon: '⭐' },
  { path: '/niche', label: 'Learn Your Niche', icon: '📚' },
  { path: '/resources', label: 'Resources', icon: '📁' },
  { path: '/apply', label: 'Where to Apply', icon: '🌐' },
  { path: '/interview', label: 'How to Answer Interview', icon: '💬' },
  { path: '/coming-soon', label: 'Coming Soon', icon: '🕐' },
  { path: '/community', label: 'Community', icon: '👥' },
]

export default function Sidebar({ open, setOpen }) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNav = (path) => {
    navigate(path)
    if (window.innerWidth < 1024) setOpen(false)
  }

  return (
    <>
      <AnimatePresence>
        {open && window.innerWidth < 1024 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ x: open ? 0 : -260 }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed top-0 left-0 h-screen flex flex-col z-50 overflow-y-auto"
        style={{ width: 260, background: '#062B16' }}
      >
        {/* Brand */}
        <div style={{ padding: '22px 18px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="flex items-center justify-center rounded-xl text-lg" style={{ background: '#7DA36B', width: 36, height: 36, flexShrink: 0 }}>🌱</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: 15, lineHeight: 1.2 }}>Digital Seeds</div>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: 15, lineHeight: 1.2 }}>Growers</div>
            </div>
          </div>
          <div style={{ color: '#7DA36B', fontSize: 12, marginTop: 4 }}>Ka-Seedlings Community 🌱</div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '10px 10px', flex: 1 }}>
          {NAV.map(({ path, label, icon }) => {
            const active = location.pathname === path
            return (
              <button
                key={path}
                onClick={() => handleNav(path)}
                className={`nav-btn mb-0.5 ${active ? 'active' : ''}`}
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                <span style={{ fontSize: 15, width: 20, textAlign: 'center' }}>{icon}</span>
                {label}
              </button>
            )
          })}
        </nav>

        {/* Creator */}
        <div style={{ margin: '0 10px 8px', padding: 12, background: 'rgba(255,255,255,0.06)', borderRadius: 12 }}>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-full text-sm" style={{ width: 34, height: 34, background: '#7DA36B', flexShrink: 0 }}>🌿</div>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>Created by</div>
              <a href="https://www.facebook.com/share/1af2WNbz3M/" target="_blank" rel="noreferrer" style={{ color: '#fff', fontWeight: 700, fontSize: 12.5, textDecoration: 'none' }}>workwithvacristine</a>
            </div>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 6 }}>Helping Filipino VAs grow from zero to confident.</div>
        </div>

        {/* Community */}
        <div style={{ margin: '0 10px 8px', padding: 12, background: 'rgba(125,163,107,0.18)', borderRadius: 12, border: '1px solid rgba(125,163,107,0.25)' }}>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="flex items-center justify-center rounded-full text-sm" style={{ width: 30, height: 30, background: '#1877F2', flexShrink: 0 }}>👥</div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>Ka-Seedlings Group</div>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 8 }}>Join our Facebook group and grow with others!</div>
          <a href="https://www.facebook.com/share/g/18fq4Y27C5/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: '#7DA36B', color: '#fff', padding: '7px 0', borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>
            Join Group 🔗
          </a>
        </div>

        {/* Footer */}
        <div style={{ margin: '0 10px 16px', padding: '10px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 12 }}>
          <div style={{ fontSize: 16 }}>🌱</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, lineHeight: 1.6, marginTop: 3 }}>Keep planting skills,<br />Grow your future. 🌿</div>
        </div>
      </motion.aside>
    </>
  )
}
