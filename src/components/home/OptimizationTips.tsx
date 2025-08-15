import React from 'react';
import { motion } from 'framer-motion';
import { optimizationTips } from '../../data/mockData';
import { FaLightbulb, FaArrowRight } from 'react-icons/fa';

const OptimizationTips: React.FC = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };
  
  const getImpactClass = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'fort':
        return 'bg-green-100 text-green-700';
      case 'très fort':
        return 'bg-[#FFD1DC] text-[#E60023]';
      case 'moyen':
        return 'bg-yellow-100 text-yellow-700';
      case 'faible':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };
  
  const getDifficultyClass = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'faible':
        return 'bg-green-100 text-green-700';
      case 'moyenne':
        return 'bg-yellow-100 text-yellow-700';
      case 'élevée':
        return 'bg-[#FFD1DC] text-[#E60023]';
      default:
        return 'bg-blue-100 text-blue-700';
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
        <div className="flex items-center">
          <FaLightbulb className="text-[#FF6F00] text-xl mr-2" />
          <h3 className="text-lg font-semibold text-gray-800">Conseils d'Optimisation</h3>
        </div>
        <motion.button
          className="text-sm font-medium text-[#E60023] hover:text-[#FF3351] flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tous les conseils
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
        {optimizationTips.map((tip) => (
          <motion.div
            key={tip.id}
            className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
            }}
          >
            <h4 className="font-medium text-gray-800 mb-2">{tip.title}</h4>
            <p className="text-sm text-gray-600 mb-3">{tip.description}</p>
            
            <div className="flex flex-wrap justify-between items-center mt-2">
              <div className="flex space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs ${getImpactClass(tip.impact)}`}>
                  Impact: {tip.impact}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyClass(tip.difficulty)}`}>
                  Difficulté: {tip.difficulty}
                </span>
              </div>
              
              <motion.button
                className="mt-2 sm:mt-0 text-xs flex items-center text-[#E60023] font-medium"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                Appliquer maintenant
                <FaArrowRight className="ml-1" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div
        className="mt-6 p-4 bg-gradient-to-r from-[#FFD1DC] to-[#FFF0F5] rounded-lg flex flex-col sm:flex-row justify-between items-center"
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
      >
        <div className="mb-4 sm:mb-0">
          <h4 className="font-medium text-gray-800">Besoin d'aide personnalisée ?</h4>
          <p className="text-sm text-gray-600">Nos experts peuvent analyser votre stratégie d'email marketing</p>
        </div>
        <motion.button
          className="bg-white border border-[#E60023] text-[#E60023] hover:bg-[#E60023] hover:text-white text-sm font-medium py-2 px-4 rounded-full transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Réserver une consultation
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default OptimizationTips;
