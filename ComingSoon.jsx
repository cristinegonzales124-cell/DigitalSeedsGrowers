import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const FEATURES = [
  { icon: '📋', t: 'Niche Assessment Quiz', d: 'Discover the perfect VA niche based on your skills, interests, and personality.', b: 'Find your best-fit niche' },
  { icon: '⭐', t: 'Premium Templates', d: 'Access high-converting templates for social media, emails, SOPs, proposals, and more.', b: 'Save time and work like a pro' },
  { icon: '🎬', t: 'Full Courses', d: 'In-depth, step-by-step courses for every VA niche from beginner to advanced.', b: 'Learn deeply and master your skills' },
  { icon: '🎧', t: 'Coaching & Mentorship', d: 'Get guidance from experienced VAs who will help you grow and stay on track.', b: 'Grow with expert support' },
  { icon: '📅', t: 'Private Sessions', d: 'One-on-one sessions to help you solve problems, improve skills, and hit your goals faster.', b: 'Personalized help just for you' },
  { icon: '⬇️', t: 'More Downloadable Resources', d: 'Checklists, planners, scripts, trackers, and other helpful resources coming your way!', b: 'More tools to support your journey' },
]

export default function ComingSoon() {
  const navigate = useNavigate()

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black mb-2" style={{ color: '#062B16' }}>Coming Soon 🌱</h1>
          <p style={{ color: '#777', maxWidth: 480 }}>We are working on exciting features and premium resources to help you grow faster, learn deeper, and get hired sooner.</p>
        </div>
        <div style={{ fontSize: 70, opacity: 0.7, flexShrink: 0 }}>📦</div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {FEATURES.map((f, i) => (
          <motion.div key={i} className="card relative overflow-hidden" whileHover={{ y: -3 }} style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ position: 'absolute', top: 12, right: 12 }}>
              <span style={{ background: '#f3e8ff', color: '#9333ea', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>COMING SOON</span>
            </div>
            <div className="flex items-center justify-center rounded-2xl text-4xl mb-3" style={{ width: 68, height: 68, background: '#DDE8D7' }}>{f.icon}</div>
            <div className="font-black text-lg mb-1.5" style={{ color: '#062B16' }}>{f.t}</div>
            <p style={{ color: '#666', fontSize: 13.5, lineHeight: 1.6, marginBottom: 12 }}>{f.d}</p>
            <div className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: '#f9fafb' }}>
              <span style={{ fontSize: 16 }}>{i < 3 ? '🎯' : '👥'}</span>
              <span className="font-semibold" style={{ color: '#555', fontSize: 13.5 }}>{f.b}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="card flex justify-between items-center" style={{ background: 'linear-gradient(135deg,#DDE8D7,#f0f7ee)' }}>
        <div className="flex gap-3.5 items-center">
          <span style={{ fontSize: 52, flexShrink: 0 }}>🪴</span>
          <div>
            <p className="font-black text-lg" style={{ color: '#062B16', marginBottom: 4 }}>Great things take time, but they are worth the wait! 🌱</p>
            <p style={{ color: '#666', fontSize: 14 }}>Stay tuned and keep growing. Your future is blooming!</p>
          </div>
        </div>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 16, cursor: 'pointer', fontFamily: 'inherit' }}>
          Back to Dashboard →
        </button>
      </div>

      {/* Footer */}
      <div className="rounded-2xl p-5 grid gap-5" style={{ background: '#062B16', gridTemplateColumns: '1fr 1fr 1fr' }}>
        <div>
          <div className="font-black text-sm" style={{ color: '#fff' }}>🌱 Digital Seeds Growers</div>
          <div style={{ color: '#7DA36B', fontSize: 12.5 }}>Ka-Seedlings Community</div>
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12.5, marginTop: 3 }}>Together, we grow stronger.</div>
        </div>
        <div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12.5 }}>Created by <strong style={{ color: '#fff' }}>workwithvacristine</strong></div>
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12.5, marginTop: 3 }}>Helping Filipino VAs grow from zero to confident.</div>
        </div>
        <div className="text-right">
          <a href="https://www.facebook.com/share/g/18fq4Y27C5/" target="_blank" rel="noreferrer" style={{ color: '#7DA36B', fontSize: 13.5, fontWeight: 600, textDecoration: 'none' }}>Join Ka-Seedlings Group ↗</a>
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12.5, marginTop: 3 }}>Facebook Community</div>
        </div>
      </div>
    </motion.div>
  )
}
