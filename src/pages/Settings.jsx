import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Download, Trash2, Moon, Sun, Monitor } from 'lucide-react';

const Settings = () => {
  const { transactions, settings, updateSettings, clearData } = useFinance();

  const handleExportCSV = () => {
    if (transactions.length === 0) return alert('No data to export');
    
    const headers = ['id', 'date', 'type', 'category', 'amount', 'description', 'payment_method', 'created_at'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => [
        t.id, 
        t.date, 
        t.type, 
        t.category, 
        t.amount, 
        `"${t.description.replace(/"/g, '""')}"`, 
        t.payment_method, 
        t.created_at
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'emerald_tracker_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    if (transactions.length === 0) return alert('No data to export');
    
    const jsonContent = JSON.stringify(transactions, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'emerald_tracker_export.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClearData = () => {
    if (window.confirm('Are you SURE you want to clear all data? This cannot be undone.')) {
      clearData();
      alert('All data has been cleared.');
    }
  };

  const handleThemeChange = (theme) => {
    updateSettings({ theme });
  };

  return (
    <div className="animate-in fade-in duration-500 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your preferences and data.</p>
      </div>

      <div className="space-y-6">
        
        {/* Appearance Options */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Appearance</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button 
              onClick={() => handleThemeChange('light')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${settings.theme === 'light' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
            >
              <Sun size={24} className="mb-2" />
              <span className="font-semibold text-sm">Light Mode</span>
            </button>
            <button 
              onClick={() => handleThemeChange('dark')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${settings.theme === 'dark' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
            >
              <Moon size={24} className="mb-2" />
              <span className="font-semibold text-sm">Dark Mode</span>
            </button>
            <button 
              onClick={() => handleThemeChange('system')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${(!settings.theme || settings.theme === 'system') ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
            >
              <Monitor size={24} className="mb-2" />
              <span className="font-semibold text-sm">System Default</span>
            </button>
          </div>
        </section>

        {/* Data Options */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Data Management</h2>
          
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">Export to CSV</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Download your transactions for spreadsheets.</p>
              </div>
              <button 
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
               >
                <Download size={16} /> Export CSV
              </button>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">Export to JSON</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Download your raw data for programmers.</p>
              </div>
              <button 
                onClick={handleExportJSON}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
               >
                <Download size={16} /> Export JSON
              </button>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2">
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-500">Danger Zone</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Permanently delete all transactions and budgets.</p>
              </div>
              <button 
                onClick={handleClearData}
                className="flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm font-semibold hover:bg-red-200 dark:hover:bg-red-800/50 transition-colors"
               >
                <Trash2 size={16} /> Clear All Data
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Settings;
