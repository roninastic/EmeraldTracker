import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { format } from 'date-fns';
import { Edit2, Trash2, ArrowUpDown, Search } from 'lucide-react';
import TransactionForm from './TransactionForm';

const TransactionTable = () => {
  const { transactions, deleteTransaction } = useFinance();
  
  // States for filtering & sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // Modal state
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Derived filtered & sorted data
  const processedTransactions = useMemo(() => {
    let result = [...transactions];
    
    // Filtering
    if (searchTerm) {
      result = result.filter(t => 
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterType !== 'All') {
      result = result.filter(t => t.type === filterType);
    }
    if (filterCategory !== 'All') {
      result = result.filter(t => t.category === filterCategory);
    }
    
    // Sorting
    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    
    return result;
  }, [transactions, searchTerm, filterType, filterCategory, sortConfig]);

  // Pagination bounds
  const totalPages = Math.ceil(processedTransactions.length / itemsPerPage);
  const displayedTransactions = processedTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const handleEdit = (tx) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };
  
  const closeEditModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const formatCurrency = (amount, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return type === 'Expense' ? `-${formatted}` : `+${formatted}`;
  };

  const categories = ['All', ...new Set(transactions.map(t => t.category))];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
      
      {/* Filters and Search Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        
        <div className="flex w-full lg:max-w-md flex-1 items-stretch rounded-lg bg-slate-100 dark:bg-slate-800 border-none transition-colors">
          <div className="text-slate-500 flex items-center justify-center pl-3">
            <Search size={18} />
          </div>
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 text-sm placeholder:text-slate-500 dark:text-white" 
            placeholder="Search transactions..."
          />
        </div>

        <div className="flex flex-wrap gap-3 w-full lg:w-auto">
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="form-select flex-1 lg:flex-none text-xs font-medium rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary text-slate-800 dark:text-slate-200"
          >
            {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
          </select>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="form-select flex-1 lg:flex-none text-xs font-medium rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary text-slate-800 dark:text-slate-200"
          >
            <option value="All">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onClick={() => handleSort('date')}>
                <div className="flex items-center gap-1">Date <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onClick={() => handleSort('description')}>
                <div className="flex items-center gap-1">Description <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onClick={() => handleSort('category')}>
                <div className="flex items-center gap-1">Category <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-right" onClick={() => handleSort('amount')}>
                <div className="flex items-center justify-end gap-1">Amount <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {displayedTransactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                  <p className="text-lg font-medium mb-1">No transactions found</p>
                  <p className="text-sm">Try adjusting your search or filters</p>
                </td>
              </tr>
            ) : (
              displayedTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white whitespace-nowrap">
                    {format(new Date(tx.date), 'MMM d, yyyy')}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900 dark:text-white">{tx.description}</span>
                      <span className="text-xs text-slate-400">{tx.payment_method}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-full uppercase ${
                        tx.type === 'Income' 
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                          : 'bg-primary/10 text-primary'
                      }`}>
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-bold ${tx.type === 'Income' ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                      {formatCurrency(tx.amount, tx.type)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                       <button onClick={() => handleEdit(tx)} className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                         <Edit2 size={16} />
                       </button>
                       <button onClick={() => deleteTransaction(tx.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors">
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Container */}
      {totalPages > 1 && (
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-semibold text-slate-900 dark:text-white">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-slate-900 dark:text-white">{Math.min(currentPage * itemsPerPage, processedTransactions.length)}</span> of <span className="font-semibold text-slate-900 dark:text-white">{processedTransactions.length}</span> Results
          </span>
          <div className="flex gap-1">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200"
            >
              Prev
            </button>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Edit Form Modal */}
      <TransactionForm isOpen={isModalOpen} onClose={closeEditModal} initialData={editingTransaction} />
    </div>
  );
};

export default TransactionTable;
