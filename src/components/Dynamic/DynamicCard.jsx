import React from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { useNavigate } from 'react-router-dom';

const DynamicCard = ({ title, subtitle, path }) => {
  const { animationsEnabled } = useSettings();
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={animationsEnabled ? { y: -5 } : {}}
      onClick={() => navigate(path)}
      className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-sm border border-gray-100 dark:border-gray-700/50 cursor-pointer transition-colors hover:shadow-md"
    >
      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
    </motion.div>
  );
};

export default DynamicCard;
