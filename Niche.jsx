import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProgressBar from '../components/ProgressBar.jsx'
import Chip from '../components/Chip.jsx'
import { NICHES, LESSONS } from '../data/index.js'

function getNichePct(nid, nicheProgress) {
  const total = Object.keys(LESSONS).reduce((s, l) => s + LESSONS[l].length, 0)
  const done = Object.keys(LESSONS).reduce(
    (s, l) => s + LESSONS[l].filter((_, i) => (nicheProgress[nid] || {})[`${l}-${i}`]).length,
    0
  )
  return total ? Math.round((done / total) * 100) : 0
}

function NicheGrid({ nicheProgress, onSelect }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-black mb-1" style={{ color: '#062B16' }}>Learn Your Niche 📚</h1>
      <p className="mb-5" style={{ color: '#777' }}>Choose a niche to start learning. Take your time and pick what excites you most.</p>
      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {NICHES.map(n => {
          const p = getNichePct(n.id, nicheProgress)
          return (
            <motion.button
              key={n.id}
              className="niche-card"
              onClick={() => onSelect(n.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="flex justify-between items-start mb-2.5">
                <div className="flex items-center justify-center rounded-xl text-2xl" style={{ width: 50, height: 50, background: n.bg }}>{n.icon}</div>
                {p > 0 && <Chip label={`${p}%`} />}
              </div>
              <div className="font-black text-base mb-1.5" style={{ color: '#062B16' }}>{n.name}</div>
              <div className="flex gap-1.5 flex-wrap mb-2">
                <Chip label={n.demand} color="#b45309" bg="#fef3c7" />
                <Chip label={n.level} color="#166534" bg="#dcfce7" />
              </div>
              <div style={{ color: '#999', fontSize: 12.5 }}>⏱ {n.time} to Master</div>
              {p > 0 && <div className="mt-2"><ProgressBar pct={p} height={5} /></div>}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

function NicheDetail({ nid, nicheProgress, setNicheProgress, toast, onBack }) {
  const [lvl, setLvl] = useState('beginner')
  const [expanded, setExpanded] = useState({})
  const n = NICHES.find(x => x.id === nid)
  const lessons = LESSONS[lvl] || []
  const prog = nicheProgress[nid] || {}
  const done = lessons.filter((_, i) => prog[`${lvl}-${i}`]).length
  const pct = getNichePct(nid, nicheProgress)

  const toggleLesson = (i) => setExpanded(e => ({ ...e, [i]: !e[i] }))
  const toggleCheck = (key) => {
    const curr = nicheProgress[nid] || {}
    const next = { ...curr, [key]: !curr[key] }
    setNicheProgress({ ...nicheProgress, [nid]: next })
    if (next[key]) toast('Lesson complete! 🎉')
  }

  const LEARNS = [
    'How platforms and algorithms work', 'Content planning and strategy',
    'Create engaging content with tools', 'Write captions that convert',
    'Research and growth strategies', 'Understand analytics and reporting',
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: 'none', cursor: 'pointer', color: '#888', fontWeight: 600, fontSize: 14, marginBottom: 16, fontFamily: 'inherit' }}>
        ← Back to Niches
      </button>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 280px', alignItems: 'start' }}>
        <div className="flex flex-col gap-3.5">
          {/* Header */}
          <div className="card">
            <div className="flex gap-4 items-start">
              <div className="flex items-center justify-center rounded-2xl text-4xl flex-shrink-0" style={{ width: 76, height: 76, background: n.bg }}>{n.icon}</div>
              <div>
                <Chip label={n.name.toUpperCase()} />
                <h2 className="text-2xl font-black my-1.5" style={{ color: '#062B16' }}>{n.name}</h2>
                <p style={{ color: '#666', fontSize: 13.5, lineHeight: 1.6, marginBottom: 8 }}>
                  Help businesses grow professionally with expertise in {n.name.toLowerCase()}.
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Chip label={`⭐ ${n.demand}`} color="#b45309" bg="#fef3c7" />
                  <Chip label={`👥 ${n.level}`} color="#166534" bg="#dcfce7" />
                  <Chip label={`⏱ ${n.time}`} color="#1e40af" bg="#dbeafe" />
                </div>
              </div>
            </div>
          </div>

          {/* Level Tabs */}
          <div className="flex gap-2 flex-wrap">
            {[{ id: 'beginner', l: '🌿 Beginner' }, { id: 'intermediate', l: '🌳 Intermediate' }, { id: 'advanced', l: '🎋 Advanced' }].map(t => (
              <button key={t.id} onClick={() => { setLvl(t.id); setExpanded({}) }}
                style={{ padding: '8px 16px', borderRadius: 10, border: lvl === t.id ? 'none' : '1px solid #e5e5e5', cursor: 'pointer', fontWeight: 600, fontSize: 13.5, background: lvl === t.id ? '#1F5E2C' : '#fff', color: lvl === t.id ? '#fff' : '#1E1E1E', fontFamily: 'inherit' }}>
                {t.l}
              </button>
            ))}
          </div>

          {/* What You'll Learn */}
          <div className="card">
            <div className="flex gap-3.5 items-start">
              <div className="flex items-center justify-center rounded-xl text-xl flex-shrink-0" style={{ width: 46, height: 46, background: '#DDE8D7' }}>🎓</div>
              <div className="flex-1">
                <div className="font-black text-base mb-2" style={{ color: '#062B16' }}>What You Will Learn</div>
                <div className="grid gap-1.5" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  {LEARNS.map((l, i) => (
                    <div key={i} className="flex items-center gap-1.5" style={{ fontSize: 13.5, color: '#444' }}>
                      <span style={{ color: '#7DA36B' }}>✓</span>{l}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div className="card">
            <div className="flex gap-3.5 items-start">
              <div className="flex items-center justify-center rounded-xl text-xl flex-shrink-0" style={{ width: 46, height: 46, background: '#DDE8D7' }}>🔧</div>
              <div>
                <div className="font-black text-base mb-2" style={{ color: '#062B16' }}>Tools You Will Use</div>
                <div className="flex gap-2 flex-wrap">
                  {n.tools.map(t => (
                    <span key={t} style={{ background: '#DDE8D7', color: '#1F5E2C', padding: '5px 12px', borderRadius: 8, fontSize: 13.5, fontWeight: 600 }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Lessons */}
          <div className="card">
            <div className="flex gap-3.5 items-start">
              <div className="flex items-center justify-center rounded-xl text-xl flex-shrink-0" style={{ width: 46, height: 46, background: '#DDE8D7' }}>📖</div>
              <div className="flex-1">
                <div className="font-black text-base mb-2.5" style={{ color: '#062B16' }}>Lesson Topics</div>
                {lessons.map((l, i) => (
                  <div key={i} style={{ border: '1px solid #ede9e0', borderRadius: 10, overflow: 'hidden', marginBottom: 8 }}>
                    <button className="acc-head" onClick={() => toggleLesson(i)} style={{ width: '100%' }}>
                      <div className="flex items-center justify-center rounded-full text-xs font-bold flex-shrink-0" style={{ width: 26, height: 26, background: '#1F5E2C', color: '#fff' }}>{i + 1}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm" style={{ color: '#062B16' }}>{l.t}</div>
                        <div style={{ color: '#999', fontSize: 12 }}>{l.d}</div>
                      </div>
                      <span style={{ color: '#bbb', fontSize: 14 }}>{expanded[i] ? '▲' : '▼'}</span>
                    </button>
                    <AnimatePresence>
                      {expanded[i] && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div style={{ padding: '10px 14px 14px 50px', background: '#fafaf8', borderTop: '1px solid #f0ede6' }}>
                            <p style={{ color: '#666', fontSize: 13.5, lineHeight: 1.7, marginBottom: 10 }}>
                              {l.d} This lesson covers key concepts, practical exercises, and real-world application for {n.name}.
                            </p>
                            <button
                              onClick={() => toggleCheck(`${lvl}-${i}`)}
                              style={{ background: prog[`${lvl}-${i}`] ? '#DDE8D7' : '#f3f4f6', color: prog[`${lvl}-${i}`] ? '#1F5E2C' : '#666', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 13, fontFamily: 'inherit' }}
                            >
                              {prog[`${lvl}-${i}`] ? '✓ Completed' : 'Mark as Done'}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card" style={{ background: '#fffbeb' }}>
            <div className="flex gap-2.5 items-start">
              <span style={{ fontSize: 20 }}>💡</span>
              <div>
                <div className="font-bold" style={{ color: '#062B16' }}>Tip for Success</div>
                <p style={{ color: '#666', fontSize: 13.5, marginTop: 4, lineHeight: 1.6 }}>
                  Consistency is key! Practice daily even if it is just 30 minutes. Small actions lead to big results. 🌱
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex flex-col gap-3">
          <div className="card">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-bold" style={{ color: '#062B16' }}>Overall Progress</span>
              <span className="font-black" style={{ color: '#1F5E2C' }}>{pct}%</span>
            </div>
            <ProgressBar pct={pct} />
            <p style={{ color: '#888', fontSize: 12.5, margin: '6px 0 10px' }}>You are doing great! Keep going! 🌱</p>
            <button className="btn-accent w-full" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>Continue My Journey →</button>
          </div>

          <div className="card">
            <div className="font-black text-sm mb-1" style={{ color: '#062B16' }}>{lvl.charAt(0).toUpperCase() + lvl.slice(1)} Checklist</div>
            <div style={{ color: '#888', fontSize: 12, marginBottom: 8 }}>{done} / {lessons.length}</div>
            {lessons.map((l, i) => (
              <div key={i} onClick={() => toggleCheck(`${lvl}-${i}`)} className="flex items-center gap-2 mb-1.5 cursor-pointer">
                <div className="flex items-center justify-center flex-shrink-0 transition-all duration-200" style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${prog[`${lvl}-${i}`] ? '#1F5E2C' : '#ccc'}`, background: prog[`${lvl}-${i}`] ? '#1F5E2C' : '#fff' }}>
                  {prog[`${lvl}-${i}`] && <span style={{ color: '#fff', fontSize: 10 }}>✓</span>}
                </div>
                <span style={{ fontSize: 12.5, color: '#062B16', textDecoration: prog[`${lvl}-${i}`] ? 'line-through' : 'none', opacity: prog[`${lvl}-${i}`] ? 0.5 : 1 }}>
                  Lesson {i + 1}: {l.t.split(' ').slice(0, 4).join(' ')}
                </span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="font-black text-sm mb-2" style={{ color: '#062B16' }}>📝 Practice Tasks</div>
            {['Create a sample project for a client', 'Build 2 portfolio pieces for this niche', 'Write a short SOP for a common task'].map((t, i) => (
              <div key={i} className="flex gap-1.5 items-start mb-1.5" style={{ fontSize: 13, color: '#555' }}>
                <span style={{ color: '#7DA36B' }}>•</span>{t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Niche({ nicheProgress, setNicheProgress, toast }) {
  const [selected, setSelected] = useState(null)

  return selected
    ? <NicheDetail nid={selected} nicheProgress={nicheProgress} setNicheProgress={setNicheProgress} toast={toast} onBack={() => setSelected(null)} />
    : <NicheGrid nicheProgress={nicheProgress} onSelect={setSelected} />
}
