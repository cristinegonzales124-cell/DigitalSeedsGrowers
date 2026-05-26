import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IQS } from '../data/index.js'

export default function Interview({ toast }) {
  const [expanded, setExpanded] = useState({})
  const toggle = i => setExpanded(e => ({ ...e, [i]: !e[i] }))

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-black mb-1" style={{ color: '#062B16' }}>How to Answer Interview 🌱</h1>
        <p style={{ color: '#777' }}>Common interview questions with sample answers and tips to help you succeed.</p>
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 300px', alignItems: 'start' }}>
        <div className="flex flex-col gap-4">
          {/* Q&A Grid */}
          <div className="card">
            <div className="flex items-center gap-2 mb-3.5">
              <span style={{ fontSize: 18 }}>💬</span>
              <span className="font-black text-base" style={{ color: '#062B16' }}>Common Interview Questions &amp; Sample Answers</span>
            </div>
            <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
              {IQS.map((q, i) => (
                <div key={i} className="iq-card">
                  <div className="flex items-center justify-center font-black text-sm" style={{ width: 30, height: 30, borderRadius: '50%', background: '#1F5E2C', color: '#fff' }}>{i + 1}</div>
                  <div className="font-bold text-sm" style={{ color: '#062B16' }}>{q.q}</div>
                  <div className="flex items-center justify-center rounded-xl text-2xl" style={{ width: 44, height: 44, background: '#DDE8D7' }}>{q.icon}</div>
                  <div className="font-semibold" style={{ color: '#1F5E2C', fontSize: 12.5 }}>Sample Answer</div>
                  <p style={{ color: '#666', fontSize: 12.5, lineHeight: 1.6 }}>{q.a.slice(0, 100)}...</p>
                  <button
                    onClick={() => toggle(i)}
                    style={{ background: expanded[i] ? '#DDE8D7' : '#f3f4f6', color: expanded[i] ? '#1F5E2C' : '#666', border: 'none', padding: '7px 0', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 13, fontFamily: 'inherit' }}
                  >
                    {expanded[i] ? 'Hide Tips ▲' : 'View Tips ▼'}
                  </button>
                  <AnimatePresence>
                    {expanded[i] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ background: '#f9fafb', borderRadius: 9, padding: 11 }}>
                          <div className="font-bold mb-1.5" style={{ fontSize: 12.5, color: '#062B16' }}>Full Answer:</div>
                          <p style={{ color: '#555', fontSize: 12.5, lineHeight: 1.7, marginBottom: 9 }}>{q.a}</p>
                          <div className="font-bold mb-1" style={{ fontSize: 12.5, color: '#062B16' }}>💡 Tips:</div>
                          {q.tips.map((t, ti) => (
                            <div key={ti} className="flex gap-1.5 items-start mb-1" style={{ fontSize: 12.5, color: '#555' }}>
                              <span style={{ color: '#7DA36B', marginTop: 1 }}>✓</span>{t}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Grid */}
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <span>🎓</span>
              <span className="font-black text-base" style={{ color: '#062B16' }}>General Interview Tips for Beginners</span>
            </div>
            <div className="grid gap-2.5" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
              {[
                { icon: '💬', t: 'Practice Questions', d: 'Practice answers out loud to feel more confident.' },
                { icon: '🎯', t: 'Give Specific Examples', d: 'Share real experiences from personal projects.' },
                { icon: '⭐', t: 'Highlight Strengths', d: 'Mention organization, communication, problem-solving.' },
                { icon: '❓', t: 'Ask Questions', d: 'Ask about the role and expectations at the end.' },
                { icon: '📧', t: 'Follow Up', d: 'Send a polite thank-you message after the interview.' },
                { icon: '📚', t: 'Keep Learning', d: 'The more you learn, the more confident you become!' },
              ].map(tip => (
                <div key={tip.t} style={{ background: '#DDE8D7', borderRadius: 11, padding: 12 }}>
                  <div style={{ fontSize: 20, marginBottom: 5 }}>{tip.icon}</div>
                  <div className="font-bold" style={{ fontSize: 13.5, color: '#062B16' }}>{tip.t}</div>
                  <p style={{ color: '#555', fontSize: 12.5, lineHeight: 1.5, marginTop: 4 }}>{tip.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex flex-col gap-3">
          <div className="card">
            <div className="flex items-center gap-2 mb-2"><span>🌱</span><span className="font-black text-base" style={{ color: '#062B16' }}>Interview Success Mindset</span></div>
            {['Be confident, not perfect.', 'Speak clearly and naturally.', 'It is okay to pause and think.', 'Show willingness to learn.', 'Focus on solutions, not problems.', 'Be honest and professional.'].map((m, i) => (
              <div key={i} className="flex gap-1.5 items-center py-1.5" style={{ borderBottom: i < 5 ? '1px solid #f0ede6' : 'none', fontSize: 13.5, color: '#444' }}>
                <span style={{ color: '#7DA36B' }}>✓</span>{m}
              </div>
            ))}
            <div className="text-right mt-1.5" style={{ fontSize: 50, opacity: 0.7 }}>👩‍💻</div>
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-2"><span>📋</span><span className="font-black text-base" style={{ color: '#062B16' }}>Before the Interview</span></div>
            {['Research about the client or company.', 'Prepare your answers.', 'Test your internet and devices.', 'Find a quiet place.', 'Dress neatly and presentably.', 'Bring confidence and a positive attitude!'].map((c, i) => (
              <div key={i} className="flex gap-1.5 items-center py-1.5" style={{ borderBottom: i < 5 ? '1px solid #f0ede6' : 'none', fontSize: 13.5, color: '#444' }}>
                <span style={{ color: '#7DA36B' }}>✓</span>{c}
              </div>
            ))}
          </div>

          <div className="card" style={{ background: '#fffbeb' }}>
            <div className="flex items-center gap-2 mb-1.5"><span>💡</span><span className="font-black" style={{ color: '#062B16' }}>Remember</span></div>
            <p style={{ color: '#555', fontSize: 13.5, lineHeight: 1.6, marginBottom: 8 }}>Clients are not just looking for skills. They are looking for someone they can trust and work with.</p>
            <p className="font-black" style={{ fontSize: 14, color: '#1F5E2C' }}>Be the reason they say YES! 🌱</p>
            <div className="text-right mt-1.5" style={{ fontSize: 36 }}>🏆</div>
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-1.5"><span>👥</span><span className="font-black" style={{ color: '#062B16' }}>You Have Got This! 🌱</span></div>
            <p style={{ color: '#555', fontSize: 13.5, lineHeight: 1.6, marginBottom: 10 }}>Every interview is a step closer to your dream. Keep learning, keep improving!</p>
            <button
              onClick={() => toast('You are ready, Ka-Seedling! 🌱')}
              className="btn-accent w-full"
              style={{ cursor: 'pointer', fontFamily: 'inherit' }}
            >
              I am Ready! 🌱
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
