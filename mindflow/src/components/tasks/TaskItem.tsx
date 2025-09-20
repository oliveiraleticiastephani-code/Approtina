import { Square, CheckSquare, Trash2 } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  // onDelete: (id: number) => void; // A ser implementado
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <li className="flex items-center bg-white p-4 rounded-lg shadow-sm transition-all hover:shadow-md animate-fade-in">
      <button onClick={() => onToggle(task.id)} className="flex-shrink-0" aria-label={`Marcar como ${task.isCompleted ? 'não concluída' : 'concluída'}`}>
        {task.isCompleted ? (
          <CheckSquare className="w-6 h-6 text-green-500" />
        ) : (
          <Square className="w-6 h-6 text-gray-400" />
        )}
      </button>
      <span className={`ml-4 flex-grow ${task.isCompleted ? 'line-through text-gray-500' : 'text-gray-800'}`}>
        {task.title}
      </span>
      {/*
      <button
        // onClick={() => onDelete(task.id)}
        className="text-gray-400 hover:text-red-500 ml-4"
        aria-label="Excluir tarefa"
      >
        <Trash2 className="w-5 h-5" />
      </button>
      */}
    </li>
  );
}
