import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const typeColors = {
  Holiday: { color: '#f59e0b', bg: '#fefce8' },
  Policy: { color: '#3b82f6', bg: '#eff6ff' },
  Important: { color: '#ef4444', bg: '#fef2f2' },
  Event: { color: '#10b981', bg: '#f0fdf4' },
  General: { color: '#8b5cf6', bg: '#faf5ff' },
}

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', type: 'General' })

  useEffect(() => {
    api.get('/api/announcements').then(data => {
      const clean = data.filter(d => !d._id?.startsWith('_design'))
      clean.sort((a, b) => new Date(b.date) - new Date(a.date))
      setAnnouncements(clean)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const addAnnouncement = async () => {
    if (!form.title || !form.content) return
    const user = JSON.parse(localStorage.getItem('emplife_user') || '{}')
    const newAnn = {
      ...form,
      date: new Date().toISOString().split('T')[0],
      author: user.name || 'Admin',
      createdAt: new Date().toISOString()
    }
    const result = await api.post('/api/announcements', newAnn)
    if (result.id) {
      setAnnouncements([{ _id: result.id, ...newAnn }, ...announcements])
      setForm({ title: '', content: '', type: 'General' })
      setShowForm(false)
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ color: '#3b82f6', fontSize: '14px' }}>Loading announcements...</div>
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Announcements" />
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Announcements</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>{announcements.length} announcements</p>
            </div>
            <button onClick={() => setShowForm(true)} style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ New Announcement</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {announcements.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8', fontSize: '13px', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>Koi announcement nahi — "+ New Announcement" se add karo!</div>
            ) : announcements.map((a) => {
              const tc = typeColors[a.type] || typeColors.General
              return (
                <div key={a._id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', borderLeft: `4px solid ${tc.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <span style={{ background: tc.bg, color: tc.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>{a.type}</span>
                      <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', margin: 0 }}>{a.title}</h3>
                    </div>
                    <span style={{ color: '#94a3b8', fontSize: '12px', flexShrink: 0 }}>{a.date}</span>
                  </div>
                  <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.6, marginBottom: '8px' }}>{a.content}</p>
                  <div style={{ color: '#94a3b8', fontSize: '11px' }}>Posted by: {a.author}</div>
                </div>
              )
            })}
          </div>

          {showForm && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '480px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1.2rem', fontWeight: '700' }}>New Announcement</h3>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Title</label>
                  <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Announcement title"
                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Content</label>
                  <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Announcement details..." rows={4}
                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', resize: 'none' }} />
                </div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                    {['General', 'Holiday', 'Policy', 'Important', 'Event'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={addAnnouncement} style={{ flex: 1, padding: '11px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>Post</button>
                  <button onClick={() => setShowForm(false)} style={{ flex: 1, padding: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}