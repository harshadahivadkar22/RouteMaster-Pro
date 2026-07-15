import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6"
    >
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Contact Us</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
        Get in touch with our team for support or inquiries regarding RouteMaster Pro.
      </p>
      
      <div className="flex flex-wrap gap-4 mt-8">
        <button 
          onClick={() => navigate(-1)} 
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          Go Back
        </button>
        <button 
          onClick={() => navigate('/')} 
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        >
          Go Home
        </button>
      </div>
    </motion.div>
  );
};

export default Contact;
