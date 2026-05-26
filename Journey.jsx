import { useState } from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import ProgressBar from '../components/ProgressBar.jsx'
import { JOURNEY_ITEMS } from '../data/index.js'

const TABS = [{ f: 'all', l: 'All' }, { f: 'done', l: 'Completed' }, { f: 'prog', l: 'In Progress' }, { f: 'rem', l: 'Remaining' }]

function getStatus(item, checked) {
  if (checked[item.id]) return { label: 'Completed', color: '#16a34a', bg: '#dcfce7' }
  if (checked[item.id - 1] || item.id === 1) return { label: 'In Progress', color: '#d97706', bg: '#fef3c7' }
  return { label: 'Not Started', color: '#9ca3af', bg: '#f3f4f6' }
}

export default function Journey({ journeyChecked, setJourneyChecked, toast }) {
  const [tab, setTab] = useState('all')

  const done = JOURNEY_ITEMS.filter(i => journeyChecked[i.id]).length
  const total = JOURNEY_ITEMS.length
  const pct = Math.round((done / total) * 100)
  const inProg = Math.min(3, Math.max(0, total - done))
  const notStarted = Math.max(0, total - done - inProg)

  const chartData = [
    { name: 'Completed', value: done },
    { name: 'In Progress', value: inProg },
    { name: 'Not Started', value: notStarted },
  ]
  const CHART_C = ['#1F5E2C', '#D97706', '#e5e7eb']

  const toggle = (id) => {
    const next = { ...journeyChecked, [id]: !journeyChecked[id] }
    setJourneyChecked(next)
    if (next[id]) toast('Task completed! 🎉')
  }

  const markAll = () => {
    const next = {}
    JOURNEY_ITEMS.forEach(i => { next[i.id] = true })
    setJourneyChecked(next)
    toast('All tasks completed! 🏆')
  }

  const reset = () => {
    setJourneyChecked({})
    toast('Progress reset.')
  }

  let items = JOURNEY_ITEMS
  if (tab === 'done') items = JOURNEY_ITEMS.filter(i => journeyChecked[i.id])
  else if (tab === 'prog') items = JOURNEY_ITEMS.filter(i => !journeyChecked[i.id] && (journeyChecked[i.id - 1] || i.id === 1))
  else if (tab === 'rem') items = JOURNEY_ITEMS.filter(i => !journeyChecked[i.id])

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-black mb-1" style={{ color: '#062B16' }}>My Journey 🌱</h1>
        <p style={{ color: '#777' }}>Track your progress through every milestone. Auto-saved locally.</p>
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 290px', alignItems: 'start' }}>
        <div className="flex flex-col gap-3.5">
          {/* Overall */}
          <div className="card">
            <div style={{ fontWeight: 600, color: '#888', fontSize: 13, marginBottom: 4 }}>Overall Progress</div>
            <div className="font-black" style={{ fontSize: 38, color: '#1F5E2C' }}>{pct}%</div>
            <ProgressBar pct={pct} height={10} />
            <p style={{ color: '#777', fontSize: 13, margin: '8px 0 12px' }}>You are doing great! Keep it up, future VA! 🌱</p>
            <div className="flex gap-6">
              {[{ icon: '✅', v: done, l: 'Completed' }, { icon: '⏳', v: inProg, l: 'In Progress' }, { icon: '⭕', v: total - done, l: 'Remaining' }].map(s => (
                <div key={s.l} className="text-center">
                  <div style={{ fontSize: 18 }}>{s.icon}</div>
                  <div className="font-black text-xl" style={{ color: '#062B16' }}>{s.v}</div>
                  <div style={{ color: '#888', fontSize: 12 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 flex-wrap">
            {TABS.map(t => (
              <button key={t.f} onClick={() => setTab(t.f)}
                className="font-semibold text-sm px-4 py-1.5 rounded-full border transition-all"
                style={{ background: tab === t.f ? '#062B16' : '#fff', color: tab === t.f ? '#fff' : '#1E1E1E', border: tab === t.f ? 'none' : '1px solid #e5e5e5', cursor: 'pointer', fontFamily: 'inherit' }}>
                {t.l}
              </button>
            ))}
          </div>

          {/* Checklist */}
          <div className="card">
            <div className="flex justify-between items-center mb-3.5">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 18 }}>📋</span>
                <span className="font-black text-base" style={{ color: '#062B16' }}>Your Journey Checklist</span>
              </div>
              <span style={{ color: '#888', fontSize: 13 }}>{done} / {total} Completed</span>
            </div>
            {items.map((item, idx) => {
              const st = getStatus(item, journeyChecked)
              return (
                <motion.div key={item.id} className="chk-item" onClick={() => toggle(item.id)} whileHover={{ x: 2 }} style={{ borderBottom: idx < items.length - 1 ? '1px solid #f0ede6' : 'none' }}>
                  <div className="flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-200" style={{ width: 30, height: 30, background: journeyChecked[item.id] ? '#1F5E2C' : '#e5e7eb', fontSize: journeyChecked[item.id] ? 14 : 12, color: journeyChecked[item.id] ? '#fff' : '#999', fontWeight: 700 }}>
                    {journeyChecked[item.id] ? '✓' : item.id}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm" style={{ color: '#062B16', textDecoration: journeyChecked[item.id] ? 'line-through' : 'none', opacity: journeyChecked[item.id] ? 0.55 : 1 }}>{item.title}</div>
                    <div style={{ color: '#999', fontSize: 12 }}>{item.desc}</div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap" style={{ background: st.bg, color: st.color }}>{st.label}</span>
                </motion.div>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-2.5">
            <button className="btn-soft flex-1" onClick={markAll} style={{ cursor: 'pointer', fontFamily: 'inherit' }}>Mark All Complete</button>
            <button className="btn-danger flex-1" onClick={reset} style={{ cursor: 'pointer', fontFamily: 'inherit' }}>↺ Reset Progress</button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex flex-col gap-3.5">
          <div className="card">
            <div style={{ fontWeight: 700, color: '#888', fontSize: 13, marginBottom: 4 }}>Keep going!</div>
            <p style={{ color: '#555', fontSize: 13.5, lineHeight: 1.6, marginBottom: 10 }}>Every small step today builds your successful VA career tomorrow.</p>
            <div className="text-4xl text-right">🏆</div>
          </div>

          <div className="card">
            <div className="font-black text-base mb-2.5" style={{ color: '#062B16' }}>Journey Progress</div>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={48} outerRadius={66} dataKey="value" strokeWidth={0}>
                  {chartData.map((_, i) => <Cell key={i} fill={CHART_C[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1.5 mt-2">
              {[{ l: 'Completed', c: '#1F5E2C', v: done }, { l: 'In Progress', c: '#D97706', v: inProg }, { l: 'Not Started', c: '#e5e7eb', v: notStarted }].map(l => (
                <div key={l.l} className="flex justify-between items-center" style={{ fontSize: 12.5 }}>
                  <div className="flex items-center gap-1.5">
                    <div className="rounded-full" style={{ width: 10, height: 10, background: l.c }} />
                    <span style={{ color: '#555' }}>{l.l}</span>
                  </div>
                  <span className="font-bold" style={{ color: '#062B16' }}>{l.v} ({Math.round((l.v / total) * 100)}%)</span>
                </div>
              ))}
            </div>
            {pct >= 50 && <div className="text-center text-sm font-semibold mt-2.5 py-1.5 rounded-lg" style={{ background: '#DDE8D7', color: '#1F5E2C' }}>You are more than halfway there! 🌱</div>}
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-2"><span>💡</span><span className="font-black" style={{ color: '#062B16' }}>Milestone Tip</span></div>
            <p style={{ color: '#555', fontSize: 13.5, lineHeight: 1.6, marginBottom: 6 }}>Consistency is the key. Even 30 minutes a day will take you closer to your goals.</p>
            <p className="font-semibold italic" style={{ color: '#1F5E2C', fontSize: 13.5 }}>"Small daily improvements lead to amazing results."</p>
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-2"><span>👥</span><span className="font-black" style={{ color: '#062B16' }}>Need Accountability?</span></div>
            <p style={{ color: '#555', fontSize: 13.5, lineHeight: 1.6, marginBottom: 10 }}>Join the Ka-Seedlings community and surround yourself with supportive ka-seedlings!</p>
            <a href="https://www.facebook.com/share/g/18fq4Y27C5/" target="_blank" rel="noreferrer" className="block text-center font-bold py-2.5 rounded-xl text-white text-sm" style={{ background: '#1F5E2C', textDecoration: 'none' }}>
              Join Community Group →
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
