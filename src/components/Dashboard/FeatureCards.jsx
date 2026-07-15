import React from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const FeatureCards = () => {
  const { animationsEnabled } = useSettings();

  const features = [
    { title: 'BrowserRouter', desc: 'Keeps your UI in sync with the URL using the HTML5 history API.' },
    { title: 'Routes & Route', desc: 'Renders the first child Route that matches the location.' },
    { title: 'NavLink', desc: 'A special Link that knows whether or not it is "active".' },
    { title: 'useNavigate', desc: 'Returns a function that lets you navigate programmatically.' },
    { title: 'useLocation', desc: 'Returns the current location object, representing the current URL.' },
    { title: 'React.lazy & Suspense', desc: 'Allows you to render a dynamic import as a regular component.' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, idx) => (
        <motion.div
          key={idx}
          initial={animationsEnabled ? { opacity: 0, scale: 0.95 } : false}
          animate={animationsEnabled ? { opacity: 1, scale: 1 } : false}
          whileHover={animationsEnabled ? { y: -5 } : false}
          transition={{ duration: 0.3, delay: idx * 0.1 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700/50"
        >
          <h4 className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-2">{feature.title}</h4>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default FeatureCards;
