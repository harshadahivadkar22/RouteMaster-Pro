import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { dummyData } from '../../utils/dummyData';
import NavigationButtons from '../../components/Dynamic/NavigationButtons';
import IdSearch from '../../components/Dynamic/IdSearch';

const DynamicUser = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  const user = dummyData.users.find(u => u.id === userId);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">User Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">No user exists with ID: {userId}</p>
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300">Go Back</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, scale: 0.95 } : false}
      animate={animationsEnabled ? { opacity: 1, scale: 1 } : false}
      exit={animationsEnabled ? { opacity: 0, scale: 0.95 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto w-full"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">User Directory</h1>
      <IdSearch basePath="/users" placeholder="Search User ID (e.g. 22, 23)" />

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 overflow-hidden mb-8">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700/50 bg-gray-50 dark:bg-gray-900/50">
          <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400 font-medium text-center">Route Parameter: {userId}</p>
        </div>
        <div className="p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg">
              {user.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
            <p className="text-indigo-600 dark:text-indigo-400 font-medium">{user.role}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 max-w-lg mx-auto">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Department</p>
              <p className="text-lg text-gray-900 dark:text-white">{user.department}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
              <p className="text-lg text-gray-900 dark:text-white">{user.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
              <p className="text-lg text-gray-900 dark:text-white">{user.phone}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">User ID</p>
              <p className="text-lg text-gray-900 dark:text-white">#{user.id}</p>
            </div>
          </div>
        </div>
      </div>

      <NavigationButtons category="users" currentId={userId} basePath="/users" />
    </motion.div>
  );
};

export default DynamicUser;
