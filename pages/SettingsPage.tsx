
import React from 'react';
import { AppData, UserProfile, UserSettings } from '../types';
import { Moon, Sun, User, Bell, Shield, Info, LogOut, Trash2, Palette } from 'lucide-react';

interface Props {
  data: AppData;
  onUpdateProfile: (profile: UserProfile) => void;
  onUpdateSettings: (settings: UserSettings) => void;
}

const AVATARS = ['👤', '🦁', '🦊', '🦄', '🚀', '🐱', '🐶', '🍕', '💻', '🎨'];

const SettingsPage: React.FC<Props> = ({ data, onUpdateProfile, onUpdateSettings }) => {
  const toggleTheme = () => {
    onUpdateSettings({
      ...data.settings,
      theme: data.settings.theme === 'light' ? 'dark' : 'light'
    });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateProfile({ ...data.profile, name: e.target.value });
  };

  const selectAvatar = (avatar: string) => {
    onUpdateProfile({ ...data.profile, avatar });
  };

  const resetData = () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer TOUTES vos données ? Cette action est irréversible.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight">Réglages</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Gérez vos préférences et votre profil.</p>
      </header>

      {/* Profil Section */}
      <section className="bg-white dark:bg-slate-900 rounded-[32px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-all">
        <div className="flex items-center gap-2 mb-6 text-indigo-600 dark:text-indigo-400">
          <User size={18} strokeWidth={2.5} />
          <h3 className="text-xs font-black uppercase tracking-[0.2em]">Votre Profil</h3>
        </div>
        
        <div className="space-y-8">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-indigo-50 dark:bg-indigo-900/20 border-2 border-indigo-100 dark:border-indigo-800/50 flex items-center justify-center text-4xl shadow-inner">
              {data.profile.avatar}
            </div>
            <div className="flex-1 space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom d'utilisateur</label>
              <input
                type="text"
                value={data.profile.name}
                onChange={handleNameChange}
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent rounded-2xl p-4 text-sm font-bold outline-none focus:border-indigo-500 transition-all dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4 ml-1">Choisir un nouvel avatar</label>
            <div className="flex flex-wrap gap-3">
              {AVATARS.map(a => (
                <button
                  key={a}
                  onClick={() => selectAvatar(a)}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-all ${data.profile.avatar === a ? 'bg-indigo-600 text-white shadow-lg scale-110' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700 hover:scale-105'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Préférences Section */}
      <section className="bg-white dark:bg-slate-900 rounded-[32px] p-2 border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="p-4 pb-2">
           <div className="flex items-center gap-2 mb-4 text-amber-500">
            <Palette size={18} strokeWidth={2.5} />
            <h3 className="text-xs font-black uppercase tracking-[0.2em]">Personnalisation</h3>
          </div>
        </div>
        
        <div className="space-y-1">
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center justify-between p-4 rounded-3xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-slate-800 flex items-center justify-center text-amber-500 transition-transform group-active:scale-90">
                {data.settings.theme === 'light' ? <Sun size={22} /> : <Moon size={22} className="text-indigo-400" />}
              </div>
              <div className="text-left">
                <p className="font-bold text-sm">Mode Sombre</p>
                <p className="text-[11px] text-slate-400 font-medium">Adapter l'affichage à la lumière</p>
              </div>
            </div>
            <div className={`w-14 h-7 rounded-full p-1 transition-all duration-300 ${data.settings.theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
              <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${data.settings.theme === 'dark' ? 'translate-x-7' : 'translate-x-0'}`} />
            </div>
          </button>

          <div className="w-full flex items-center justify-between p-4 rounded-3xl opacity-50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-500">
                <Bell size={22} />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm">Notifications</p>
                <p className="text-[11px] text-slate-400 font-medium">Alertes automatiques (Bientôt)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Danger Section */}
      <section className="bg-white dark:bg-slate-900 rounded-[32px] p-2 border border-slate-100 dark:border-slate-800 shadow-sm">
         <div className="p-4 pb-2 flex items-center gap-2 text-slate-400">
            <Shield size={18} strokeWidth={2.5} />
            <h3 className="text-xs font-black uppercase tracking-[0.2em]">Sécurité & Data</h3>
          </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <Info size={22} />
              </div>
              <div>
                <p className="font-bold text-sm">Stockage Local</p>
                <p className="text-[11px] text-slate-400 font-medium">100% privé sur votre appareil</p>
              </div>
            </div>
          </div>

          <button 
            onClick={resetData}
            className="w-full flex items-center gap-4 p-4 rounded-3xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center">
              <Trash2 size={22} />
            </div>
            <div className="text-left">
              <p className="font-bold text-sm">Réinitialiser l'application</p>
              <p className="text-[11px] text-rose-400/70 font-medium">Supprime tout l'historique</p>
            </div>
          </button>
        </div>
      </section>
      
      <p className="text-center text-[10px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest pt-4">
        BudgetMaster v3.1 • 2024
      </p>
    </div>
  );
};

export default SettingsPage;
