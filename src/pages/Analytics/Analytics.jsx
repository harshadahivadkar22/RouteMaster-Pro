import React from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const Analytics = () => {
  const { animationsEnabled } = useSettings();

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      exit={animationsEnabled ? { opacity: 0, y: -20 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto w-full"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Analytics Overview</h1>

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-6 flex flex-col items-center justify-center min-h-[40vh]">
        <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mb-4 text-indigo-600 dark:text-indigo-400">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Data Available Yet</h2>
        <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
          Once your application begins receiving traffic and routing events, analytics charts will appear here.
        </p>
      </div>
    </motion.div>
  );
};

export default Analytics;
