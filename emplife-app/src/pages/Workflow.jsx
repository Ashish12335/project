import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const workflows = [
  {
    id: 1, name: 'Employee Onboarding', type: 'Onboarding', status: 'Active',
    triggers: 'New employee created', steps: 6, completed: 24, active: 3, overdue: 1,
    color: '#3b82f6', bg: '#eff6ff'
  },
  {
    id: 2, name: 'Leave Approval', type: 'Leave', status: 'Active',
    triggers: 'Leave request submitted', steps: 3, completed: 45, active: 5, overdue: 0,
    color: '#10b981', bg: '#f0fdf4'
  },
  {
    id: 3, name: 'Document Verification', type: 'Compliance', status: 'Active',
    triggers: 'Document uploaded', steps: 4, completed: 18, active: 2, overdue: 2,
    color: '#f59e0b', bg: '#fefce8'
  },
  {
    id: 4, name: 'Offboarding Process', type: 'Offboarding', status: 'Active',
    triggers: 'Resignation submitted', steps: 8, completed: 6, active: 1, overdue: 0,
    color: '#ef4444', bg: '#fef2f2'
  },
]

const activeWorkflows = [
  { id: 1, employee: 'Rahul Sharma', workflow: 'Employee Onboarding', currentStep: 'IT Equipment Setup', progress: 66, dueDate: '2026-03-22', status: 'on-track', assignee: 'IT Team' },
  { id: 2, employee: 'Sneha Joshi', workflow: 'Employee Onboarding', currentStep: 'Document Verification', progress: 33, dueDate: '2026-03-21', status: 'overdue', assignee: 'HR Team' },
  { id: 3, employee: 'Priya Singh', workflow: 'Leave Approval', currentStep: 'Manager Approval', progress: 50, dueDate: '2026-03-20', status: 'at-risk', assignee: 'Neha Gupta' },
]

const workflowSteps = [
  { step: 1, name: 'Employee Record Created', assignee: 'HR Admin', sla: '1 hour', status: 'completed' },
  { step: 2, name: 'System Access Setup', assignee: 'IT Team', sla: '4 hours', status: 'completed' },
  { step: 3, name: 'Document Collection', assignee: 'HR Team', sla: '1 day', status: 'active' },
  { step: 4, name: 'Manager Introduction', assignee: 'Department Head', sla: '1 day', status: 'pending' },
  { step: 5, name: 'IT Equipment Setup', assignee: 'IT Team', sla: '2 days', status: 'pending' },
  { step: 6, name: 'Onboarding Complete', assignee: 'HR Admin', sla: '1 hour', status: 'pending' },
]

