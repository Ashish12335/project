import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const initialRoles = [
  {
    id: 1, name: 'Super Admin', users: 1, color: '#ef4444', bg: '#fef2f2',
    permissions: {
      employees: { view: true, create: true, edit: true, delete: true },
      attendance: { view: true, create: true, edit: true, delete: true },
      payroll: { view: true, create: true, edit: true, delete: true },
      leave: { view: true, create: true, edit: true, delete: true },
      workflow: { view: true, create: true, edit: true, delete: true },
      documents: { view: true, create: true, edit: true, delete: true },
      reports: { view: true, create: true, edit: true, delete: true },
      settings: { view: true, create: true, edit: true, delete: true },
    }
  },
  {
    id: 2, name: 'HR Manager', users: 3, color: '#3b82f6', bg: '#eff6ff',
    permissions: {
      employees: { view: true, create: true, edit: true, delete: false },
      attendance: { view: true, create: true, edit: true, delete: false },
      payroll: { view: true, create: true, edit: true, delete: false },
      leave: { view: true, create: true, edit: true, delete: false },
      workflow: { view: true, create: false, edit: false, delete: false },
      documents: { view: true, create: true, edit: true, delete: false },
      reports: { view: true, create: true, edit: false, delete: false },
      settings: { view: false, create: false, edit: false, delete: false },
    }
  },
  {
    id: 3, name: 'Department Manager', users: 8, color: '#8b5cf6', bg: '#faf5ff',
    permissions: {
      employees: { view: true, create: false, edit: false, delete: false },
      attendance: { view: true, create: true, edit: true, delete: false },
      payroll: { view: false, create: false, edit: false, delete: false },
      leave: { view: true, create: false, edit: true, delete: false },
      workflow: { view: true, create: false, edit: false, delete: false },
      documents: { view: true, create: false, edit: false, delete: false },
      reports: { view: true, create: false, edit: false, delete: false },
      settings: { view: false, create: false, edit: false, delete: false },
    }
  },
  {
    id: 4, name: 'Employee', users: 112, color: '#10b981', bg: '#f0fdf4',
    permissions: {
      employees: { view: false, create: false, edit: false, delete: false },
      attendance: { view: true, create: false, edit: false, delete: false },
      payroll: { view: true, create: false, edit: false, delete: false },
      leave: { view: true, create: true, edit: false, delete: false },
      workflow: { view: true, create: false, edit: false, delete: false },
      documents: { view: true, create: true, edit: false, delete: false },
      reports: { view: false, create: false, edit: false, delete: false },
      settings: { view: false, create: false, edit: false, delete: false },
    }
  },
]

const modules = ['employees', 'attendance', 'payroll', 'leave', 'workflow', 'documents', 'reports', 'settings']
const actions = ['view', 'create', 'edit', 'delete']

const moduleIcons = {
  employees: '👥', attendance: '📋', payroll: '💰', leave: '📅',
  workflow: '⚙️', documents: '📄', reports: '📊', settings: '⚙️'
}

