import { SuggestionCard } from '@/components/desacelera/SuggestionCard';
import { Wind, Music, BookOpen, Film } from 'lucide-react';

const suggestions = {
  meditacao: [
    {
      title: 'Meditação Guiada para Relaxamento',
      description: 'Uma sessão de 10 minutos para acalmar a mente e o corpo.',
      imageUrl: 'https://images.unsplash.com/photo-1506126613408-4e652a84f246?w=400&q=80',
      linkUrl: 'https://www.youtube.com/watch?v=inpok4MKVLM', // Example link
      category: 'Meditação',
    },
    {
      title: 'Respiração Consciente (5 min)',
      description: 'Um exercício simples para focar no presente e reduzir a ansiedade.',
      imageUrl: 'https://images.unsplash.com/photo-1597073873494-091543a4e6c9?w=400&q=80',
      linkUrl: 'https://www.youtube.com/watch?v=SEfsRdyyctI', // Example link
      category: 'Respiração',
    },
  ],
  musicas: [
    {
      title: 'Playlist Lo-fi para Relaxar',
      description: 'Batidas suaves para ajudar você a se concentrar ou simplesmente relaxar.',
      imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80',
      linkUrl: 'https://www.youtube.com/watch?v=5qap5aO4i9A', // Example link
      category: 'Música',
    },
  ],
  leituras: [
    {
      title: 'A Coragem de Ser Imperfeito',
      description: 'Um livro sobre vulnerabilidade, coragem, valor e vergonha.',
      imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
      linkUrl: 'https://www.goodreads.com/book/show/17958434-a-coragem-de-ser-imperfeito',
      category: 'Leitura',
    },
  ],
  filmes: [
    {
      title: 'Divertida Mente',
      description: 'Uma animação que explora as emoções de uma forma leve e profunda.',
      imageUrl: 'https://images.unsplash.com/photo-1598327105666-6d8253939169?w=400&q=80',
      linkUrl: 'https://www.themoviedb.org/movie/150540-inside-out',
      category: 'Filme',
    },
  ],
};

const sections = [
    { id: 'meditacao', title: 'Meditação e Respiração', icon: Wind, data: suggestions.meditacao },
    { id: 'musicas', title: 'Músicas e Sons', icon: Music, data: suggestions.musicas },
    { id: 'leituras', title: 'Leituras Inspiradoras', icon: BookOpen, data: suggestions.leituras },
    { id: 'filmes', title: 'Filmes e Séries', icon: Film, data: suggestions.filmes },
]

export default function DesaceleraPage() {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">Modo Desacelera</h1>
        <p className="text-gray-500 mt-2 max-w-md mx-auto">É hora de fazer uma pausa. Encontre aqui sugestões para relaxar e recarregar as energias.</p>
      </div>

      <div className="space-y-12">
        {sections.map(section => (
            <section key={section.id}>
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                    <section.icon className="w-6 h-6 mr-3 text-blue-600" />
                    {section.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {section.data.map(item => (
                        <SuggestionCard key={item.title} {...item} />
                    ))}
                </div>
            </section>
        ))}
      </div>
    </div>
  );
}
