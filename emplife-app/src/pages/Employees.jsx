import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const deptColors = {
  Engineering: { color: '#3b82f6', bg: '#eff6ff' },
  HR: { color: '#ec4899', bg: '#fdf2f8' },
  Design: { color: '#f59e0b', bg: '#fefce8' },
  Product: { color: '#10b981', bg: '#f0fdf4' },
}

const typeColors = {
  FTE: { color: '#3b82f6', bg: '#eff6ff' },
  Contractor: { color: '#f59e0b', bg: '#fefce8' },
  Vendor: { color: '#8b5cf6', bg: '#faf5ff' },
}

export default function Employees() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterDept, setFilterDept] = useState('All')
  const [filterType, setFilterType] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', role: '', dept: 'Engineering', email: '', salary: '', type: 'FTE', location: '', password: 'emp123' })

  useEffect(() => {
    api.get('/api/employees').then(data => {
      const clean = data.filter(d => !d._id?.startsWith('_design'))
      setEmployees(clean)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const filtered = employees.filter(e => {
    const matchSearch = e.name?.toLowerCase().includes(search.toLowerCase()) ||
      e.role?.toLowerCase().includes(search.toLowerCase()) ||
      e.email?.toLowerCase().includes(search.toLowerCase())
    const matchDept = filterDept === 'All' || e.dept === filterDept
    const matchType = filterType === 'All' || e.type === filterType
    return matchSearch && matchDept && matchType
  })

  const addEmployee = async () => {
    if (!form.name || !form.role || !form.email) return
    const newEmp = { ...form, status: 'Active', joined: new Date().toISOString().split('T')[0] }
    const result = await api.post('/api/employees', newEmp)
    if (result.id) {
      setEmployees([...employees, { _id: result.id, ...newEmp }])
      setForm({ name: '', role: '', dept: 'Engineering', email: '', salary: '', type: 'FTE', location: '', password: 'emp123' })
      setShowModal(false)
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ color: '#3b82f6', fontSize: '14px' }}>Loading employees...</div>
    </div>
  )

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Employees" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Employees</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Total {employees.length} • FTE: {employees.filter(e => e.type === 'FTE').length} • Contractor: {employees.filter(e => e.type === 'Contractor').length} • Vendor: {employees.filter(e => e.type === 'Vendor').length}</p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => navigate('/org-structure')} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '9px 16px', color: '#10b981', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>🏢 Org Chart</button>
              <button onClick={() => setShowModal(true)} style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ Add Employee</button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '1.2rem' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, role, email..."
              style={{ flex: 1, background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }} />
            <select value={filterDept} onChange={e => setFilterDept(e.target.value)}
              style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
              <option value="All">All Departments</option>
              {Object.keys(deptColors).map(d => <option key={d}>{d}</option>)}
            </select>
            <select value={filterType} onChange={e => setFilterType(e.target.value)}
              style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px 14px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
              <option value="All">All Types</option>
              <option>FTE</option>
              <option>Contractor</option>
              <option>Vendor</option>
            </select>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                  {['Employee', 'Department', 'Type', 'Location', 'Status', 'Salary', 'Joined', 'Action'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((e, i) => {
                  const dc = deptColors[e.dept] || { color: '#3b82f6', bg: '#eff6ff' }
                  const tc = typeColors[e.type] || { color: '#3b82f6', bg: '#eff6ff' }
                  return (
                    <tr key={e._id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: dc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: dc.color, fontWeight: '700', fontSize: '12px' }}>{e.name?.charAt(0)}</div>
                          <div>
                            <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{e.name}</div>
                            <div style={{ color: '#94a3b8', fontSize: '11px' }}>{e.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px' }}><span style={{ background: dc.bg, color: dc.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{e.dept}</span></td>
                      <td style={{ padding: '12px 16px' }}><span style={{ background: tc.bg, color: tc.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{e.type}</span></td>
                      <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{e.location}</td>
                      <td style={{ padding: '12px 16px' }}><span style={{ background: e.status === 'Active' ? '#f0fdf4' : '#fefce8', color: e.status === 'Active' ? '#10b981' : '#f59e0b', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{e.status}</span></td>
                      <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{e.salary}</td>
                      <td style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '12px' }}>{e.joined}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button onClick={() => navigate(`/employees/${e._id}`)} style={{ background: '#eff6ff', border: 'none', borderRadius: '6px', padding: '5px 10px', color: '#3b82f6', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>View</button>
                          <button style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '5px 10px', color: '#64748b', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit' }}>Edit</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filtered.length === 0 && !loading && (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8', fontSize: '13px' }}>
                Koi employee nahi mila — "Add Employee" se add karo!
              </div>
            )}
          </div>

          {showModal && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', width: '480px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', maxHeight: '90vh', overflowY: 'auto' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1.2rem', fontSize: '1.1rem', fontWeight: '700' }}>New Employee Add Karo</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {[
                    { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Rahul Sharma' },
                    { label: 'Email', key: 'email', type: 'email', placeholder: 'rahul@company.com' },
                    { label: 'Role', key: 'role', type: 'text', placeholder: 'Software Engineer' },
                    { label: 'Salary', key: 'salary', type: 'text', placeholder: '₹75,000' },
                    { label: 'Location', key: 'location', type: 'text', placeholder: 'Mumbai' },
                    { label: 'Password', key: 'password', type: 'text', placeholder: 'emp123' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>{f.label}</label>
                      <input type={f.type} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder}
                        style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Department</label>
                    <select value={form.dept} onChange={e => setForm({ ...form, dept: e.target.value })}
                      style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                      {Object.keys(deptColors).map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '5px', fontWeight: '500' }}>Employee Type</label>
                    <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                      style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }}>
                      <option>FTE</option>
                      <option>Contractor</option>
                      <option>Vendor</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '1.2rem' }}>
                  <button onClick={addEmployee} style={{ flex: 1, padding: '11px', background: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>Add Employee</button>
                  <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}