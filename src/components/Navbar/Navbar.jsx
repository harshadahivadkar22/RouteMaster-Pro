import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useSettings } from '../../context/SettingsContext';
import { FiSun, FiMoon, FiMenu, FiX, FiUser } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Search from './Search';
import Notifications from './Notifications';
import ProfileMenu from './ProfileMenu';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { animationsEnabled } = useSettings();
  const { isAuthenticated } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <motion.nav 
      initial={animationsEnabled ? { y: -50 } : false}
      animate={animationsEnabled ? { y: 0 } : false}
      className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 transition-colors"
    >
      <div className="flex items-center justify-between p-4 max-w-screen-2xl mx-auto w-full">
        {/* Left: Branding */}
        <div className="flex items-center gap-4">
          <NavLink to="/" className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded p-1">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:bg-indigo-700 transition-colors">
              R
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block">
              RouteMaster Pro
            </span>
          </NavLink>
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <Search />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <div className="md:hidden">
            <Search />
          </div>
          
          <Notifications />
          
          <button
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {isDarkMode ? <FiSun className="text-xl text-yellow-400" /> : <FiMoon className="text-xl text-gray-600 dark:text-gray-300" />}
          </button>

          {isAuthenticated ? (
            <ProfileMenu />
          ) : (
            <button 
              onClick={() => navigate('/login')}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Sign In
            </button>
          )}

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {isMobileMenuOpen ? <FiX className="text-2xl text-gray-800 dark:text-white" /> : <FiMenu className="text-2xl text-gray-800 dark:text-white" />}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
