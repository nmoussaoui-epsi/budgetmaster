
import React from 'react';
import { Home, List, Calendar, Target, PieChart } from 'lucide-react';
import { View } from '../types';

interface NavProps {
  currentView: View;
  setView: (view: View) => void;
}

const BottomNav: React.FC<NavProps> = ({ currentView, setView }) => {
  const items = [
    { id: 'home', icon: Home, label: 'Accueil' },
    { id: 'transactions', icon: List, label: 'Transac' },
    { id: 'budgets', icon: PieChart, label: 'Budgets' },
    { id: 'calendar', icon: Calendar, label: 'Planning' },
    { id: 'goals', icon: Target, label: 'Épargne' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 safe-bottom flex justify-around items-center py-3 px-2 z-50 transition-all shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition-all duration-300 ${
              isActive ? 'text-indigo-600 scale-110' : 'text-slate-400 dark:text-slate-600'
            }`}
          >
            {isActive && (
              <span className="absolute -top-3 w-6 h-1 bg-indigo-600 rounded-full animate-in fade-in zoom-in" />
            )}
            <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[9px] mt-1 font-bold uppercase tracking-tight transition-all ${isActive ? 'opacity-100' : 'opacity-60'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
