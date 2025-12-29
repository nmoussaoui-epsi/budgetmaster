
import React, { useState, useMemo } from 'react';
import { Transaction } from '../types';
import { calculateBalanceAtDate } from '../utils/finance';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isToday 
} from 'date-fns';
import { fr } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarPage: React.FC<{ transactions: Transaction[] }> = ({ transactions }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const balanceAtSelected = useMemo(() => 
    calculateBalanceAtDate(transactions, selectedDate), 
  [transactions, selectedDate]);

  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold">Prévisions</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Anticipez votre solde futur.</p>
      </header>

      {/* Projection Card */}
      <div className="bg-slate-900 dark:bg-slate-800 rounded-[32px] p-7 text-white text-center shadow-xl transition-colors">
        <p className="text-[10px] font-black opacity-60 uppercase tracking-[0.2em] mb-1">
          Solde estimé au {format(selectedDate, 'd MMMM', { locale: fr })}
        </p>
        <h2 className="text-3xl font-extrabold">{balanceAtSelected.toLocaleString()} €</h2>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-[32px] p-5 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
        <div className="flex items-center justify-between mb-6 px-2">
          <h3 className="font-bold capitalize text-slate-800 dark:text-slate-100">{format(currentMonth, 'MMMM yyyy', { locale: fr })}</h3>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400"><ChevronLeft size={20}/></button>
            <button onClick={nextMonth} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400"><ChevronRight size={20}/></button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center mb-4">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => (
            <div key={d} className="text-[10px] font-black text-slate-300 dark:text-slate-700 py-1 uppercase">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map(day => {
            const isSelected = isSameDay(day, selectedDate);
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isCurrentDay = isToday(day);
            
            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`
                  aspect-square flex flex-col items-center justify-center rounded-2xl text-sm font-bold transition-all
                  ${!isCurrentMonth ? 'text-slate-200 dark:text-slate-800' : 'text-slate-600 dark:text-slate-300'}
                  ${isSelected ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none scale-105' : ''}
                  ${!isSelected && isCurrentDay ? 'border border-indigo-200 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400' : ''}
                  ${!isSelected && !isCurrentDay && isCurrentMonth ? 'hover:bg-slate-50 dark:hover:bg-slate-800' : ''}
                `}
              >
                {format(day, 'd')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Details Section */}
      <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-colors text-center">
        <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] mb-3">Mouvements Prévus</h3>
        <p className="text-slate-400 dark:text-slate-500 italic text-xs leading-relaxed">
          Simulation intelligente basée sur vos transactions récurrentes configurées.
        </p>
      </div>
    </div>
  );
};

export default CalendarPage;
