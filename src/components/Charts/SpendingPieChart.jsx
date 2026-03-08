import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useFinance } from '../../context/FinanceContext';

ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingPieChart = () => {
  const { transactions, settings } = useFinance();
  
  // Filter for expenses only
  const expenses = transactions.filter(t => t.type === 'Expense');
  
  // Group by category
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const labels = Object.keys(categoryTotals);
  const data = Object.values(categoryTotals);
  
  const isDarkMode = settings.theme === 'dark';
  const textColor = isDarkMode ? '#cbd5e1' : '#475569';

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          '#10b77f', // primary
          '#0ea5e9', // sky
          '#f59e0b', // amber
          '#ec4899', // pink
          '#8b5cf6', // violet
          '#64748b', // slate
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: textColor,
          font: {
            family: "'Inter', sans-serif",
            size: 12
          },
          usePointStyle: true,
          padding: 20
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed !== null) {
              label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed);
            }
            return label;
          }
        }
      }
    },
  };

  return (
    <div className="w-full h-[300px] flex flex-col">
      {expenses.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-500 dark:text-slate-400">
          No expense data to display
        </div>
      ) : (
        <div className="flex-1 relative w-full h-full">
          <Pie data={chartData} options={options} />
        </div>
      )}
    </div>
  );
};

export default SpendingPieChart;
