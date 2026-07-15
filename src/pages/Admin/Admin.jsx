import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiDatabase, FiSettings, FiActivity } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const Admin = () => {
  const { animationsEnabled } = useSettings();

  const adminStats = [
    { title: 'Total Users', value: '1,245', icon: FiUsers, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'System Load', value: '24%', icon: FiActivity, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Database Size', value: '450 GB', icon: FiDatabase, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
    { title: 'API Requests', value: '12.4k/hr', icon: FiSettings, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
  ];

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      exit={animationsEnabled ? { opacity: 0, y: -20 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto w-full"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Control Panel</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">System overview and management tools.</p>
        </div>
        <div className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-bold rounded-lg flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          Super Admin Access
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {adminStats.map((stat, idx) => (
          <motion.div 
            key={idx}
            whileHover={animationsEnabled ? { y: -5 } : false}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="text-xl" />
              </div>
            </div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-1">{stat.value}</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">System Alerts</h2>
        <div className="space-y-4">
          <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-800 dark:text-amber-300 flex items-center gap-3">
            <FiActivity className="text-xl flex-shrink-0" />
            <p>Database backup scheduled to run in 2 hours.</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-gray-300 flex items-center gap-3">
            <FiSettings className="text-xl flex-shrink-0" />
            <p>Node 3 completed routine maintenance.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Admin;
