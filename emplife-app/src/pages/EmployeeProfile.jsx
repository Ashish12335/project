import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const employee = {
  id: 1, name: 'Rahul Sharma', role: 'Software Engineer', dept: 'Engineering',
  email: 'rahul@emplife.com', phone: '+91 9876543210', joined: '2022-03-15',
  salary: '₹85,000', status: 'Active', manager: 'Neha Gupta',
  address: 'Indore, Madhya Pradesh', dob: '1995-06-20',
  skills: ['React', 'Node.js', 'Python', 'AWS', 'MongoDB'],
  attendance: { present: 22, absent: 1, late: 2, total: 25 },
  recentLeaves: [
    { type: 'Sick Leave', from: '2026-02-10', to: '2026-02-11', status: 'Approved' },
    { type: 'Casual Leave', from: '2026-01-20', to: '2026-01-20', status: 'Approved' },
  ]
}

export default function EmployeeProfile() {
  const navigate = useNavigate()
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar title="Employee Profile" />
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          <button onClick={() => navigate('/employees')} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '7px 14px', color: '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', marginBottom: '1.2rem' }}>← Back to Employees</button>
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: '800', fontSize: '28px' }}>{employee.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>{employee.name}</h1>
                <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0' }}>{employee.role} • {employee.dept}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <span style={{ background: '#f0fdf4', color: '#10b981', padding: '3px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '500' }}>{employee.status}</span>
                  <span style={{ background: '#eff6ff', color: '#3b82f6', padding: '3px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '500' }}>{employee.dept}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 16px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Edit Profile</button>
                <button style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '9px 16px', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '500' }}>Deactivate</button>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
              <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Personal Information</h3>
              {[{ label: 'Email', value: employee.email }, { label: 'Phone', value: employee.phone }, { label: 'Date of Birth', value: employee.dob }, { label: 'Address', value: employee.address }, { label: 'Joined Date', value: employee.joined }, { label: 'Manager', value: employee.manager }, { label: 'Salary', value: employee.salary }].map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 6 ? '1px solid #f8fafc' : 'none' }}>
                  <span style={{ color: '#94a3b8', fontSize: '12px' }}>{item.label}</span>
                  <span style={{ color: '#1e293b', fontSize: '12px', fontWeight: '500' }}>{item.value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>This Month Attendance</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' }}>
                  {[{ label: 'Present', value: employee.attendance.present, color: '#10b981', bg: '#f0fdf4' }, { label: 'Absent', value: employee.attendance.absent, color: '#ef4444', bg: '#fef2f2' }, { label: 'Late', value: employee.attendance.late, color: '#f59e0b', bg: '#fefce8' }, { label: 'Total', value: employee.attendance.total, color: '#3b82f6', bg: '#eff6ff' }].map((a, i) => (
                    <div key={i} style={{ background: a.bg, borderRadius: '8px', padding: '8px', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: '700', color: a.color }}>{a.value}</div>
                      <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '2px' }}>{a.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Skills</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {employee.skills.map((s, i) => (
                    <span key={i} style={{ background: '#eff6ff', color: '#3b82f6', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
            <h3 style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>Recent Leave History</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                  {['Leave Type', 'From', 'To', 'Status'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: '600' }}>{h.toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {employee.recentLeaves.map((l, i) => (
                  <tr key={i} style={{ borderBottom: i < employee.recentLeaves.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                    <td style={{ padding: '10px 14px', color: '#1e293b', fontSize: '13px', fontWeight: '500' }}>{l.type}</td>
                    <td style={{ padding: '10px 14px', color: '#475569', fontSize: '13px' }}>{l.from}</td>
                    <td style={{ padding: '10px 14px', color: '#475569', fontSize: '13px' }}>{l.to}</td>
                    <td style={{ padding: '10px 14px' }}><span style={{ background: '#f0fdf4', color: '#10b981', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>{l.status}</span></td>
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