import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="p-4 text-center text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-200">
      <nav className="flex justify-center items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
        <Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link>
        <Link to="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link>
        <Link to="/help" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Help</Link>
        <Link to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Dashboard</Link>
      </nav>
      &copy; {new Date().getFullYear()} RouteMaster Pro. All rights reserved.
    </footer>
  );
};

export default Footer;
