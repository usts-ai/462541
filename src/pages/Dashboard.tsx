import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/ui/Header';
import Footer from '../components/ui/Footer';
import Hero from '../components/home/Hero';
import StatsCards from '../components/home/StatsCards';
import PerformanceChart from '../components/home/PerformanceChart';
import AutomatedFlows from '../components/home/AutomatedFlows';
import RecentCampaigns from '../components/home/RecentCampaigns';
import CustomerSegments from '../components/home/CustomerSegments';
import OptimizationTips from '../components/home/OptimizationTips';

const Dashboard: React.FC = () => {
  useEffect(() => {
    document.title = 'KlaviyoHub - Dashboard';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatsCards />
        </motion.div>
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <PerformanceChart />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CustomerSegments />
          </motion.div>
        </div>
        
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AutomatedFlows />
        </motion.div>
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <RecentCampaigns />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <OptimizationTips />
          </motion.div>
        </div>
        
        <motion.div
          className="mt-12 mb-10 p-6 bg-white rounded-xl shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Prêt à optimiser votre stratégie email ?</h3>
              <p className="text-gray-600">Découvrez comment nos solutions avancées peuvent vous aider à augmenter vos conversions.</p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <motion.button
                className="bg-[#E60023] text-white hover:bg-[#FF3351] py-2 px-6 rounded-full font-medium flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Planifier une démo
              </motion.button>
              <motion.button
                className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-2 px-6 rounded-full font-medium flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Consulter nos ressources
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
