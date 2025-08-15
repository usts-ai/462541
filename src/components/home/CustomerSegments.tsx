import React from 'react';
import { motion } from 'framer-motion';
import { customerSegments } from '../../data/mockData';
import { FaUserFriends, FaUserTag, FaUsers } from 'react-icons/fa';

const CustomerSegments: React.FC = () => {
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
      transition: { duration: 0.3 }
    }
  };

  // Icônes pour chaque segment
  const segmentIcons = [
    <FaUserFriends className="text-[#E60023]" size={20} />,
    <FaUserTag className="text-[#FF6F00]" size={20} />,
    <FaUsers className="text-[#4CAF50]" size={20} />
  ];

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-5 h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-800">Segments Clients</h3>
        <motion.button
          className="text-sm font-medium text-[#E60023] hover:text-[#FF3351] flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Gérer les segments
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </motion.button>
      </div>

      <motion.div
        className="grid gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {customerSegments.map((segment, index) => (
          <motion.div
            key={segment.id}
            className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-all duration-300"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
            }}
          >
            <div className="flex items-start">
              <div className="mr-4 mt-1 p-2 bg-gray-100 rounded-full">
                {segmentIcons[index]}
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">{segment.name}</h4>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {segment.criteria.map((criterion, idx) => (
                        <span 
                          key={idx} 
                          className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                        >
                          {criterion}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-2 sm:mt-0 flex items-center bg-[#FFD1DC] px-3 py-1 rounded-full">
                    <span className="font-medium text-[#E60023]">{segment.count.toLocaleString('fr-FR')}</span>
                    <span className="text-xs text-gray-600 ml-1">contacts</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">
                    Mise à jour : {segment.lastUpdated}
                  </span>
                  
                  <div className="flex space-x-2">
                    <motion.button
                      className="text-xs bg-[#E60023] text-white px-3 py-1 rounded-full"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Envoyer email
                    </motion.button>
                    <motion.button
                      className="text-xs border border-gray-200 text-gray-600 px-3 py-1 rounded-full"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Analyser
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div 
        className="mt-4 pt-4 border-t border-gray-100 flex justify-center"
        variants={itemVariants}
      >
        <motion.button
          className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium py-2 px-4 rounded-full transition-colors duration-300 flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Créer un nouveau segment
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default CustomerSegments;
