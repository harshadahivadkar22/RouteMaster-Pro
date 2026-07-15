import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

const IdSearch = ({ basePath, placeholder }) => {
  const [id, setId] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (id.trim()) {
      navigate(`${basePath}/${id.trim()}`);
      setId('');
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 mt-4 mb-6">
      <div className="relative flex-1 max-w-xs">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input 
          type="text" 
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder={placeholder || "Enter ID to search..."}
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white outline-none transition-shadow"
        />
      </div>
      <button 
        type="submit"
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      >
        Search
      </button>
    </form>
  );
};

export default IdSearch;
