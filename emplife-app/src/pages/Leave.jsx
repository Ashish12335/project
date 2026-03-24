import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const statusCol = {
  Pending: { color: '#f59e0b', bg: '#fefce8' },
  Approved: { color: '#10b981', bg: '#f0fdf4' },
  Rejected: { color: '#ef4444', bg: '#fef2f2' },
}
const typeColors = {
  'Sick Leave': { color: '#ec4899', bg: '#fdf2f8' },
  'Casual Leave': { color: '#f59e0b', bg: '#fefce8' },
  'Annual Leave': { color: '#3b82f6', bg: '#eff6ff' },
  'Half Day': { color: '#10b981', bg: '#f0fdf4' },
}

export default function Leave() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'Sick Leave', from: '', to: '', reason: '' })

  useEffect(() => {
    api.get('/api/leave').then(data => {
      const clean = data.filter(d => !d._id?.startsWith('_design'))
      setRequests(clean)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const updateStatus = async (i, status) => {
    const updated = [...requests]
    updated[i].status = status
    setRequests(updated)
    await api.post('/api/leave', { ...updated[i], status })
  }

  const submitLeave = async () => {
    if (!form.name || !form.from || !form.to) return
    const days = Math.ceil((new Date(form.to) - new Date(form.from)) / 86400000) + 1
    const newLeave = { ...form, days, status: 'Pending', appliedAt: new Date().toISOString() }
    const result = await api.post('/api/leave', newLeave)
    if (result.id) {
      setRequests([...requests, { _id: result.id, ...newLeave }])
      setForm({ name: '', type: 'Sick Leave', from: '', to: '', reason: '' })
      setShowForm(false)
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ color: '#3b82f6', fontSize: '14px' }}>Loading leave requests...</div>
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Leave Management" />
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Leave Management</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>{requests.filter(r => r.status === 'Pending').length} pending requests</p>
            </div>
            <button onClick={() => setShowForm(true)} style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ Apply Leave</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {requests.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8', fontSize: '13px', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>Koi leave request nahi — "+ Apply Leave" se add karo!</div>
            ) : requests.map((r, i) => {
              const tc = typeColors[r.type] || { color: '#3b82f6', bg: '#eff6ff' }
              return (
                <div key={r._id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.2rem', borderLeft: `4px solid ${tc.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: tc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: tc.color, fontWeight: '700', fontSize: '14px' }}>{r.name?.charAt(0)}</div>
                      <div>
                        <div style={{ color: '#1e293b', fontWeight: '600', fontSize: '14px' }}>{r.name}</div>
                        <div style={{ color: '#94a3b8', fontSize: '12px' }}>{r.type} • {r.days} din • {r.from} to {r.to}</div>
                        <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '2px' }}>Reason: {r.reason}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ background: statusCol[r.status]?.bg, color: statusCol[r.status]?.color, padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>{r.status}</span>
                      {r.status === 'Pending' && (
                        <>
                          <button onClick={() => updateStatus(i, 'Approved')} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', padding: '5px 12px', color: '#10b981', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Approve</button>
                          <button onClick={() => updateStatus(i, 'Rejected')} style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '5px 12px', color: '#ef4444', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Reject</button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {showForm && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '400px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1.2rem', fontWeight: '700' }}>Leave Apply Karo</h3>
                {[
                  { label: 'Employee Name', key: 'name', type: 'text', placeholder: 'Apna naam' },
                  { label: 'From Date', key: 'from', type: 'date' },
                  { label: 'To Date', key: 'to', type: 'date' },
                  { label: 'Reason', key: 'reason', type: 'text', placeholder: 'Leave ki wajah' }
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>{f.label}</label>
                    <input type={f.type} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder || ''}
                      style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                  </div>
                ))}
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Leave Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                    {['Sick Leave', 'Casual Leave', 'Annual Leave', 'Half Day'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={submitLeave} style={{ flex: 1, padding: '11px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>Submit</button>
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