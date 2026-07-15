import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiInfo, FiUsers, FiMail } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const About = () => {
  const { animationsEnabled } = useSettings();
  const location = useLocation();

  const tabs = [
    { label: 'Company', path: '/about/company', icon: FiInfo },
    { label: 'Our Team', path: '/about/team', icon: FiUsers },
    { label: 'Contact', path: '/about/contact', icon: FiMail },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">About RouteMaster</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Discover our mission, meet the team behind the technology, and get in touch with us.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <nav className="inline-flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`
              }
            >
              <tab.icon className="text-lg" />
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 p-8 md:p-12 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={animationsEnabled ? { opacity: 0, scale: 0.98 } : false}
            animate={animationsEnabled ? { opacity: 1, scale: 1 } : false}
            exit={animationsEnabled ? { opacity: 0, scale: 0.98 } : false}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default About;
