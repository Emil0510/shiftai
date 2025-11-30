# ShiftAI Admin Dashboard

A comprehensive admin dashboard for an AI-powered education consultation platform.

## Features

- **Dashboard**: Overview with metrics, charts, and activity feed
- **Students Management**: Full CRUD with search, filters, and pagination
- **Student Details**: Detailed view with consultation history and timeline
- **Consultations Calendar**: Monthly calendar view with scheduling
- **Conversations**: AI conversation history with transcript view
- **Analytics**: Comprehensive analytics with funnel visualization and charts
- **AI Agents**: Real-time monitoring of AI agent status and performance
- **Settings**: Company profile, AI configuration, integrations, and user management

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Recharts (for charts)
- Lucide React (for icons)
- date-fns (for date formatting)
- React Router (for navigation)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Layout.tsx       # Main layout wrapper
│   ├── Sidebar.tsx      # Navigation sidebar
│   └── Header.tsx       # Top header bar
├── pages/
│   ├── Dashboard.tsx    # Overview dashboard
│   ├── Students.tsx     # Students table
│   ├── StudentDetail.tsx # Student detail view
│   ├── Consultations.tsx # Calendar view
│   ├── Conversations.tsx # Conversation history
│   ├── Analytics.tsx    # Analytics dashboard
│   ├── AIAgents.tsx     # AI agent monitoring
│   └── Settings.tsx     # Settings page
├── App.tsx              # Main app component with routing
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Features Overview

### Dashboard
- Real-time metrics (conversations, consultations, conversion rate, students)
- Line chart showing conversations over time
- Bar chart for popular countries
- Recent activity feed

### Students
- Searchable and filterable table
- Status badges with color coding
- Pagination
- Export to CSV functionality
- Detailed student view with consultation history

### Consultations
- Monthly calendar view
- Color-coded consultation status
- Today's schedule sidebar
- Filter by status and consultant

### Conversations
- List of all AI conversations
- Expandable transcript view with chat bubble UI
- Filter by platform, date, and outcome
- Search functionality

### Analytics
- Conversion funnel visualization
- Lead sources pie chart
- Peak activity hours bar chart
- Top requested programs table

### AI Agents
- Status monitoring for all 3 agents
- Performance metrics
- Activity graphs
- Error logs

### Settings
- Company profile management
- AI system prompt configuration
- Integration management
- Notification preferences
- User management

## Styling

The dashboard uses Tailwind CSS with a custom color scheme:
- Primary: `#2563eb` (blue)
- Success: `#10b981` (green)
- Professional, clean design with subtle shadows and hover effects

## License

MIT

