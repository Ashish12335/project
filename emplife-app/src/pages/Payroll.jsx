import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { api } from '../api'

const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' })

export default function Payroll() {
  const [payrollData, setPayrollData] = useState([])
  const [processed, setProcessed] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/employees').then(emps => {
      const clean = emps.filter(e => !e._id?.startsWith('_design') && e.name)
      const data = clean.map(emp => {
        const basic = parseInt(emp.salary?.replace(/[^0-9]/g, '')) || 50000
        const hra = Math.round(basic * 0.3)
        const pf = Math.round(basic * 0.12)
        const tds = Math.round(basic * 0.1)
        const net = basic + hra - pf - tds
        return { _id: emp._id, name: emp.name, dept: emp.dept, basic, hra, pf, tds, net }
      })
      setPayrollData(data)
      setLoading(false)
    })
  }, [])

  const processPayroll = async () => {
    for (const e of payrollData) {
      await api.post('/api/payroll', {
        employeeId: e._id,
        employeeName: e.name,
        dept: e.dept,
        month: currentMonth,
        basic: e.basic,
        hra: e.hra,
        pf: e.pf,
        tds: e.tds,
        net: e.net,
        processedAt: new Date().toISOString()
      })
    }
    setProcessed(true)
  }

  const total = payrollData.reduce((a, e) => a + e.net, 0)

  if (loading) return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ color: '#3b82f6', fontSize: '14px' }}>Loading payroll...</div>
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Payroll" />
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Payroll</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>{currentMonth}</p>
            </div>
            <button onClick={processPayroll} style={{ background: processed ? '#10b981' : '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>
              {processed ? '✓ Processed!' : 'Process Payroll'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '1.2rem' }}>
            {[
              { label: 'Total Payroll', value: `₹${(total / 100000).toFixed(1)}L`, color: '#8b5cf6', bg: '#faf5ff' },
              { label: 'Employees', value: payrollData.length, color: '#3b82f6', bg: '#eff6ff' },
              { label: 'Avg Salary', value: payrollData.length ? `₹${Math.round(total / payrollData.length / 1000)}K` : '₹0', color: '#f59e0b', bg: '#fefce8' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '1rem' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '3px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                  {['Employee', 'Basic', 'HRA', 'PF', 'TDS', 'Net Salary', 'Slip'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600' }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payrollData.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8', fontSize: '13px' }}>Pehle Employees add karo!</td></tr>
                ) : payrollData.map((e, i) => (
                  <tr key={e._id} style={{ borderBottom: i < payrollData.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{e.name}</div>
                      <div style={{ color: '#94a3b8', fontSize: '11px' }}>{e.dept}</div>
                    </td>
                    {[e.basic, e.hra, e.pf, e.tds].map((v, j) => (
                      <td key={j} style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>₹{v.toLocaleString()}</td>
                    ))}
                    <td style={{ padding: '12px 16px', color: '#10b981', fontSize: '13px', fontWeight: '700' }}>₹{e.net.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <button style={{ background: '#f0fdf4', border: 'none', borderRadius: '6px', padding: '4px 10px', color: '#10b981', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Download</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}