import { CheckSquare, Square } from 'lucide-react';
import Link from 'next/link';

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface TodayTasksProps {
  tasks: Task[];
}

export function TodayTasks({ tasks }: TodayTasksProps) {
  const incompleteTasks = tasks.filter(task => !task.isCompleted);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Tarefas de Hoje</h2>
        <Link href="/tasks" className="text-sm font-medium text-blue-600 hover:underline">
          Ver todas
        </Link>
      </div>
      <ul className="space-y-3">
        {tasks.slice(0, 5).map((task) => (
          <li key={task.id} className="flex items-center">
            {task.isCompleted ? (
              <CheckSquare className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
            ) : (
              <Square className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
            )}
            <span className={`${task.isCompleted ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {task.title}
            </span>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && (
        <p className="text-gray-500 mt-4 text-center">Você não tem tarefas para hoje. Aproveite para relaxar!</p>
      )}
      {tasks.length > 5 && (
         <p className="text-gray-500 mt-4 text-center text-sm">E mais {tasks.length - 5}...</p>
      )}
    </div>
  );
}
