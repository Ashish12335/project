import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const suggestedQuestions = [
  'How many employees are on leave today?',
  'Show me SLA breaches this week',
  'What is the onboarding status of Rahul Sharma?',
  'Which documents are expiring soon?',
  'What workflows are overdue?',
  'Show attendance summary for March',
]

const initialMessages = [
  {
    role: 'ai',
    text: 'Hello! I am EmpLife AI Copilot powered by IBM Watsonx. I can help you with:\n\n• Employee information & status\n• Workflow & SLA insights\n• Attendance & leave reports\n• Document compliance alerts\n• HR policy guidance\n\nHow can I help you today?',
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }
]

const aiResponses = {
  'leave': 'Currently 12 employees are on leave today:\n\n• Neha Gupta — Sick Leave (until Mar 22)\n• Amit Kumar — Casual Leave (1 day)\n\n10 more employees have planned leaves this week. 3 leave requests are pending approval.',
  'sla': 'SLA Breaches this week:\n\n🚨 OVERDUE (2):\n• IT Equipment Setup — Rahul Sharma (2hrs overdue)\n• Document Verification — Sneha Joshi (1hr overdue)\n\n⚠️ AT RISK (3):\n• Manager Approval — Priya Singh (1hr left)\n• Background Check — Vijay Patel (4hrs left)\n\nRecommendation: Escalate overdue tasks immediately.',
  'onboarding': 'Rahul Sharma Onboarding Status:\n\n✅ Employee Record Created — Done\n✅ System Access Setup — Done\n🔄 Document Collection — In Progress (66%)\n⏳ Manager Introduction — Pending\n⏳ IT Equipment Setup — Pending (OVERDUE)\n⏳ Onboarding Complete — Pending\n\nOverall Progress: 66%\nEstimated completion: 2 days',
  'document': 'Documents Expiring Soon:\n\n⚠️ Expiring in 5 days:\n• Neha Gupta — Work Permit (Mar 25)\n\n⚠️ Expiring in 12 days:\n• Priya Singh — ID Proof (Apr 1)\n\n⚠️ Expiring in 18 days:\n• Amit Kumar — Contract (Apr 7)\n\nAction Required: Request renewals immediately for Work Permit.',
  'workflow': 'Overdue Workflows:\n\n🚨 2 workflows are overdue:\n\n1. IT Equipment Setup\n   Employee: Rahul Sharma\n   Overdue by: 2 hours\n   Assignee: IT Team\n\n2. Document Verification\n   Employee: Sneha Joshi\n   Overdue by: 1 hour\n   Assignee: HR Team\n\nRecommendation: Auto-escalation triggered. IT Manager and HR Manager notified.',
  'attendance': 'Attendance Summary — March 2026:\n\n📊 Overall: 90% average\n\n• Present Today: 98/124 (79%)\n• Absent: 14 employees\n• Late: 8 employees\n• Half Day: 4 employees\n\nDepartment Wise:\n• Engineering: 92%\n• HR: 88%\n• Design: 95%\n• Product: 85%\n\nAlert: Product department below 90% target.',
  'default': 'I understand your query. Based on the current data:\n\n• Total Employees: 124 (FTE: 98, Contractor: 18, Vendor: 8)\n• Active Workflows: 8\n• Compliance Score: 87%\n• Pending Actions: 6\n\nFor more specific information, please ask about employees, workflows, SLA, documents, or attendance.\n\nIs there anything specific you would like to know?'
}

