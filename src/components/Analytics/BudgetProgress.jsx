import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Plus, Edit2, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const BudgetProgress = () => {
  const { budgets, transactions, setBudget } = useFinance();
  const [isEditing, setIsEditing] = useState(false);
  const [editingCategory, setEditingCategory] = useState('');
  const [budgetAmount, setBudgetAmount] = useState('');

  const currentMonthKey = format(new Date(), 'yyyy-MM');

  // Calculate current month's spending per category
  const currentMonthExpenses = transactions.filter(t => t.type === 'Expense' && t.date?.startsWith(currentMonthKey));
  
  const categorySpending = currentMonthExpenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const handleSaveBudget = (e) => {
    e.preventDefault();
    if (editingCategory && budgetAmount) {
      setBudget(editingCategory, budgetAmount);
      setIsEditing(false);
      setEditingCategory('');
      setBudgetAmount('');
    }
  };

  const startEdit = (category, currentBudget) => {
    setEditingCategory(category);
    setBudgetAmount(currentBudget ? currentBudget.toString() : '');
    setIsEditing(true);
  };

  const formatCurrency = (amt) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amt);

  // Group to show either configured budgets or categories with spending
  const allCategoriesSet = new Set([...Object.keys(budgets), ...Object.keys(categorySpending)]);
  const displayCategories = Array.from(allCategoriesSet).sort();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">account_balance</span>
          Monthly Budgets
        </h3>
        {!isEditing && (
          <button 
            onClick={() => startEdit('', '')}
            className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1"
          >
            <Plus size={16} /> New Budget
          </button>
        )}
      </div>

      {isEditing && (
        <form onSubmit={handleSaveBudget} className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
          <h4 className="text-sm font-bold mb-3 text-slate-800 dark:text-slate-200">
            {editingCategory && budgets[editingCategory] ? 'Edit Budget' : 'Set New Budget'}
          </h4>
          <div className="flex flex-col sm:flex-row gap-3">
             <input
               type="text"
               placeholder="Category (e.g., Food)"
               value={editingCategory}
               onChange={(e) => setEditingCategory(e.target.value)}
               className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-primary text-sm font-medium"
               disabled={editingCategory && budgets[editingCategory] !== undefined} 
               required
             />
             <div className="relative flex-1">
               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
               <input
                 type="number"
                 min="1"
                 step="1"
                 placeholder="Amount Limit"
                 value={budgetAmount}
                 onChange={(e) => setBudgetAmount(e.target.value)}
                 className="w-full pl-7 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-primary text-sm"
                 required
               />
             </div>
             <div className="flex gap-2">
               <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md text-sm font-semibold hover:bg-primary/90">Save</button>
               <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md text-sm font-semibold hover:bg-slate-300 dark:hover:bg-slate-600">Cancel</button>
             </div>
          </div>
        </form>
      )}

      <div className="space-y-6">
        {displayCategories.length === 0 ? (
           <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
             No budgets set yet. Add a budget to track your spending limits.
           </p>
        ) : (
          displayCategories.map(category => {
            const limit = budgets[category];
            const spent = categorySpending[category] || 0;
            const progress = limit ? Math.min((spent / limit) * 100, 100) : null;
            const isExceeded = limit && spent > limit;
            const isWarning = limit && spent > limit * 0.8 && !isExceeded;

            let bgColor = 'bg-primary';
            if (isExceeded) bgColor = 'bg-red-500';
            else if (isWarning) bgColor = 'bg-amber-400';

            return (
              <div key={category} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{category}</span>
                    {isExceeded && <AlertCircle size={14} className="text-red-500" />}
                    {limit && (
                      <button onClick={() => startEdit(category, limit)} className="text-slate-400 hover:text-primary">
                        <Edit2 size={12} />
                      </button>
                    )}
                  </div>
                  <span className="font-medium text-slate-600 dark:text-slate-400">
                    <span className={isExceeded ? 'text-red-500 font-bold' : ''}>
                      {formatCurrency(spent)}
                    </span>
                    {limit ? ` / ${formatCurrency(limit)}` : ' (No Limit)'}
                  </span>
                </div>
                
                {limit && (
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${bgColor}`} 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default BudgetProgress;
