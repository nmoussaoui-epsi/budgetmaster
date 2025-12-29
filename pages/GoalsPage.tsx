
import React from 'react';
import { SavingsGoal } from '../types';
import { PlusCircle } from 'lucide-react';

interface Props {
  goals: SavingsGoal[];
  onUpdate: (id: string, amount: number) => void;
  onOpenAdd: () => void;
}

const GoalsPage: React.FC<Props> = ({ goals, onUpdate, onOpenAdd }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold">Épargne</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Réalisez vos projets.</p>
        </div>
        <button 
          onClick={onOpenAdd}
          className="text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 text-xs font-black uppercase tracking-widest"
        >
          <PlusCircle size={18} /> Nouveau
        </button>
      </header>

      <div className="grid gap-6">
        {goals.map(goal => {
          const progress = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
          return (
            <div key={goal.id} className="bg-white dark:bg-slate-900 rounded-[32px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-lg dark:text-slate-100">{goal.name}</h3>
                  <p className="text-xs font-medium text-slate-400">Objectif: <span className="text-slate-600 dark:text-slate-300">{goal.targetAmount.toLocaleString()} €</span></p>
                </div>
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-indigo-50 dark:shadow-none"
                  style={{ backgroundColor: goal.color }}
                >
                  🎯
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Progression</span>
                  <span className="text-indigo-600 dark:text-indigo-400">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-slate-50 dark:bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-100 dark:border-slate-700">
                  <div 
                    className="h-full transition-all duration-1000 ease-out rounded-full"
                    style={{ width: `${progress}%`, backgroundColor: goal.color }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-medium text-slate-400">
                  <span>{goal.currentAmount.toLocaleString()} € économisés</span>
                  <span>Encore {Math.max(0, goal.targetAmount - goal.currentAmount).toLocaleString()} €</span>
                </div>
              </div>

              <div className="flex gap-2">
                {[10, 50, 100].map(amt => (
                  <button
                    key={amt}
                    onClick={() => onUpdate(goal.id, amt)}
                    className="flex-1 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-black uppercase tracking-widest hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-300 transition-all active:scale-95"
                  >
                    +{amt}€
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        {goals.length === 0 && (
          <div className="bg-slate-100/50 dark:bg-slate-900/50 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[32px] p-12 text-center space-y-5">
            <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm">🚀</div>
            <div>
              <p className="text-slate-800 dark:text-slate-200 font-bold">Prêt à épargner ?</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs font-medium max-w-[200px] mx-auto mt-1">Définissez votre premier objectif pour commencer à suivre vos économies.</p>
            </div>
            <button 
              onClick={onOpenAdd}
              className="bg-indigo-600 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-100 dark:shadow-none"
            >
              Créer un objectif
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoalsPage;
