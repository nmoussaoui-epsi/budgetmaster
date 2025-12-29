
import React, { useMemo } from 'react';
import { AppData, TransactionType } from '../types';
import { PlusCircle, Trash2, AlertCircle } from 'lucide-react';
import { format, startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { CATEGORIES } from '../constants';

interface Props {
  data: AppData;
  onDeleteBudget: (id: string) => void;
  onOpenAdd: () => void;
}

const BudgetsPage: React.FC<Props> = ({ data, onDeleteBudget, onOpenAdd }) => {
  const currentMonthStr = format(new Date(), 'yyyy-MM');
  
  const budgetStats = useMemo(() => {
    const start = startOfMonth(new Date());
    const end = endOfMonth(new Date());

    return data.budgets.map(budget => {
      const spent = data.transactions
        .filter(t => 
          t.type === TransactionType.EXPENSE && 
          t.category === budget.category &&
          parseISO(t.date) >= start &&
          parseISO(t.date) <= end
        )
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        ...budget,
        spent,
        percent: Math.min(100, (spent / budget.plannedAmount) * 100),
        remaining: budget.plannedAmount - spent
      };
    });
  }, [data.budgets, data.transactions]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold">Budgets Prévus</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Gérez vos enveloppes mensuelles.</p>
        </div>
        <button 
          onClick={onOpenAdd}
          className="text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 text-xs font-black uppercase tracking-widest"
        >
          <PlusCircle size={18} /> Provision
        </button>
      </header>

      <div className="space-y-4">
        {budgetStats.map(b => {
          const cat = CATEGORIES.EXPENSE.find(c => c.name === b.category);
          const isOver = b.spent > b.plannedAmount;

          return (
            <div key={b.id} className="bg-white dark:bg-slate-900 rounded-[28px] p-5 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-slate-50 dark:bg-slate-800">
                    {cat?.icon || '✨'}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm dark:text-white">{b.category}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ce mois-ci</p>
                  </div>
                </div>
                <button onClick={() => onDeleteBudget(b.id)} className="text-slate-300 dark:text-slate-700 hover:text-rose-500">
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className={isOver ? 'text-rose-500' : 'text-slate-500'}>
                    {b.spent.toLocaleString()} / {b.plannedAmount.toLocaleString()} €
                  </span>
                  <span className={isOver ? 'text-rose-500' : 'text-indigo-600 dark:text-indigo-400'}>
                    {isOver ? 'Dépassé !' : `${Math.round(b.percent)}%`}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-100 dark:border-slate-700">
                  <div 
                    className={`h-full transition-all duration-700 rounded-full ${isOver ? 'bg-rose-500' : 'bg-indigo-600'}`}
                    style={{ width: `${b.percent}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-tighter">
                  <span className="text-slate-400">Reste à dépenser</span>
                  <span className={isOver ? 'text-rose-400' : 'text-emerald-500'}>
                    {Math.max(0, b.remaining).toLocaleString()} €
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {budgetStats.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto text-2xl">📊</div>
            <p className="text-slate-400 dark:text-slate-500 text-sm italic">Aucune provision définie.<br/>Commencez par planifier un budget.</p>
          </div>
        )}
      </div>
      
      {budgetStats.some(b => b.spent > b.plannedAmount) && (
        <div className="bg-rose-50 dark:bg-rose-900/20 p-4 rounded-2xl flex items-center gap-3 border border-rose-100 dark:border-rose-800/50">
          <AlertCircle className="text-rose-500 shrink-0" size={20} />
          <p className="text-xs font-bold text-rose-600 dark:text-rose-400">Attention, vous avez dépassé certains budgets prévus ce mois-ci.</p>
        </div>
      )}
    </div>
  );
};

export default BudgetsPage;
