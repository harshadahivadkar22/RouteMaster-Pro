import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiShuffle, FiHome } from 'react-icons/fi';
import { getValidIds } from '../../utils/dummyData';

const NavigationButtons = ({ category, currentId, basePath }) => {
  const navigate = useNavigate();
  const validIds = getValidIds(category);
  const currentIndex = validIds.indexOf(currentId);

  const handlePrev = () => {
    if (currentIndex > 0) navigate(`${basePath}/${validIds[currentIndex - 1]}`);
  };

  const handleNext = () => {
    if (currentIndex < validIds.length - 1 && currentIndex !== -1) {
      navigate(`${basePath}/${validIds[currentIndex + 1]}`);
    }
  };

  const handleRandom = () => {
    if (validIds.length === 0) return;
    const randomId = validIds[Math.floor(Math.random() * validIds.length)];
    navigate(`${basePath}/${randomId}`);
  };

  return (
    <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-gray-700/50">
      <button 
        onClick={handlePrev}
        disabled={currentIndex <= 0}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      >
        <FiArrowLeft /> Previous Record
      </button>
      
      <button 
        onClick={handleNext}
        disabled={currentIndex === -1 || currentIndex >= validIds.length - 1}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      >
        Next Record <FiArrowRight />
      </button>

      <button 
        onClick={handleRandom}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      >
        <FiShuffle /> Random Record
      </button>

      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none ml-auto"
      >
        <FiHome /> Go Home
      </button>
    </div>
  );
};

export default NavigationButtons;
