import React from 'react';
import SummaryCards from '../components/Dashboard/SummaryCards';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import SpendingPieChart from '../components/Charts/SpendingPieChart';
import MonthlyTrendChart from '../components/Charts/MonthlyTrendChart';
import SmartInsights from '../components/Dashboard/SmartInsights';
import Skeleton from '../components/Common/Skeleton';
import { useFinance } from '../context/FinanceContext';
import { useAuth } from '../context/AuthContext';
import { Download, Plus, Sparkles, PieChart, TrendingUp, Receipt } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { transactions } = useFinance();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <div className="flex gap-3">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-36" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-24 rounded-3xl" />
          <Skeleton className="h-24 rounded-3xl" />
          <Skeleton className="h-24 rounded-3xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="h-80 rounded-3xl" />
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      </div>
    );
  }

  const firstName = user?.name ? user.name.split(' ')[0] : 'User';

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Financial Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, {firstName}!</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Link 
            to="/settings"
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm text-slate-700 dark:text-slate-200"
          >
            <Download size={18} />
            Export Data
          </Link>
          <Link 
            to="/transactions"
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-primary/20 transition-all shadow-md"
          >
            <Plus size={18} />
            Add Transaction
          </Link>
        </div>
      </div>
      
      {/* Summary Cards */}
      <SummaryCards />

      {/* Smart Insights Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Sparkles size={18} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Smart Insights</h2>
        </div>
        <SmartInsights />
      </section>
      
      {/* Spending Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-2 mb-6">
            <PieChart size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Spending by Category</h2>
          </div>
          <SpendingPieChart />
        </div>
        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Monthly Spending Trends</h2>
          </div>
          <MonthlyTrendChart />
        </div>
      </div>

      {/* Recent Transactions List */}
      <section className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Receipt size={20} className="text-primary" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h2>
          </div>
          <Link to="/transactions" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">See all</Link>
        </div>
        <RecentTransactions />
      </section>
    </div>
  );
};

export default Dashboard;