export default function Workflow() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedWorkflow, setSelectedWorkflow] = useState(null)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '⚙️' },
    { id: 'active', label: 'Active', icon: '🔄' },
    { id: 'templates', label: 'Templates', icon: '📋' },
  ]

  const statusColor = {
    'on-track': { color: '#10b981', bg: '#f0fdf4' },
    'overdue': { color: '#ef4444', bg: '#fef2f2' },
    'at-risk': { color: '#f59e0b', bg: '#fefce8' },
  }

  const stepStatus = {
    completed: { color: '#10b981', bg: '#f0fdf4', icon: '✓' },
    active: { color: '#3b82f6', bg: '#eff6ff', icon: '●' },
    pending: { color: '#94a3b8', bg: '#f8fafc', icon: '○' },
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Workflow Engine" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Workflow Engine</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Multi-stage workflows, approvals, conditional routing</p>
            </div>
            <button style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ New Workflow</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
            {[
              { label: 'Active Workflows', value: '8', color: '#3b82f6', bg: '#eff6ff', icon: '⚙️' },
              { label: 'Completed Today', value: '5', color: '#10b981', bg: '#f0fdf4', icon: '✅' },
              { label: 'SLA Breaches', value: '3', color: '#ef4444', bg: '#fef2f2', icon: '🚨' },
              { label: 'Pending Approvals', value: '6', color: '#f59e0b', bg: '#fefce8', icon: '⏳' },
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

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {workflows.map((w, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', borderLeft: `4px solid ${w.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: w.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>⚙️</div>
                      <div>
                        <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{w.name}</div>
                        <div style={{ color: '#94a3b8', fontSize: '12px' }}>Trigger: {w.triggers} • {w.steps} steps</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#10b981' }}>{w.completed}</div>
                        <div style={{ fontSize: '10px', color: '#94a3b8' }}>Completed</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#3b82f6' }}>{w.active}</div>
                        <div style={{ fontSize: '10px', color: '#94a3b8' }}>Active</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: w.overdue > 0 ? '#ef4444' : '#94a3b8' }}>{w.overdue}</div>
                        <div style={{ fontSize: '10px', color: '#94a3b8' }}>Overdue</div>
                      </div>
                      <span style={{ background: '#f0fdf4', color: '#10b981', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>{w.status}</span>
                      <button onClick={() => setSelectedWorkflow(w)} style={{ background: '#eff6ff', border: 'none', borderRadius: '6px', padding: '6px 12px', color: '#3b82f6', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>View Steps</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Active Tab */}
          {activeTab === 'active' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeWorkflows.map((w, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{w.employee}</div>
                      <div style={{ color: '#94a3b8', fontSize: '12px' }}>{w.workflow} • Current: {w.currentStep}</div>
                      <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>Assignee: {w.assignee} • Due: {w.dueDate}</div>
                    </div>
                    <span style={{ background: statusColor[w.status].bg, color: statusColor[w.status].color, padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>{w.status}</span>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', color: '#64748b' }}>Progress</span>
                      <span style={{ fontSize: '12px', color: '#3b82f6', fontWeight: '600' }}>{w.progress}%</span>
                    </div>
                    <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px' }}>
                      <div style={{ width: `${w.progress}%`, height: '100%', background: statusColor[w.status].color, borderRadius: '3px' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '14px' }}>
              {[
                { name: 'Employee Onboarding', desc: 'Complete onboarding workflow with IT, HR, and manager steps', steps: 6, color: '#3b82f6', bg: '#eff6ff' },
                { name: 'Leave Approval', desc: 'Multi-level leave approval with auto-routing', steps: 3, color: '#10b981', bg: '#f0fdf4' },
                { name: 'Document Verification', desc: 'Document collection and verification workflow', steps: 4, color: '#f59e0b', bg: '#fefce8' },
                { name: 'Offboarding', desc: 'Complete offboarding with asset return and access revocation', steps: 8, color: '#ef4444', bg: '#fef2f2' },
                { name: 'Performance Review', desc: 'Quarterly performance review workflow', steps: 5, color: '#8b5cf6', bg: '#faf5ff' },
                { name: 'Promotion Approval', desc: 'Multi-stage promotion approval process', steps: 4, color: '#ec4899', bg: '#fdf2f8' },
              ].map((t, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>⚙️</div>
                      <div>
                        <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>{t.name}</div>
                        <div style={{ color: '#94a3b8', fontSize: '11px' }}>{t.steps} steps</div>
                      </div>
                    </div>
                    <button style={{ background: t.bg, border: 'none', borderRadius: '6px', padding: '5px 12px', color: t.color, fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Use</button>
                  </div>
                  <p style={{ color: '#475569', fontSize: '12px', lineHeight: 1.5 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* Workflow Steps Modal */}
          {selectedWorkflow && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '500px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', maxHeight: '80vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                  <h3 style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedWorkflow.name} — Steps</h3>
                  <button onClick={() => setSelectedWorkflow(null)} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '4px 10px', color: '#64748b', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>Close</button>
                </div>
                {workflowSteps.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: stepStatus[s.status].bg, border: `2px solid ${stepStatus[s.status].color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stepStatus[s.status].color, fontSize: '12px', fontWeight: '700', flexShrink: 0 }}>
                        {stepStatus[s.status].icon}
                      </div>
                      {i < workflowSteps.length - 1 && <div style={{ width: '2px', flex: 1, background: '#e2e8f0', margin: '4px 0' }} />}
                    </div>
                    <div style={{ flex: 1, paddingBottom: '8px' }}>
                      <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>Step {s.step}: {s.name}</div>
                      <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>Assignee: {s.assignee} • SLA: {s.sla}</div>
                      <span style={{ background: stepStatus[s.status].bg, color: stepStatus[s.status].color, padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: '600', marginTop: '4px', display: 'inline-block' }}>{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}