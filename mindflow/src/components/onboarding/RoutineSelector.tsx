'use client';

import { useState } from 'react';
import { Home, Briefcase, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const routines = [
  { id: 'Casa', label: 'Casa', icon: Home },
  { id: 'Trabalho', label: 'Trabalho', icon: Briefcase },
  { id: 'Estudo', label: 'Estudo', icon: BookOpen },
];

export function RoutineSelector() {
  const [selectedRoutines, setSelectedRoutines] = useState<string[]>([]);

  const toggleRoutine = (routineId: string) => {
    setSelectedRoutines((prev) =>
      prev.includes(routineId)
        ? prev.filter((id) => id !== routineId)
        : [...prev, routineId]
    );
  };

  const handleContinue = () => {
    console.log('Rotinas selecionadas:', selectedRoutines);
    // TODO: Salvar no Supabase e redirecionar para a página inicial
    alert(`Rotinas selecionadas: ${selectedRoutines.join(', ')}`);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-2xl font-bold mb-2 text-center">Bem-vindo ao Mindflow!</h1>
      <p className="text-gray-600 mb-8 text-center">Para começar, selecione as áreas da sua vida que você quer organizar.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8">
        {routines.map((routine) => {
          const isSelected = selectedRoutines.includes(routine.id);
          return (
            <div
              key={routine.id}
              onClick={() => toggleRoutine(routine.id)}
              className={`flex flex-col items-center justify-center p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-blue-400'
              }`}
            >
              <routine.icon className={`w-10 h-10 mb-2 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} />
              <span className={`font-semibold ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>{routine.label}</span>
            </div>
          );
        })}
      </div>

      <Button
        onClick={handleContinue}
        disabled={selectedRoutines.length === 0}
        className="w-full"
      >
        Continuar
      </Button>
    </div>
  );
}
