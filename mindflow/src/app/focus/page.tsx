import { PomodoroTimer } from '@/components/focus/PomodoroTimer';

export default function FocusPage() {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Modo Foco</h1>
        <p className="text-gray-500 mt-2 max-w-md mx-auto">Use o timer Pomodoro para dividir seu trabalho em blocos de tempo e manter a concentração.</p>
      </div>
      <div className="flex justify-center">
        <PomodoroTimer />
      </div>
    </div>
  );
}
