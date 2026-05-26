import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TOOLS, TOOL_CATS, TEMPLATES, DOWNLOADS } from '../data/index.js'

export default function Resources({ toast }) {
  const [toolCat, setToolCat] = useState('All')
  const [toolSearch, setToolSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = TOOLS.filter(
    t => (toolCat === 'All' || t.c === toolCat) &&
      (t.n.toLowerCase().includes(toolSearch.toLowerCase()) || t.d.toLowerCase().includes(toolSearch.toLowerCase()))
  )

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-black mb-1" style={{ color: '#062B16' }}>Resources 🌱</h1>
        <p style={{ color: '#777' }}>All the tools, templates, downloads, and guides you need to succeed as a Virtual Assistant.</p>
      </div>

      {/* Banner */}
      <div className="card flex justify-between items-center" style={{ background: 'linear-gradient(135deg,#f0f7ee,#e8f5e9)', padding: '18px 24px' }}>
        <div className="flex gap-3.5 items-center">
          <span style={{ fontSize: 40 }}>🪴</span>
          <p style={{ color: '#444', fontSize: 14.5, lineHeight: 1.6 }}>Everything here is curated for Ka-Seedlings to help you learn faster, work smarter, and get hired sooner.</p>
        </div>
        <span style={{ fontSize: 52, opacity: 0.5, flexShrink: 0 }}>📁</span>
      </div>

      {/* Category Cards */}
      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {[
          { icon: '📋', t: 'Templates', d: 'Ready-to-use templates.', count: '12 Templates' },
          { icon: '🔧', t: 'Free Tools', d: 'Work more efficiently.', count: '35+ Tools' },
          { icon: '📄', t: 'CV & Portfolio', d: 'Build a professional CV.', count: 'Guides & Samples' },
          { icon: '⬇️', t: 'Downloads', d: 'Checklists and planners.', count: '15+ Downloads' },
        ].map(c => (
          <div key={c.t} className="card" style={{ padding: 18 }}>
            <div className="flex items-center justify-center rounded-xl text-xl mb-2" style={{ width: 42, height: 42, background: '#DDE8D7' }}>{c.icon}</div>
            <div className="font-black text-base" style={{ color: '#062B16' }}>{c.t}</div>
            <div style={{ color: '#999', fontSize: 12.5, margin: '3px 0 8px' }}>{c.d}</div>
            <span className="chip">{c.count}</span>
          </div>
        ))}
      </div>

      {/* 3-Column Section */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
        {/* Templates */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2"><span>📋</span><span className="font-black text-base" style={{ color: '#062B16' }}>Templates</span></div>
            <button onClick={() => toast('Opening all templates... 📋')} style={{ color: '#1F5E2C', background: 'transparent', border: 0, fontWeight: 600, fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit' }}>View All →</button>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {TEMPLATES.slice(0, 5).map(t => (
              <div key={t.n} className="flex items-center justify-between" style={{ padding: '9px 14px', borderBottom: '1px solid #f0ede6' }}>
                <div className="flex gap-2.5 items-center">
                  <span style={{ fontSize: 16 }}>{t.icon}</span>
                  <div>
                    <div className="font-semibold" style={{ fontSize: 13.5, color: '#062B16' }}>{t.n}</div>
                    <div style={{ color: '#bbb', fontSize: 11.5 }}>{t.d}</div>
                  </div>
                </div>
                <button onClick={() => toast(`Opening ${t.n}... 📋`)} style={{ background: '#f3f4f6', border: 'none', padding: '5px 10px', borderRadius: 7, fontSize: 12.5, cursor: 'pointer', fontWeight: 600, color: '#555', fontFamily: 'inherit' }}>Open ↓</button>
              </div>
            ))}
          </div>
        </div>

        {/* Free Tools */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2"><span>🔧</span><span className="font-black text-base" style={{ color: '#062B16' }}>Free Tools</span></div>
            <button onClick={() => setModalOpen(true)} style={{ color: '#1F5E2C', background: 'transparent', border: 0, fontWeight: 600, fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit' }}>View All Tools →</button>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {TOOLS.slice(0, 6).map(t => (
              <a key={t.n} href={t.u} target="_blank" rel="noreferrer" className="tool-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}>
                <div className="flex gap-2.5 items-center">
                  <div className="flex items-center justify-center rounded-lg text-xs font-bold flex-shrink-0" style={{ width: 30, height: 30, background: t.col, color: '#fff' }}>{t.n.slice(0, 2)}</div>
                  <div>
                    <div className="font-semibold" style={{ fontSize: 13.5, color: '#062B16' }}>{t.n}</div>
                    <div style={{ color: '#bbb', fontSize: 11.5 }}>{t.d}</div>
                  </div>
                </div>
                <span style={{ color: '#ccc', fontSize: 14 }}>↗</span>
              </a>
            ))}
            <button onClick={() => setModalOpen(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, width: '100%', padding: 11, background: '#DDE8D7', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13.5, color: '#1F5E2C', fontFamily: 'inherit' }}>
              See All Tools →
            </button>
          </div>
        </div>

        {/* CV & Portfolio */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2"><span>📄</span><span className="font-black text-base" style={{ color: '#062B16' }}>CV &amp; Portfolio</span></div>
            <button onClick={() => toast('Opening CV resources... 📄')} style={{ color: '#1F5E2C', background: 'transparent', border: 0, fontWeight: 600, fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit' }}>View All →</button>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {['CV Writing Guide (Step-by-Step)', 'CV Samples for VA (No Experience)', 'Portfolio Guide (Complete)', 'Portfolio Samples', 'Cover Letter Templates'].map(item => (
              <button key={item} onClick={() => toast('Opening guide... 📄')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '12px 14px', background: 'transparent', border: 'none', borderBottom: '1px solid #f0ede6', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                <span className="font-semibold" style={{ fontSize: 13.5, color: '#062B16' }}>{item}</span>
                <span style={{ color: '#ccc' }}>›</span>
              </button>
            ))}
          </div>
          <div className="card mt-3">
            <div className="flex gap-2.5 items-start">
              <div className="flex items-center justify-center rounded-xl text-xl flex-shrink-0" style={{ width: 40, height: 40, background: '#E8F0FE' }}>☁️</div>
              <div>
                <div className="font-bold" style={{ fontSize: 13.5, color: '#062B16' }}>Access All Resources on Google Drive</div>
                <p style={{ color: '#888', fontSize: 12.5, margin: '4px 0 10px' }}>Get templates, samples, guides, and bonus files anytime.</p>
                <button onClick={() => toast('Opening Drive... 📁')} className="btn-accent text-sm" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>Open Google Drive Folder →</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Downloads */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2"><span>⬇️</span><span className="font-black text-lg" style={{ color: '#062B16' }}>Downloads</span></div>
          <button onClick={() => toast('View all downloads... ⬇️')} style={{ color: '#1F5E2C', background: 'transparent', border: 0, fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}>View All →</button>
        </div>
        <div className="grid gap-2.5" style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
          {DOWNLOADS.slice(0, 5).map(d => (
            <div key={d.n} className="card text-center" style={{ padding: 14 }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{d.icon}</div>
              <div className="font-bold" style={{ fontSize: 12.5, color: '#062B16', marginBottom: 6 }}>{d.n}</div>
              <span className="chip chip-gray text-xs">PDF</span>
              <button onClick={() => toast('Downloading... ⬇️')} style={{ marginTop: 8, width: '100%', background: 'transparent', border: '1px solid #e5e5e5', borderRadius: 7, padding: '6px 0', cursor: 'pointer', fontSize: 12.5, color: '#555', fontWeight: 600, fontFamily: 'inherit' }}>⬇ Download</button>
            </div>
          ))}
        </div>
      </div>

      {/* Tools Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{ background: '#fff', borderRadius: 20, maxWidth: 880, width: '100%', maxHeight: '85vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div className="flex justify-between items-center" style={{ padding: '18px 22px', borderBottom: '1px solid #ede9e0' }}>
                <div className="font-black text-lg" style={{ color: '#062B16' }}>All Free Tools 🔧</div>
                <button onClick={() => setModalOpen(false)} style={{ background: '#f3f4f6', border: 'none', borderRadius: 8, padding: '7px 10px', cursor: 'pointer', fontSize: 18, fontFamily: 'inherit' }}>✕</button>
              </div>
              <div style={{ padding: '14px 22px', borderBottom: '1px solid #ede9e0' }}>
                <input
                  value={toolSearch} onChange={e => setToolSearch(e.target.value)}
                  placeholder="🔍 Search tools..."
                  className="form-input mb-2.5"
                  style={{ boxSizing: 'border-box' }}
                />
                <div className="flex gap-1.5 flex-wrap">
                  {TOOL_CATS.map(c => (
                    <button key={c} onClick={() => setToolCat(c)}
                      style={{ padding: '5px 12px', borderRadius: 99, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 12.5, background: toolCat === c ? '#1F5E2C' : '#f3f4f6', color: toolCat === c ? '#fff' : '#555', fontFamily: 'inherit' }}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ overflowY: 'auto', padding: 22 }}>
                <div className="grid gap-2.5" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
                  {filtered.length ? filtered.map(t => (
                    <a key={t.n} href={t.u} target="_blank" rel="noreferrer"
                      className="flex gap-2.5 items-center rounded-xl p-3 hover:bg-green-50 transition-colors"
                      style={{ background: '#f9fafb', textDecoration: 'none' }}>
                      <div className="flex items-center justify-center rounded-xl font-black text-sm flex-shrink-0" style={{ width: 38, height: 38, background: t.col, color: '#fff', borderRadius: 9 }}>{t.n.slice(0, 2)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold" style={{ fontSize: 13.5, color: '#062B16' }}>{t.n}</div>
                        <div style={{ color: '#999', fontSize: 12 }}>{t.d}</div>
                      </div>
                      <span style={{ color: '#ccc', fontSize: 14 }}>↗</span>
                    </a>
                  )) : (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#bbb', padding: '32px 0', fontSize: 15 }}>
                      No tools found. Try a different search or category.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
