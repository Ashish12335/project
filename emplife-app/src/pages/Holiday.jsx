import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const holidayList = [
  { name: 'Republic Day', date: '2026-01-26', day: 'Monday', type: 'National', color: '#ef4444', bg: '#fef2f2' },
  { name: 'Holi', date: '2026-03-25', day: 'Wednesday', type: 'Festival', color: '#f59e0b', bg: '#fefce8' },
  { name: 'Good Friday', date: '2026-04-03', day: 'Friday', type: 'National', color: '#8b5cf6', bg: '#faf5ff' },
  { name: 'Eid ul-Fitr', date: '2026-04-20', day: 'Monday', type: 'Festival', color: '#10b981', bg: '#f0fdf4' },
  { name: 'Independence Day', date: '2026-08-15', day: 'Saturday', type: 'National', color: '#ef4444', bg: '#fef2f2' },
  { name: 'Gandhi Jayanti', date: '2026-10-02', day: 'Friday', type: 'National', color: '#3b82f6', bg: '#eff6ff' },
  { name: 'Diwali', date: '2026-10-19', day: 'Monday', type: 'Festival', color: '#f59e0b', bg: '#fefce8' },
  { name: 'Christmas', date: '2026-12-25', day: 'Friday', type: 'Festival', color: '#10b981', bg: '#f0fdf4' },
]

export default function Holidays() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Holidays" />
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Holiday Calendar 2026</h1>
            <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Total {holidayList.length} holidays this year</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
            {[
              { label: 'National Holidays', value: holidayList.filter(h => h.type === 'National').length, color: '#ef4444', bg: '#fef2f2' },
              { label: 'Festival Holidays', value: holidayList.filter(h => h.type === 'Festival').length, color: '#f59e0b', bg: '#fefce8' },
              { label: 'Total Holidays', value: holidayList.length, color: '#3b82f6', bg: '#eff6ff' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '3px' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                  {['Holiday Name', 'Date', 'Day', 'Type'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {holidayList.map((h, i) => (
                  <tr key={i} style={{ borderBottom: i < holidayList.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: h.color, flexShrink: 0 }} />
                        <span style={{ color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{h.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{h.date}</td>
                    <td style={{ padding: '12px 16px', color: '#475569', fontSize: '13px' }}>{h.day}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: h.bg, color: h.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{h.type}</span>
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