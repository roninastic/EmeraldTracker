import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Wallet, ArrowDownToLine, ArrowUpToLine } from 'lucide-react';

const SummaryCards = () => {
  const { balance, income, expenses } = useFinance();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Balance Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex justify-between items-start mb-4">
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Total Balance</p>
          <span className="p-2 bg-primary/10 text-primary rounded-lg">
            <Wallet size={20} />
          </span>
        </div>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(balance)}</p>
      </div>

      {/* Total Income Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex justify-between items-start mb-4">
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Monthly Income</p>
          <span className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg">
            <ArrowDownToLine size={20} />
          </span>
        </div>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(income)}</p>
      </div>

      {/* Total Expenses Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex justify-between items-start mb-4">
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Monthly Expenses</p>
          <span className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
            <ArrowUpToLine size={20} />
          </span>
        </div>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(expenses)}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
