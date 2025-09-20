import { TaskItem } from './TaskItem';

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: number) => void;
}

export function TaskList({ tasks, onToggleTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 px-4 bg-white rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-gray-700">Tudo em ordem!</h3>
        <p className="text-gray-500 mt-2">Nenhuma tarefa por aqui. Adicione uma nova acima para começar.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
      ))}
    </ul>
  );
}
