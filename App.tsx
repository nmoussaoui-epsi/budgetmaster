
import React, { useState, useEffect } from 'react';
import { AppData, View, Transaction, SavingsGoal, UserProfile, UserSettings, Budget } from './types';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import TransactionsPage from './pages/TransactionsPage';
import CalendarPage from './pages/CalendarPage';
import GoalsPage from './pages/GoalsPage';
import SettingsPage from './pages/SettingsPage';
import BudgetsPage from './pages/BudgetsPage';
import AddTransactionModal from './components/AddTransactionModal';
import AddGoalModal from './components/AddGoalModal';
import AddBudgetModal from './components/AddBudgetModal';
import { Plus } from 'lucide-react';

const STORAGE_KEY = 'budget_master_data_v5';

const App: React.FC = () => {
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const defaultData: AppData = { 
      transactions: [], 
      savingsGoals: [], 
      budgets: [],
      currency: '€',
      profile: { name: 'Nassim', avatar: '🦁' },
      settings: { theme: 'light' }
    };
    return saved ? JSON.parse(saved) : defaultData;
  });

  const [currentView, setCurrentView] = useState<View>('home');
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (data.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data.settings.theme, data]);

  // Permettre de changer de vue via des événements personnalisés (pour le header de Home)
  useEffect(() => {
    const handleSwitch = (e: any) => setCurrentView(e.detail);
    window.addEventListener('switchView', handleSwitch);
    return () => window.removeEventListener('switchView', handleSwitch);
  }, []);

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx = { ...tx, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, transactions: [newTx, ...prev.transactions] }));
    setIsTxModalOpen(false);
  };

  const deleteTransaction = (id: string) => {
    setData(prev => ({ ...prev, transactions: prev.transactions.filter(t => t.id !== id) }));
  };

  const addBudget = (budget: Omit<Budget, 'id'>) => {
    const newBudget = { ...budget, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, budgets: [...prev.budgets, newBudget] }));
    setIsBudgetModalOpen(false);
  };

  const deleteBudget = (id: string) => {
    setData(prev => ({ ...prev, budgets: prev.budgets.filter(b => b.id !== id) }));
  };

  const addGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal = { ...goal, id: crypto.randomUUID() };
    setData(prev => ({ ...prev, savingsGoals: [...prev.savingsGoals, newGoal] }));
    setIsGoalModalOpen(false);
  };

  const updateGoalProgress = (id: string, amount: number) => {
    setData(prev => ({
      ...prev,
      savingsGoals: prev.savingsGoals.map(g => g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g)
    }));
  };

  const renderView = () => {
    switch (currentView) {
      case 'home': return <Home data={data} />;
      case 'transactions': return <TransactionsPage transactions={data.transactions} onDelete={deleteTransaction} />;
      case 'budgets': return <BudgetsPage data={data} onDeleteBudget={deleteBudget} onOpenAdd={() => setIsBudgetModalOpen(true)} />;
      case 'calendar': return <CalendarPage transactions={data.transactions} />;
      case 'goals': return <GoalsPage goals={data.savingsGoals} onUpdate={updateGoalProgress} onOpenAdd={() => setIsGoalModalOpen(true)} />;
      case 'settings': return <SettingsPage data={data} onUpdateProfile={(p) => setData(d => ({...d, profile: p}))} onUpdateSettings={(s) => setData(d => ({...d, settings: s}))} />;
      default: return <Home data={data} />;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <main className="flex-1 overflow-y-auto pb-28 px-4 pt-6">
        {renderView()}
      </main>

      {currentView !== 'settings' && (
        <button
          onClick={() => setIsTxModalOpen(true)}
          className="fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-90 transition-all z-40"
        >
          <Plus size={32} strokeWidth={2.5} />
        </button>
      )}

      <BottomNav currentView={currentView} setView={setCurrentView} />

      {isTxModalOpen && <AddTransactionModal onClose={() => setIsTxModalOpen(false)} onSubmit={addTransaction} theme={data.settings.theme} />}
      {isGoalModalOpen && <AddGoalModal onClose={() => setIsGoalModalOpen(false)} onSubmit={addGoal} theme={data.settings.theme} />}
      {isBudgetModalOpen && <AddBudgetModal onClose={() => setIsBudgetModalOpen(false)} onSubmit={addBudget} theme={data.settings.theme} />}
    </div>
  );
};

export default App;
