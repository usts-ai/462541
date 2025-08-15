import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaUserCircle, FaSearch, FaCog } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <motion.div
            className="text-xl font-bold flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-[#E60023] mr-1">K</span>
            <span className={scrolled ? "text-gray-800" : "text-white"}>laviyo</span>
            <span className="text-[#E60023] ml-1">Hub</span>
          </motion.div>
          
          <nav className="hidden md:flex ml-10">
            {['Dashboard', 'Campagnes', 'Flows', 'Segments', 'Rapports'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className={`mx-3 font-medium text-sm ${
                  scrolled ? 'text-gray-700 hover:text-[#E60023]' : 'text-white hover:text-[#FFD1DC]'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <motion.div 
            className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1"
            whileHover={{ scale: 1.05 }}
          >
            <FaSearch className="text-gray-500" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="bg-transparent border-0 focus:outline-none text-sm px-2 w-32 lg:w-40"
            />
          </motion.div>
          
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaBell className={scrolled ? "text-gray-700" : "text-white"} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E60023] rounded-full flex items-center justify-center text-white text-xs">
              3
            </span>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaCog className={scrolled ? "text-gray-700" : "text-white"} />
          </motion.div>

          <motion.div 
            className="flex items-center cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <FaUserCircle className={`text-2xl ${scrolled ? "text-gray-700" : "text-white"}`} />
            <span className={`ml-2 text-sm font-medium hidden md:inline ${
              scrolled ? "text-gray-700" : "text-white"
            }`}>
              Caroline S.
            </span>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
