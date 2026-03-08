import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const RecentTransactions = () => {
  const { transactions } = useFinance();
  
  // Get only the 5 most recent transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const formatCurrency = (amount, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return type === 'Expense' ? `-${formatted}` : `+${formatted}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mt-8 transition-colors">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Date & Desc</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentTransactions.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                  No recent transactions found.
                </td>
              </tr>
            ) : (
              recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {format(new Date(tx.date), 'MMM d')}
                      </span>
                      <span className="text-xs text-slate-400 truncate max-w-[150px] sm:max-w-xs">
                        {tx.description}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-full uppercase ${
                        tx.type === 'Income' 
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                          : 'bg-primary/10 text-primary'  // Using primary for expenses by default, or specific colors
                      }`}>
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-bold ${tx.type === 'Income' ? 'text-green-600 dark:text-green-400' : 'text-red-500 font-bold'}`}>
                      {formatCurrency(tx.amount, tx.type)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 text-center">
        <Link to="/transactions" className="text-primary text-sm font-bold hover:underline">
          View All Transactions
        </Link>
      </div>
    </div>
  );
};

export default RecentTransactions;
