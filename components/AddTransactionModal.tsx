
import React, { useState } from 'react';
import { Transaction, TransactionType, Frequency } from '../types';
import { CATEGORIES } from '../constants';
import { X, Check } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSubmit: (tx: Omit<Transaction, 'id'>) => void;
  theme: 'light' | 'dark';
}

const AddTransactionModal: React.FC<Props> = ({ onClose, onSubmit, theme }) => {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES.EXPENSE[0].name);
  const [note, setNote] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState<Frequency>(Frequency.MONTHLY);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    onSubmit({
      amount: parseFloat(amount),
      type,
      category,
      date,
      note,
      isRecurring,
      frequency: isRecurring ? frequency : Frequency.NONE
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex flex-col justify-end">
      <div className="bg-white dark:bg-slate-900 rounded-t-[40px] p-6 pb-10 space-y-6 max-h-[95vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        <header className="flex justify-between items-center">
          <h2 className="text-xl font-black dark:text-white uppercase tracking-tight">Ajouter</h2>
          <button onClick={onClose} className="bg-slate-100 dark:bg-slate-800 p-2.5 rounded-full text-slate-500 transition-colors active:scale-90"><X size={20}/></button>
        </header>

        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          <button
            onClick={() => setType(TransactionType.EXPENSE)}
            className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${type === TransactionType.EXPENSE ? 'bg-white dark:bg-slate-700 text-rose-500 shadow-sm' : 'text-slate-400'}`}
          >
            Dépense
          </button>
          <button
            onClick={() => setType(TransactionType.INCOME)}
            className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${type === TransactionType.INCOME ? 'bg-white dark:bg-slate-700 text-emerald-500 shadow-sm' : 'text-slate-400'}`}
          >
            Revenu
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center py-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">Montant ({type === TransactionType.INCOME ? 'Entrée' : 'Sortie'})</label>
            <div className="relative flex items-center justify-center">
               <span className="text-2xl font-black text-slate-300 mr-2">€</span>
               <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                autoFocus
                step="0.01"
                className="w-full text-center text-6xl font-black bg-transparent outline-none placeholder:text-slate-100 dark:placeholder:text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-3 block">Choisir une catégorie</label>
            <div className="grid grid-cols-3 gap-2.5">
              {(type === TransactionType.EXPENSE ? CATEGORIES.EXPENSE : CATEGORIES.INCOME).map(cat => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setCategory(cat.name)}
                  className={`p-4 rounded-3xl flex flex-col items-center gap-2 border-2 transition-all ${category === cat.name ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/20 shadow-md scale-105' : 'border-slate-50 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 opacity-60'}`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-[9px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-tighter truncate w-full text-center">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 bg-slate-50 dark:bg-slate-800 p-5 rounded-[32px] border border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold dark:text-white">Transaction récurrente</span>
              <button 
                type="button"
                onClick={() => setIsRecurring(!isRecurring)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${isRecurring ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isRecurring ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            
            {isRecurring && (
              <div className="flex gap-2 pt-2">
                {[Frequency.WEEKLY, Frequency.MONTHLY, Frequency.YEARLY].map(f => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFrequency(f)}
                    className={`flex-1 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 transition-all ${frequency === f ? 'border-indigo-600 text-indigo-600' : 'border-slate-100 dark:border-slate-600 text-slate-400'}`}
                  >
                    {f === Frequency.WEEKLY ? 'Hebdo' : f === Frequency.MONTHLY ? 'Mois' : 'An'}
                  </button>
                ))}
              </div>
            )}
            
            <div className="pt-4 space-y-3">
               <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 text-xs font-bold outline-none dark:text-white"
              />
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ajouter une note..."
                className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 text-xs font-bold outline-none dark:text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-5 rounded-[24px] font-black uppercase tracking-widest shadow-xl shadow-indigo-100 dark:shadow-none active:scale-95 transition-all"
          >
            Valider
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
