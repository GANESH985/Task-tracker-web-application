# Task Tracker with Smart Insights

A full-stack web application for managing tasks with intelligent workload insights. Built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Task Management**: Create, update, and delete tasks with title, description, priority, due date, and status
- **Filtering & Sorting**: Filter tasks by status or priority, sort by due date, created date, or priority
- **Smart Insights**: AI-like analytical summary of your workload, including:
  - Total task counts by status
  - Priority distribution with visual charts
  - Overdue task alerts
  - Upcoming deadline warnings
  - Intelligent workload summary generation
- **Real-time Updates**: Automatic refresh of insights and task lists
- **Responsive Design**: Mobile-friendly interface with modern UI components

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Build Tool**: Vite
- **Type Safety**: Full TypeScript support

## Prerequisites

- Node.js (LTS version 18.x or higher)
- npm or yarn package manager
- Supabase account (database is pre-configured)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

The project includes a pre-configured `.env` file with Supabase credentials. Ensure the following variables are set:

```
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

### 4. Database Setup

The database schema is already applied via Supabase migrations. The `tasks` table includes:

- `id` (uuid, primary key)
- `title` (text, required)
- `description` (text)
- `priority` (Low, Medium, High)
- `due_date` (date)
- `status` (Open, In Progress, Done)
- `created_at` (timestamp)
- `updated_at` (timestamp)

Row Level Security (RLS) is enabled with public access policies for demonstration purposes.

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:5173` (default Vite port).

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
task-tracker/
├── src/
│   ├── components/
│   │   ├── TaskForm.tsx          # Task creation form
│   │   ├── TaskList.tsx          # Task list with filtering
│   │   └── InsightsPanel.tsx     # Smart insights dashboard
│   ├── services/
│   │   ├── taskService.ts        # Task CRUD operations
│   │   └── insightService.ts     # Analytics and insights logic
│   ├── lib/
│   │   └── supabase.ts           # Supabase client configuration
│   ├── App.tsx                   # Main application component
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles
├── supabase/
│   └── migrations/               # Database migration files
├── .env                          # Environment variables
├── package.json                  # Project dependencies
├── tailwind.config.js            # Tailwind configuration
├── vite.config.ts                # Vite configuration
└── tsconfig.json                 # TypeScript configuration
```

## Usage Guide

### Creating a Task

1. Click the "Add New Task" button
2. Fill in the task details:
   - Title (required)
   - Description (optional)
   - Priority (Low, Medium, High)
   - Status (Open, In Progress, Done)
   - Due Date (required)
3. Click "Create Task"

### Managing Tasks

- **Filter**: Use dropdown menus to filter by status or priority
- **Sort**: Choose sort criteria (due date, created date, priority) and order
- **Update Status**: Change task status directly from the task card
- **Update Priority**: Change task priority directly from the task card
- **Delete**: Click the trash icon to remove a task (with confirmation)

### Understanding Insights

The Smart Insights panel provides:

- **Summary**: Natural language description of your workload
- **Status Breakdown**: Count of tasks by status (Open, In Progress, Done)
- **Priority Distribution**: Visual bar charts showing priority breakdown
- **Deadline Alerts**: Warnings for overdue and upcoming tasks

## API Architecture

The application uses Supabase as a backend-as-a-service:

### Task Operations

- **Create Task**: `supabase.from('tasks').insert()`
- **Read Tasks**: `supabase.from('tasks').select()` with filters
- **Update Task**: `supabase.from('tasks').update()`
- **Delete Task**: `supabase.from('tasks').delete()`

### Insights Generation

The insight service:
1. Fetches all tasks from the database
2. Performs client-side aggregation and analysis
3. Generates a rule-based summary string
4. Returns structured data with natural language insights

## Code Quality

- **Type Safety**: Full TypeScript coverage with strict mode
- **Linting**: ESLint configured with React and TypeScript rules
- **Code Organization**: Separation of concerns (components, services, types)
- **Error Handling**: Comprehensive error handling with user feedback

## Testing

Run type checking:

```bash
npm run typecheck
```

Run linting:

```bash
npm run lint
```

## Performance Considerations

- Optimized re-rendering with React hooks
- Efficient database queries with proper indexing
- Lazy loading and code splitting via Vite
- Minimal bundle size with tree shaking

## Security

- Row Level Security (RLS) enabled on database
- Environment variables for sensitive configuration
- Input validation on form submissions
- Parameterized queries to prevent SQL injection

## Future Enhancements

Potential improvements include:

- JWT-based authentication for multi-user support
- Pagination for large task lists
- Task timeline visualization with charts
- Email notifications for upcoming deadlines
- Drag-and-drop task reordering
- Task categories and tags
- Collaborative task sharing
- Mobile native applications

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational and assessment purposes.

## Support

For questions or issues, please contact the development team or create an issue in the repository.
