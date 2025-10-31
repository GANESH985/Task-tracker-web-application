import { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import InsightsPanel from './components/InsightsPanel';
import { ListTodo } from 'lucide-react';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTaskCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <ListTodo size={36} className="text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Task Tracker</h1>
          </div>
          <p className="text-gray-600">Manage your tasks with smart insights</p>
        </header>

        <div className="space-y-6">
          <InsightsPanel refreshTrigger={refreshTrigger} />

          <TaskForm onTaskCreated={handleTaskCreated} />

          <TaskList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  );
}

export default App;
