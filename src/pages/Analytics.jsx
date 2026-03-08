import React from 'react';
import SpendingPieChart from '../components/Charts/SpendingPieChart';
import MonthlyTrendChart from '../components/Charts/MonthlyTrendChart';
import IncomeExpenseChart from '../components/Charts/IncomeExpenseChart';
import BudgetProgress from '../components/Analytics/BudgetProgress';

const Analytics = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics & Budgets</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Deep dive into your financial habits and trends.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="col-span-1 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
           <SpendingPieChart />
        </div>
        <div className="col-span-1 h-full">
           <BudgetProgress />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 mb-8">
        <IncomeExpenseChart />
      </div>

      <div className="grid grid-cols-1 gap-8 mb-8">
        <MonthlyTrendChart />
      </div>

    </div>
  );
};

export default Analytics;
