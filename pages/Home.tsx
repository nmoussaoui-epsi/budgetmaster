
import React, { useMemo } from 'react';
import { AppData, TransactionType } from '../types';
import { getMonthlyStats, calculateBalanceAtDate } from '../utils/finance';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Settings, ArrowUpRight, ArrowDownRight, Target, Sparkles } from 'lucide-react';
import { startOfMonth, endOfMonth, parseISO, isSameMonth } from 'date-fns';
import { CATEGORIES } from '../constants';

interface HomeProps {
  data: AppData;
}

const Home: React.FC<HomeProps> = ({ data }) => {
  const now = new Date();
  const stats = useMemo(() => getMonthlyStats(data.transactions, now), [data.transactions]);
  
  const totalBalance = useMemo(() => {
    return calculateBalanceAtDate(data.transactions, now);
  }, [data.transactions]);

  const topBudgets = useMemo(() => {
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    return data.budgets.slice(0, 3).map(b => {
      const spent = data.transactions
        .filter(t => t.type === TransactionType.EXPENSE && t.category === b.category && parseISO(t.date) >= start && parseISO(t.date) <= end)
        .reduce((sum, t) => sum + t.amount, 0);
      return { ...b, spent, percent: Math.min(100, (spent / b.plannedAmount) * 100) };
    });
  }, [data.budgets, data.transactions]);

  // Nouvelle logique de graphique : Répartition des dépenses par catégorie
  const chartData = useMemo(() => {
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    
    const expenseMap: Record<string, { value: number, color: string }> = {};

    data.transactions.forEach(t => {
      if (t.type === TransactionType.EXPENSE) {
        const txDate = parseISO(t.date);
        // On ne prend que les dépenses du mois en cours
        if (isSameMonth(txDate, now)) {
          if (!expenseMap[t.category]) {
            const catInfo = CATEGORIES.EXPENSE.find(c => c.name === t.category);
            expenseMap[t.category] = { 
              value: 0, 
              color: catInfo?.color || '#cbd5e1' 
            };
          }
          expenseMap[t.category].value += t.amount;
        }
      }
    });

    const result = Object.entries(expenseMap).map(([name, info]) => ({
      name,
      value: info.value,
      color: info.color
    }));

    if (result.length === 0) {
      return [{ name: 'Aucune dépense', value: 1, color: data.settings.theme === 'dark' ? '#1e293b' : '#f1f5f9' }];
    }

    return result.sort((a, b) => b.value - a.value);
  }, [data.transactions, data.settings.theme]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <header className="flex justify-between items-center px-1">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center text-2xl shadow-lg transition-transform active:scale-95">
              {data.profile.avatar}
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-slate-50 dark:border-slate-950 flex items-center justify-center">
              <Sparkles size={8} className="text-white" fill="currentColor" />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight dark:text-white leading-tight">Salut, {data.profile.name} !</h1>
            <p className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest">Membre Premium</p>
          </div>
        </div>
        
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('switchView', { detail: 'settings' }))}
          className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 transition-all shadow-sm active:scale-90"
        >
           <Settings size={20} />
        </button>
      </header>

      {/* Carte Solde Principal */}
      <div className="bg-indigo-600 rounded-[35px] p-7 text-white shadow-2xl shadow-indigo-500/20 dark:shadow-indigo-900/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400/20 rounded-full -ml-16 -mb-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-1">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] opacity-60">Solde Disponible</p>
            <div className="bg-white/20 px-2 py-1 rounded-lg text-[9px] font-black">EUR</div>
          </div>
          <h2 className="text-4xl font-black tracking-tight mb-8">
            {totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-2xl font-normal opacity-50">€</span>
          </h2>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/5 transition-transform active:scale-95">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded-full bg-emerald-400/20 flex items-center justify-center">
                  <ArrowUpRight size={10} className="text-emerald-300" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Revenus</span>
              </div>
              <p className="font-bold text-base text-emerald-50 leading-none">+{stats.income.toLocaleString()} €</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/5 transition-transform active:scale-95">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded-full bg-rose-400/20 flex items-center justify-center">
                  <ArrowDownRight size={10} className="text-rose-300" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Dépenses</span>
              </div>
              <p className="font-bold text-base text-rose-50 leading-none">-{stats.expenses.toLocaleString()} €</p>
            </div>
          </div>
        </div>
      </div>

      {/* Provisions Budgétaires Rapides */}
      {topBudgets.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6 px-1">
            <div className="flex items-center gap-2">
              <Target size={14} className="text-indigo-600" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Objectifs du mois</h3>
            </div>
          </div>
          <div className="space-y-6">
            {topBudgets.map(b => (
              <div key={b.id} className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-slate-700 dark:text-slate-300">{b.category}</span>
                  <span className={b.spent > b.plannedAmount ? 'text-rose-500' : 'text-slate-900 dark:text-slate-100'}>
                    {Math.round(b.percent)}%
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-50 dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700 overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 rounded-full ${b.spent > b.plannedAmount ? 'bg-rose-500' : 'bg-indigo-600'}`}
                    style={{ width: `${b.percent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                  <span>Dépensé: {b.spent.toLocaleString()} €</span>
                  <span>Max: {b.plannedAmount.toLocaleString()} €</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Graphique de Répartition - Maintenant par catégorie */}
      <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 px-1">Répartition de vos dépenses</h3>
        <div className="h-60 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie 
                data={chartData} 
                innerRadius={70} 
                outerRadius={95} 
                paddingAngle={4} 
                dataKey="value" 
                stroke="none"
                animationBegin={0}
                animationDuration={1500}
              >
                {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '20px', 
                  border: 'none', 
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)', 
                  fontSize: '12px', 
                  fontWeight: 'bold',
                  backgroundColor: data.settings.theme === 'dark' ? '#0f172a' : '#ffffff',
                  color: data.settings.theme === 'dark' ? '#f8fafc' : '#1e293b'
                }}
                itemStyle={{ color: '#6366f1' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">Total Sorties</span>
            <span className="text-xl font-black dark:text-white">{stats.expenses.toLocaleString()} €</span>
          </div>
        </div>
        
        {/* Légende rapide sous le graphique */}
        <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
          {chartData.length > 0 && chartData[0].name !== 'Aucune dépense' && chartData.slice(0, 4).map((entry, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{entry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
