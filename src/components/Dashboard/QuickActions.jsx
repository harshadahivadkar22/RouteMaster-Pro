import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiUser, FiSettings, FiMail, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const QuickActions = () => {
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  const actions = [
    { label: 'Overview', path: '/dashboard/overview', icon: FiHome, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' },
    { label: 'Analytics', path: '/dashboard/analytics', icon: FiUser, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' },
    { label: 'Users', path: '/dashboard/users', icon: FiUser, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' },
    { label: 'Reports', path: '/dashboard/reports', icon: FiMail, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' },
    { label: 'Settings', path: '/dashboard/settings', icon: FiSettings, color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' },
  ];

  return (
    <motion.div 
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700/50"
    >
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="flex flex-wrap gap-3 mb-6">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => navigate(action.path)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${action.color} hover:shadow-md`}
          >
            <action.icon /> {action.label}
          </button>
        ))}
      </div>
      <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          <FiArrowLeft /> Back
        </button>
        <button
          onClick={() => navigate(1)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Forward <FiArrowRight />
        </button>
      </div>
    </motion.div>
  );
};

export default QuickActions;
