import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, Users, Calendar, CheckCircle, DollarSign, Clock } from 'lucide-react'

const funnelData = [
  { stage: 'Leads', value: 1000, color: '#2563eb' },
  { stage: 'Booked', value: 400, color: '#3b82f6' },
  { stage: 'Completed', value: 350, color: '#60a5fa' },
  { stage: 'Enrolled', value: 120, color: '#93c5fd' },
]

const leadSourcesData = [
  { name: 'Instagram', value: 45, color: '#E1306C' },
  { name: 'Facebook', value: 30, color: '#1877F2' },
  { name: 'Website', value: 15, color: '#10b981' },
  { name: 'WhatsApp', value: 10, color: '#25D366' },
]

const peakHoursData = [
  { hour: '8 AM', activity: 12 },
  { hour: '9 AM', activity: 25 },
  { hour: '10 AM', activity: 45 },
  { hour: '11 AM', activity: 38 },
  { hour: '12 PM', activity: 30 },
  { hour: '1 PM', activity: 28 },
  { hour: '2 PM', activity: 35 },
  { hour: '3 PM', activity: 42 },
  { hour: '4 PM', activity: 40 },
  { hour: '5 PM', activity: 32 },
  { hour: '6 PM', activity: 25 },
  { hour: '7 PM', activity: 18 },
]

const topPrograms = [
  { program: 'Engineering', requests: 245, conversion: 32 },
  { program: 'Business Administration', requests: 198, conversion: 28 },
  { program: 'Computer Science', requests: 176, conversion: 35 },
  { program: 'Medicine', requests: 142, conversion: 22 },
  { program: 'Law', requests: 98, conversion: 25 },
]

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Comprehensive insights into your platform performance</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <MetricCard title="Total Leads" value="1,234" icon={Users} />
        <MetricCard title="Booking Rate" value="40%" icon={Calendar} />
        <MetricCard title="Completion Rate" value="87.5%" icon={CheckCircle} />
        <MetricCard title="Enrollment Rate" value="30%" icon={TrendingUp} />
        <MetricCard title="Avg Duration" value="42 min" icon={Clock} />
        <MetricCard title="Cost Per Lead" value="$12.50" icon={DollarSign} />
      </div>

      {/* Funnel Visualization */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversion Funnel</h2>
        <div className="flex items-end justify-center gap-4 h-64">
          {funnelData.map((item, idx) => (
            <div key={item.stage} className="flex flex-col items-center gap-2 flex-1">
              <div className="w-full flex flex-col items-center">
                <div
                  className="w-full rounded-t-lg transition-all hover:opacity-80"
                  style={{
                    height: `${(item.value / funnelData[0].value) * 200}px`,
                    backgroundColor: item.color,
                  }}
                />
                <div className="mt-2 text-center">
                  <p className="text-sm font-medium text-gray-900">{item.stage}</p>
                  <p className="text-lg font-bold text-gray-900">{item.value}</p>
                  {idx > 0 && (
                    <p className="text-xs text-gray-500">
                      {((item.value / funnelData[idx - 1].value) * 100).toFixed(1)}% conversion
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Sources */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Lead Sources</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leadSourcesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {leadSourcesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Hours */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Peak Activity Hours</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={peakHoursData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="activity" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Programs Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Top Requested Programs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Program
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requests
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Conversion Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topPrograms.map((program, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{program.program}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{program.requests}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{program.conversion}%</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${program.conversion}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string
  icon: React.ElementType
}

function MetricCard({ title, value, icon: Icon }: MetricCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
    </div>
  )
}

