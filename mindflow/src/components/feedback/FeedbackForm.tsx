'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { createClient } from '@/lib/supabaseClient';
import { Bug, Lightbulb, Heart, HelpCircle } from 'lucide-react';

const feedbackTypes = [
  { id: 'Bug', label: 'Reportar Erro', icon: Bug },
  { id: 'Sugestão', label: 'Sugerir Melhoria', icon: Lightbulb },
  { id: 'Elogio', label: 'Elogio', icon: Heart },
  { id: 'Dúvida', label: 'Dúvida', icon: HelpCircle },
];

type FeedbackType = 'Bug' | 'Sugestão' | 'Elogio' | 'Dúvida';

export function FeedbackForm() {
  const [selectedType, setSelectedType] = useState<FeedbackType | null>(null);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType || !content.trim()) {
      alert('Por favor, selecione um tipo de feedback e escreva sua mensagem.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);
    const supabase = createClient();

    // Em uma aplicação real, o user_id viria da sessão do usuário.
    // const { data: { user } } = await supabase.auth.getUser();
    // const userId = user?.id;

    const { error } = await supabase.from('feedback').insert([
      {
        // user_id: userId, // Adicionar quando a autenticação estiver implementada
        type: selectedType,
        content: content.trim(),
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error('Erro ao enviar feedback:', error);
      setSubmissionStatus('error');
    } else {
      setSubmissionStatus('success');
      setContent('');
      setSelectedType(null);
    }
  };

  if (submissionStatus === 'success') {
    return (
      <div className="text-center bg-green-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold text-green-800">Feedback enviado!</h2>
        <p className="text-green-700 mt-2">Obrigado por nos ajudar a melhorar o Mindflow.</p>
        <Button onClick={() => setSubmissionStatus(null)} className="mt-6">Enviar outro feedback</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">1. Escolha o tipo de feedback</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {feedbackTypes.map((type) => {
            const isSelected = selectedType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedType(type.id as FeedbackType)}
                className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-blue-400'
                }`}
              >
                <type.icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className={`font-semibold text-sm text-center ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>{type.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-2">2. Descreva sua mensagem</h3>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Escreva sua mensagem aqui..."
          rows={6}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      {submissionStatus === 'error' && (
        <p className="text-red-600 text-sm">Ocorreu um erro ao enviar seu feedback. Por favor, tente novamente.</p>
      )}

      <Button type="submit" disabled={isSubmitting || !selectedType || !content.trim()} className="w-full">
        {isSubmitting ? 'Enviando...' : 'Enviar Feedback'}
      </Button>
    </form>
  );
}