export default function Roles() {
  const [roles, setRoles] = useState(initialRoles)
  const [selectedRole, setSelectedRole] = useState(initialRoles[0])
  const [showCreate, setShowCreate] = useState(false)
  const [newRoleName, setNewRoleName] = useState('')
  const [activeTab, setActiveTab] = useState('roles')

  const togglePermission = (module, action) => {
    if (selectedRole.name === 'Super Admin') return
    const updated = roles.map(r => {
      if (r.id === selectedRole.id) {
        const newRole = {
          ...r,
          permissions: {
            ...r.permissions,
            [module]: { ...r.permissions[module], [action]: !r.permissions[module][action] }
          }
        }
        setSelectedRole(newRole)
        return newRole
      }
      return r
    })
    setRoles(updated)
  }

  const tabs = [
    { id: 'roles', label: 'Roles', icon: '🔐' },
    { id: 'users', label: 'User Assignment', icon: '👥' },
    { id: 'audit', label: 'Audit Log', icon: '📊' },
  ]

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Roles & Permissions" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Roles & Permissions</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>RBAC — Granular access control for all modules</p>
            </div>
            <button onClick={() => setShowCreate(true)} style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ New Role</button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', background: '#fff', padding: '6px', borderRadius: '10px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === t.id ? '#3b82f6' : 'transparent', color: activeTab === t.id ? '#fff' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeTab === t.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {/* Roles Tab */}
          {activeTab === 'roles' && (
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '16px' }}>

              {/* Role List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {roles.map((r, i) => (
                  <div key={i} onClick={() => setSelectedRole(r)} style={{ background: '#fff', border: `1px solid ${selectedRole.id === r.id ? r.color : '#e2e8f0'}`, borderRadius: '10px', padding: '12px', cursor: 'pointer', borderLeft: `4px solid ${selectedRole.id === r.id ? r.color : '#e2e8f0'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🔐</div>
                        <div>
                          <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>{r.name}</div>
                          <div style={{ color: '#94a3b8', fontSize: '11px' }}>{r.users} users</div>
                        </div>
                      </div>
                      {selectedRole.id === r.id && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: r.color }} />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Permissions Matrix */}
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{selectedRole.name} — Permissions</div>
                    <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '2px' }}>{selectedRole.users} users assigned</div>
                  </div>
                  {selectedRole.name === 'Super Admin' && (
                    <span style={{ background: '#fef2f2', color: '#ef4444', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>Full Access — Cannot Edit</span>
                  )}
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                      <th style={{ padding: '10px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600', width: '160px' }}>MODULE</th>
                      {actions.map(a => (
                        <th key={a} style={{ padding: '10px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>{a}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {modules.map((module, i) => (
                      <tr key={module} style={{ borderBottom: i < modules.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '14px' }}>{moduleIcons[module]}</span>
                            <span style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500', textTransform: 'capitalize' }}>{module}</span>
                          </div>
                        </td>
                        {actions.map(action => (
                          <td key={action} style={{ padding: '12px 16px', textAlign: 'center' }}>
                            <button onClick={() => togglePermission(module, action)} style={{ width: '24px', height: '24px', borderRadius: '6px', border: 'none', cursor: selectedRole.name === 'Super Admin' ? 'default' : 'pointer', background: selectedRole.permissions[module][action] ? '#3b82f6' : '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', transition: 'background 0.2s' }}>
                              {selectedRole.permissions[module][action] ? (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="2,6 5,9 10,3" /></svg>
                              ) : (
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#cbd5e1' }} />
                              )}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* User Assignment Tab */}
          {activeTab === 'users' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                    {['Employee', 'Current Role', 'Department', 'Change Role'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600' }}>{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Rahul Sharma', email: 'rahul@emplife.com', role: 'Employee', dept: 'Engineering' },
                    { name: 'Priya Singh', email: 'priya@emplife.com', role: 'HR Manager', dept: 'HR' },
                    { name: 'Amit Kumar', email: 'amit@emplife.com', role: 'Employee', dept: 'Design' },
                    { name: 'Neha Gupta', email: 'neha@emplife.com', role: 'Department Manager', dept: 'Product' },
                    { name: 'Vijay Patel', email: 'vijay@emplife.com', role: 'Department Manager', dept: 'Engineering' },
                    { name: 'Sneha Joshi', email: 'sneha@emplife.com', role: 'Employee', dept: 'Engineering' },
                  ].map((u, i) => {
                    const roleData = roles.find(r => r.name === u.role)
                    return (
                      <tr key={i} style={{ borderBottom: i < 5 ? '1px solid #f8fafc' : 'none' }}>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: '700', fontSize: '12px' }}>{u.name.charAt(0)}</div>
                            <div>
                              <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{u.name}</div>
                              <div style={{ color: '#94a3b8', fontSize: '11px' }}>{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <span style={{ background: roleData?.bg || '#f8fafc', color: roleData?.color || '#64748b', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{u.role}</span>
                        </td>
                        <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{u.dept}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <select defaultValue={u.role} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '5px 10px', color: '#1e293b', fontSize: '12px', outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
                            {roles.map(r => <option key={r.id}>{r.name}</option>)}
                          </select>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Audit Log Tab */}
          {activeTab === 'audit' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                    {['User', 'Action', 'Module', 'Time', 'Status'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600' }}>{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { user: 'Admin', action: 'Updated permissions for HR Manager', module: 'Settings', time: '2 min ago', status: 'Success' },
                    { user: 'Priya Singh', action: 'Viewed employee records', module: 'Employees', time: '15 min ago', status: 'Success' },
                    { user: 'Neha Gupta', action: 'Approved leave request', module: 'Leave', time: '1 hr ago', status: 'Success' },
                    { user: 'Rahul Sharma', action: 'Downloaded payslip', module: 'Payroll', time: '2 hr ago', status: 'Success' },
                    { user: 'Unknown', action: 'Failed login attempt', module: 'Auth', time: '3 hr ago', status: 'Failed' },
                  ].map((log, i) => (
                    <tr key={i} style={{ borderBottom: i < 4 ? '1px solid #f8fafc' : 'none' }}>
                      <td style={{ padding: '12px 16px', color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{log.user}</td>
                      <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{log.action}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}>{log.module}</span>
                      </td>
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

          {/* Create Role Modal */}
          {showCreate && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '400px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1.2rem', fontWeight: '700' }}>New Role Create Karo</h3>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Role Name</label>
                  <input value={newRoleName} onChange={e => setNewRoleName(e.target.value)} placeholder="e.g. Finance Manager"
                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                </div>
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Base Permissions From</label>
                  <select style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                    <option>Employee (Minimal)</option>
                    <option>Department Manager</option>
                    <option>HR Manager</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => { setShowCreate(false); setNewRoleName('') }} style={{ flex: 1, padding: '11px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>Create Role</button>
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
