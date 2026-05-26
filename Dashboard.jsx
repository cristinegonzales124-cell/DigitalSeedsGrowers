import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProgressBar from '../components/ProgressBar.jsx'

const fade = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3 } }

const QUICK_CARDS = [
  { path: '/journey', icon: '🌱', title: 'Start Here', desc: 'Begin your VA journey' },
  { path: '/journey', icon: '🗺️', title: 'Roadmap', desc: 'Complete step-by-step path' },
  { path: '/niche', icon: '🎯', title: 'Learn Your Niche', desc: 'Explore 10 in-demand niches' },
  { path: '/resources', icon: '📄', title: 'CV & Portfolio', desc: 'Build a CV that gets you hired' },
  { path: '/apply', icon: '🌐', title: 'Where to Apply', desc: 'Find platforms & agencies' },
  { path: '/interview', icon: '💬', title: 'Interview Guide', desc: 'Learn how to answer questions' },
  { path: '/resources', icon: '📦', title: 'Resources', desc: 'Templates, tools & downloads' },
  { path: '/community', icon: '👥', title: 'Community', desc: 'Join Ka-Seedlings and grow' },
]

export default function Dashboard({ journeyDone, journeyTotal, quote }) {
  const navigate = useNavigate()
  const pct = Math.round((journeyDone / journeyTotal) * 100)

  return (
    <motion.div {...fade} className="flex flex-col gap-5">
      {/* Hero + Daily Quote */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 280px' }}>
        <div className="card" style={{ background: 'linear-gradient(135deg,#f0f7ee,#fff)', padding: 28 }}>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black mb-1.5" style={{ color: '#062B16' }}>Welcome, Future VA! 🌱</h1>
              <p className="font-semibold mb-1" style={{ color: '#555', fontSize: 15 }}>Your journey starts here.</p>
              <p className="mb-4 leading-relaxed" style={{ color: '#777', fontSize: 14, maxWidth: 360 }}>
                This portal is your complete guide to becoming a successful Virtual Assistant. Take it one step at a time.
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="btn-primary"
                onClick={() => navigate('/journey')}
              >
                Continue My Journey →
              </motion.button>
            </div>
            <div style={{ fontSize: 72, opacity: 0.85, flexShrink: 0 }}>👩‍💻</div>
          </div>
        </div>

        <div className="card flex flex-col justify-between">
          <div style={{ fontSize: 28, color: '#DDE8D7' }}>❝</div>
          <div>
            <div className="font-black text-lg mb-2" style={{ color: '#062B16' }}>Daily Reminder</div>
            <p className="leading-relaxed italic" style={{ color: '#555', fontSize: 15 }}>{quote}</p>
          </div>
          <div className="text-right text-4xl">💚</div>
        </div>
      </div>

      {/* Progress */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr auto' }}>
        <div className="card">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="text-xl">🏅</span>
            <span className="font-black text-lg" style={{ color: '#062B16' }}>Your Progress</span>
          </div>
          <ProgressBar pct={pct} height={10} />
          <div className="flex justify-between items-center mt-2.5">
            <span style={{ color: '#666', fontSize: 14 }}>You are doing great! Keep going, future VA! 🌱</span>
            <span className="font-black text-2xl" style={{ color: '#1F5E2C' }}>{pct}%</span>
          </div>
          <button className="btn-soft mt-3 text-sm" onClick={() => navigate('/journey')}>View My Journey</button>
        </div>

        <div className="card flex gap-7 items-center" style={{ padding: '18px 26px' }}>
          {[{ icon: '📚', v: '3', l: 'Courses\nIn Progress' }, { icon: '☑️', v: `${journeyDone}/${journeyTotal}`, l: 'Tasks\nCompleted' }, { icon: '⭐', v: '7', l: 'Days\nStreak' }].map(s => (
            <div key={s.l} className="text-center">
              <div style={{ fontSize: 26 }}>{s.icon}</div>
              <div className="font-black text-xl" style={{ color: '#062B16' }}>{s.v}</div>
              <div style={{ color: '#888', fontSize: 11, whiteSpace: 'pre-line', lineHeight: 1.4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Access */}
      <div>
        <h2 className="text-xl mb-3" style={{ color: '#062B16' }}>Quick Access ✨</h2>
        <div className="grid gap-2.5" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
          {QUICK_CARDS.map((c, i) => (
            <motion.button
              key={i}
              className="quick-card"
              onClick={() => navigate(c.path)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="flex items-center justify-center rounded-xl text-xl flex-shrink-0" style={{ width: 42, height: 42, background: '#DDE8D7' }}>{c.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-bold" style={{ fontSize: 13.5, color: '#062B16' }}>{c.title}</div>
                <div style={{ color: '#999', fontSize: 12, lineHeight: 1.4 }}>{c.desc}</div>
              </div>
              <span style={{ color: '#ccc', marginLeft: 'auto' }}>›</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="card flex items-center justify-between" style={{ background: 'linear-gradient(135deg,#062B16,#1F5E2C)', color: '#fff', padding: '22px 28px' }}>
        <div>
          <div style={{ fontSize: 22 }}>🌱</div>
          <p className="mt-1.5 leading-relaxed" style={{ fontSize: 15 }}>
            You are not just learning skills. You are building a future.<br />
            <strong>Keep going, Ka-Seedling! You have got this! 💚</strong>
          </p>
        </div>
        <div style={{ fontSize: 60, opacity: 0.5, flexShrink: 0 }}>🌿</div>
      </div>
    </motion.div>
  )
}
