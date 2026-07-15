import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSettings, FiUser, FiMoon, FiShield, FiBell } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const Settings = () => {
  const { animationsEnabled } = useSettings();
  const location = useLocation();

  const tabs = [
    { label: 'General', path: '/settings/general', icon: FiSettings },
    { label: 'Account', path: '/settings/account', icon: FiUser },
    { label: 'Theme', path: '/settings/theme', icon: FiMoon },
    { label: 'Privacy', path: '/settings/privacy', icon: FiShield },
    { label: 'Notifications', path: '/settings/notifications', icon: FiBell },
  ];

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Application Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">Configure RouteMaster Pro to suit your workflow.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-64 flex-shrink-0">
          <nav className="flex flex-col space-y-1 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700/50">
            {tabs.map((tab) => (
              <NavLink
                key={tab.path}
                to={tab.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                  }`
                }
              >
                <tab.icon className="text-lg" />
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </div>
        
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-6 md:p-8 min-h-[500px]">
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
    </div>
  );
};

export default Settings;
