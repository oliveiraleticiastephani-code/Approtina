'use client';

import { useState } from 'react';
import { TaskList } from '@/components/tasks/TaskList';
import { AddTaskForm } from '@/components/tasks/AddTaskForm';

// Mock data structure
const initialTasks = {
  Manhã: [
    { id: 1, title: 'Meditar por 5 minutos', isCompleted: true },
    { id: 2, title: 'Tomar café da manhã com calma', isCompleted: true },
    { id: 3, title: 'Revisar metas do dia', isCompleted: false },
  ],
  Tarde: [
    { id: 4, title: 'Almoçar longe da tela', isCompleted: false },
    { id: 5, title: 'Fazer uma caminhada de 15 minutos', isCompleted: false },
  ],
  Noite: [
    { id: 6, title: 'Ler 10 páginas de um livro', isCompleted: false },
    { id: 7, title: 'Planejar o dia seguinte', isCompleted: false },
    { id: 8, title: 'Desconectar de telas 1h antes de dormir', isCompleted: false },
  ],
};

type Period = keyof typeof initialTasks;

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTab, setActiveTab] = useState<Period>('Manhã');

  const handleAddTask = (taskTitle: string) => {
    const newTask = {
      id: Date.now(),
      title: taskTitle,
      isCompleted: false,
    };
    setTasks((prevTasks) => ({
      ...prevTasks,
      [activeTab]: [...prevTasks[activeTab], newTask],
    }));
  };

  const handleToggleTask = (taskId: number) => {
    setTasks((prevTasks) => ({
      ...prevTasks,
      [activeTab]: prevTasks[activeTab].map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      ),
    }));
  };

  const periods: Period[] = ['Manhã', 'Tarde', 'Noite'];

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Minhas Tarefas</h1>
      <div className="flex border-b border-gray-200 mb-6">
        {periods.map((period) => (
          <button
            key={period}
            onClick={() => setActiveTab(period)}
            className={`px-4 py-2 text-base font-medium transition-colors focus:outline-none ${
              activeTab === period
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      <div>
        <AddTaskForm onAddTask={handleAddTask} />
        <TaskList tasks={tasks[activeTab]} onToggleTask={handleToggleTask} />
      </div>
    </div>
  );
}
