import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6"
    >
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Our Services</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
        Explore the wide variety of tools and utilities available in our scalable application.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {[1, 2, 3].map((item) => (
          <motion.div 
            key={item}
            whileHover={{ y: -5 }}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700"
          >
            <h3 className="text-xl font-bold mb-2">Service {item}</h3>
            <p className="text-gray-500 dark:text-gray-400">Description for service offering {item}.</p>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 mt-8">
        <button 
          onClick={() => navigate(-1)} 
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          Go Back
        </button>
      </div>
    </motion.div>
  );
};

export default Services;
