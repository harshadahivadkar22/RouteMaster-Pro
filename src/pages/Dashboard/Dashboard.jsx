import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const Dashboard = () => {
  const { animationsEnabled } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  const searchRoutes = [
    { name: 'Overview', path: '/dashboard/overview' },
    { name: 'Analytics', path: '/dashboard/analytics' },
    { name: 'Users', path: '/dashboard/users' },
    { name: 'Reports', path: '/dashboard/reports' },
    { name: 'Settings', path: '/dashboard/settings' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.toLowerCase();
    const match = searchRoutes.find(route => route.name.toLowerCase().includes(term));
    if (match) {
      navigate(match.path);
      setSearchTerm('');
    } else {
      alert('No matching nested page found.');
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Portal</h2>
          <p className="text-gray-500 dark:text-gray-400">Navigate your nested workspace</p>
        </div>
        <form onSubmit={handleSearch} className="relative w-full md:w-64">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search dashboard pages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm text-gray-900 dark:text-white"
          />
        </form>
      </div>

      {/* Page Transitions for Outlet */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={animationsEnabled ? { opacity: 0, y: 10 } : false}
            animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
            exit={animationsEnabled ? { opacity: 0, y: -10 } : false}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;
