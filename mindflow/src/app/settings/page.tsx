import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { MessageSquarePlus, Github } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="animate-fade-in space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Configurações</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Feedback</h2>
        <p className="text-gray-600 mb-4">
          Sua opinião é muito importante para nós! Ajude-nos a melhorar o Mindflow.
        </p>
        <Link href="/feedback">
          <Button variant="primary">
            <MessageSquarePlus className="w-5 h-5 mr-2" />
            Enviar Feedback
          </Button>
        </Link>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Sobre o Projeto</h2>
        <p className="text-gray-600 mb-4">
          O Mindflow é um projeto de código aberto. Você pode ver o código, sugerir melhorias ou contribuir diretamente no nosso repositório.
        </p>
        <Link href="https://github.com/seu-usuario/mindflow" target="_blank" rel="noopener noreferrer">
          <Button variant="secondary">
            <Github className="w-5 h-5 mr-2" />
            Ver no GitHub
          </Button>
        </Link>
      </div>
    </div>
  );
}
