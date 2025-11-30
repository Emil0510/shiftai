import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Mail, Phone, Globe, GraduationCap, DollarSign, MessageSquare, Clock, Edit } from 'lucide-react'
import { format } from 'date-fns'
import { useState } from 'react'

const consultations = [
  {
    id: 1,
    date: new Date('2024-01-15'),
    duration: 45,
    summary: 'Discussed Bachelor programs in Engineering. Student interested in Germany and Turkey. Budget: €15,000/year.',
    status: 'Completed',
  },
  {
    id: 2,
    date: new Date('2024-01-20'),
    duration: 45,
    summary: 'Follow-up consultation. Discussed application requirements and deadlines.',
    status: 'Completed',
  },
  {
    id: 3,
    date: new Date('2024-02-05'),
    duration: 30,
    summary: 'Scheduled consultation for program selection.',
    status: 'Scheduled',
  },
]

const interactions = [
  { id: 1, type: 'conversation', platform: 'Instagram', date: new Date('2024-01-10'), message: 'Initial inquiry about study programs' },
  { id: 2, type: 'consultation', date: new Date('2024-01-15'), message: 'First consultation completed' },
  { id: 3, type: 'note', date: new Date('2024-01-16'), message: 'Admin note: Very interested in Engineering programs' },
  { id: 4, type: 'consultation', date: new Date('2024-01-20'), message: 'Follow-up consultation' },
  { id: 5, type: 'status', date: new Date('2024-01-21'), message: 'Status changed to Scheduled' },
  { id: 6, type: 'consultation', date: new Date('2024-02-05'), message: 'Upcoming consultation scheduled' },
]

export default function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [notes, setNotes] = useState('Very interested in Engineering programs. Budget is flexible. Prefers Germany.')
  const [status, setStatus] = useState('Scheduled')

  const student = {
    id: id,
    name: 'Ahmed Yilmaz',
    email: 'ahmed.yilmaz@example.com',
    phone: '+90 555 123 4567',
    country: 'Turkey',
    educationLevel: 'High School Graduate',
    interests: ['Engineering', 'Computer Science', 'Business'],
    budget: '€15,000 - €20,000/year',
    englishLevel: 'B2 - Upper Intermediate',
    photo: null,
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/students')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Students
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Student Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-white">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{student.name}</h2>
              <span className="text-sm text-gray-500 mt-1">Student ID: {student.id}</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-sm font-medium text-gray-900">{student.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-sm font-medium text-gray-900">{student.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Country</p>
                  <p className="text-sm font-medium text-gray-900">{student.country}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Education Level</p>
                  <p className="text-sm font-medium text-gray-900">{student.educationLevel}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Budget</p>
                  <p className="text-sm font-medium text-gray-900">{student.budget}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Interests</p>
                <div className="flex flex-wrap gap-2">
                  {student.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">English Level</p>
                <p className="text-sm font-medium text-gray-900">{student.englishLevel}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="New Lead">New Lead</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Complete">Complete</option>
                <option value="Enrolled">Enrolled</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

            <button
              onClick={() => alert('Schedule consultation form would open here')}
              className="w-full mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Schedule Consultation
            </button>
          </div>
        </div>

        {/* Right Panel - Consultation History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Consultation History</h3>
            <div className="space-y-4">
              {consultations.map((consultation) => (
                <div
                  key={consultation.id}
                  className="border-l-4 border-primary pl-4 py-2"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">
                        {format(consultation.date, 'MMM dd, yyyy')}
                      </span>
                      <span className="text-sm text-gray-500">
                        • {consultation.duration} minutes
                      </span>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      {consultation.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{consultation.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
            <div className="space-y-4">
              {interactions.map((interaction, idx) => (
                <div key={interaction.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      {interaction.type === 'conversation' && <MessageSquare className="w-4 h-4 text-white" />}
                      {interaction.type === 'consultation' && <Calendar className="w-4 h-4 text-white" />}
                      {interaction.type === 'note' && <Edit className="w-4 h-4 text-white" />}
                      {interaction.type === 'status' && <Clock className="w-4 h-4 text-white" />}
                    </div>
                    {idx < interactions.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {interaction.type === 'conversation' && `Conversation on ${interaction.platform}`}
                        {interaction.type === 'consultation' && 'Consultation'}
                        {interaction.type === 'note' && 'Admin Note'}
                        {interaction.type === 'status' && 'Status Update'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {format(interaction.date, 'MMM dd, yyyy')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{interaction.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Add notes about this student..."
            />
            <button
              onClick={() => alert('Notes saved!')}
              className="mt-3 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Save Notes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

