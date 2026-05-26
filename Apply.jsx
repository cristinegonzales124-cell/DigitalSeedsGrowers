import { useState } from 'react'
import { motion } from 'framer-motion'
import { PLATFORMS, AGENCIES, STATUS_COLORS } from '../data/index.js'

export default function Apply({ toast, applications, setApplications }) {
  const [showAllPlt, setShowAllPlt] = useState(false)
  const [showAllAgn, setShowAllAgn] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ company: '', position: '', date: '', status: 'Applied', notes: '' })

  const saveApp = () => {
    if (!form.company || !form.position) { toast('Please fill Company and Position.'); return }
    setApplications([...applications, { ...form, id: Date.now() }])
    setForm({ company: '', position: '', date: '', status: 'Applied', notes: '' })
    setShowForm(false)
    toast('Application tracked! 📋')
  }

  const deleteApp = (id) => { setApplications(applications.filter(a => a.id !== id)); toast('Removed.') }
  const updateStatus = (id, status) => setApplications(applications.map(a => a.id === id ? { ...a, status } : a))

  const pltList = showAllPlt ? PLATFORMS : PLATFORMS.slice(0, 4)
  const agnList = showAllAgn ? AGENCIES : AGENCIES.slice(0, 4)

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-black mb-1" style={{ color: '#062B16' }}>Where to Apply 🌱</h1>
        <p style={{ color: '#777' }}>Find legit platforms, agencies, and systems to land your first VA client or job.</p>
      </div>

      {/* Platforms */}
      <div className="card">
        <div className="flex justify-between items-center mb-3.5">
          <div>
            <div className="font-black text-lg" style={{ color: '#062B16' }}>🌐 1. Top Platforms</div>
            <div style={{ color: '#888', fontSize: 13 }}>Best platforms to find clients and jobs online.</div>
          </div>
          <button onClick={() => setShowAllPlt(s => !s)} className="btn-outline btn-sm" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>
            {showAllPlt ? 'Show Less' : 'View All Platforms'}
          </button>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
          {pltList.map(p => (
            <div key={p.n} style={{ border: '1px solid #ede9e0', borderRadius: 13, padding: 14 }}>
              <div className="flex justify-between items-center mb-1.5">
                <div className="font-black text-sm" style={{ color: '#062B16' }}>{p.n}</div>
                {p.beginner && <span style={{ background: '#dcfce7', color: '#166534', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>Beginner</span>}
              </div>
              <span style={{ background: '#f3f4f6', color: '#555', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, display: 'inline-block', marginBottom: 6 }}>Best for: {p.best}</span>
              <p style={{ color: '#777', fontSize: 12.5, lineHeight: 1.5, margin: '6px 0 8px' }}>{p.d}</p>
              <a href={p.u} target="_blank" rel="noreferrer" style={{ display: 'block', background: '#1F5E2C', color: '#fff', padding: '7px 0', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none', textAlign: 'center' }}>
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Agencies */}
      <div className="card">
        <div className="flex justify-between items-center mb-3.5">
          <div>
            <div className="font-black text-lg" style={{ color: '#062B16' }}>🏢 2. VA Agencies <span style={{ fontWeight: 500, fontSize: 14, color: '#888' }}>(Apply Directly)</span></div>
            <div style={{ color: '#888', fontSize: 13 }}>Trusted agencies that hire and train Virtual Assistants.</div>
          </div>
          <button onClick={() => setShowAllAgn(s => !s)} className="btn-outline btn-sm" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>
            {showAllAgn ? 'Show Less' : 'View All Agencies'}
          </button>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
          {agnList.map(ag => (
            <div key={ag.n} style={{ border: '1px solid #ede9e0', borderRadius: 13, padding: 14 }}>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="flex items-center justify-center font-black text-xs flex-shrink-0" style={{ width: 38, height: 38, borderRadius: 9, background: ag.col, color: '#fff' }}>{ag.i}</div>
                <div>
                  <div className="font-bold" style={{ fontSize: 13.5, color: '#062B16' }}>{ag.n}</div>
                  <div style={{ color: '#999', fontSize: 12 }}>Best for: {ag.best}</div>
                </div>
              </div>
              {[ag.train && 'Training provided', 'Long-term opportunities', 'Remote available'].filter(Boolean).map(f => (
                <div key={f} className="flex items-center gap-1.5 mb-1" style={{ fontSize: 12.5, color: '#555' }}><span style={{ color: '#7DA36B' }}>✓</span>{f}</div>
              ))}
              <a href={ag.u} target="_blank" rel="noreferrer" style={{ display: 'block', marginTop: 10, background: '#DDE8D7', color: '#1F5E2C', padding: '7px 0', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none', textAlign: 'center' }}>
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Application System Steps */}
      <div className="card">
        <div className="font-black text-lg mb-1" style={{ color: '#062B16' }}>📋 3. Application System <span style={{ fontWeight: 500, fontSize: 14, color: '#888' }}>(Do This Daily)</span></div>
        <div style={{ color: '#888', fontSize: 13, marginBottom: 14 }}>Use this system to stay consistent and increase your chances.</div>
        <div className="grid gap-2.5" style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
          {[
            { n: '1', icon: '🎯', t: 'Apply 5–10 Jobs Daily', d: 'Consistency creates more chances.' },
            { n: '2', icon: '📋', t: 'Track Applications', d: 'Keep a tracker of every application.' },
            { n: '3', icon: '✉️', t: 'Customize Message', d: 'Make it personal and specific.' },
            { n: '4', icon: '💬', t: 'Follow Up 3–5 Days', d: 'A polite message sets you apart.' },
            { n: '5', icon: '📈', t: 'Keep Improving', d: 'Upgrade your CV and portfolio.' },
          ].map(s => (
            <div key={s.n} style={{ textAlign: 'center', padding: 14, background: '#DDE8D7', borderRadius: 13 }}>
              <div className="flex items-center justify-center font-black text-sm mx-auto mb-2" style={{ width: 32, height: 32, borderRadius: '50%', background: '#1F5E2C', color: '#fff' }}>{s.n}</div>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
              <div className="font-bold text-sm" style={{ color: '#062B16' }}>{s.t}</div>
              <div style={{ color: '#666', fontSize: 12, marginTop: 4 }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Tracker */}
      <div className="card">
        <div className="flex justify-between items-center mb-3.5">
          <div className="font-black text-lg" style={{ color: '#062B16' }}>📊 Application Tracker</div>
          <button onClick={() => setShowForm(s => !s)} className="btn-accent btn-sm" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>+ Add Application</button>
        </div>

        {/* Stats */}
        <div className="grid gap-2 mb-3.5" style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
          {Object.entries(STATUS_COLORS).map(([st, sc]) => (
            <div key={st} style={{ background: sc.bg, borderRadius: 9, padding: '9px 12px', textAlign: 'center' }}>
              <div className="font-black text-xl" style={{ color: sc.c }}>{applications.filter(a => a.status === st).length}</div>
              <div className="font-semibold text-xs" style={{ color: sc.c }}>{st}</div>
            </div>
          ))}
        </div>

        {/* Add Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ background: '#f9fafb', borderRadius: 11, padding: 16, marginBottom: 14, border: '1px solid #e5e5e5' }}>
            <div className="font-bold mb-2.5" style={{ fontSize: 14.5, color: '#062B16' }}>Add New Application</div>
            <div className="grid gap-2.5" style={{ gridTemplateColumns: '1fr 1fr' }}>
              {[['company', 'Company Name', 'text'], ['position', 'Position', 'text'], ['date', 'Date Applied', 'date']].map(([k, l, type]) => (
                <div key={k}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: '#666', display: 'block', marginBottom: 4 }}>{l}</label>
                  <input type={type} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} className="form-input" />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 600, color: '#666', display: 'block', marginBottom: 4 }}>Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="form-input">
                  {Object.keys(STATUS_COLORS).map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <label style={{ fontSize: 12.5, fontWeight: 600, color: '#666', display: 'block', marginBottom: 4 }}>Notes</label>
              <input value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="form-input" placeholder="Any notes..." />
            </div>
            <div className="flex gap-2 mt-2.5">
              <button onClick={saveApp} className="btn-accent btn-sm" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>Save Application</button>
              <button onClick={() => setShowForm(false)} className="btn-outline btn-sm" style={{ cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
            </div>
          </motion.div>
        )}

        {/* Table or Empty */}
        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '28px 0', color: '#bbb' }}>
            <div style={{ fontSize: 38, marginBottom: 8 }}>📋</div>
            No applications tracked yet. Add your first one!
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>{['Company', 'Position', 'Date', 'Status', 'Notes', 'Del'].map(h => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {applications.map(a => {
                  const sc = STATUS_COLORS[a.status] || STATUS_COLORS.Applied
                  return (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 600, color: '#062B16' }}>{a.company}</td>
                      <td style={{ color: '#555' }}>{a.position}</td>
                      <td style={{ color: '#999', fontSize: 12.5 }}>{a.date || '—'}</td>
                      <td>
                        <select value={a.status} onChange={e => updateStatus(a.id, e.target.value)}
                          style={{ background: sc.bg, color: sc.c, border: 'none', padding: '4px 9px', borderRadius: 99, fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                          {Object.keys(STATUS_COLORS).map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td style={{ color: '#999', fontSize: 12.5, maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.notes || '—'}</td>
                      <td>
                        <button onClick={() => deleteApp(a.id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: 7, padding: '5px 9px', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>✕</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="card flex justify-between items-center" style={{ background: 'linear-gradient(135deg,#DDE8D7,#f0f7ee)' }}>
        <div className="flex gap-3 items-center">
          <span style={{ fontSize: 40 }}>🌱</span>
          <div>
            <p style={{ color: '#555', fontSize: 14.5 }}>Opportunities are everywhere — you just need to show up, apply, and never give up.</p>
            <p className="font-black" style={{ fontSize: 16, color: '#1F5E2C', marginTop: 4 }}>You have got this, Ka-Seedling! 🌱</p>
          </div>
        </div>
        <span style={{ fontSize: 56, opacity: 0.5, flexShrink: 0 }}>🪴</span>
      </div>
    </motion.div>
  )
}
