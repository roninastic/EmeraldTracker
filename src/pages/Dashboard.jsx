import React from 'react';
import SummaryCards from '../components/Dashboard/SummaryCards';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import SpendingPieChart from '../components/Charts/SpendingPieChart';
import MonthlyTrendChart from '../components/Charts/MonthlyTrendChart';
import { Download, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Financial Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Link 
            to="/settings"
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm text-slate-700 dark:text-slate-200"
          >
            <Download size={18} />
            Export Data
          </Link>
          <Link 
            to="/transactions"
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors shadow-md"
          >
            <Plus size={18} />
            Add Transaction
          </Link>
        </div>
      </div>
      
      {/* Summary Cards */}
      <SummaryCards />
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <MonthlyTrendChart />
        </div>
        <div className="lg:col-span-1">
          <SpendingPieChart />
        </div>
      </div>
      
      {/* Spending Insights Alert */}
      <div className="bg-primary/10 border border-primary/20 rounded-xl p-5 mb-8 flex flex-col md:flex-row md:items-center gap-4 transition-colors">
        <div className="p-2 bg-primary text-white rounded-lg flex-shrink-0">
          <span className="material-symbols-outlined">lightbulb</span>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-slate-900 dark:text-white mb-1">Smart Insights</h4>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
             Start adding your transactions and I will generate AI-powered insights for you here!
          </p>
        </div>
        <Link to="/analytics" className="text-primary font-bold text-sm hover:underline whitespace-nowrap">
          View Analytics
        </Link>
      </div>

      {/* Recent Transactions List */}
      <RecentTransactions />
    </div>
  );
};

export default Dashboard;
