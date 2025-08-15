import React from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { monthlyPerformance } from '../../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const PerformanceChart: React.FC = () => {
  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: {
            family: "'Poppins', sans-serif",
            size: 12,
          },
          usePointStyle: true,
          boxWidth: 6,
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#333',
        bodyColor: '#666',
        borderColor: '#E60023',
        borderWidth: 1,
        padding: 10,
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              if (label.includes('Taux')) {
                label += context.parsed.y + '%';
              } else {
                label += context.parsed.y + ' €';
              }
            }
            return label;
          }
        }
      },
    },
    scales: {
      y: {
        position: 'left',
        ticks: {
          font: {
            family: "'Poppins', sans-serif",
          },
          callback: function(value) {
            return value + '%';
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      y1: {
        position: 'right',
        ticks: {
          font: {
            family: "'Poppins', sans-serif",
          },
          callback: function(value) {
            return value + ' €';
          }
        },
        grid: {
          display: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: "'Poppins', sans-serif",
          },
        },
      },
    },
  };

  const data: ChartData<'line'> = {
    labels: monthlyPerformance.map(item => item.date),
    datasets: [
      {
        label: 'Taux d\'ouverture',
        data: monthlyPerformance.map(item => item.openRate),
        borderColor: '#E60023',
        backgroundColor: 'rgba(230, 0, 35, 0.1)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y',
      },
      {
        label: 'Taux de clics',
        data: monthlyPerformance.map(item => item.clickRate),
        borderColor: '#FF6F00',
        backgroundColor: 'rgba(255, 111, 0, 0.1)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y',
      },
      {
        label: 'Revenus',
        data: monthlyPerformance.map(item => item.revenue / 1000), // Diviser par 1000 pour l'échelle
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        borderDash: [5, 5],
        fill: false,
        tension: 0.4,
        yAxisID: 'y1',
      },
    ],
  };

  return (
    <motion.div
      className="bg-white p-5 rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Performance Mensuelle</h3>
        <div className="flex space-x-2">
          <button className="px-3 py-1 text-xs rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors duration-200">
            3M
          </button>
          <button className="px-3 py-1 text-xs rounded-full bg-[#E60023] text-white">
            6M
          </button>
          <button className="px-3 py-1 text-xs rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors duration-200">
            1A
          </button>
        </div>
      </div>
      <div className="h-80">
        <Line options={options} data={data} />
      </div>
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="text-center p-2 rounded-lg bg-gray-50">
          <p className="text-xs text-gray-500">Taux d'ouverture moyen</p>
          <p className="text-lg font-semibold text-[#E60023]">35.7%</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-gray-50">
          <p className="text-xs text-gray-500">Taux de clics moyen</p>
          <p className="text-lg font-semibold text-[#FF6F00]">5.8%</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-gray-50">
          <p className="text-xs text-gray-500">Revenus générés</p>
          <p className="text-lg font-semibold text-[#4CAF50]">42 800 €</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
