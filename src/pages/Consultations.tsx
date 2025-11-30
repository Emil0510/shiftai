import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'

interface Consultation {
  id: number
  studentName: string
  date: Date
  time: string
  duration: number
  status: 'Scheduled' | 'Completed' | 'Cancelled'
  consultant: string
}

const consultations: Consultation[] = [
  { id: 1, studentName: 'Ahmed Yilmaz', date: new Date(2024, 0, 15), time: '10:00', duration: 45, status: 'Completed', consultant: 'AI Agent' },
  { id: 2, studentName: 'Maria Schmidt', date: new Date(2024, 0, 15), time: '14:00', duration: 45, status: 'Completed', consultant: 'AI Agent' },
  { id: 3, studentName: 'John Smith', date: new Date(2024, 0, 20), time: '11:00', duration: 45, status: 'Completed', consultant: 'AI Agent' },
  { id: 4, studentName: 'Emma Wilson', date: new Date(2024, 1, 5), time: '09:00', duration: 45, status: 'Scheduled', consultant: 'AI Agent' },
  { id: 5, studentName: 'Ali Demir', date: new Date(2024, 1, 5), time: '15:00', duration: 45, status: 'Scheduled', consultant: 'AI Agent' },
  { id: 6, studentName: 'Sophie Brown', date: new Date(2024, 1, 8), time: '13:00', duration: 45, status: 'Scheduled', consultant: 'AI Agent' },
  { id: 7, studentName: 'Mehmet Kaya', date: new Date(2024, 0, 10), time: '16:00', duration: 30, status: 'Cancelled', consultant: 'AI Agent' },
]

const todaySchedule = consultations.filter(
  (c) => isSameDay(c.date, new Date()) && c.status === 'Scheduled'
)

export default function Consultations() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [consultantFilter, setConsultantFilter] = useState<string>('all')

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getConsultationsForDate = (date: Date) => {
    return consultations.filter((c) => isSameDay(c.date, date))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-blue-500'
      case 'Completed':
        return 'bg-green-500'
      case 'Cancelled':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const filteredConsultations = consultations.filter((c) => {
    if (statusFilter !== 'all' && c.status !== statusFilter) return false
    if (consultantFilter !== 'all' && c.consultant !== consultantFilter) return false
    return true
  })

  const selectedDateConsultations = selectedDate
    ? getConsultationsForDate(selectedDate)
    : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Consultations</h1>
        <p className="text-gray-600 mt-1">Manage and view all scheduled consultations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentMonth(new Date())}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Today
              </button>
              <button
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Statuses</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <select
              value={consultantFilter}
              onChange={(e) => setConsultantFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Consultants</option>
              <option value="AI Agent">AI Agent</option>
            </select>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((day, idx) => {
              const dayConsultations = getConsultationsForDate(day)
              const isToday = isSameDay(day, new Date())
              const isSelected = selectedDate && isSameDay(day, selectedDate)
              const isCurrentMonth = isSameMonth(day, currentMonth)

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDate(day)}
                  className={`p-2 min-h-[80px] border rounded-lg text-left transition-colors ${
                    isSelected
                      ? 'bg-primary text-white border-primary'
                      : isToday
                      ? 'bg-blue-50 border-blue-200'
                      : 'border-gray-200 hover:bg-gray-50'
                  } ${!isCurrentMonth ? 'opacity-50' : ''}`}
                >
                  <div className="text-sm font-medium mb-1">{format(day, 'd')}</div>
                  <div className="flex flex-wrap gap-1">
                    {dayConsultations.map((c) => (
                      <div
                        key={c.id}
                        className={`w-2 h-2 rounded-full ${getStatusColor(c.status)}`}
                        title={`${c.studentName} - ${c.status}`}
                      />
                    ))}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Selected Date Details */}
          {selectedDate && selectedDateConsultations.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Consultations on {format(selectedDate, 'MMMM dd, yyyy')}
              </h3>
              <div className="space-y-3">
                {selectedDateConsultations.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{c.studentName}</p>
                        <p className="text-sm text-gray-600">
                          {c.time} • {c.duration} minutes
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          c.status === 'Scheduled'
                            ? 'bg-blue-100 text-blue-800'
                            : c.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {c.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Today's Schedule Sidebar */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <CalendarIcon className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-gray-900">Today's Schedule</h3>
          </div>
          {todaySchedule.length > 0 ? (
            <div className="space-y-3">
              {todaySchedule.map((c) => (
                <div key={c.id} className="p-3 border border-gray-200 rounded-lg">
                  <p className="font-medium text-sm text-gray-900">{c.studentName}</p>
                  <p className="text-xs text-gray-600 mt-1">{c.time}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No consultations scheduled for today</p>
          )}
        </div>
      </div>
    </div>
  )
}

