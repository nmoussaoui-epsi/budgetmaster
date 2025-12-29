
import React, { useState } from 'react';
import { SavingsGoal } from '../types';
import { COLORS } from '../constants';
import { X, Target } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSubmit: (goal: Omit<SavingsGoal, 'id'>) => void;
  theme: 'light' | 'dark';
}

const AddGoalModal: React.FC<Props> = ({ onClose, onSubmit, theme }) => {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !target) return;
    onSubmit({
      name,
      targetAmount: parseFloat(target),
      currentAmount: 0,
      color
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex flex-col justify-end">
      <div className="bg-white dark:bg-slate-900 rounded-t-[40px] p-6 pb-12 space-y-8 animate-in slide-in-from-bottom duration-300 transition-colors">
        <header className="flex justify-between items-center">
          <h2 className="text-xl font-extrabold dark:text-white">Nouvel Objectif</h2>
          <button onClick={onClose} className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full text-slate-500 dark:text-slate-400"><X size={20}/></button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex items-center gap-5 bg-slate-50 dark:bg-slate-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-inner">
             <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg shrink-0"
              style={{ backgroundColor: color }}
            >
              🎯
            </div>
            <div className="flex-1 space-y-1">
              <input
                type="text"
                placeholder="Nom du projet"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-none text-xl font-bold outline-none placeholder:text-slate-300 dark:placeholder:text-slate-600 dark:text-white"
                autoFocus
              />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ex: Vacances, Appareil Photo...</p>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 block mb-2">Montant à économiser</label>
            <div className="relative">
              <input
                type="number"
                placeholder="0.00"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 rounded-[24px] p-5 text-3xl font-black outline-none border-2 border-transparent focus:border-indigo-500 dark:text-white shadow-sm"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-300 dark:text-slate-600">€</span>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 block mb-4">Couleur thématique</label>
            <div className="flex justify-between px-1">
              {COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-9 h-9 rounded-full border-4 transition-all duration-300 ${color === c ? 'border-slate-800 dark:border-white scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-5 rounded-[24px] font-black uppercase tracking-widest shadow-xl shadow-indigo-100 dark:shadow-none active:scale-95 transition-all"
          >
            Créer l'objectif
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddGoalModal;
