import { FeedbackForm } from '@/components/feedback/FeedbackForm';

export default function FeedbackPage() {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Enviar Feedback</h1>
        <p className="text-gray-500 mt-2 max-w-md mx-auto">
          Encontrou um problema, tem uma sugestão ou quer compartilhar sua experiência? Nós queremos ouvir você!
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <FeedbackForm />
      </div>
    </div>
  );
}
