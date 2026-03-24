import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const slaData = [
  { id: 1, task: 'IT Equipment Setup', employee: 'Rahul Sharma', workflow: 'Onboarding', assignee: 'IT Team', priority: 'High', dueDate: '2026-03-20', dueTime: '14:00', status: 'overdue', hoursLeft: -2, color: '#ef4444', bg: '#fef2f2' },
  { id: 2, task: 'Document Verification', employee: 'Sneha Joshi', workflow: 'Onboarding', assignee: 'HR Team', priority: 'High', dueDate: '2026-03-20', dueTime: '17:00', status: 'at-risk', hoursLeft: 1, color: '#f59e0b', bg: '#fefce8' },
  { id: 3, task: 'Manager Approval', employee: 'Priya Singh', workflow: 'Leave', assignee: 'Neha Gupta', priority: 'Medium', dueDate: '2026-03-21', dueTime: '10:00', status: 'at-risk', hoursLeft: 4, color: '#f59e0b', bg: '#fefce8' },
  { id: 4, task: 'System Access Setup', employee: 'Amit Kumar', workflow: 'Onboarding', assignee: 'IT Team', priority: 'Medium', dueDate: '2026-03-22', dueTime: '12:00', status: 'on-track', hoursLeft: 28, color: '#10b981', bg: '#f0fdf4' },
  { id: 5, task: 'HR Induction', employee: 'Vijay Patel', workflow: 'Onboarding', assignee: 'HR Team', priority: 'Low', dueDate: '2026-03-23', dueTime: '15:00', status: 'on-track', hoursLeft: 48, color: '#10b981', bg: '#f0fdf4' },
  { id: 6, task: 'Background Check', employee: 'Neha Gupta', workflow: 'Compliance', assignee: 'HR Team', priority: 'High', dueDate: '2026-03-24', dueTime: '17:00', status: 'on-track', hoursLeft: 72, color: '#10b981', bg: '#f0fdf4' },
]

const slaRules = [
  { workflow: 'Employee Onboarding', task: 'IT Setup', sla: '4 hours', priority: 'High', escalateTo: 'IT Manager', color: '#3b82f6' },
  { workflow: 'Employee Onboarding', task: 'Document Verification', sla: '8 hours', priority: 'High', escalateTo: 'HR Manager', color: '#3b82f6' },
  { workflow: 'Leave Approval', task: 'Manager Approval', sla: '24 hours', priority: 'Medium', escalateTo: 'Department Head', color: '#10b981' },
  { workflow: 'Compliance', task: 'Background Check', sla: '72 hours', priority: 'High', escalateTo: 'Compliance Head', color: '#f59e0b' },
]

