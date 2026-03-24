import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const today = new Date().toISOString().split('T')[0]
const statusConfig = {
  Present: { color: '#10b981', bg: '#f0fdf4' },
  Absent: { color: '#ef4444', bg: '#fef2f2' },
  Late: { color: '#f59e0b', bg: '#fefce8' },
  'Half Day': { color: '#3b82f6', bg: '#eff6ff' },
}

export default function Attendance() {
  const [records, setRecords] = useState([])
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Employees fetch karo
    api.get('/api/employees').then(emps => {
      const clean = emps.filter(e => !e._id?.startsWith('_design'))
      // Aaj ki attendance check karo
      api.get('/api/attendance').then(att => {
        const todayAtt = att.filter(a => a.date === today)
        const rec = clean.map(emp => {
          const existing = todayAtt.find(a => a.employeeId === emp._id)
          return {
            _id: emp._id,
            name: emp.name,
            status: existing?.status || 'Present',
            time: existing?.time || '09:00',
            attId: existing?._id,
            attRev: existing?._rev
          }
        })
        setRecords(rec)
        setLoading(false)
      })
    })
  }, [])

  const toggle = (i) => {
    const updated = [...records]
    const statuses = ['Present', 'Absent', 'Late', 'Half Day']
    updated[i].status = statuses[(statuses.indexOf(updated[i].status) + 1) % statuses.length]
    setRecords(updated)
    setSaved(false)
  }

  const saveAttendance = async () => {
    for (const r of records) {
      await api.post('/api/attendance', {
        employeeId: r._id,
        employeeName: r.name,
        date: today,
        status: r.status,
        time: r.time
      })
    }
    setSaved(true)
  }

  if (loading) return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ color: '#3b82f6', fontSize: '14px' }}>Loading attendance...</div>
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Attendance" />
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Attendance</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Date: {today}</p>
            </div>
            <button onClick={saveAttendance} style={{ background: saved ? '#10b981' : '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>
              {saved ? '✓ Saved!' : 'Save Attendance'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.2rem' }}>
            {Object.entries(statusConfig).map(([s, c]) => (
              <div key={s} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: c.color }}>{records.filter(r => r.status === s).length}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '3px' }}>{s}</div>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
            {records.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8', fontSize: '13px' }}>Pehle Employees add karo!</div>
            ) : records.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderBottom: i < records.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: '700', fontSize: '13px', marginRight: '12px' }}>{r.name?.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{r.name}</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px' }}>Check-in: {r.time}</div>
                </div>
                <button onClick={() => toggle(i)} style={{ background: statusConfig[r.status].bg, border: `1px solid ${statusConfig[r.status].color}33`, borderRadius: '20px', padding: '6px 16px', color: statusConfig[r.status].color, fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', minWidth: '90px' }}>
                  {r.status}
                </button>
              </div>
            ))}
          </div>
          <p style={{ color: '#94a3b8', fontSize: '11px', marginTop: '8px' }}>* Status pe click karo change karne ke liye</p>
        </div>
      </div>
    </div>
  )
}