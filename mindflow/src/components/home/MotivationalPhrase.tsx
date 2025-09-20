interface MotivationalPhraseProps {
  phrase: string;
  author?: string;
}

export function MotivationalPhrase({ phrase, author }: MotivationalPhraseProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8 border-l-4 border-blue-500">
      <blockquote className="text-lg italic text-gray-700">
        "{phrase}"
      </blockquote>
      {author && <p className="text-right text-sm font-medium text-gray-600 mt-3">- {author}</p>}
    </div>
  );
}
