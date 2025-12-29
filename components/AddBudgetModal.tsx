
import React, { useState } from 'react';
import { Budget } from '../types';
import { CATEGORIES } from '../constants';
import { X, Check } from 'lucide-react';
import { format } from 'date-fns';

interface Props {
  onClose: () => void;
  onSubmit: (budget: Omit<Budget, 'id'>) => void;
  theme: 'light' | 'dark';
}

const AddBudgetModal: React.FC<Props> = ({ onClose, onSubmit, theme }) => {
  const [category, setCategory] = useState(CATEGORIES.EXPENSE[0].name);
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    onSubmit({
      category,
      plannedAmount: parseFloat(amount),
      period: format(new Date(), 'yyyy-MM')
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex flex-col justify-end">
      <div className="bg-white dark:bg-slate-900 rounded-t-[40px] p-6 pb-12 space-y-8 animate-in slide-in-from-bottom duration-300">
        <header className="flex justify-between items-center">
          <h2 className="text-xl font-black dark:text-white uppercase">Provision</h2>
          <button onClick={onClose} className="bg-slate-100 dark:bg-slate-800 p-2.5 rounded-full text-slate-500 transition-all active:scale-90"><X size={20}/></button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="text-center">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">Montant à Limiter</label>
            <div className="flex items-center justify-center">
              <span className="text-2xl font-black text-slate-300 mr-2">€</span>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                className="w-full text-center text-6xl font-black bg-transparent outline-none placeholder:text-slate-100 dark:placeholder:text-slate-800 dark:text-white"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 block mb-4 text-center">Catégorie Cible</label>
            <div className="grid grid-cols-3 gap-3">
              {CATEGORIES.EXPENSE.map(cat => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setCategory(cat.name)}
                  className={`p-4 rounded-[28px] flex flex-col items-center gap-2 border-2 transition-all ${category === cat.name ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/20 shadow-md scale-105' : 'border-slate-50 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 opacity-60'}`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-[9px] font-black text-slate-600 dark:text-slate-300 truncate w-full text-center uppercase tracking-tighter">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-5 rounded-[24px] font-black uppercase tracking-widest shadow-xl shadow-indigo-100 dark:shadow-none transition-all active:scale-95"
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBudgetModal;
