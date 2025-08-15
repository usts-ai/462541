import React from 'react';
import { motion } from 'framer-motion';
import { recentCampaigns } from '../../data/mockData';
import { FaEnvelope, FaEye, FaMousePointer, FaShoppingCart } from 'react-icons/fa';

const RecentCampaigns: React.FC = () => {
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
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-5 h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Campagnes Récentes</h3>
        <motion.button
          className="text-sm font-medium text-[#E60023] hover:text-[#FF3351] flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Historique complet
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </motion.button>
      </div>
      
      <motion.div
        className="overflow-x-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Campagne
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date d'envoi
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ouverture
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Clics
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Conversion
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Revenus
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {recentCampaigns.map((campaign) => (
              <motion.tr 
                key={campaign.id}
                className="hover:bg-gray-50"
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-[#FFD1DC] rounded-full flex items-center justify-center text-[#E60023]">
                      <FaEnvelope />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{campaign.sentDate}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FaEye className="text-[#E60023] mr-2" />
                    <span className="text-sm font-medium">{campaign.openRate}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FaMousePointer className="text-[#FF6F00] mr-2" />
                    <span className="text-sm font-medium">{campaign.clickRate}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FaShoppingCart className="text-[#4CAF50] mr-2" />
                    <span className="text-sm font-medium">{campaign.conversionRate}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">{campaign.revenue.toLocaleString('fr-FR')} €</div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
      
      <div className="mt-4 flex justify-center">
        <motion.button
          className="bg-white border border-[#E60023] text-[#E60023] hover:bg-[#FFD1DC] text-sm font-medium py-2 px-4 rounded-full transition-colors duration-300 flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Créer une nouvelle campagne
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default RecentCampaigns;
