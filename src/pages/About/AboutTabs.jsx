import React from 'react';
import { FiCode, FiLayers, FiShield } from 'react-icons/fi';

export const Company = () => (
  <div>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project Overview</h2>
    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
      RouteMaster Pro is a sophisticated demonstration of modern React routing principles. It showcases production-grade layout splitting, nested routing with Outlets, Context API state management, and robust security through Protected Routes.
    </p>

    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
      <FiLayers className="text-indigo-500" /> React Router Concepts Used
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
        <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">BrowserRouter</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400">Provides the core HTML5 history API foundation.</p>
      </div>
      <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
        <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">&lt;Routes&gt; & &lt;Route&gt;</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400">Maps specific URL paths to React components.</p>
      </div>
      <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
        <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">&lt;Outlet /&gt;</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400">Renders child route components inside a parent layout.</p>
      </div>
      <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
        <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">Protected Routes</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400">Higher-order components guarding access.</p>
      </div>
    </div>
  </div>
);

export const Team = () => (
  <div>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Technology Stack</h2>
    <div className="space-y-4 mt-6">
      <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-xl font-bold text-blue-600 dark:text-blue-400">
          <FiCode />
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white">React 18</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">Component Architecture</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-xl font-bold text-emerald-600 dark:text-emerald-400">
          <FiShield />
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white">Tailwind CSS</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">Utility-First Styling</p>
        </div>
      </div>
    </div>
  </div>
);

export const AboutContact = () => (
  <div>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Get in Touch</h2>
    <p className="text-gray-600 dark:text-gray-400 mb-6">We'd love to hear from you. Drop us a line.</p>
    <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors focus:ring-2 focus:ring-indigo-500">
      Send Message
    </button>
  </div>
);
