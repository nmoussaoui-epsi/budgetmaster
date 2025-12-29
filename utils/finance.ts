
import { Transaction, TransactionType, Frequency } from '../types';
import { isAfter, isBefore, startOfMonth, endOfMonth, parseISO, addMonths, addWeeks, addYears, format, isSameMonth } from 'date-fns';

export const calculateBalanceAtDate = (transactions: Transaction[], targetDate: Date): number => {
  let total = 0;
  const targetTime = targetDate.getTime();

  transactions.forEach(t => {
    const txDate = parseISO(t.date);
    
    // Past/Current non-recurring transactions
    if (!t.isRecurring && txDate.getTime() <= targetTime) {
      if (t.type === TransactionType.INCOME) total += t.amount;
      else total -= t.amount;
    }

    // Recurring transactions projections
    if (t.isRecurring) {
      let current = txDate;
      while (current.getTime() <= targetTime) {
        if (t.type === TransactionType.INCOME) total += t.amount;
        else total -= t.amount;

        if (t.frequency === Frequency.WEEKLY) current = addWeeks(current, 1);
        else if (t.frequency === Frequency.MONTHLY) current = addMonths(current, 1);
        else if (t.frequency === Frequency.YEARLY) current = addYears(current, 1);
        else break;
      }
    }
  });

  return total;
};

export const getMonthlyStats = (transactions: Transaction[], month: Date) => {
  const start = startOfMonth(month);
  const end = endOfMonth(month);

  let income = 0;
  let expenses = 0;

  transactions.forEach(t => {
    const txDate = parseISO(t.date);
    
    // 1. Transactions classiques du mois
    if (!t.isRecurring && txDate >= start && txDate <= end) {
      if (t.type === TransactionType.INCOME) income += t.amount;
      else expenses += t.amount;
    }

    // 2. Projections des récurrentes pour CE mois précis
    if (t.isRecurring) {
      let current = txDate;
      // On avance jusqu'au début du mois cible ou jusqu'à la fin
      while (current <= end) {
        if (current >= start && current <= end) {
          if (t.type === TransactionType.INCOME) income += t.amount;
          else expenses += t.amount;
        }
        
        if (t.frequency === Frequency.WEEKLY) current = addWeeks(current, 1);
        else if (t.frequency === Frequency.MONTHLY) current = addMonths(current, 1);
        else if (t.frequency === Frequency.YEARLY) current = addYears(current, 1);
        else break;
      }
    }
  });

  return { income, expenses, balance: income - expenses };
};
