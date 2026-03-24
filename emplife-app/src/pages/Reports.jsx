import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const today = new Date().toISOString().split('T')[0]

export default function Reports() {
  const [activeTab, setActiveTab] = useState('overview')
  const [data, setData] = useState({ employees: [], attendance: [], leave: [], payroll: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/api/employees'),
      api.get('/api/attendance'),
      api.get('/api/leave'),
      api.get('/api/payroll'),
    ]).then(([employees, attendance, leave, payroll]) => {
      setData({
        employees: employees.filter(e => !e._id?.startsWith('_design') && e.name),
        attendance: attendance.filter(a => !a._id?.startsWith('_design')),
        leave: leave.filter(l => !l._id?.startsWith('_design')),
        payroll: payroll.filter(p => !p._id?.startsWith('_design')),
      })
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  // Computed stats
  const todayAtt = data.attendance.filter(a => a.date === today)
  const present = todayAtt.filter(a => a.status === 'Present').length
  const absent = todayAtt.filter(a => a.status === 'Absent').length
  const late = todayAtt.filter(a => a.status === 'Late').length
  const halfDay = todayAtt.filter(a => a.status === 'Half Day').length
  const attPct = todayAtt.length ? Math.round((present / todayAtt.length) * 100) : 0

  const totalPayroll = data.payroll.reduce((s, p) => s + (p.net || 0), 0)
  const totalBasic = data.payroll.reduce((s, p) => s + (p.basic || 0), 0)
  const totalHRA = data.payroll.reduce((s, p) => s + (p.hra || 0), 0)
  const totalPF = data.payroll.reduce((s, p) => s + (p.pf || 0), 0)
  const totalTDS = data.payroll.reduce((s, p) => s + (p.tds || 0), 0)

  const pendingLeave = data.leave.filter(l => l.status === 'Pending').length
  const approvedLeave = data.leave.filter(l => l.status === 'Approved').length

  // Dept wise payroll
  const deptPayroll = {}
  data.payroll.forEach(p => {
    if (!deptPayroll[p.dept]) deptPayroll[p.dept] = 0
    deptPayroll[p.dept] += p.net || 0
  })

  // Dept wise attendance
  const deptAtt = {}
  data.employees.forEach(e => {
    if (!deptAtt[e.dept]) deptAtt[e.dept] = { total: 0, present: 0 }
    deptAtt[e.dept].total++
    const att = todayAtt.find(a => a.employeeId === e._id)
    if (att?.status === 'Present') deptAtt[e.dept].present++
  })

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'attendance', label: 'Attendance', icon: '📋' },
    { id: 'payroll', label: 'Payroll', icon: '💰' },
    { id: 'leave', label: 'Leave', icon: '📅' },
  ]

  const fmt = (n) => n ? `₹${(n / 100000).toFixed(2)}L` : '₹0'

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Reports & Analytics" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Reports & Analytics</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Live data from Cloudant database</p>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', background: '#fff', padding: '6px', borderRadius: '10px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === t.id ? '#3b82f6' : 'transparent', color: activeTab === t.id ? '#fff' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeTab === t.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#3b82f6', fontSize: '14px' }}>Loading reports...</div>
          ) : (
            <>
              {/* Overview */}
              {activeTab === 'overview' && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
                    {[
                      { label: 'Total Employees', value: data.employees.length, color: '#3b82f6', bg: '#eff6ff' },
                      { label: 'Today Attendance', value: `${attPct}%`, color: '#10b981', bg: '#f0fdf4' },
                      { label: 'Total Payroll', value: fmt(totalPayroll), color: '#8b5cf6', bg: '#faf5ff' },
                      { label: 'Pending Leaves', value: pendingLeave, color: '#f59e0b', bg: '#fefce8' },
                    ].map((s, i) => (
                      <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                        <div style={{ fontSize: '1.6rem', fontWeight: '700', color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '3px' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                      <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Employee Type Breakdown</h3>
                      {['FTE', 'Contractor', 'Vendor'].map((type, i) => {
                        const count = data.employees.filter(e => e.type === type).length
                        const pct = data.employees.length ? Math.round((count / data.employees.length) * 100) : 0
                        const colors = ['#3b82f6', '#f59e0b', '#8b5cf6']
                        return (
                          <div key={i} style={{ marginBottom: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                              <span style={{ fontSize: '12px', color: '#475569' }}>{type}</span>
                              <span style={{ fontSize: '12px', color: colors[i], fontWeight: '600' }}>{count} ({pct}%)</span>
                            </div>
                            <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px' }}>
                              <div style={{ width: `${pct}%`, height: '100%', background: colors[i], borderRadius: '3px' }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                      <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Leave Summary</h3>
                      {[
                        { label: 'Pending', value: pendingLeave, color: '#f59e0b', bg: '#fefce8' },
                        { label: 'Approved', value: approvedLeave, color: '#10b981', bg: '#f0fdf4' },
                        { label: 'Rejected', value: data.leave.filter(l => l.status === 'Rejected').length, color: '#ef4444', bg: '#fef2f2' },
                        { label: 'Total', value: data.leave.length, color: '#3b82f6', bg: '#eff6ff' },
                      ].map((s, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: s.bg, borderRadius: '8px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '13px', color: '#475569' }}>{s.label}</span>
                          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: s.color }}>{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Attendance Tab */}
              {activeTab === 'attendance' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                    <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Department Wise Attendance</h3>
                    {Object.entries(deptAtt).map(([dept, d], i) => {
                      const pct = d.total ? Math.round((d.present / d.total) * 100) : 0
                      const colors = ['#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6']
                      return (
                        <div key={i} style={{ marginBottom: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '12px', color: '#475569' }}>{dept}</span>
                            <span style={{ fontSize: '12px', color: colors[i % colors.length], fontWeight: '600' }}>{pct}%</span>
                          </div>
                          <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: colors[i % colors.length], borderRadius: '3px' }} />
                          </div>
                        </div>
                      )
                    })}
                    {Object.keys(deptAtt).length === 0 && <div style={{ color: '#94a3b8', fontSize: '13px' }}>Attendance data nahi hai</div>}
                  </div>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                    <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Today's Summary</h3>
                    {[
                      { label: 'Present', value: present, color: '#10b981', bg: '#f0fdf4' },
                      { label: 'Absent', value: absent, color: '#ef4444', bg: '#fef2f2' },
                      { label: 'Late', value: late, color: '#f59e0b', bg: '#fefce8' },
                      { label: 'Half Day', value: halfDay, color: '#3b82f6', bg: '#eff6ff' },
                    ].map((s, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: s.bg, borderRadius: '8px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '13px', color: '#475569' }}>{s.label}</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: '700', color: s.color }}>{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Payroll Tab */}
              {activeTab === 'payroll' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                    <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Department Wise Payroll</h3>
                    {Object.entries(deptPayroll).map(([dept, amount], i) => {
                      const pct = totalPayroll ? Math.round((amount / totalPayroll) * 100) : 0
                      const colors = ['#3b82f6', '#10b981', '#ec4899', '#f59e0b', '#8b5cf6']
                      return (
                        <div key={i} style={{ marginBottom: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '12px', color: '#475569' }}>{dept}</span>
                            <span style={{ fontSize: '12px', color: colors[i % colors.length], fontWeight: '600' }}>{fmt(amount)} ({pct}%)</span>
                          </div>
                          <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: colors[i % colors.length], borderRadius: '3px' }} />
                          </div>
                        </div>
                      )
                    })}
                    {Object.keys(deptPayroll).length === 0 && <div style={{ color: '#94a3b8', fontSize: '13px' }}>Payroll process karo pehle</div>}
                  </div>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                    <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Payroll Breakdown</h3>
                    {[
                      { label: 'Basic Salary', value: fmt(totalBasic), color: '#3b82f6' },
                      { label: 'HRA', value: fmt(totalHRA), color: '#8b5cf6' },
                      { label: 'PF Deduction', value: fmt(totalPF), color: '#ef4444' },
                      { label: 'TDS Deduction', value: fmt(totalTDS), color: '#f59e0b' },
                      { label: 'Net Payable', value: fmt(totalPayroll), color: '#10b981' },
                    ].map((s, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < 4 ? '1px solid #f8fafc' : 'none' }}>
                        <span style={{ fontSize: '13px', color: '#475569' }}>{s.label}</span>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: s.color }}>{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Leave Tab */}
              {activeTab === 'leave' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                    <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Leave Type Breakdown</h3>
                    {['Sick Leave', 'Casual Leave', 'Annual Leave', 'Half Day'].map((type, i) => {
                      const count = data.leave.filter(l => l.type === type).length
                      const pct = data.leave.length ? Math.round((count / data.leave.length) * 100) : 0
                      const colors = ['#ec4899', '#f59e0b', '#3b82f6', '#10b981']
                      return (
                        <div key={i} style={{ marginBottom: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '12px', color: '#475569' }}>{type}</span>
                            <span style={{ fontSize: '12px', color: colors[i], fontWeight: '600' }}>{count} requests</span>
                          </div>
                          <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: colors[i], borderRadius: '3px' }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                    <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Leave Status</h3>
                    {[
                      { label: 'Pending', value: pendingLeave, color: '#f59e0b', bg: '#fefce8' },
                      { label: 'Approved', value: approvedLeave, color: '#10b981', bg: '#f0fdf4' },
                      { label: 'Rejected', value: data.leave.filter(l => l.status === 'Rejected').length, color: '#ef4444', bg: '#fef2f2' },
                      { label: 'Total Requests', value: data.leave.length, color: '#3b82f6', bg: '#eff6ff' },
                    ].map((s, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: s.bg, borderRadius: '8px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '13px', color: '#475569' }}>{s.label}</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: '700', color: s.color }}>{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}