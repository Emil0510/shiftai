import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Bot, Settings, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { useState } from 'react'

const agentActivityData = [
  { time: '00:00', social: 2, booking: 1, voice: 0 },
  { time: '04:00', social: 5, booking: 3, voice: 1 },
  { time: '08:00', social: 45, booking: 12, voice: 8 },
  { time: '12:00', social: 62, booking: 18, voice: 15 },
  { time: '16:00', social: 58, booking: 20, voice: 12 },
  { time: '20:00', social: 38, booking: 15, voice: 8 },
]

const agents = [
  {
    id: 1,
    name: 'Social Media AI',
    description: 'Responds to Instagram/Facebook messages',
    status: 'online' as const,
    todayActivity: 2847,
    performanceScore: 94,
    uptime: '99.8%',
  },
  {
    id: 2,
    name: 'Booking AI',
    description: 'Schedules consultations',
    status: 'online' as const,
    todayActivity: 156,
    performanceScore: 89,
    uptime: '99.5%',
  },
  {
    id: 3,
    name: 'Voice Consultation AI',
    description: 'Conducts 45-minute consultations via phone',
    status: 'online' as const,
    todayActivity: 23,
    performanceScore: 92,
    uptime: '98.9%',
  },
]

const errorLogs = [
  {
    id: 1,
    agent: 'Social Media AI',
    timestamp: new Date('2024-01-20T14:32:00'),
    error: 'Timeout error when processing message from user @student123',
    severity: 'warning' as const,
  },
  {
    id: 2,
    agent: 'Booking AI',
    timestamp: new Date('2024-01-20T10:15:00'),
    error: 'Calendar API rate limit exceeded. Retrying in 5 minutes.',
    severity: 'error' as const,
  },
]

export default function AIAgents() {
  const [selectedAgent, setSelectedAgent] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">AI Agents</h1>
        <p className="text-gray-600 mt-1">Monitor and manage your AI agent system</p>
      </div>

      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                  <p className="text-sm text-gray-500">{agent.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {agent.status === 'online' ? (
                  <CheckCircle className="w-5 h-5 text-success" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
                <span className="text-sm font-medium text-gray-700 capitalize">{agent.status}</span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Today's Activity</span>
                <span className="text-sm font-semibold text-gray-900">{agent.todayActivity}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Performance Score</span>
                <span className="text-sm font-semibold text-gray-900">{agent.performanceScore}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Uptime</span>
                <span className="text-sm font-semibold text-gray-900">{agent.uptime}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedAgent(selectedAgent === agent.id ? null : agent.id)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Settings className="w-4 h-4" />
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Graph */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Agent Activity (Last 24 Hours)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={agentActivityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="social" stroke="#2563eb" strokeWidth={2} name="Social Media AI" />
            <Line type="monotone" dataKey="booking" stroke="#10b981" strokeWidth={2} name="Booking AI" />
            <Line type="monotone" dataKey="voice" stroke="#f59e0b" strokeWidth={2} name="Voice AI" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Error Logs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Error Logs</h2>
        </div>
        {errorLogs.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {errorLogs.map((log) => (
              <div key={log.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-start gap-4">
                  {log.severity === 'error' ? (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{log.agent}</span>
                      <span className="text-xs text-gray-500">
                        {log.timestamp.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{log.error}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <CheckCircle className="w-12 h-12 text-success mx-auto mb-3" />
            <p className="text-gray-600">No errors in the last 24 hours</p>
          </div>
        )}
      </div>
    </div>
  )
}

