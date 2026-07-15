import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiShield, FiSettings, FiActivity } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const Profile = () => {
  const { animationsEnabled } = useSettings();
  const location = useLocation();

  const tabs = [
    { label: 'Account', path: '/profile/account', icon: FiUser },
    { label: 'Security', path: '/profile/security', icon: FiShield },
    { label: 'Preferences', path: '/profile/preferences', icon: FiSettings },
    { label: 'Activity', path: '/profile/activity', icon: FiActivity },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Profile</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your personal information and preferences.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700/50 overflow-hidden mb-6">
        <div className="flex border-b border-gray-100 dark:border-gray-700 overflow-x-auto">
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors relative whitespace-nowrap focus:outline-none focus:ring-inset focus:ring-2 focus:ring-indigo-500 ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700/30'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <tab.icon className="text-lg" />
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="profileTabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
        
        <div className="p-6 md:p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={animationsEnabled ? { opacity: 0, x: -10 } : false}
              animate={animationsEnabled ? { opacity: 1, x: 0 } : false}
              exit={animationsEnabled ? { opacity: 0, x: 10 } : false}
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

export default Profile;
