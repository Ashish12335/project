import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const roles = [
  { name: 'Super Admin', users: 1, permissions: ['All Access'], color: '#ef4444', bg: '#fef2f2' },
  { name: 'HR Manager', users: 3, permissions: ['Employees', 'Leave', 'Payroll', 'Reports'], color: '#3b82f6', bg: '#eff6ff' },
  { name: 'Department Manager', users: 8, permissions: ['Team Attendance', 'Leave Approval', 'Reports'], color: '#8b5cf6', bg: '#faf5ff' },
  { name: 'Employee', users: 112, permissions: ['Own Profile', 'Apply Leave', 'View Payslip'], color: '#10b981', bg: '#f0fdf4' },
]

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@emplife.com', company: 'EmpLife Corp', phone: '+91 9876543210' })
  const [saved, setSaved] = useState(false)
  const [notifications, setNotifications] = useState({ email: true, attendance: true, payroll: false, leave: true, sla: true, workflow: true })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'roles', label: 'Roles & Permissions', icon: '🔐' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'ibm', label: 'IBM Cloud', icon: '☁️' },
    { id: 'security', label: 'Security', icon: '🛡️' },
  ]

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Settings" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', marginBottom: '1.5rem' }}>Settings</h1>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', background: '#fff', padding: '6px', borderRadius: '10px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === t.id ? '#3b82f6' : 'transparent', color: activeTab === t.id ? '#fff' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeTab === t.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
              <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1.2rem' }}>Profile Settings</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '1.2rem' }}>
                {[{ label: 'Full Name', key: 'name' }, { label: 'Email', key: 'email' }, { label: 'Company', key: 'company' }, { label: 'Phone', key: 'phone' }].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>{f.label}</label>
                    <input value={profile[f.key]} onChange={e => { setProfile({ ...profile, [f.key]: e.target.value }); setSaved(false) }}
                      style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                  </div>
                ))}
              </div>
              <button onClick={() => setSaved(true)} style={{ background: saved ? '#10b981' : '#3b82f6', border: 'none', borderRadius: '8px', padding: '10px 20px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>
                {saved ? '✓ Saved!' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* Roles Tab */}
          {activeTab === 'roles' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>Roles & Permissions (RBAC)</h3>
                <button style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '8px 16px', color: '#fff', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ Add Role</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {roles.map((r, i) => (
                  <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', borderLeft: `4px solid ${r.color}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ background: r.bg, color: r.color, width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🔐</div>
                        <div>
                          <div style={{ color: '#1e293b', fontWeight: '600', fontSize: '14px' }}>{r.name}</div>
                          <div style={{ color: '#94a3b8', fontSize: '12px' }}>{r.users} users</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button style={{ background: '#eff6ff', border: 'none', borderRadius: '6px', padding: '5px 12px', color: '#3b82f6', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>Edit</button>
                        {r.name !== 'Super Admin' && <button style={{ background: '#fef2f2', border: 'none', borderRadius: '6px', padding: '5px 12px', color: '#ef4444', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete</button>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {r.permissions.map((p, j) => (
                        <span key={j} style={{ background: r.bg, color: r.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
              <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1.2rem' }}>Notification Settings</h3>
              {Object.entries(notifications).map(([key, val]) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f8fafc' }}>
                  <div>
                    <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500', textTransform: 'capitalize' }}>{key} Notifications</div>
                    <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>
                      {key === 'sla' ? 'SLA breach aur deadline alerts' :
                       key === 'workflow' ? 'Workflow approval aur task alerts' :
                       `${key} related notifications`}
                    </div>
                  </div>
                  <button onClick={() => setNotifications({ ...notifications, [key]: !val })} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', cursor: 'pointer', background: val ? '#3b82f6' : '#e2e8f0', position: 'relative', transition: 'background 0.2s' }}>
                    <div style={{ position: 'absolute', top: '3px', left: val ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', background: '#fff', transition: 'left 0.2s' }} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* IBM Cloud Tab */}
          {activeTab === 'ibm' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'IBM Cloud App ID', desc: 'Authentication service', status: 'Connected', color: '#10b981', bg: '#f0fdf4' },
                { label: 'IBM Cloudant DB', desc: 'NoSQL database', status: 'Connected', color: '#10b981', bg: '#f0fdf4' },
                { label: 'IBM Cloud Functions', desc: 'Serverless backend APIs', status: 'Configure', color: '#f59e0b', bg: '#fefce8' },
                { label: 'IBM Watsonx AI', desc: 'AI Copilot service', status: 'Configure', color: '#f59e0b', bg: '#fefce8' },
                { label: 'IBM Object Storage', desc: 'Document storage', status: 'Configure', color: '#f59e0b', bg: '#fefce8' },
                { label: 'IBM Code Engine', desc: 'App deployment', status: 'Configure', color: '#f59e0b', bg: '#fefce8' },
              ].map((item, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                    <div>
                      <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>{item.label}</div>
                      <div style={{ color: '#94a3b8', fontSize: '12px' }}>{item.desc}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ background: item.bg, color: item.color, padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>{item.status}</span>
                    {item.status === 'Configure' && (
                      <button style={{ background: '#3b82f6', border: 'none', borderRadius: '6px', padding: '5px 12px', color: '#fff', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit' }}>Setup</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
                <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1.2rem' }}>Security Settings</h3>
                {[
                  { label: 'Two Factor Authentication', desc: 'Extra security layer for login', enabled: false },
                  { label: 'Session Timeout', desc: 'Auto logout after 30 minutes', enabled: true },
                  { label: 'Audit Logging', desc: 'Track all user activities', enabled: true },
                  { label: 'IP Restriction', desc: 'Allow only company IPs', enabled: false },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f8fafc' }}>
                    <div>
                      <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{s.label}</div>
                      <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>{s.desc}</div>
                    </div>
                    <span style={{ background: s.enabled ? '#f0fdf4' : '#fef2f2', color: s.enabled ? '#10b981' : '#ef4444', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600' }}>
                      {s.enabled ? 'Enabled' : 'Disabled'}
                    </span>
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