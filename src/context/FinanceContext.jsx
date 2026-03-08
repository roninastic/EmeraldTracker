import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const { user } = useAuth(); // Depend on the authenticated user

  const getStorageKey = React.useCallback((key) => user ? `emerald_${user.id}_${key}` : null, [user]);

  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [settings, setSettings] = useState({ currency: 'USD', theme: 'system' });
  
  // Load specialized user data when user changes
  useEffect(() => {
    if (user) {
      const savedTx = localStorage.getItem(getStorageKey('transactions'));
      setTransactions(savedTx ? JSON.parse(savedTx) : []);
      
      const savedBudgets = localStorage.getItem(getStorageKey('budgets'));
      setBudgets(savedBudgets ? JSON.parse(savedBudgets) : {});
      
      const savedSettings = localStorage.getItem(getStorageKey('settings'));
      if (savedSettings) {
         setSettings(JSON.parse(savedSettings));
      }
    } else {
      // Clear all state when logged out
      setTransactions([]);
      setBudgets({});
    }
  }, [user, getStorageKey]);

  // Derived state
  const income = useMemo(() => transactions.filter(t => t.type === 'Income').reduce((acc, curr) => acc + Number(curr.amount), 0), [transactions]);
  const expenses = useMemo(() => transactions.filter(t => t.type === 'Expense').reduce((acc, curr) => acc + Number(curr.amount), 0), [transactions]);
  const balance = income - expenses;

  // Save isolated user data
  useEffect(() => {
    if (user) localStorage.setItem(getStorageKey('transactions'), JSON.stringify(transactions));
  }, [transactions, user, getStorageKey]);

  useEffect(() => {
    if (user) localStorage.setItem(getStorageKey('budgets'), JSON.stringify(budgets));
  }, [budgets, user, getStorageKey]);

  useEffect(() => {
    if (user) localStorage.setItem(getStorageKey('settings'), JSON.stringify(settings));
    
    const root = document.documentElement;
    root.classList.add('transition-colors', 'duration-500');

    if (settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings, user, getStorageKey]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [{ ...transaction, id: crypto.randomUUID(), created_at: new Date().toISOString() }, ...prev]);
  };
  
  const editTransaction = (id, updated) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };
  
  const setBudget = (category, amount) => {
     setBudgets(prev => ({ ...prev, [category]: Number(amount) }));
  };

  const updateSettings = (newSettings) => {
      setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const clearData = () => {
    setTransactions([]);
    setBudgets({});
  };

  const value = {
    transactions,
    budgets,
    settings,
    income,
    expenses,
    balance,
    addTransaction,
    editTransaction,
    deleteTransaction,
    setBudget,
    updateSettings,
    clearData
  };

  // Do not render children (the dashboard) until user is loaded appropriately, though ProtectedRoute handles most of this.
  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};
