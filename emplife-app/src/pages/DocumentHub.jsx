import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const documents = [
  { id: 1, name: 'Rahul Sharma — Offer Letter', type: 'Offer Letter', employee: 'Rahul Sharma', uploaded: '2022-03-10', expiry: '2027-03-10', status: 'Verified', size: '245 KB', color: '#10b981', bg: '#f0fdf4' },
  { id: 2, name: 'Priya Singh — ID Proof', type: 'ID Proof', employee: 'Priya Singh', uploaded: '2021-07-15', expiry: '2026-03-12', status: 'Expiring Soon', size: '1.2 MB', color: '#f59e0b', bg: '#fefce8' },
  { id: 3, name: 'Amit Kumar — Contract', type: 'Contract', employee: 'Amit Kumar', uploaded: '2023-01-05', expiry: '2026-04-10', status: 'Verified', size: '512 KB', color: '#10b981', bg: '#f0fdf4' },
  { id: 4, name: 'Neha Gupta — Work Permit', type: 'Work Permit', employee: 'Neha Gupta', uploaded: '2020-11-01', expiry: '2026-03-25', status: 'Expiring Soon', size: '890 KB', color: '#f59e0b', bg: '#fefce8' },
  { id: 5, name: 'Vijay Patel — PAN Card', type: 'ID Proof', employee: 'Vijay Patel', uploaded: '2022-08-20', expiry: '2030-01-01', status: 'Verified', size: '340 KB', color: '#10b981', bg: '#f0fdf4' },
  { id: 6, name: 'Sneha Joshi — Insurance', type: 'Insurance', employee: 'Sneha Joshi', uploaded: '2023-05-01', expiry: '2026-05-01', status: 'Pending Review', size: '760 KB', color: '#3b82f6', bg: '#eff6ff' },
]

const docTypes = ['All', 'Offer Letter', 'ID Proof', 'Contract', 'Work Permit', 'Insurance']

export default function DocumentHub() {
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('All')
  const [showUpload, setShowUpload] = useState(false)
  const [form, setForm] = useState({ employee: '', type: 'Offer Letter', expiry: '' })

  const tabs = [
    { id: 'all', label: 'All Documents', icon: '📄' },
    { id: 'expiring', label: 'Expiring Soon', icon: '⚠️' },
    { id: 'pending', label: 'Pending Review', icon: '🔍' },
  ]

  const filtered = documents.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.employee.toLowerCase().includes(search.toLowerCase())
    const matchType = filterType === 'All' || d.type === filterType
    const matchTab = activeTab === 'all' ||
      (activeTab === 'expiring' && d.status === 'Expiring Soon') ||
      (activeTab === 'pending' && d.status === 'Pending Review')
    return matchSearch && matchType && matchTab
  })

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Document Hub" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Document Hub</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Secure storage, compliance tracking, version control</p>
            </div>
            <button onClick={() => setShowUpload(true)} style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ Upload Document</button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
            {[
              { label: 'Total Documents', value: documents.length, color: '#3b82f6', bg: '#eff6ff', icon: '📄' },
              { label: 'Verified', value: documents.filter(d => d.status === 'Verified').length, color: '#10b981', bg: '#f0fdf4', icon: '✅' },
              { label: 'Expiring Soon', value: documents.filter(d => d.status === 'Expiring Soon').length, color: '#f59e0b', bg: '#fefce8', icon: '⚠️' },
              { label: 'Pending Review', value: documents.filter(d => d.status === 'Pending Review').length, color: '#8b5cf6', bg: '#faf5ff', icon: '🔍' },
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

          {/* Filters */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '1.2rem' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search documents or employee..."
              style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }} />
            <select value={filterType} onChange={e => setFilterType(e.target.value)}
              style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
              {docTypes.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          {/* Documents Table */}
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                  {['Document', 'Type', 'Employee', 'Uploaded', 'Expiry', 'Status', 'Action'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((d, i) => (
                  <tr key={d.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>📄</div>
                        <div>
                          <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{d.name}</div>
                          <div style={{ color: '#94a3b8', fontSize: '11px' }}>{d.size}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}>{d.type}</span>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{d.employee}</td>
                    <td style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '12px' }}>{d.uploaded}</td>
                    <td style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '12px' }}>{d.expiry}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: d.bg, color: d.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{d.status}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button style={{ background: '#eff6ff', border: 'none', borderRadius: '6px', padding: '5px 10px', color: '#3b82f6', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>View</button>
                        <button style={{ background: '#f0fdf4', border: 'none', borderRadius: '6px', padding: '5px 10px', color: '#10b981', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Download</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Upload Modal */}
          {showUpload && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '420px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1.2rem', fontWeight: '700' }}>Upload Document</h3>
                <div style={{ border: '2px dashed #e2e8f0', borderRadius: '12px', padding: '2rem', textAlign: 'center', marginBottom: '1.2rem', background: '#f8fafc' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📄</div>
                  <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>Click to upload or drag & drop</div>
                  <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '4px' }}>PDF, JPG, PNG — Max 10MB</div>
                </div>
                {[
                  { label: 'Employee Name', key: 'employee', type: 'text', placeholder: 'Rahul Sharma' },
                  { label: 'Expiry Date', key: 'expiry', type: 'date' },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>{f.label}</label>
                    <input type={f.type} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder || ''}
                      style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                  </div>
                ))}
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Document Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                    {docTypes.filter(t => t !== 'All').map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button style={{ flex: 1, padding: '11px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>Upload</button>
                  <button onClick={() => setShowUpload(false)} style={{ flex: 1, padding: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}