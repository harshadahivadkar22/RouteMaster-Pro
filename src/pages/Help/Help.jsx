import React from 'react';
import { motion } from 'framer-motion';
import { FiCommand, FiHelpCircle, FiMap, FiCornerDownRight } from 'react-icons/fi';
import { useSettings } from '../../context/SettingsContext';

const Help = () => {
  const { animationsEnabled } = useSettings();

  const shortcuts = [
    { key: 'Ctrl + H', desc: 'Go to Homepage' },
    { key: 'Ctrl + D', desc: 'Open Dashboard' },
    { key: 'Ctrl + P', desc: 'Open Profile' },
    { key: 'Ctrl + S', desc: 'Open Settings' },
    { key: 'Ctrl + B', desc: 'Toggle Sidebar' },
    { key: 'Esc', desc: 'Close Modals/Menus' },
  ];

  const faqs = [
    { q: 'How do Protected Routes work?', a: 'Protected routes intercept your request and check your authentication status using React Context. If you are not logged in, you are redirected to the Login page.' },
    { q: 'What is a Nested Route?', a: 'A nested route allows you to render child components inside a parent layout using the <Outlet /> component, preventing the entire page from reloading.' },
    { q: 'How does the search work?', a: 'The dashboard search quickly filters against predefined nested routes and uses the useNavigate() hook to redirect you seamlessly.' }
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 w-full">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Help Center</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Everything you need to know about navigating and using RouteMaster Pro effectively.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Keyboard Shortcuts */}
        <motion.div 
          initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
          animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
          className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <FiCommand className="text-xl" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Shortcuts</h2>
          </div>
          
          <ul className="space-y-4">
            {shortcuts.map((shortcut, idx) => (
              <li key={idx} className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">{shortcut.desc}</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md text-xs font-mono text-gray-800 dark:text-gray-300 shadow-sm font-bold">
                  {shortcut.key}
                </kbd>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* FAQs */}
        <motion.div 
          initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
          animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <FiHelpCircle className="text-xl" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-900/50 p-5 rounded-xl border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-start gap-2">
                  <FiCornerDownRight className="text-emerald-500 mt-1 flex-shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed ml-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Routing Guide Summary */}
        <motion.div 
          initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
          animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 shadow-lg text-white"
        >
          <div className="flex items-center gap-3 mb-4">
            <FiMap className="text-3xl text-indigo-200" />
            <h2 className="text-2xl font-bold">Quick Routing Guide</h2>
          </div>
          <p className="text-indigo-100 max-w-3xl leading-relaxed mb-6">
            The core architecture relies on `<AppRoutes />` which declares Layout components (like `DashboardLayout`) as parent routes. These parent routes use an `<Outlet />` to render child routes dynamically, ensuring the sidebar and navbar never needlessly re-render.
          </p>
        </motion.div>
        
      </div>
    </div>
  );
};

export default Help;
