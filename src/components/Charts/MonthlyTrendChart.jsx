import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useFinance } from '../../context/FinanceContext';
import { subMonths, format } from 'date-fns';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MonthlyTrendChart = () => {
  const { transactions, settings } = useFinance();
  
  // Get last 6 months data
  const months = Array.from({ length: 6 }).map((_, i) => {
    const d = subMonths(new Date(), 5 - i);
    return {
      key: format(d, 'yyyy-MM'),
      label: format(d, 'MMM'),
    };
  });

  const totals = months.map(m => {
    const monthTx = transactions.filter(t => {
       if (!t.date) return false;
       return t.date.startsWith(m.key);
    });
    
    return monthTx
      .filter(t => t.type === 'Expense')
      .reduce((acc, curr) => acc + Number(curr.amount), 0);
  });
  
  const isDarkMode = settings.theme === 'dark';
  const textColor = isDarkMode ? '#cbd5e1' : '#475569';
  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';

  const data = {
    labels: months.map(m => m.label),
    datasets: [
      {
        label: 'Expenses',
        data: totals,
        backgroundColor: '#10b77f',
        borderRadius: 4,
        barPercentage: 0.6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
             return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: gridColor,
          drawBorder: false,
        },
        ticks: {
          color: textColor,
          font: { family: "'Inter', sans-serif" },
          callback: (value) => '$' + value
        }
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: textColor,
          font: { family: "'Inter', sans-serif" }
        }
      }
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors h-full min-h-[300px] flex flex-col">
       <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">bar_chart</span>
        Monthly Spending Trends
      </h3>
      
      <div className="flex-1 w-full relative h-[250px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default MonthlyTrendChart;
