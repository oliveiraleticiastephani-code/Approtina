'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/Button';
import { Play, Pause, RotateCcw } from 'lucide-react';

const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;

type TimerMode = 'work' | 'break';

export function PomodoroTimer() {
  const [minutes, setMinutes] = useState(WORK_MINUTES);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<TimerMode>('work');

  const resetTimer = useCallback((newMode: TimerMode = 'work') => {
    setIsActive(false);
    setMode(newMode);
    setMinutes(newMode === 'work' ? WORK_MINUTES : BREAK_MINUTES);
    setSeconds(0);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds((s) => s - 1);
        } else if (minutes > 0) {
          setMinutes((m) => m - 1);
          setSeconds(59);
        } else {
          // Timer finished
          const nextMode = mode === 'work' ? 'break' : 'work';
          alert(mode === 'work' ? "Ótimo trabalho! Hora de uma pausa." : "Pausa finalizada. De volta ao foco!");
          // TODO: Play a sound notification
          resetTimer(nextMode);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, minutes, mode, resetTimer]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const time = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const totalDuration = (mode === 'work' ? WORK_MINUTES : BREAK_MINUTES) * 60;
  const timeRemaining = minutes * 60 + seconds;
  const progressPercentage = ((totalDuration - timeRemaining) / totalDuration) * 100;

  return (
    <div className="flex flex-col items-center justify-center bg-white p-8 rounded-lg shadow-xl">
      <div className="mb-4">
        <span className={`px-4 py-1 rounded-full text-sm font-semibold ${mode === 'work' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
          {mode === 'work' ? 'Foco' : 'Descanso'}
        </span>
      </div>

      <div className="relative w-48 h-48 flex items-center justify-center mb-6">
        <svg className="absolute w-full h-full" viewBox="0 0 100 100">
          <circle className="text-gray-200" strokeWidth="7" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
          <circle
            className="text-blue-500"
            strokeWidth="7"
            strokeDasharray="283"
            strokeDashoffset={283 - (progressPercentage / 100) * 283}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
          />
        </svg>
        <span className="text-5xl font-bold text-gray-800 tabular-nums">{time}</span>
      </div>

      <div className="flex space-x-4">
        <Button onClick={toggleTimer} variant="primary" className="w-32">
          {isActive ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
          {isActive ? 'Pausar' : 'Iniciar'}
        </Button>
        <Button onClick={() => resetTimer(mode)} variant="secondary" aria-label="Resetar timer">
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
