import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

interface ModeCardProps {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
}

export function ModeCard({ href, title, description, icon: Icon, className }: ModeCardProps) {
  return (
    <Link href={href} className={`block p-6 rounded-lg shadow-md transition-all hover:shadow-lg hover:-translate-y-1 ${className}`}>
      <div className="flex items-center mb-3">
        <Icon className="w-8 h-8 mr-4" />
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <p className="text-sm">{description}</p>
    </Link>
  );
}
