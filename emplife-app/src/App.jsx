import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import EmployeeProfile from './pages/EmployeeProfile'
import Attendance from './pages/Attendance'
import Payroll from './pages/Payroll'
import Leave from './pages/Leave'
import Reports from './pages/Reports'
import Announcements from './pages/Announcement'
import Holidays from './pages/Holiday'
import Settings from './pages/Settings'
import OrgStructure from './pages/OrgStructure'
import Workflow from './pages/Workflow'
import DocumentHub from './pages/DocumentHub'
import SLAManagement from './pages/SLAManagement'
import AICopilot from './pages/AICopilot'
import AutomationEngine from './pages/AutomationEngine'
import Roles from './pages/Roles'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('emplife_user'))
  const protect = (component) => isLoggedIn ? component : <Navigate to="/" />

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('emplife_user')
    setIsLoggedIn(false)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} />
        <Route path="/dashboard" element={protect(<Dashboard onLogout={handleLogout} />)} />
        <Route path="/employees" element={protect(<Employees />)} />
        <Route path="/employees/:id" element={protect(<EmployeeProfile />)} />
        <Route path="/attendance" element={protect(<Attendance />)} />
        <Route path="/payroll" element={protect(<Payroll />)} />
        <Route path="/leave" element={protect(<Leave />)} />
        <Route path="/reports" element={protect(<Reports />)} />
        <Route path="/announcements" element={protect(<Announcements />)} />
        <Route path="/holidays" element={protect(<Holidays />)} />
        <Route path="/settings" element={protect(<Settings />)} />
        <Route path="/org-structure" element={protect(<OrgStructure />)} />
        <Route path="/workflow" element={protect(<Workflow />)} />
        <Route path="/documents" element={protect(<DocumentHub />)} />
        <Route path="/sla" element={protect(<SLAManagement />)} />
        <Route path="/ai-copilot" element={protect(<AICopilot />)} />
        <Route path="/automation" element={protect(<AutomationEngine />)} />
        <Route path="/roles" element={protect(<Roles />)} />
      </Routes>
    </BrowserRouter>
  )
}

export default App