import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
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
      transition: { duration: 0.5 }
    }
  };

  const socialIcons = [
    { icon: <FaFacebook />, label: 'Facebook' },
    { icon: <FaTwitter />, label: 'Twitter' },
    { icon: <FaInstagram />, label: 'Instagram' },
    { icon: <FaLinkedin />, label: 'LinkedIn' },
    { icon: <FaEnvelope />, label: 'Email' },
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-10 mt-16">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold flex items-center">
              <span className="text-[#E60023] mr-1">K</span>
              <span className="text-white">laviyo</span>
              <span className="text-[#E60023] ml-1">Hub</span>
            </h3>
            <p className="text-gray-300 text-sm">
              Solutions de marketing par email avancées pour les entreprises e-commerce. 
              Optimisez vos campagnes, automatisez vos flows et augmentez vos ventes.
            </p>
            <motion.div
              className="flex space-x-4 pt-2"
              initial="hidden"
              whileInView="visible"
              variants={containerVariants}
            >
              {socialIcons.map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-[#E60023] transition-colors duration-300"
                  whileHover={{ scale: 1.2, color: '#E60023' }}
                  whileTap={{ scale: 0.9 }}
                  variants={itemVariants}
                  aria-label={item.label}
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-semibold text-lg border-b border-gray-700 pb-2">Solutions</h3>
            <ul className="space-y-2 text-sm">
              {['Email Marketing', 'Automatisation', 'Segmentation', 'Analytics', 'Intégrations'].map((item, index) => (
                <li key={index}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-[#E60023] transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-semibold text-lg border-b border-gray-700 pb-2">Ressources</h3>
            <ul className="space-y-2 text-sm">
              {['Blog', 'Tutoriels', 'Documentation', 'Webinaires', 'Études de cas'].map((item, index) => (
                <li key={index}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-[#E60023] transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="font-semibold text-lg border-b border-gray-700 pb-2">Contact</h3>
            <p className="text-sm text-gray-300">
              Vous avez des questions sur notre plateforme ? N'hésitez pas à nous contacter !
            </p>
            <motion.div
              className="mt-4"
              whileHover={{ scale: 1.02 }}
            >
              <motion.button
                className="bg-[#E60023] hover:bg-[#FF3351] text-white py-2 px-4 rounded-full text-sm font-medium transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Demander une démo
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 pt-6 border-t border-gray-800 text-center text-sm text-gray-400"
          variants={itemVariants}
        >
          <p>© {new Date().getFullYear()} KlaviyoHub. Tous droits réservés.</p>
          <div className="mt-2 flex justify-center space-x-6">
            {['Conditions d\'utilisation', 'Politique de confidentialité', 'Mentions légales'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="hover:text-[#E60023] transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
