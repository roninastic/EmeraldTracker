import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useFinance } from '../../context/FinanceContext';
import { format, subMonths } from 'date-fns';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const IncomeExpenseChart = () => {
  const { transactions, settings } = useFinance();
  
  // Get last 6 months data
  const months = Array.from({ length: 6 }).map((_, i) => {
    const d = subMonths(new Date(), 5 - i);
    return {
      key: format(d, 'yyyy-MM'),
      label: format(d, 'MMM'),
    };
  });

  const incomeData = months.map(m => {
    return transactions
      .filter(t => t.type === 'Income' && t.date && t.date.startsWith(m.key))
      .reduce((acc, curr) => acc + Number(curr.amount), 0);
  });

  const expenseData = months.map(m => {
    return transactions
      .filter(t => t.type === 'Expense' && t.date && t.date.startsWith(m.key))
      .reduce((acc, curr) => acc + Number(curr.amount), 0);
  });
  
  const isDarkMode = settings.theme === 'dark';
  const textColor = isDarkMode ? '#cbd5e1' : '#475569';
  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';

  const data = {
    labels: months.map(m => m.label),
    datasets: [
      {
        label: 'Income',
        data: incomeData,
        borderColor: '#10b77f',
        backgroundColor: 'rgba(16, 183, 127, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#10b77f',
      },
      {
        label: 'Expenses',
        data: expenseData,
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#ef4444',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
          usePointStyle: true,
          font: { family: "'Inter', sans-serif" }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: (context) => {
             return `${context.dataset.label}: ` + new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: gridColor, drawBorder: false },
        ticks: { color: textColor, font: { family: "'Inter', sans-serif" }, callback: (value) => '$' + value }
      },
      x: {
        grid: { display: false, drawBorder: false },
        ticks: { color: textColor, font: { family: "'Inter', sans-serif" } }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors h-full min-h-[350px] flex flex-col">
       <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">monitoring</span>
        Income vs Expenses
      </h3>
      
      <div className="flex-1 w-full relative h-[300px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default IncomeExpenseChart;
