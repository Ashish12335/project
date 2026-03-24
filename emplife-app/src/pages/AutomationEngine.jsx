import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const automations = [
  {
    id: 1, name: 'New Employee Onboarding Trigger', status: 'Active',
    trigger: 'New employee record created',
    actions: ['Assign onboarding workflow', 'Create system access request', 'Notify IT team', 'Send welcome email'],
    runs: 24, lastRun: '2 hours ago', color: '#3b82f6', bg: '#eff6ff', icon: '👥'
  },
  {
    id: 2, name: 'SLA Breach Escalation', status: 'Active',
    trigger: 'Task overdue by 1 hour',
    actions: ['Notify assignee', 'Alert manager', 'Create escalation record', 'Send priority notification'],
    runs: 8, lastRun: '30 min ago', color: '#ef4444', bg: '#fef2f2', icon: '🚨'
  },
  {
    id: 3, name: 'Document Expiry Alert', status: 'Active',
    trigger: 'Document expires in 30 days',
    actions: ['Notify employee', 'Alert HR manager', 'Create renewal task', 'Block compliance checklist'],
    runs: 5, lastRun: '1 day ago', color: '#f59e0b', bg: '#fefce8', icon: '📄'
  },
  {
    id: 4, name: 'Leave Auto Approval', status: 'Active',
    trigger: 'Leave request pending > 24 hours',
    actions: ['Auto-escalate to department head', 'Send reminder to approver', 'Log SLA breach'],
    runs: 12, lastRun: '3 hours ago', color: '#10b981', bg: '#f0fdf4', icon: '📅'
  },
  {
    id: 5, name: 'Attendance Anomaly Detection', status: 'Inactive',
    trigger: 'Employee absent 3 consecutive days',
    actions: ['Notify HR', 'Create follow-up task', 'Flag for review'],
    runs: 0, lastRun: 'Never', color: '#94a3b8', bg: '#f8fafc', icon: '📋'
  },
  {
    id: 6, name: 'Payroll Processing Reminder', status: 'Active',
    trigger: '5 days before month end',
    actions: ['Notify payroll team', 'Generate payroll report', 'Send approval request'],
    runs: 3, lastRun: '25 days ago', color: '#8b5cf6', bg: '#faf5ff', icon: '💰'
  },
]

const automationLogs = [
  { automation: 'New Employee Onboarding Trigger', event: 'Workflow assigned to Rahul Sharma', time: '2 hours ago', status: 'Success' },
  { automation: 'SLA Breach Escalation', event: 'Escalation sent for IT Equipment Setup', time: '30 min ago', status: 'Success' },
  { automation: 'Document Expiry Alert', event: 'Alert sent for Neha Gupta Work Permit', time: '1 day ago', status: 'Success' },
  { automation: 'Leave Auto Approval', event: 'Reminder sent to Neha Gupta', time: '3 hours ago', status: 'Success' },
  { automation: 'SLA Breach Escalation', event: 'Failed to notify IT Manager', time: '1 hour ago', status: 'Failed' },
]

export default function AutomationEngine() {
  const [automationList, setAutomationList] = useState(automations)
  const [activeTab, setActiveTab] = useState('automations')
  const [selectedAutomation, setSelectedAutomation] = useState(null)
  const [showCreate, setShowCreate] = useState(false)

  const tabs = [
    { id: 'automations', label: 'Automations', icon: '⚡' },
    { id: 'logs', label: 'Activity Logs', icon: '📊' },
  ]

  const toggleStatus = (id) => {
    setAutomationList(automationList.map(a =>
      a.id === id ? { ...a, status: a.status === 'Active' ? 'Inactive' : 'Active' } : a
    ))
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Automation Engine" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Automation Engine</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Event-driven rules, auto-escalations, compliance enforcement</p>
            </div>
            <button onClick={() => setShowCreate(true)} style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ New Automation</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
            {[
              { label: 'Total Automations', value: automationList.length, color: '#3b82f6', bg: '#eff6ff', icon: '⚡' },
              { label: 'Active', value: automationList.filter(a => a.status === 'Active').length, color: '#10b981', bg: '#f0fdf4', icon: '✅' },
              { label: 'Total Runs Today', value: automationList.reduce((sum, a) => sum + a.runs, 0), color: '#8b5cf6', bg: '#faf5ff', icon: '🔄' },
              { label: 'Failed', value: automationLogs.filter(l => l.status === 'Failed').length, color: '#ef4444', bg: '#fef2f2', icon: '❌' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', background: '#fff', padding: '6px', borderRadius: '10px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === t.id ? '#3b82f6' : 'transparent', color: activeTab === t.id ? '#fff' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeTab === t.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {/* Automations Tab */}
          {activeTab === 'automations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {automationList.map((a, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', borderLeft: `4px solid ${a.status === 'Active' ? a.color : '#e2e8f0'}`, opacity: a.status === 'Active' ? 1 : 0.7 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', flex: 1 }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{a.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{a.name}</div>
                          <span style={{ background: a.status === 'Active' ? '#f0fdf4' : '#f8fafc', color: a.status === 'Active' ? '#10b981' : '#94a3b8', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: '600' }}>{a.status}</span>
                        </div>
                        <div style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '8px' }}>
                          🔔 Trigger: {a.trigger}
                        </div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {a.actions.map((action, j) => (
                            <span key={j} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}>
                              ⚡ {action}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0, marginLeft: '12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button onClick={() => toggleStatus(a.id)} style={{ background: a.status === 'Active' ? '#fef2f2' : '#f0fdf4', border: 'none', borderRadius: '6px', padding: '5px 12px', color: a.status === 'Active' ? '#ef4444' : '#10b981', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>
                          {a.status === 'Active' ? 'Disable' : 'Enable'}
                        </button>
                        <button onClick={() => setSelectedAutomation(a)} style={{ background: '#eff6ff', border: 'none', borderRadius: '6px', padding: '5px 12px', color: '#3b82f6', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Edit</button>
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: '11px', textAlign: 'right' }}>
                        Runs: {a.runs} • Last: {a.lastRun}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Logs Tab */}
          {activeTab === 'logs' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                    {['Automation', 'Event', 'Time', 'Status'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {automationLogs.map((log, i) => (
                    <tr key={i} style={{ borderBottom: i < automationLogs.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                      <td style={{ padding: '12px 16px', color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{log.automation}</td>
                      <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{log.event}</td>
                      <td style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '12px' }}>{log.time}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: log.status === 'Success' ? '#f0fdf4' : '#fef2f2', color: log.status === 'Success' ? '#10b981' : '#ef4444', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>{log.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Create Modal */}
          {showCreate && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '480px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1.2rem', fontWeight: '700' }}>New Automation</h3>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Automation Name</label>
                  <input placeholder="e.g. New Employee Trigger" style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Trigger Event</label>
                  <select style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                    <option>New employee record created</option>
                    <option>Task overdue</option>
                    <option>Document expires in 30 days</option>
                    <option>Leave request pending 24 hours</option>
                    <option>Employee absent 3 days</option>
                    <option>Payroll due in 5 days</option>
                  </select>
                </div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Action</label>
                  <select style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                    <option>Assign workflow</option>
                    <option>Send notification</option>
                    <option>Escalate to manager</option>
                    <option>Create task</option>
                    <option>Send email alert</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setShowCreate(false)} style={{ flex: 1, padding: '11px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>Create</button>
                  <button onClick={() => setShowCreate(false)} style={{ flex: 1, padding: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}