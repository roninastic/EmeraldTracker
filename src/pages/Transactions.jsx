import React, { useState } from 'react';
import TransactionTable from '../components/Transactions/TransactionTable';
import TransactionForm from '../components/Transactions/TransactionForm';
import { Plus } from 'lucide-react';

const Transactions = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Transactions History</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">View, filter, and manage all your historical records.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus size={18} />
          Add Transaction
        </button>
      </div>

      <TransactionTable />
      
      <TransactionForm 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
};

export default Transactions;
