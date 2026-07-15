import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../hooks/useAuth';
import { FiHome, FiUser, FiBarChart2, FiSettings, FiMail, FiLogOut, FiChevronLeft, FiChevronRight, FiShield } from 'react-icons/fi';
import { AnimatePresence } from 'framer-motion';

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar, animationsEnabled } = useSettings();
  const { isAuthenticated, currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Overview', path: '/dashboard/overview', icon: FiHome, roles: ['User', 'Admin'] },
    { label: 'Analytics', path: '/dashboard/analytics', icon: FiBarChart2, roles: ['User', 'Admin'] },
    { label: 'Users', path: '/dashboard/users', icon: FiUser, roles: ['User', 'Admin'] },
    { label: 'Reports', path: '/dashboard/reports', icon: FiBarChart2, roles: ['User', 'Admin'] },
    { label: 'Settings', path: '/dashboard/settings', icon: FiSettings, roles: ['User', 'Admin'] },
    { label: 'Profile', path: '/profile', icon: FiUser, roles: ['User', 'Admin'] },
    { label: 'Admin Panel', path: '/admin', icon: FiShield, roles: ['Admin'] },
  ];

  // Filter items based on auth state
  const visibleItems = menuItems.filter(item => {
    if (!isAuthenticated) return item.roles.includes('Public');
    return item.roles.includes(currentUser?.role);
  });

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? '80px' : '260px' }}
      transition={animationsEnabled ? { type: 'spring', stiffness: 300, damping: 30 } : { duration: 0 }}
      className="hidden lg:flex flex-col h-[calc(100vh-73px)] sticky top-[73px] bg-gray-50/80 dark:bg-gray-900/50 backdrop-blur-md border-r border-gray-100 dark:border-gray-800 transition-colors z-30"
    >
      <div className="flex-1 py-6 px-4 overflow-y-auto overflow-x-hidden space-y-2">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={sidebarCollapsed ? item.label : ''}
            className={({ isActive }) =>
              `flex items-center gap-4 px-3 py-3 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 group relative ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`text-xl flex-shrink-0 ${isActive ? 'text-white' : ''}`} />
                <AnimatePresence mode="wait">
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={animationsEnabled ? { opacity: 0, x: -10 } : false}
                      animate={animationsEnabled ? { opacity: 1, x: 0 } : false}
                      exit={animationsEnabled ? { opacity: 0, x: -10 } : false}
                      className="font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
        {isAuthenticated && (
          <button
            onClick={() => { logout(); navigate('/'); }}
            title={sidebarCollapsed ? 'Logout' : ''}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <FiLogOut className="text-xl flex-shrink-0" />
            {!sidebarCollapsed && <span className="font-medium whitespace-nowrap">Logout</span>}
          </button>
        )}

        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center py-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors focus:outline-none rounded-lg"
        >
          {sidebarCollapsed ? <FiChevronRight className="text-2xl" /> : <FiChevronLeft className="text-2xl" />}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
