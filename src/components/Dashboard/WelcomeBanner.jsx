import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const WelcomeBanner = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 md:p-8 text-white shadow-lg mb-8 flex flex-col md:flex-row items-center justify-between"
    >
      <div>
        <h2 className="text-3xl font-bold mb-2">{getGreeting()}, John!</h2>
        <p className="text-indigo-100">Welcome to your professional SaaS dashboard.</p>
      </div>
      <div className="mt-4 md:mt-0 text-right">
        <div className="text-2xl font-mono font-semibold tracking-wider">
          {time.toLocaleTimeString()}
        </div>
        <div className="text-indigo-200 text-sm">
          {time.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
    </motion.div>
  );
};

export default WelcomeBanner;
