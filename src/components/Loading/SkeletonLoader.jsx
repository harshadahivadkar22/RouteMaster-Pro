import React from 'react';
import { motion } from 'framer-motion';

const SkeletonLoader = ({ type = 'card' }) => {
  if (type === 'text') {
    return (
      <div className="w-full animate-pulse">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md mb-2 w-3/4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md mb-2 w-full"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-5/6"></div>
      </div>
    );
  }

  if (type === 'dashboard-card') {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 w-full animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700"></div>
          <div className="w-16 h-6 rounded-md bg-gray-200 dark:bg-gray-700"></div>
        </div>
        <div className="w-24 h-8 rounded-md bg-gray-200 dark:bg-gray-700 mb-2"></div>
        <div className="w-32 h-4 rounded-md bg-gray-200 dark:bg-gray-700"></div>
      </div>
    );
  }

  // Default block
  return (
    <div className="w-full h-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>
  );
};

export default React.memo(SkeletonLoader);
