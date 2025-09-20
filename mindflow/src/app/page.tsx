import { WelcomeHeader } from '@/components/home/WelcomeHeader';
import { MotivationalPhrase } from '@/components/home/MotivationalPhrase';
import { TodayTasks } from '@/components/home/TodayTasks';
import { ModeCard } from '@/components/home/ModeCard';
import { Timer, Wind } from 'lucide-react';
import { EducationalTip } from '@/components/common/EducationalTip';
import { getRandomTip } from '@/lib/educational-content';

const mockTasks = [
  { id: 1, title: 'Revisar agenda do dia', isCompleted: true },
  { id: 2, title: 'Responder e-mails importantes', isCompleted: false },
  { id: 3, title: 'Preparar apresentação para a reunião', isCompleted: false },
  { id: 4, title: 'Fazer uma pausa de 10 minutos', isCompleted: true },
  { id: 5, 'title': 'Planejar o dia de amanhã', isCompleted: false },
];

const mockPhrase = {
  phrase: "A disciplina é a ponte entre metas e realizações.",
  author: "Jim Rohn"
};

export default function HomePage() {
  const tip = getRandomTip();

  return (
    <div className="animate-fade-in space-y-8">
      <WelcomeHeader />

      <EducationalTip title={tip.title} content={tip.content} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ModeCard
            href="/focus"
            title="Modo Foco"
            description="Inicie uma sessão de trabalho focado com o timer Pomodoro."
            icon={Timer}
            className="bg-blue-50 text-blue-800 border border-blue-200"
        />
        <ModeCard
            href="/desacelera"
            title="Modo Desacelera"
            description="Faça uma pausa e recarregue suas energias com atividades relaxantes."
            icon={Wind}
            className="bg-green-50 text-green-800 border border-green-200"
        />
      </div>

      <TodayTasks tasks={mockTasks} />

      <MotivationalPhrase phrase={mockPhrase.phrase} author={mockPhrase.author} />
    </div>
  );
}
