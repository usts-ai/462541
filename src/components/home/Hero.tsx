import React from 'react';
import { motion } from 'framer-motion';
import { FaChartLine } from 'react-icons/fa';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#E60023] to-[#FF6F00] opacity-80"></div>
      </div>
      
      <div className="relative container mx-auto px-4 py-16 md:py-20">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8 md:mb-0 md:w-3/5">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Bonjour Caroline,
              </h1>
              <p className="text-xl md:text-2xl font-light mb-6">
                Bienvenue sur votre tableau de bord Klaviyo
              </p>
            </motion.div>
            
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="flex items-start">
                <FaChartLine className="mt-1 mr-3 text-xl" />
                <div>
                  <p className="font-medium">Performance du mois</p>
                  <p className="text-sm text-white/80">
                    Vos campagnes email ont généré <span className="font-semibold">42 800 €</span> ce mois-ci,
                    <span className="font-semibold ml-1">+8.3%</span> par rapport au mois dernier.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <motion.button
                className="bg-white text-[#E60023] hover:bg-gray-100 py-2 px-6 rounded-full font-medium flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Créer une campagne
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
              </motion.button>
              <motion.button
                className="bg-transparent border border-white text-white hover:bg-white/10 py-2 px-6 rounded-full font-medium flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Voir les rapports
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </motion.button>
            </motion.div>
          </div>
          
          <motion.div 
            className="md:w-2/5 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, type: "spring", stiffness: 100 }}
          >
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <div className="w-36 h-36 md:w-52 md:h-52 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <div className="w-28 h-28 md:w-40 md:h-40 bg-white rounded-full flex flex-col items-center justify-center text-[#E60023] p-4">
                    <span className="text-3xl md:text-4xl font-bold">35.7%</span>
                    <span className="text-sm text-gray-600 text-center mt-1">Taux d'ouverture moyen</span>
                  </div>
                </div>
              </div>
              
              <motion.div 
                className="absolute -top-4 -right-4 bg-[#FF6F00] rounded-full p-3 shadow-lg"
                animate={{ 
                  y: [0, -8, 0],
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut"
                }}
              >
                <span className="text-sm font-bold">+8.7%</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
