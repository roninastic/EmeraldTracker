import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Receipt, 
  PieChart, 
  Settings as SettingsIcon,
  Search,
  Bell,
  Plus,
  LogOut
} from 'lucide-react';
import TransactionForm from '../Transactions/TransactionForm';
import { useAuth } from '../../context/AuthContext';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Transactions', path: '/transactions', icon: Receipt },
    { name: 'Analytics', path: '/analytics', icon: PieChart },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 lg:px-10 py-3 sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-3xl">payments</span>
              <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Emerald Tracker</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = location.pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-sm font-semibold leading-normal transition-colors ${
                      isActive 
                        ? 'text-primary' 
                        : 'text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          
          <div className="flex flex-1 justify-end gap-4 items-center">
            {/* Search Bar - Hidden on small screens */}
            <label className="hidden sm:flex flex-col min-w-40 h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-100 dark:bg-slate-800 border-none">
                <div className="text-slate-500 flex items-center justify-center pl-3">
                  <Search size={18} />
                </div>
                <input 
                  className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 text-sm placeholder:text-slate-500 dark:text-white" 
                  placeholder="Search transactions..."
                />
              </div>
            </label>
            
            {/* Notification Bell */}
            <button className="flex items-center justify-center p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors animate-scale-in">
              <Bell size={20} />
            </button>
            
            {/* Avatar Profile */}
            <div className="group relative">
               <div 
                 className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20 bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden cursor-pointer" 
               >
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`} alt="User Profile" className="w-full h-full object-cover" />
               </div>
               <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-2">
                 <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 mb-1">
                   <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
                   <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                 </div>
                 <button 
                   onClick={logout}
                   className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors font-medium"
                 >
                   <LogOut size={16} /> Logout
                 </button>
               </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 px-4 lg:px-10 py-8 max-w-[1400px] mx-auto w-full pb-24 md:pb-8 animate-fade-in-up">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 z-50 px-6 py-3 pb-safe">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
             const isActive = location.pathname.startsWith(item.path);
             const Icon = item.icon;
             return (
               <Link
                 key={item.name}
                 to={item.path}
                 className={`flex flex-col items-center justify-center gap-1 min-w-[60px] ${
                   isActive 
                     ? 'text-primary' 
                     : 'text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary'
                 }`}
               >
                 <Icon size={20} className={isActive ? 'stroke-[2.5px]' : ''} />
                 <span className="text-[10px] font-medium">{item.name}</span>
               </Link>
             );
          })}
        </div>
      </nav>
      
      {/* Floating Action Button for Mobile */}
      <button 
         onClick={() => setIsAddModalOpen(true)}
         className="fixed bottom-20 right-6 md:hidden size-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center z-[60] hover:scale-105 active:scale-95 transition-transform"
      >
         <Plus size={28} />
      </button>

      {/* Global Add Transaction Modal */}
      <TransactionForm isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};

export default Layout;
