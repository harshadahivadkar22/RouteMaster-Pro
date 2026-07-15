import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLayers, FiNavigation, FiLink, FiCheckCircle } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const StatisticsCards = () => {
  const location = useLocation();
  const { animationsEnabled } = useSettings();

  const stats = [
    { title: 'Total Pages', value: '9', icon: FiLayers, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'Active Route', value: location.pathname, icon: FiNavigation, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
    { title: 'Router Status', value: 'Online', icon: FiCheckCircle, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Framework', value: 'React v18', icon: FiLink, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={animationsEnabled ? container : {}}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
    >
      {stats.map((stat, index) => (
        <motion.div 
          key={index}
          variants={animationsEnabled ? item : {}}
          whileHover={animationsEnabled ? { y: -5 } : {}}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700/50 flex items-center gap-4 transition-colors"
        >
          <div className={`p-4 rounded-full ${stat.bg} ${stat.color}`}>
            <stat.icon className="text-2xl" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{stat.title}</p>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate">{stat.value}</h3>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StatisticsCards;
