import React from 'react';
import { motion } from 'framer-motion';
import { automatedFlows } from '../../data/mockData';
import { FaPlay, FaPause, FaEllipsisV } from 'react-icons/fa';

const AutomatedFlows: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'paused':
        return 'bg-yellow-500';
      case 'draft':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Onboarding':
        return 'bg-blue-100 text-blue-700';
      case 'Recovery':
        return 'bg-[#FFD1DC] text-[#E60023]';
      case 'Re-engagement':
        return 'bg-purple-100 text-purple-700';
      case 'Nurture':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-5"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Flows Automatisés</h3>
        <motion.button
          className="text-sm font-medium text-[#E60023] hover:text-[#FF3351] flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tous les flows
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </motion.button>
      </div>
      
      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {automatedFlows.map((flow, index) => (
          <motion.div
            key={flow.id}
            className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
          >
            <div className="flex flex-col md:flex-row justify-between">
              <div className="flex items-start md:items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(flow.status)} mt-1.5 md:mt-0`}></div>
                <div>
                  <div className="flex items-center">
                    <h4 className="font-medium text-gray-800">{flow.name}</h4>
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${getTypeColor(flow.type)}`}>
                      {flow.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {flow.performance.sent} emails envoyés | 
                    <span className="text-[#E60023] font-medium ml-1">
                      {flow.performance.revenue.toLocaleString('fr-FR')} €
                    </span> générés
                  </p>
                </div>
              </div>
              
              <div className="flex items-center mt-3 md:mt-0">
                <div className="flex space-x-4 mr-6">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Ouverture</p>
                    <p className="font-medium">{flow.performance.openRate}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Clics</p>
                    <p className="font-medium">{flow.performance.clickRate}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Conversion</p>
                    <p className="font-medium">{flow.performance.conversionRate}%</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <motion.button
                    className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {flow.status === 'active' ? (
                      <FaPause size={14} className="text-gray-600" />
                    ) : (
                      <FaPlay size={14} className="text-gray-600" />
                    )}
                  </motion.button>
                  <motion.button
                    className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaEllipsisV size={14} className="text-gray-600" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default AutomatedFlows;
