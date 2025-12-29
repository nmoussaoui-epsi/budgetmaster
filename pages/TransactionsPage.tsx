
import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { Trash2, Search, Filter } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionsPage: React.FC<Props> = ({ transactions, onDelete }) => {
  const [search, setSearch] = useState('');
  
  const filtered = transactions.filter(t => 
    t.note.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Historique complet de vos activités.</p>
      </header>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-10 pr-4 outline-none focus:border-indigo-500 transition-colors text-slate-900 dark:text-slate-100 shadow-sm"
          />
        </div>
        <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl text-slate-400">
          <Filter size={18} />
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map(t => (
          <div key={t.id} className="group relative bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg">
                {t.isRecurring ? '🔄' : (t.type === TransactionType.INCOME ? '💰' : '🏷️')}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{t.category}</span>
                  {t.isRecurring && <span className="text-[10px] bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 px-1 rounded">Auto</span>}
                </div>
                <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{t.note || 'Sans note'}</p>
                <p className="text-[11px] text-slate-400">{new Date(t.date).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <p className={`font-bold text-sm ${t.type === TransactionType.INCOME ? 'text-emerald-500' : 'text-rose-500'}`}>
                {t.type === TransactionType.INCOME ? '+' : '-'}{t.amount.toLocaleString()} €
              </p>
              <button 
                onClick={() => onDelete(t.id)}
                className="text-slate-300 dark:text-slate-600 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-20 bg-slate-100/50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-400 dark:text-slate-500 text-sm italic">Aucune transaction trouvée.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionsPage;
