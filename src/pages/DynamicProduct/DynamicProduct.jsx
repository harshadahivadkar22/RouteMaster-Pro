import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { dummyData } from '../../utils/dummyData';
import NavigationButtons from '../../components/Dynamic/NavigationButtons';
import IdSearch from '../../components/Dynamic/IdSearch';
import DynamicCard from '../../components/Dynamic/DynamicCard';

const DynamicProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  const product = dummyData.products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">No product exists with ID: {productId}</p>
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300">Go Back</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Go Home</button>
        </div>
      </div>
    );
  }

  const relatedProducts = dummyData.products.filter(p => p.id !== productId);

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      exit={animationsEnabled ? { opacity: 0, y: -20 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto w-full"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Product Store</h1>
      <IdSearch basePath="/products" placeholder="Search Product ID (e.g. 10, 11)" />

      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-6 md:p-8 mb-8 flex flex-col md:flex-row gap-8 mt-4">
        <div className="w-full md:w-1/3 bg-gray-100 dark:bg-gray-900 rounded-xl flex items-center justify-center min-h-[250px]">
          <span className="text-gray-400 dark:text-gray-600">Product Image</span>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">ID: {productId}</span>
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h2>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{product.price}</span>
            <div className="flex items-center bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full text-sm font-medium">
              ★ {product.rating}
            </div>
          </div>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors shadow-md">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relatedProducts.map(p => (
            <DynamicCard key={p.id} title={p.name} subtitle={p.price} path={`/products/${p.id}`} />
          ))}
        </div>
      </div>

      <NavigationButtons category="products" currentId={productId} basePath="/products" />
    </motion.div>
  );
};

export default DynamicProduct;
