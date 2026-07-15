import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShieldOff, FiHome, FiArrowLeft } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const AccessDenied = () => {
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  return (
    <motion.div 
      initial={animationsEnabled ? { opacity: 0, scale: 0.95 } : false}
      animate={animationsEnabled ? { opacity: 1, scale: 1 } : false}
      exit={animationsEnabled ? { opacity: 0, scale: 0.95 } : false}
      transition={{ duration: 0.3 }}
      className="min-h-[70vh] flex flex-col items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 p-8 md:p-12 max-w-lg w-full text-center relative overflow-hidden">
        
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 to-orange-500"></div>

        <motion.div 
          animate={animationsEnabled ? { rotate: [0, -10, 10, -10, 0] } : false}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-24 h-24 bg-red-100 dark:bg-red-900/30 text-red-500 mx-auto rounded-full flex items-center justify-center mb-6"
        >
          <FiShieldOff className="text-5xl" />
        </motion.div>

        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2">403</h1>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Access Denied</h2>
        
        <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          You do not have the required permissions to view this page. If you believe this is an error, please contact your system administrator.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-xl transition-colors focus:ring-2 focus:ring-gray-500 focus:outline-none"
          >
            <FiArrowLeft /> Go Back
          </button>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-md shadow-indigo-200 dark:shadow-none transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <FiHome /> Dashboard
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AccessDenied;
