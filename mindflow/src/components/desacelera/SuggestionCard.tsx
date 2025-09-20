import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface SuggestionCardProps {
  title: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  category: string;
}

export function SuggestionCard({ title, description, imageUrl, linkUrl, category }: SuggestionCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 group">
      <Link href={linkUrl} target="_blank" rel="noopener noreferrer" className="block">
        <div className="relative h-40 w-full">
          <Image src={imageUrl} alt={title} layout="fill" objectFit="cover" className="transition-transform duration-300 group-hover:scale-105" />
          <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">{category}</div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 mb-1">{title}</h3>
          <p className="text-gray-600 text-sm mb-3 h-10">{description}</p>
          <div className="flex items-center text-blue-600 font-semibold text-sm mt-4">
            Ver agora <ArrowUpRight className="w-4 h-4 ml-1" />
          </div>
        </div>
      </Link>
    </div>
  );
}
