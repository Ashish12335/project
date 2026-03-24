import { useNavigate } from 'react-router-dom'

const links = [
  { label: 'Dashboard', path: '/dashboard', icon: '⊞' },
  { label: 'Employees', path: '/employees', icon: '👥' },
  { label: 'Attendance', path: '/attendance', icon: '📋' },
  { label: 'Payroll', path: '/payroll', icon: '💰' },
  { label: 'Leave', path: '/leave', icon: '📅' },
  { label: 'Reports', path: '/reports', icon: '📊' },
  { label: 'Announcements', path: '/announcements', icon: '📢' },
  { label: 'Holidays', path: '/holidays', icon: '🗓️' },
  { label: 'Settings', path: '/settings', icon: '⚙️' },
  { label: 'Org Structure', path: '/org-structure', icon: '🏢' },
{ label: 'Workflows', path: '/workflow', icon: '⚙️' },
{ label: 'Documents', path: '/documents', icon: '📄' },
{ label: 'SLA', path: '/sla', icon: '🚨' },
{ label: 'AI Copilot', path: '/ai-copilot', icon: '🤖' },
{ label: 'Automation', path: '/automation', icon: '⚡' },
{ label: 'Roles', path: '/roles', icon: '🔐' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const path = window.location.pathname

  return (
    <div style={{ width: '220px', background: '#fff', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', padding: '1.2rem 0.8rem', flexShrink: 0, minHeight: '100vh' }}>
      <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '8px' }}>
        Emp<span style={{ color: '#3b82f6' }}>Life</span>
      </div>
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {links.map((l, i) => (
          <button key={i} onClick={() => navigate(l.path)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', borderRadius: '8px', border: 'none', background: path === l.path ? '#eff6ff' : 'transparent', color: path === l.path ? '#3b82f6' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: path === l.path ? '600' : '400', textAlign: 'left', width: '100%' }}
            onMouseEnter={e => { if (path !== l.path) e.currentTarget.style.background = '#f8fafc' }}
            onMouseLeave={e => { if (path !== l.path) e.currentTarget.style.background = 'transparent' }}>
            <span style={{ fontSize: '15px' }}>{l.icon}</span>
            {l.label}
          </button>
        ))}
      </nav>
      <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: '700', fontSize: '13px' }}>A</div>
        <div>
          <div style={{ color: '#1e293b', fontSize: '12px', fontWeight: '600' }}>Admin</div>
          <div style={{ color: '#94a3b8', fontSize: '11px' }}>admin@emplife.com</div>
        </div>
      </div>
    </div>
  )
}