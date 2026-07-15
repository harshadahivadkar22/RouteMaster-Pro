import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const Breadcrumb = () => {
  const location = useLocation();
  const { animationsEnabled } = useSettings();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Helper to format breadcrumb names (especially for dynamic IDs)
  const formatBreadcrumbName = (name, index, pathnames) => {
    // Check if the current segment is likely an ID (e.g. number)
    const isId = !isNaN(name) || name.length > 2;
    if (index > 0 && isId) {
      const parent = pathnames[index - 1];
      // Singularize parent category for display
      let singular = parent;
      if (parent.endsWith('ies')) singular = parent.replace('ies', 'y');
      else if (parent.endsWith('s')) singular = parent.slice(0, -1);
      
      const formattedParent = singular.charAt(0).toUpperCase() + singular.slice(1);
      return `${formattedParent} ${name}`;
    }
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  return (
    <nav aria-label="breadcrumb" className="mb-6 flex items-center text-sm text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md px-4 py-2 rounded-lg w-fit border border-gray-100 dark:border-gray-800">
      <ol className="flex items-center space-x-2">
        <motion.li
          initial={animationsEnabled ? { opacity: 0, x: -10 } : false}
          animate={animationsEnabled ? { opacity: 1, x: 0 } : false}
        >
          <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded p-1 flex items-center transition-colors">
            <FiHome className="mr-1" /> Home
          </Link>
        </motion.li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const formattedName = formatBreadcrumbName(name, index, pathnames);

          return (
            <motion.li 
              key={name} 
              className="flex items-center space-x-2"
              initial={animationsEnabled ? { opacity: 0, x: -10 } : false}
              animate={animationsEnabled ? { opacity: 1, x: 0 } : false}
              transition={{ delay: (index + 1) * 0.1 }}
            >
              <FiChevronRight className="text-gray-400" />
              {isLast ? (
                <span className="text-gray-800 dark:text-gray-200 font-semibold cursor-default" aria-current="page">
                  {formattedName}
                </span>
              ) : (
                <Link to={routeTo} className="hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded p-1 transition-colors">
                  {formattedName}
                </Link>
              )}
            </motion.li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
