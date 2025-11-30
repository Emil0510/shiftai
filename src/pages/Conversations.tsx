import { useState } from 'react'
import { Search, MessageSquare, Instagram, Facebook, ChevronDown, ChevronUp } from 'lucide-react'
import { format } from 'date-fns'

interface Conversation {
  id: number
  studentName: string
  platform: 'Instagram' | 'Facebook'
  date: Date
  messageCount: number
  outcome: 'Scheduled' | 'Inquiry' | 'No Response' | 'Not Interested'
  messages: Array<{
    sender: 'student' | 'ai'
    text: string
    timestamp: Date
  }>
}

const conversations: Conversation[] = [
  {
    id: 1,
    studentName: 'Ahmed Yilmaz',
    platform: 'Instagram',
    date: new Date('2024-01-10T10:30:00'),
    messageCount: 12,
    outcome: 'Scheduled',
    messages: [
      { sender: 'student', text: 'Hello, I am interested in studying abroad. Can you help me?', timestamp: new Date('2024-01-10T10:30:00') },
      { sender: 'ai', text: 'Hello! I would be happy to help you explore study abroad options. What country are you interested in?', timestamp: new Date('2024-01-10T10:30:15') },
      { sender: 'student', text: 'I am interested in Germany and Turkey. I want to study Engineering.', timestamp: new Date('2024-01-10T10:31:00') },
      { sender: 'ai', text: 'Great choice! We have excellent Engineering programs in both countries. What is your budget range?', timestamp: new Date('2024-01-10T10:31:20') },
      { sender: 'student', text: 'Around €15,000 per year would be ideal.', timestamp: new Date('2024-01-10T10:32:00') },
      { sender: 'ai', text: 'Perfect! I can help you find programs within that budget. Would you like to schedule a free 45-minute consultation to discuss your options in detail?', timestamp: new Date('2024-01-10T10:32:30') },
      { sender: 'student', text: 'Yes, that would be great!', timestamp: new Date('2024-01-10T10:33:00') },
      { sender: 'ai', text: 'Excellent! I have scheduled your consultation for January 15th at 10:00 AM. You will receive a confirmation shortly.', timestamp: new Date('2024-01-10T10:33:30') },
    ],
  },
  {
    id: 2,
    studentName: 'Maria Schmidt',
    platform: 'Facebook',
    date: new Date('2024-01-12T14:20:00'),
    messageCount: 8,
    outcome: 'Inquiry',
    messages: [
      { sender: 'student', text: 'Hi, I saw your ad about study programs in Europe.', timestamp: new Date('2024-01-12T14:20:00') },
      { sender: 'ai', text: 'Hello! Yes, we help students find the perfect study programs in Europe. What are you interested in?', timestamp: new Date('2024-01-12T14:20:15') },
      { sender: 'student', text: 'I want to study Business Administration. What countries do you recommend?', timestamp: new Date('2024-01-12T14:21:00') },
      { sender: 'ai', text: 'For Business Administration, I recommend Germany, Netherlands, and UK. Each has excellent programs. Would you like more details?', timestamp: new Date('2024-01-12T14:21:30') },
      { sender: 'student', text: 'Yes, please send me more information.', timestamp: new Date('2024-01-12T14:22:00') },
      { sender: 'ai', text: 'I will send you detailed information via email. Can you provide your email address?', timestamp: new Date('2024-01-12T14:22:20') },
      { sender: 'student', text: 'maria.schmidt@example.com', timestamp: new Date('2024-01-12T14:23:00') },
      { sender: 'ai', text: 'Thank you! I have sent the information to your email. Feel free to reach out if you have any questions.', timestamp: new Date('2024-01-12T14:23:30') },
    ],
  },
  {
    id: 3,
    studentName: 'John Smith',
    platform: 'Instagram',
    date: new Date('2024-01-14T09:15:00'),
    messageCount: 4,
    outcome: 'No Response',
    messages: [
      { sender: 'student', text: 'Hello', timestamp: new Date('2024-01-14T09:15:00') },
      { sender: 'ai', text: 'Hello! How can I help you today?', timestamp: new Date('2024-01-14T09:15:10') },
      { sender: 'student', text: 'I am looking for study options', timestamp: new Date('2024-01-14T09:16:00') },
      { sender: 'ai', text: 'I would be happy to help! What field of study are you interested in?', timestamp: new Date('2024-01-14T09:16:15') },
    ],
  },
]

export default function Conversations() {
  const [searchTerm, setSearchTerm] = useState('')
  const [platformFilter, setPlatformFilter] = useState<string>('all')
  const [outcomeFilter, setOutcomeFilter] = useState<string>('all')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const filteredConversations = conversations.filter((c) => {
    if (searchTerm && !c.studentName.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    if (platformFilter !== 'all' && c.platform !== platformFilter) return false
    if (outcomeFilter !== 'all' && c.outcome !== outcomeFilter) return false
    return true
  })

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case 'Scheduled':
        return 'bg-green-100 text-green-800'
      case 'Inquiry':
        return 'bg-blue-100 text-blue-800'
      case 'No Response':
        return 'bg-yellow-100 text-yellow-800'
      case 'Not Interested':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Conversations</h1>
        <p className="text-gray-600 mt-1">View all AI agent conversations with students</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by student name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-full"
            />
          </div>
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Platforms</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
          </select>
          <select
            value={outcomeFilter}
            onChange={(e) => setOutcomeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Outcomes</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Inquiry">Inquiry</option>
            <option value="No Response">No Response</option>
            <option value="Not Interested">Not Interested</option>
          </select>
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="space-y-4">
        {filteredConversations.map((conversation) => (
          <div
            key={conversation.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
          >
            <div
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setExpandedId(expandedId === conversation.id ? null : conversation.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {conversation.platform === 'Instagram' ? (
                    <Instagram className="w-5 h-5 text-pink-600" />
                  ) : (
                    <Facebook className="w-5 h-5 text-blue-600" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{conversation.studentName}</p>
                    <p className="text-sm text-gray-500">
                      {format(conversation.date, 'MMM dd, yyyy • HH:mm')} • {conversation.messageCount} messages
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${getOutcomeColor(conversation.outcome)}`}
                  >
                    {conversation.outcome}
                  </span>
                  {expandedId === conversation.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
            </div>

            {expandedId === conversation.id && (
              <div className="border-t border-gray-200 p-4 bg-gray-50 max-h-96 overflow-y-auto">
                <div className="space-y-4">
                  {conversation.messages.map((message, idx) => (
                    <div
                      key={idx}
                      className={`flex ${message.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === 'student'
                            ? 'bg-primary text-white'
                            : 'bg-white border border-gray-200 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === 'student' ? 'text-blue-100' : 'text-gray-500'
                          }`}
                        >
                          {format(message.timestamp, 'HH:mm')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

