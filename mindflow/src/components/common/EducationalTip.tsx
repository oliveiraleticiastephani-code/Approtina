import { Lightbulb } from 'lucide-react';

interface EducationalTipProps {
  title: string;
  content: string;
}

export function EducationalTip({ title, content }: EducationalTipProps) {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
      <div className="flex items-start">
        <Lightbulb className="h-6 w-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
        <div>
          <h4 className="font-bold text-yellow-800">{title}</h4>
          <p className="text-sm text-yellow-700 mt-1">{content}</p>
        </div>
      </div>
    </div>
  );
}
