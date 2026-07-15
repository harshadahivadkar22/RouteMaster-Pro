import React from 'react';
import { useLocation } from 'react-router-dom';
import { FiMapPin, FiFolder, FiFile, FiLayout } from 'react-icons/fi';

const CurrentRouteCard = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);
  
  // Determine Layout based on root path
  let currentLayout = 'PublicLayout';
  if (pathnames[0] === 'dashboard' || pathnames[0] === 'profile' || pathnames[0] === 'settings' || pathnames[0] === 'admin' || pathnames[0] === 'analytics') {
    currentLayout = 'DashboardLayout';
  } else if (pathnames[0] === 'login') {
    currentLayout = 'AuthLayout';
  }

  const parentRoute = pathnames.length > 0 ? `/${pathnames[0]}` : '/';
  const childRoute = pathnames.length > 1 ? `/${pathnames.join('/')}` : 'None';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <FiMapPin className="text-indigo-500" /> Current Route Panel
      </h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
            <FiLayout /> Current Layout
          </p>
          <div className="bg-gray-50 dark:bg-gray-900/50 px-3 py-2 rounded-lg text-sm font-medium text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
            {currentLayout}
          </div>
        </div>
        
        <div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
            <FiFolder /> Parent Route
          </p>
          <div className="bg-gray-50 dark:bg-gray-900/50 px-3 py-2 rounded-lg text-sm font-medium text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
            {parentRoute}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
            <FiFile /> Child Route
          </p>
          <div className="bg-indigo-50 dark:bg-indigo-900/20 px-3 py-2 rounded-lg text-sm font-bold text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800">
            {childRoute}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentRouteCard;
