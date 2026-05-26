import { motion } from 'framer-motion'
import { TESTIMONIALS } from '../data/index.js'

const FB_URL = 'https://www.facebook.com/share/g/18fq4Y27C5/'

export default function Community() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-black mb-1" style={{ color: '#062B16' }}>Community 👥</h1>
        <p style={{ color: '#777' }}>You do not have to grow alone. Join thousands of Ka-Seedlings on the same journey.</p>
      </div>

      {/* Hero */}
      <div className="card text-center" style={{ background: 'linear-gradient(135deg,#062B16,#1F5E2C)', color: '#fff', padding: '44px 28px' }}>
        <div style={{ fontSize: 52, marginBottom: 14 }}>🌱</div>
        <h2 className="text-2xl font-black mb-2.5">Join the Ka-Seedlings Community</h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, maxWidth: 480, margin: '0 auto 24px', lineHeight: 1.7 }}>
          A warm, supportive Facebook group where Filipino VAs learn together, celebrate wins, share resources, and hold each other accountable.
        </p>
        <a href={FB_URL} target="_blank" rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: '#1F5E2C', padding: '13px 28px', borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: 'none' }}>
          Join Our Facebook Group ↗
        </a>
      </div>

      {/* Feature Cards */}
      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {[
          { icon: '💬', t: 'Daily Discussions', d: 'Share wins, ask questions, and learn from others every day.' },
          { icon: '👥', t: 'Accountability Groups', d: 'Get paired with ka-seedlings for weekly progress check-ins.' },
          { icon: '📚', t: 'Study Buddy System', d: 'Find a partner to learn and grow your skills together.' },
          { icon: '🎉', t: 'Celebration Walls', d: 'Share your milestones: first client, first dollar, and more!' },
        ].map(f => (
          <motion.div key={f.t} className="card" whileHover={{ y: -2 }}>
            <div style={{ fontSize: 30, marginBottom: 8 }}>{f.icon}</div>
            <div className="font-black text-base mb-1.5" style={{ color: '#062B16' }}>{f.t}</div>
            <p style={{ color: '#777', fontSize: 13.5, lineHeight: 1.5 }}>{f.d}</p>
          </motion.div>
        ))}
      </div>

      {/* Testimonials */}
      <div>
        <h2 className="text-xl font-black mb-3" style={{ color: '#062B16' }}>Success Stories 🌟</h2>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={i} className="card" style={{ background: '#DDE8D7' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: 26, marginBottom: 10 }}>❝</div>
              <p style={{ color: '#444', fontSize: 13.5, lineHeight: 1.7, fontStyle: 'italic', marginBottom: 12 }}>{t.t}</p>
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center rounded-full text-lg" style={{ width: 36, height: 36, background: '#1F5E2C' }}>{t.emoji}</div>
                <div>
                  <div className="font-bold" style={{ fontSize: 13.5, color: '#062B16' }}>{t.n}</div>
                  <div style={{ color: '#7DA36B', fontSize: 12.5 }}>{t.r}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="card">
        <div className="font-black text-lg mb-3" style={{ color: '#062B16' }}>📅 Community Events</div>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {[
            { t: 'Weekly Q&A Session', d: 'Every Sunday, 7PM PHT', desc: 'Live Q&A with Ate Christine. Ask anything about your VA journey.' },
            { t: 'Portfolio Review Night', d: 'Every 2nd Friday, 8PM PHT', desc: 'Share your portfolio and get constructive feedback from the community.' },
            { t: 'VA Tips Tuesday', d: 'Every Tuesday', desc: 'Daily tips, tricks, and strategies shared in the group. Do not miss it!' },
          ].map(e => (
            <div key={e.t} style={{ background: '#f9fafb', borderRadius: 11, padding: 14, border: '1px solid #ede9e0' }}>
              <div className="font-bold mb-1.5" style={{ fontSize: 14, color: '#062B16' }}>{e.t}</div>
              <span className="chip text-xs">{e.d}</span>
              <p style={{ color: '#777', fontSize: 13, lineHeight: 1.5, marginTop: 8 }}>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="card flex justify-between items-center" style={{ background: '#DDE8D7' }}>
        <div>
          <p className="font-black text-lg" style={{ color: '#062B16', marginBottom: 4 }}>Ready to join your Ka-Seedlings? 🌱</p>
          <p style={{ color: '#555', fontSize: 13.5 }}>Thousands of VAs are already growing together. Come join us!</p>
        </div>
        <a href={FB_URL} target="_blank" rel="noreferrer"
          style={{ background: '#1F5E2C', color: '#fff', padding: '11px 22px', borderRadius: 12, fontWeight: 700, fontSize: 14.5, textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 16 }}>
          Join the Group ↗
        </a>
      </div>

      {/* Footer */}
      <div className="card text-center" style={{ background: 'linear-gradient(135deg,#f0f7ee,#DDE8D7)' }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🌱</div>
        <p className="font-black text-lg" style={{ color: '#062B16', marginBottom: 4 }}>Together, we grow stronger.</p>
        <p style={{ color: '#666', fontSize: 14, marginBottom: 16 }}>Ka-Seedlings Community — Created by workwithvacristine</p>
        <div className="flex justify-center gap-4">
          <a href={FB_URL} target="_blank" rel="noreferrer"
            style={{ background: '#1F5E2C', color: '#fff', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
            Facebook Group ↗
          </a>
          <a href="https://www.facebook.com/share/1af2WNbz3M/" target="_blank" rel="noreferrer"
            style={{ background: '#fff', color: '#1F5E2C', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none', border: '1px solid #DDE8D7' }}>
            Follow Ate Christine ↗
          </a>
        </div>
      </div>
    </motion.div>
  )
}
