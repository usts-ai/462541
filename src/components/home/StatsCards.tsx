import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaChartLine, FaRegClock, FaChartBar } from 'react-icons/fa';
import { kpiData } from '../../data/mockData';

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color, delay }) => {
  const isPositiveChange = change >= 0;
  
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
          </div>
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
            {icon}
          </div>
        </div>
        
        <div className="flex items-center mt-4">
          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${
            isPositiveChange 
              ? 'bg-green-100 text-green-600' 
              : 'bg-red-100 text-red-600'
          }`}>
            <span>
              {isPositiveChange ? '+' : ''}{change}%
            </span>
          </div>
          <p className="text-xs text-gray-500 ml-2">depuis le mois dernier</p>
        </div>
      </div>
    </motion.div>
  );
};

const StatsCards: React.FC = () => {
  const stats = [
    {
      title: 'Abonnés Actifs',
      value: kpiData.totalSubscribers.toLocaleString('fr-FR'),
      change: 12.4,
      icon: <FaUsers className="text-white text-xl" />,
      color: 'bg-[#E60023]',
    },
    {
      title: 'Flows Actifs',
      value: kpiData.activeFlows,
      change: 4.2,
      icon: <FaChartLine className="text-white text-xl" />,
      color: 'bg-[#FF6F00]',
    },
    {
      title: 'Taux d\'Ouverture',
      value: `${kpiData.averageOpenRate}%`,
      change: 8.7,
      icon: <FaRegClock className="text-white text-xl" />,
      color: 'bg-[#4CAF50]',
    },
    {
      title: 'Revenus du Mois',
      value: `${kpiData.monthlyRevenue.toLocaleString('fr-FR')} €`,
      change: -2.3,
      icon: <FaChartBar className="text-white text-xl" />,
      color: 'bg-[#9C27B0]',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
          color={stat.color}
          delay={index}
        />
      ))}
    </div>
  );
};

export default StatsCards;
