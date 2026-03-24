import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const today = new Date().toISOString().split('T')[0]

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ employees: 0, present: 0, onLeave: 0, payroll: 0, pendingLeave: 0 })
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/api/employees'),
      api.get('/api/attendance'),
      api.get('/api/leave'),
      api.get('/api/announcements'),
      api.get('/api/payroll'),
    ]).then(([emps, att, leave, ann, payroll]) => {
      const cleanEmps = emps.filter(e => !e._id?.startsWith('_design') && e.name)
      const todayAtt = att.filter(a => a.date === today)
      const presentCount = todayAtt.filter(a => a.status === 'Present').length
      const pendingLeave = leave.filter(l => l.status === 'Pending').length
      const onLeave = leave.filter(l => l.status === 'Approved' && l.from <= today && l.to >= today).length
      const totalPayroll = payroll.reduce((sum, p) => sum + (p.net || 0), 0)
      const cleanAnn = ann.filter(a => !a._id?.startsWith('_design')).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3)

      setStats({ employees: cleanEmps.length, present: presentCount, onLeave, payroll: totalPayroll, pendingLeave })
      setAnnouncements(cleanAnn)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const user = JSON.parse(localStorage.getItem('emplife_user') || '{}')

  const statCards = [
    { label: 'Total Employees', value: stats.employees, color: '#3b82f6', bg: '#eff6ff', icon: '👥', change: 'Total registered' },
    { label: 'Present Today', value: stats.present, color: '#10b981', bg: '#f0fdf4', icon: '✅', change: 'Aaj ka attendance' },
    { label: 'On Leave', value: stats.onLeave, color: '#f59e0b', bg: '#fefce8', icon: '📅', change: `${stats.pendingLeave} pending approval` },
    { label: 'Payroll Processed', value: stats.payroll ? `₹${(stats.payroll / 100000).toFixed(1)}L` : '₹0', color: '#8b5cf6', bg: '#faf5ff', icon: '💰', change: 'Total processed' },
  ]

  const typeColors = {
    Holiday: { color: '#f59e0b', bg: '#fefce8' },
    Policy: { color: '#3b82f6', bg: '#eff6ff' },
    Important: { color: '#ef4444', bg: '#fef2f2' },
    Event: { color: '#10b981', bg: '#f0fdf4' },
    General: { color: '#8b5cf6', bg: '#faf5ff' },
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Executive Dashboard" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>
                Welcome back, {user.name || 'Admin'} 👋
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '7px 14px', color: '#3b82f6', fontSize: '12px', fontWeight: '500' }}>IBM Cloud ● Connected</div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '7px 14px', color: '#10b981', fontSize: '12px', fontWeight: '500' }}>Cloudant ● Active</div>
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
            {statCards.map((s, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>{s.icon}</div>
                  <span style={{ fontSize: '10px', color: '#94a3b8', background: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>{s.change}</span>
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: s.color, marginTop: '8px' }}>
                  {loading ? '...' : s.value}
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '1.5rem' }}>

            {/* Recent Announcements */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', margin: 0 }}>📢 Recent Announcements</h3>
                <button onClick={() => navigate('/announcements')} style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>View All →</button>
              </div>
              {loading ? (
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>Loading...</div>
              ) : announcements.length === 0 ? (
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>Koi announcement nahi</div>
              ) : announcements.map((a, i) => {
                const tc = typeColors[a.type] || typeColors.General
                return (
                  <div key={a._id} style={{ padding: '10px', background: '#f8fafc', borderRadius: '8px', marginBottom: '8px', borderLeft: `3px solid ${tc.color}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ color: '#1e293b', fontSize: '12px', fontWeight: '600' }}>{a.title}</span>
                      <span style={{ background: tc.bg, color: tc.color, padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: '600' }}>{a.type}</span>
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: '11px' }}>{a.date} • {a.author}</div>
                  </div>
                )
              })}
            </div>

            {/* Quick Access */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.1rem' }}>
              <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>⚡ Quick Access</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' }}>
                {[
                  { label: 'Employees', path: '/employees', icon: '👥', bg: '#eff6ff', color: '#3b82f6' },
                  { label: 'Attendance', path: '/attendance', icon: '✅', bg: '#f0fdf4', color: '#10b981' },
                  { label: 'Payroll', path: '/payroll', icon: '💰', bg: '#faf5ff', color: '#8b5cf6' },
                  { label: 'Leave', path: '/leave', icon: '📅', bg: '#fefce8', color: '#f59e0b' },
                  { label: 'Documents', path: '/documents', icon: '📄', bg: '#fff7ed', color: '#f97316' },
                  { label: 'AI Copilot', path: '/ai-copilot', icon: '🤖', bg: '#faf5ff', color: '#8b5cf6' },
                  { label: 'Org Chart', path: '/org-structure', icon: '🏢', bg: '#f0fdf4', color: '#10b981' },
                  { label: 'Reports', path: '/reports', icon: '📊', bg: '#eff6ff', color: '#3b82f6' },
                ].map((q, i) => (
                  <button key={i} onClick={() => navigate(q.path)} style={{ background: q.bg, border: `1px solid ${q.color}22`, borderRadius: '8px', padding: '12px 8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: q.color, fontSize: '11px', fontWeight: '500', fontFamily: 'inherit' }}>
                    <span style={{ fontSize: '20px' }}>{q.icon}</span>
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}