export default function SLAManagement() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [filterStatus, setFilterStatus] = useState('All')

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '🚨' },
    { id: 'rules', label: 'SLA Rules', icon: '📋' },
    { id: 'history', label: 'History', icon: '📊' },
  ]

  const statusConfig = {
    overdue: { color: '#ef4444', bg: '#fef2f2', label: 'Overdue' },
    'at-risk': { color: '#f59e0b', bg: '#fefce8', label: 'At Risk' },
    'on-track': { color: '#10b981', bg: '#f0fdf4', label: 'On Track' },
  }

  const priorityConfig = {
    High: { color: '#ef4444', bg: '#fef2f2' },
    Medium: { color: '#f59e0b', bg: '#fefce8' },
    Low: { color: '#10b981', bg: '#f0fdf4' },
  }

  const filtered = slaData.filter(s =>
    filterStatus === 'All' || s.status === filterStatus.toLowerCase().replace(' ', '-')
  )

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="SLA Management" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>SLA Management</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Task deadlines, overdue detection, auto-escalation</p>
            </div>
            <button style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ Add SLA Rule</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
            {[
              { label: 'Total Tasks', value: slaData.length, color: '#3b82f6', bg: '#eff6ff', icon: '📋' },
              { label: 'Overdue', value: slaData.filter(s => s.status === 'overdue').length, color: '#ef4444', bg: '#fef2f2', icon: '🚨' },
              { label: 'At Risk', value: slaData.filter(s => s.status === 'at-risk').length, color: '#f59e0b', bg: '#fefce8', icon: '⚠️' },
              { label: 'On Track', value: slaData.filter(s => s.status === 'on-track').length, color: '#10b981', bg: '#f0fdf4', icon: '✅' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.2rem', background: '#fff', padding: '6px', borderRadius: '10px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === t.id ? '#3b82f6' : 'transparent', color: activeTab === t.id ? '#fff' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeTab === t.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '1.2rem' }}>
                {['All', 'Overdue', 'At Risk', 'On Track'].map(s => (
                  <button key={s} onClick={() => setFilterStatus(s)} style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #e2e8f0', background: filterStatus === s ? '#3b82f6' : '#fff', color: filterStatus === s ? '#fff' : '#64748b', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: filterStatus === s ? '600' : '400' }}>{s}</button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {filtered.map((s, i) => (
                  <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', borderLeft: `4px solid ${statusConfig[s.status].color}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{s.task}</div>
                          <span style={{ background: priorityConfig[s.priority].bg, color: priorityConfig[s.priority].color, padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: '600' }}>{s.priority}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '16px' }}>
                          <div style={{ color: '#94a3b8', fontSize: '12px' }}>👤 {s.employee}</div>
                          <div style={{ color: '#94a3b8', fontSize: '12px' }}>⚙️ {s.workflow}</div>
                          <div style={{ color: '#94a3b8', fontSize: '12px' }}>👥 {s.assignee}</div>
                          <div style={{ color: '#94a3b8', fontSize: '12px' }}>📅 Due: {s.dueDate} {s.dueTime}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                        <span style={{ background: statusConfig[s.status].bg, color: statusConfig[s.status].color, padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>
                          {s.status === 'overdue' ? `${Math.abs(s.hoursLeft)}h overdue` : s.status === 'at-risk' ? `${s.hoursLeft}h left` : `${s.hoursLeft}h left`}
                        </span>
                        {s.status === 'overdue' && (
                          <button style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '4px 10px', color: '#ef4444', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Escalate</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLA Rules Tab */}
          {activeTab === 'rules' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                    {['Workflow', 'Task', 'SLA Limit', 'Priority', 'Escalate To', 'Action'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {slaRules.map((r, i) => (
                    <tr key={i} style={{ borderBottom: i < slaRules.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: r.color + '22', color: r.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{r.workflow}</span>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{r.task}</td>
                      <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{r.sla}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: priorityConfig[r.priority].bg, color: priorityConfig[r.priority].color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{r.priority}</span>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{r.escalateTo}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <button style={{ background: '#eff6ff', border: 'none', borderRadius: '6px', padding: '5px 10px', color: '#3b82f6', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { task: 'System Access Setup', employee: 'Rahul Sharma', completedIn: '3.5 hours', sla: '4 hours', result: 'Within SLA', color: '#10b981', bg: '#f0fdf4' },
                { task: 'Document Verification', employee: 'Priya Singh', completedIn: '9 hours', sla: '8 hours', result: 'SLA Breached', color: '#ef4444', bg: '#fef2f2' },
                { task: 'Manager Approval', employee: 'Amit Kumar', completedIn: '22 hours', sla: '24 hours', result: 'Within SLA', color: '#10b981', bg: '#f0fdf4' },
                { task: 'IT Equipment Setup', employee: 'Vijay Patel', completedIn: '5 hours', sla: '4 hours', result: 'SLA Breached', color: '#ef4444', bg: '#fef2f2' },
              ].map((h, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>{h.task}</div>
                    <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '2px' }}>{h.employee} • Completed in: {h.completedIn} • SLA: {h.sla}</div>
                  </div>
                  <span style={{ background: h.bg, color: h.color, padding: '4px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>{h.result}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}