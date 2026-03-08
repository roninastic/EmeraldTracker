import React from 'react';
import SpendingPieChart from '../components/Charts/SpendingPieChart';
import MonthlyTrendChart from '../components/Charts/MonthlyTrendChart';
import IncomeExpenseChart from '../components/Charts/IncomeExpenseChart';
import BudgetProgress from '../components/Analytics/BudgetProgress';
import { PieChart, TrendingUp, BarChart3, Target } from 'lucide-react';

const Analytics = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Analytics & Budgets</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Deep dive into your financial habits and trends.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending Patterns */}
        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <PieChart size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Spending Patterns</h2>
          </div>
          <SpendingPieChart />
        </div>

        {/* Budget Progress */}
        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Target size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Budget Goal Progress</h2>
          </div>
          <BudgetProgress />
        </div>
      </div>

      {/* Income vs Expenses Trend */}
      <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp size={20} className="text-primary" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Income vs Expenses Analysis</h2>
        </div>
        <div className="w-full">
           <IncomeExpenseChart />
        </div>
      </div>

      {/* Monthly History */}
      <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 size={20} className="text-primary" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Monthly Expense History</h2>
        </div>
        <div className="w-full">
           <MonthlyTrendChart />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
