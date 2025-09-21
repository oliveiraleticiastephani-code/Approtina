'use client';

import Link from 'next/link';
import { Home, CheckSquare, Timer, BarChart2, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/inicio', label: 'Início', icon: Home },
  { href: '/tarefas', label: 'Tarefas', icon: CheckSquare },
  { href: '/foco', label: 'Foco', icon: Timer },
  { href: '/relatorios', label: 'Relatórios', icon: BarChart2 },
  { href: '/configuracoes', label: 'Configurações', icon: Settings },
];

export function BottomNavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex justify-around h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              href={item.href}
              key={item.label}
              className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-sm font-medium transition-colors duration-200 ${
                isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-500'
              }`}
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
