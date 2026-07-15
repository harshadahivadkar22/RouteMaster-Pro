import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { dummyData } from '../../utils/dummyData';
import NavigationButtons from '../../components/Dynamic/NavigationButtons';
import IdSearch from '../../components/Dynamic/IdSearch';
import DynamicCard from '../../components/Dynamic/DynamicCard';

const DynamicService = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  const service = dummyData.services.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Data Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">No service exists with ID: {serviceId}</p>
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 transition-colors focus:ring-2 focus:ring-gray-500">Go Back</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500">Go Home</button>
        </div>
      </div>
    );
  }

  const relatedServices = dummyData.services.filter(s => s.id !== serviceId);

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      exit={animationsEnabled ? { opacity: 0, y: -20 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto w-full"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dynamic Service Details</h1>
      
      <IdSearch basePath="/services" placeholder="Search Service by ID (e.g. 5, 6, 7)" />

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700/50 bg-gray-50 dark:bg-gray-900/50 flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Current URL Parameters</p>
            <p className="font-mono text-indigo-600 dark:text-indigo-400 font-medium">useParams().serviceId = {serviceId}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${service.status === 'Available' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
            {service.status}
          </span>
        </div>
        
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{service.name}</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">{service.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</p>
              <p className="text-lg text-gray-900 dark:text-white font-semibold">{service.category}</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Pricing</p>
              <p className="text-lg text-indigo-600 dark:text-indigo-400 font-bold">{service.price}</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Key Features</h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-300">
              {service.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relatedServices.map(s => (
            <DynamicCard key={s.id} title={s.name} subtitle={s.category} path={`/services/${s.id}`} />
          ))}
        </div>
      </div>

      <NavigationButtons category="services" currentId={serviceId} basePath="/services" />
    </motion.div>
  );
};

export default DynamicService;