export default function AICopilot() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeMode, setActiveMode] = useState('employee')

  const getAIResponse = (query) => {
    const q = query.toLowerCase()
    if (q.includes('leave')) return aiResponses.leave
    if (q.includes('sla') || q.includes('breach') || q.includes('overdue')) return aiResponses.sla
    if (q.includes('onboarding') || q.includes('rahul') || q.includes('status')) return aiResponses.onboarding
    if (q.includes('document') || q.includes('expir')) return aiResponses.document
    if (q.includes('workflow')) return aiResponses.workflow
    if (q.includes('attendance') || q.includes('present') || q.includes('absent')) return aiResponses.attendance
    return aiResponses.default
  }

  const sendMessage = (text = input) => {
    if (!text.trim()) return
    const userMsg = { role: 'user', text, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setTimeout(() => {
      const aiMsg = { role: 'ai', text: getAIResponse(text), time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }
      setMessages(prev => [...prev, aiMsg])
      setLoading(false)
    }, 1200)
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', background: '#f8fafc', fontFamily: "'Segoe UI', sans-serif" }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar title="AI Copilot" />
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

          {/* Left — Chat */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

            {/* Mode Toggle */}
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e2e8f0', background: '#fff', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ color: '#94a3b8', fontSize: '12px', marginRight: '4px' }}>Mode:</span>
              {[
                { id: 'employee', label: 'Employee Mode', icon: '👤' },
                { id: 'hr', label: 'HR/Admin Mode', icon: '⚙️' },
              ].map(m => (
                <button key={m.id} onClick={() => setActiveMode(m.id)} style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #e2e8f0', background: activeMode === m.id ? '#3b82f6' : '#fff', color: activeMode === m.id ? '#fff' : '#64748b', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: activeMode === m.id ? '600' : '400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{m.icon}</span>{m.label}
                </button>
              ))}
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                <span style={{ color: '#10b981', fontSize: '12px', fontWeight: '500' }}>IBM Watsonx AI — Active</span>
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', background: msg.role === 'ai' ? '#eff6ff' : '#f0fdf4', border: `1px solid ${msg.role === 'ai' ? '#bfdbfe' : '#bbf7d0'}` }}>
                    {msg.role === 'ai' ? '🤖' : '👤'}
                  </div>
                  <div style={{ maxWidth: '70%' }}>
                    <div style={{ background: msg.role === 'ai' ? '#fff' : '#3b82f6', border: msg.role === 'ai' ? '1px solid #e2e8f0' : 'none', borderRadius: msg.role === 'ai' ? '0 12px 12px 12px' : '12px 0 12px 12px', padding: '12px 16px', color: msg.role === 'ai' ? '#1e293b' : '#fff', fontSize: '13px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                      {msg.text}
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: '10px', marginTop: '4px', textAlign: msg.role === 'user' ? 'right' : 'left' }}>{msg.time}</div>
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#eff6ff', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🤖</div>
                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '0 12px 12px 12px', padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                      {[0, 1, 2].map(i => (
                        <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6', animation: 'bounce 0.8s infinite', animationDelay: `${i * 0.2}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e2e8f0', background: '#fff' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Ask me anything about employees, workflows, SLA..."
                  style={{ flex: 1, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px 16px', color: '#1e293b', fontSize: '13px', outline: 'none', fontFamily: 'inherit' }} />
                <button onClick={() => sendMessage()} disabled={loading || !input.trim()} style={{ background: input.trim() ? '#3b82f6' : '#e2e8f0', border: 'none', borderRadius: '10px', padding: '12px 20px', color: '#fff', fontSize: '13px', cursor: input.trim() ? 'pointer' : 'default', fontFamily: 'inherit', fontWeight: '600' }}>
                  Send →
                </button>
              </div>
            </div>
          </div>

          {/* Right — Suggestions */}
          <div style={{ width: '280px', borderLeft: '1px solid #e2e8f0', background: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>
              <div style={{ color: '#1e293b', fontSize: '13px', fontWeight: '600' }}>Suggested Questions</div>
              <div style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>Click to ask</div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {suggestedQuestions.map((q, i) => (
                <button key={i} onClick={() => sendMessage(q)} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', color: '#475569', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', lineHeight: 1.4, transition: 'all 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.borderColor = '#bfdbfe'; e.currentTarget.style.color = '#3b82f6' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569' }}>
                  💬 {q}
                </button>
              ))}
            </div>

            {/* AI Stats */}
            <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0' }}>
              <div style={{ color: '#94a3b8', fontSize: '11px', marginBottom: '8px', fontWeight: '500' }}>AI INSIGHTS</div>
              {[
                { label: 'Queries Today', value: '24', color: '#3b82f6' },
                { label: 'Avg Response', value: '1.2s', color: '#10b981' },
                { label: 'Accuracy', value: '94%', color: '#8b5cf6' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 2 ? '1px solid #f8fafc' : 'none' }}>
                  <span style={{ color: '#64748b', fontSize: '12px' }}>{s.label}</span>
                  <span style={{ color: s.color, fontSize: '12px', fontWeight: '600' }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}