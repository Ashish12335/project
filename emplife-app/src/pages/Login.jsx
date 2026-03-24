import { useState } from 'react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  
const handleLogin = async () => {
    setError('')
    setSuccess(false)
    if (!email || !pass) { setError('Email aur password dono zaroori hain'); return }
    setLoading(true)
    try {
      const employees = await fetch('http://localhost:3001/api/employees').then(r => r.json())
      const user = employees.find(emp => emp.email === email && emp.password === pass)
      if (user) {
        setSuccess(true)
        localStorage.setItem('emplife_user', JSON.stringify(user))
        setTimeout(() => onLogin(), 800)
      } else {
        setError('Galat credentials!')
      }
    } catch {
      setError('Server error! Backend chalu hai?')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ width: '48%', background: '#fff', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem 3.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '300px', height: '300px', borderRadius: '50%', background: '#eff6ff', opacity: 0.6 }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '200px', height: '200px', borderRadius: '50%', background: '#f0fdf4', opacity: 0.8 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '3rem', position: 'relative', zIndex: 1 }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1e293b' }}>Emp<span style={{ color: '#3b82f6' }}>Life</span></span>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '20px', padding: '5px 12px', marginBottom: '1.2rem', width: 'fit-content', position: 'relative', zIndex: 1 }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6' }} />
          <span style={{ fontSize: '11px', color: '#3b82f6', fontWeight: '500' }}>IBM Cloud Powered Platform</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#1e293b', lineHeight: 1.15, letterSpacing: '-1px', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
          Smart HR for <span style={{ color: '#3b82f6' }}>Modern Teams</span>
        </h1>
        <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.7, maxWidth: '340px', marginBottom: '2.5rem', position: 'relative', zIndex: 1 }}>
          Attendance, payroll, leave management — sab kuch ek jagah.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative', zIndex: 1 }}>
          {['Real-time attendance tracking', 'Automated payroll processing', 'Leave management & approvals', 'Employee profiles & org charts', 'Reports & analytics dashboard'].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: '#eff6ff', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="2,6 5,9 10,3" /></svg>
              </div>
              <span style={{ fontSize: '13px', color: '#475569' }}>{f}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', position: 'relative', zIndex: 1 }}>
          {[{ val: '500+', label: 'Companies' }, { val: '50K+', label: 'Employees' }, { val: '99.9%', label: 'Uptime' }].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1e293b' }}>{s.val}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2.5rem' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '20px', padding: '4px 10px', marginBottom: '1.2rem' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#3b82f6' }} />
              <span style={{ fontSize: '10px', color: '#3b82f6', fontWeight: '500' }}>SECURED BY IBM APP ID</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>Welcome back 👋</h2>
            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '1.5rem' }}>Apna account access karein</p>
            {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '10px 12px', fontSize: '12px', color: '#ef4444', marginBottom: '1rem' }}>{error}</div>}
            {success && <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px 12px', fontSize: '12px', color: '#10b981', marginBottom: '1rem', textAlign: 'center' }}>✓ Login ho gaya! Redirecting...</div>}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '600', color: '#64748b', marginBottom: '6px' }}>EMAIL ADDRESS</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@emplife.com"
                style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '11px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: '600', color: '#64748b', marginBottom: '6px' }}>PASSWORD</label>
              <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••"
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '11px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.3rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: '#3b82f6' }} />
                <span style={{ fontSize: '12px', color: '#64748b' }}>Remember me</span>
              </label>
              <span style={{ fontSize: '12px', color: '#3b82f6', cursor: 'pointer', fontWeight: '500' }}>Forgot password?</span>
            </div>
            <button onClick={handleLogin} disabled={loading} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: 'none', background: loading ? '#93c5fd' : '#3b82f6', color: '#fff', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '1rem 0', color: '#cbd5e1', fontSize: '12px' }}>
              <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />or<div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
            </div>
            <button style={{ width: '100%', padding: '11px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#475569', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: '500' }}>
              <svg width="16" height="16" viewBox="0 0 32 32" fill="#3b82f6"><path d="M4 8h24v2H4zM4 12h4v2H4zM10 12h12v2H10zM22 12h6v2h-6zM4 16h4v2H4zM10 16h12v2H10zM22 16h6v2h-6zM4 20h4v2H4zM10 20h12v2H10zM22 20h6v2h-6zM4 24h24v2H4z" /></svg>
              Continue with IBM App ID
            </button>
            <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '11px', color: '#94a3b8' }}>Demo: admin@emplife.com / admin123</div>
          </div>
        </div>
      </div>
    </div>
  )
}