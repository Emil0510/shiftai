import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { MessageSquare, Calendar, TrendingUp, Users, Clock } from 'lucide-react'
import { format } from 'date-fns'

const conversationsData = Array.from({ length: 30 }, (_, i) => ({
  date: format(new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000), 'MMM dd'),
  conversations: Math.floor(Math.random() * 50) + 80 + i * 2,
}))

const countriesData = [
  { name: 'Turkey', value: 450 },
  { name: 'Germany', value: 320 },
  { name: 'Poland', value: 180 },
  { name: 'USA', value: 125 },
  { name: 'UK', value: 95 },
  { name: 'Canada', value: 60 },
]

const recentActivity = [
  { id: 1, student: 'Ahmed Yilmaz', action: 'Scheduled consultation', time: '2 minutes ago', type: 'calendar' },
  { id: 2, student: 'Maria Schmidt', action: 'Completed consultation', time: '15 minutes ago', type: 'check' },
  { id: 3, student: 'John Smith', action: 'New conversation started', time: '32 minutes ago', type: 'message' },
  { id: 4, student: 'Emma Wilson', action: 'Enrolled in program', time: '1 hour ago', type: 'user' },
  { id: 5, student: 'Ali Demir', action: 'Scheduled consultation', time: '2 hours ago', type: 'calendar' },
  { id: 6, student: 'Sophie Brown', action: 'New conversation started', time: '3 hours ago', type: 'message' },
  { id: 7, student: 'Mehmet Kaya', action: 'Completed consultation', time: '4 hours ago', type: 'check' },
  { id: 8, student: 'Lisa Anderson', action: 'Scheduled consultation', time: '5 hours ago', type: 'calendar' },
  { id: 9, student: 'David Lee', action: 'New conversation started', time: '6 hours ago', type: 'message' },
  { id: 10, student: 'Fatma Ozkan', action: 'Completed consultation', time: '7 hours ago', type: 'check' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Conversations"
          value="2,847"
          icon={MessageSquare}
          trend="+12%"
          trendUp={true}
        />
        <MetricCard
          title="Active Consultations"
          value="23"
          icon={Calendar}
          trend="+5"
          trendUp={true}
        />
        <MetricCard
          title="Conversion Rate"
          value="35%"
          icon={TrendingUp}
          trend="+2.5%"
          trendUp={true}
        />
        <MetricCard
          title="Total Students"
          value="1,234"
          icon={Users}
          trend="+18"
          trendUp={true}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversations Over Time */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversations Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={conversationsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="conversations" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Popular Countries */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Popular Countries</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={countriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{activity.student}</p>
                <p className="text-sm text-gray-600">{activity.action}</p>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string
  icon: React.ElementType
  trend: string
  trendUp: boolean
}

function MetricCard({ title, value, icon: Icon, trend, trendUp }: MetricCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          <p className={`text-sm mt-2 ${trendUp ? 'text-success' : 'text-red-500'}`}>
            {trend} from last month
          </p>
        </div>
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </div>
  )
}

