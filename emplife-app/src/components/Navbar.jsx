import { useState, useEffect } from 'react'

export default function Navbar({ title = 'Dashboard' }) {
  const [time, setTime] = useState(new Date())
  const [showNotif, setShowNotif] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Priya Singh ne leave apply ki', time: '2 min ago', read: false, color: '#f59e0b' },
    { id: 2, text: 'Rahul ki attendance mark nahi hui', time: '15 min ago', read: false, color: '#ef4444' },
    { id: 3, text: 'March payroll process karna hai', time: '1 hr ago', read: false, color: '#3b82f6' },
    { id: 4, text: 'Amit Kumar ka profile update hua', time: '2 hr ago', read: true, color: '#10b981' },
  ])

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const unread = notifications.filter(n => !n.read).length
  const markAllRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })))

  return (
    <div style={{ height: '60px', background: '#fff', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', padding: '0 1.5rem', gap: '12px', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ fontWeight: '700', fontSize: '15px', color: '#1e293b', minWidth: '100px' }}>{title}</div>
      <div style={{ flex: 1, maxWidth: '360px', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px' }}>🔍</div>
        <input placeholder="Search..." style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px 8px 34px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ textAlign: 'right' }}>
        <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600', fontFamily: 'monospace' }}>{time.toLocaleTimeString('en-IN')}</div>
        <div style={{ color: '#94a3b8', fontSize: '11px' }}>{time.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
      </div>
      <div style={{ position: 'relative' }}>
        <button onClick={() => { setShowNotif(!showNotif); setShowProfile(false) }} style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#f8fafc', border: '1px solid #e2e8f0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', position: 'relative' }}>
          🔔
          {unread > 0 && <div style={{ position: 'absolute', top: '-3px', right: '-3px', width: '16px', height: '16px', borderRadius: '50%', background: '#ef4444', color: '#fff', fontSize: '9px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unread}</div>}
        </button>
        {showNotif && (
          <div style={{ position: 'absolute', right: 0, top: '44px', width: '300px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', zIndex: 100 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>Notifications {unread > 0 && <span style={{ color: '#3b82f6' }}>({unread})</span>}</span>
              {unread > 0 && <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '11px', cursor: 'pointer' }}>Mark all read</button>}
            </div>
            {notifications.map((n, i) => (
              <div key={n.id} style={{ display: 'flex', gap: '10px', padding: '10px 14px', borderBottom: i < notifications.length - 1 ? '1px solid #f8fafc' : 'none', background: n.read ? '#fff' : '#f8fafc', cursor: 'pointer' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: n.read ? 'transparent' : n.color, marginTop: '4px', flexShrink: 0 }} />
                <div>
                  <div style={{ color: n.read ? '#94a3b8' : '#1e293b', fontSize: '12px' }}>{n.text}</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ position: 'relative' }}>
        <button onClick={() => { setShowProfile(!showProfile); setShowNotif(false) }} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', fontFamily: 'inherit' }}>
          <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: '700', fontSize: '11px' }}>A</div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: '#1e293b', fontSize: '12px', fontWeight: '600' }}>Admin</div>
            <div style={{ color: '#94a3b8', fontSize: '10px' }}>Super Admin</div>
          </div>
          <span style={{ color: '#94a3b8', fontSize: '10px' }}>▼</span>
        </button>
        {showProfile && (
          <div style={{ position: 'absolute', right: 0, top: '44px', width: '190px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', zIndex: 100 }}>
            <div style={{ padding: '12px 14px', borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>Admin User</div>
              <div style={{ color: '#94a3b8', fontSize: '11px' }}>admin@emplife.com</div>
            </div>
            {[{ icon: '👤', label: 'My Profile' }, { icon: '⚙️', label: 'Settings' }, { icon: '🔒', label: 'Change Password' }].map((item, i) => (
              <button key={i} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 14px', background: 'transparent', border: 'none', color: '#475569', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}
                onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <span>{item.icon}</span>{item.label}
              </button>
            ))}
            <div style={{ borderTop: '1px solid #f1f5f9' }}>
              <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 14px', background: 'transparent', border: 'none', color: '#ef4444', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
                <span>🚪</span>Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}