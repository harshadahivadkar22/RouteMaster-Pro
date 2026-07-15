import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FiActivity, FiShield, FiLayout, FiMoon, FiMonitor, FiCpu } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

const SystemHealthCard = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const { isDarkMode } = useTheme();
  const location = useLocation();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getResponsiveMode = () => {
    if (windowWidth < 640) return 'Mobile';
    if (windowWidth < 768) return 'Tablet';
    if (windowWidth < 1024) return 'Laptop';
    return 'Desktop';
  };

  const getLayoutType = () => {
    const path = location.pathname.split('/')[1];
    if (['dashboard', 'profile', 'settings', 'admin', 'analytics'].includes(path)) return 'Dashboard Layout';
    if (path === 'login' || path === '403') return 'Auth Layout';
    return 'Public Layout';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <FiActivity className="text-emerald-500" /> System Health
        </h3>
        <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-full flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> ONLINE
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <FiShield />
            </div>
            <span className="font-medium">Auth Status</span>
          </div>
          <span className={`font-bold ${isAuthenticated ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {isAuthenticated ? `Secure (${currentUser?.role})` : 'Public'}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <FiLayout />
            </div>
            <span className="font-medium">Active Layout</span>
          </div>
          <span className="font-bold text-gray-900 dark:text-white">{getLayoutType()}</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <FiMoon />
            </div>
            <span className="font-medium">Theme Mode</span>
          </div>
          <span className="font-bold text-gray-900 dark:text-white">{isDarkMode ? 'Dark' : 'Light'}</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <FiMonitor />
            </div>
            <span className="font-medium">Responsive</span>
          </div>
          <span className="font-bold text-gray-900 dark:text-white">{getResponsiveMode()}</span>
        </div>
        
        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-600 dark:text-rose-400">
              <FiCpu />
            </div>
            <span className="font-medium">Perf Mode</span>
          </div>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">Optimized</span>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthCard;
