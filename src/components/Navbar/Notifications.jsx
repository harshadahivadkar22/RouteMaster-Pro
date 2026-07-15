import React, { useState, useRef, useEffect } from 'react';
import { FiBell } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const Notifications = () => {
  const [isOpen, setIsOpen] = useState(false);
  const notifRef = useRef(null);
  const { animationsEnabled } = useSettings();

  const notifications = [
    { id: 1, title: 'Welcome to RouteMaster', time: 'Just now' },
    { id: 2, title: 'Profile Updated', time: '2 hours ago' },
    { id: 3, title: 'Settings Synced', time: '1 day ago' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={notifRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 relative"
      >
        <FiBell className="text-xl text-gray-600 dark:text-gray-300" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-gray-800"></span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={animationsEnabled ? { opacity: 0, scale: 0.95, transformOrigin: 'top right' } : false}
            animate={animationsEnabled ? { opacity: 1, scale: 1 } : false}
            exit={animationsEnabled ? { opacity: 0, scale: 0.95 } : false}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50"
          >
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 font-semibold text-gray-800 dark:text-white">
              Notifications
            </div>
            <ul className="max-h-64 overflow-y-auto">
              {notifications.map(notif => (
                <li key={notif.id} className="p-4 border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                  <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200">{notif.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notif.time}</p>
                </li>
              ))}
            </ul>
            <div className="p-3 text-center border-t border-gray-100 dark:border-gray-700">
              <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">Mark all as read</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Notifications;
