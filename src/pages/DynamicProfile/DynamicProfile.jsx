import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { dummyData, getValidIds } from '../../utils/dummyData';
import NavigationButtons from '../../components/Dynamic/NavigationButtons';
import IdSearch from '../../components/Dynamic/IdSearch';
import DynamicCard from '../../components/Dynamic/DynamicCard';

const DynamicProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  const profile = dummyData.profiles.find(p => p.id === id);

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Data Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">No profile exists with ID: {id}</p>
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 transition-colors focus:ring-2 focus:ring-gray-500">Go Back</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500">Go Home</button>
        </div>
      </div>
    );
  }

  const relatedProfiles = dummyData.profiles.filter(p => p.id !== id);

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      exit={animationsEnabled ? { opacity: 0, y: -20 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto w-full"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dynamic Profile</h1>
      
      <IdSearch basePath="/profile" placeholder="Search Profile by ID (e.g. 101, 102)" />

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700/50 bg-gray-50 dark:bg-gray-900/50 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Current URL Parameters</p>
            <p className="font-mono text-indigo-600 dark:text-indigo-400 font-medium">useParams().id = {id}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${profile.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'}`}>
            {profile.status}
          </span>
        </div>
        
        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center text-3xl font-bold text-indigo-600 dark:text-indigo-400 flex-shrink-0">
            {profile.avatar}
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</p>
              <p className="text-lg text-gray-900 dark:text-white font-semibold">{profile.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
              <p className="text-lg text-gray-900 dark:text-white">{profile.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</p>
              <p className="text-lg text-gray-900 dark:text-white">{profile.role}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Department</p>
              <p className="text-lg text-gray-900 dark:text-white">{profile.department}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Profiles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relatedProfiles.map(p => (
            <DynamicCard key={p.id} title={p.name} subtitle={p.role} path={`/profile/${p.id}`} />
          ))}
        </div>
      </div>

      <NavigationButtons category="profiles" currentId={id} basePath="/profile" />
    </motion.div>
  );
};

export default DynamicProfile;
