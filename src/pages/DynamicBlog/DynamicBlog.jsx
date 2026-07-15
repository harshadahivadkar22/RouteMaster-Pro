import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { dummyData } from '../../utils/dummyData';
import NavigationButtons from '../../components/Dynamic/NavigationButtons';
import IdSearch from '../../components/Dynamic/IdSearch';

const DynamicBlog = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const { animationsEnabled } = useSettings();

  const blog = dummyData.blogs.find(b => b.id === blogId);

  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Post Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">No blog post exists with ID: {blogId}</p>
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300">Go Back</button>
          <button onClick={() => navigate('/')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
      animate={animationsEnabled ? { opacity: 1, y: 0 } : false}
      exit={animationsEnabled ? { opacity: 0, y: -20 } : false}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto w-full"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Blog Details</h1>
      <IdSearch basePath="/blog" placeholder="Search Post ID (e.g. 12, 13)" />

      <article className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-8 mb-8 mt-4">
        <div className="flex items-center gap-4 mb-6">
          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full text-sm font-medium">
            {blog.category}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">ID: {blogId}</span>
        </div>
        
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{blog.title}</h2>
        
        <div className="flex items-center gap-4 mb-8 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700 pb-8">
          <p className="font-medium">By {blog.author}</p>
          <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
          <p>{blog.date}</p>
        </div>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            {blog.content}
          </p>
        </div>
      </article>

      <NavigationButtons category="blogs" currentId={blogId} basePath="/blog" />
    </motion.div>
  );
};

export default DynamicBlog;
