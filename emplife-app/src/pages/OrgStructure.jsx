import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const orgData = {
  name: 'EmpLife Corp',
  role: 'Organization',
  color: '#3b82f6',
  bg: '#eff6ff',
  children: [
    {
      name: 'Engineering',
      role: 'Business Unit',
      head: 'Vijay Patel',
      employees: 3,
      color: '#3b82f6',
      bg: '#eff6ff',
      children: [
        { name: 'Frontend Team', role: 'Department', head: 'Rahul Sharma', employees: 2, color: '#8b5cf6', bg: '#faf5ff' },
        { name: 'Backend Team', role: 'Department', head: 'Vijay Patel', employees: 1, color: '#8b5cf6', bg: '#faf5ff' },
      ]
    },
    {
      name: 'HR',
      role: 'Business Unit',
      head: 'Priya Singh',
      employees: 1,
      color: '#ec4899',
      bg: '#fdf2f8',
      children: [
        { name: 'Recruitment', role: 'Department', head: 'Priya Singh', employees: 1, color: '#f43f5e', bg: '#fef2f2' },
      ]
    },
    {
      name: 'Design',
      role: 'Business Unit',
      head: 'Amit Kumar',
      employees: 1,
      color: '#f59e0b',
      bg: '#fefce8',
      children: [
        { name: 'UI/UX Team', role: 'Department', head: 'Amit Kumar', employees: 1, color: '#f97316', bg: '#fff7ed' },
      ]
    },
    {
      name: 'Product',
      role: 'Business Unit',
      head: 'Neha Gupta',
      employees: 1,
      color: '#10b981',
      bg: '#f0fdf4',
      children: [
        { name: 'Product Team', role: 'Department', head: 'Neha Gupta', employees: 1, color: '#14b8a6', bg: '#f0fdfa' },
      ]
    },
  ]
}

const locations = [
  { city: 'Mumbai', employees: 45, type: 'HQ', color: '#3b82f6' },
  { city: 'Delhi', employees: 32, type: 'Regional', color: '#8b5cf6' },
  { city: 'Bangalore', employees: 28, type: 'Tech Hub', color: '#10b981' },
  { city: 'Pune', employees: 19, type: 'Regional', color: '#f59e0b' },
]

function OrgCard({ node, level = 0 }) {
  const [expanded, setExpanded] = useState(true)
  return (
    <div style={{ marginLeft: level > 0 ? '2rem' : 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        {level > 0 && <div style={{ width: '20px', height: '1px', background: '#e2e8f0' }} />}
        <div style={{ background: '#fff', border: `1px solid ${node.color}33`, borderRadius: '10px', padding: '12px 16px', flex: 1, borderLeft: `3px solid ${node.color}`, cursor: node.children ? 'pointer' : 'default' }}
          onClick={() => node.children && setExpanded(!expanded)}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: node.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
                {node.role === 'Organization' ? '🏢' : node.role === 'Business Unit' ? '🏬' : '👥'}
              </div>
              <div>
                <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>{node.name}</div>
                <div style={{ color: '#94a3b8', fontSize: '11px' }}>{node.role} {node.head ? `• ${node.head}` : ''}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {node.employees && (
                <span style={{ background: node.bg, color: node.color, padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '500' }}>
                  {node.employees} employees
                </span>
              )}
              {node.children && (
                <span style={{ color: '#94a3b8', fontSize: '12px' }}>{expanded ? '▼' : '▶'}</span>
              )}
            </div>
          </div>
        </div>
      </div>
      {expanded && node.children && (
        <div style={{ borderLeft: '1px dashed #e2e8f0', marginLeft: '1rem', paddingLeft: '1rem' }}>
          {node.children.map((child, i) => (
            <OrgCard key={i} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function OrgStructure() {
  const [activeTab, setActiveTab] = useState('hierarchy')

  const tabs = [
    { id: 'hierarchy', label: 'Hierarchy', icon: '🏢' },
    { id: 'departments', label: 'Departments', icon: '👥' },
    { id: 'locations', label: 'Locations', icon: '📍' },
  ]

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="Org Structure" />
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: '700', margin: 0 }}>Organization Structure</h1>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '3px 0 0' }}>Enterprise org model — Business Units, Departments, Locations</p>
            </div>
            <button style={{ background: '#3b82f6', border: 'none', borderRadius: '8px', padding: '9px 18px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }}>+ Add Unit</button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', background: '#fff', padding: '6px', borderRadius: '10px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === t.id ? '#3b82f6' : 'transparent', color: activeTab === t.id ? '#fff' : '#64748b', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeTab === t.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {/* Hierarchy Tab */}
          {activeTab === 'hierarchy' && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
              <OrgCard node={orgData} />
            </div>
          )}

          {/* Departments Tab */}
          {activeTab === 'departments' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '14px' }}>
              {orgData.children.map((dept, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem', borderLeft: `4px solid ${dept.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: dept.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🏬</div>
                      <div>
                        <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{dept.name}</div>
                        <div style={{ color: '#94a3b8', fontSize: '12px' }}>Head: {dept.head}</div>
                      </div>
                    </div>
                    <span style={{ background: dept.bg, color: dept.color, padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>{dept.employees} employees</span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {dept.children.map((sub, j) => (
                      <span key={j} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#475569', padding: '3px 8px', borderRadius: '6px', fontSize: '11px' }}>{sub.name}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Locations Tab */}
          {activeTab === 'locations' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '14px' }}>
              {locations.map((loc, i) => (
                <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: loc.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>📍</div>
                      <div>
                        <div style={{ color: '#1e293b', fontSize: '14px', fontWeight: '600' }}>{loc.city}</div>
                        <div style={{ color: '#94a3b8', fontSize: '12px' }}>{loc.type}</div>
                      </div>
                    </div>
                    <span style={{ background: loc.color + '22', color: loc.color, padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>{loc.employees} employees</span>
                  </div>
                  <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px' }}>
                    <div style={{ width: `${(loc.employees / 45) * 100}%`, height: '100%', background: loc.color, borderRadius: '3px' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}