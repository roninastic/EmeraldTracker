import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { startOfMonth, subMonths, isWithinInterval } from 'date-fns';

const SmartInsights = () => {
  const { transactions, budgets, expenses } = useFinance();

  const insights = useMemo(() => {
    const list = [];
    
    // 1. Budget Overrun Check
    const budgetCategories = Object.keys(budgets);
    budgetCategories.forEach(cat => {
      const catSpent = transactions
        .filter(t => t.category === cat && t.type === 'Expense')
        .reduce((sum, t) => sum + Number(t.amount), 0);
      
      const limit = budgets[cat];
      if (catSpent > limit) {
        list.push({
          type: 'danger',
          icon: <AlertCircle className="text-red-500" size={20} />,
          message: `You've exceeded your ${cat} budget by $${(catSpent - limit).toFixed(2)}!`,
          title: 'Budget Alert'
        });
      } else if (catSpent > limit * 0.8) {
        list.push({
          type: 'warning',
          icon: <AlertCircle className="text-amber-500" size={20} />,
          message: `Watch out! You've used over 80% of your ${cat} budget.`,
          title: 'Budget Warning'
        });
      }
    });

    // 2. Trend Comparison (Current Month vs Last Month)
    const currentMonthStart = startOfMonth(new Date());
    const lastMonthStart = startOfMonth(subMonths(new Date(), 1));
    const lastMonthEnd = new Date(currentMonthStart.getTime() - 1);

    const currentMonthExpenses = transactions
      .filter(t => t.type === 'Expense' && new Date(t.date) >= currentMonthStart)
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const lastMonthExpenses = transactions
      .filter(t => t.type === 'Expense' && isWithinInterval(new Date(t.date), { start: lastMonthStart, end: lastMonthEnd }))
      .reduce((sum, t) => sum + Number(t.amount), 0);

    if (lastMonthExpenses > 0) {
      const diff = currentMonthExpenses - lastMonthExpenses;
      const percent = Math.abs((diff / lastMonthExpenses) * 100).toFixed(0);
      
      if (diff > 0) {
        list.push({
          type: 'info',
          icon: <TrendingUp className="text-red-500" size={20} />,
          message: `Your spending is up ${percent}% compared to this time last month.`,
          title: 'Spending Trend'
        });
      } else {
        list.push({
          type: 'success',
          icon: <TrendingDown className="text-primary" size={20} />,
          message: `Great job! You've spent ${percent}% less than last month so far.`,
          title: 'Savings Trend'
        });
      }
    }

    // Default insight if list is empty
    if (list.length === 0) {
      list.push({
        type: 'info',
        icon: <Sparkles className="text-primary" size={20} />,
        message: "Start adding more transactions and budgets to see personalized insights!",
        title: 'Ready to go'
      });
    }

    return list.slice(0, 3); // Top 3 insights
  }, [transactions, budgets]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {insights.map((insight, index) => (
        <div 
          key={index}
          className="bg-white dark:bg-card-dark p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-start gap-4 transition-all hover:shadow-md animate-fade-in-up"
          style={{ animationDelay: `${index * 150}ms` }}
        >
          <div className="mt-1 flex-shrink-0">
            {insight.icon}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{insight.title}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {insight.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SmartInsights;
