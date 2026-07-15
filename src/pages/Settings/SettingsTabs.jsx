import React from 'react';
import { useSettings } from '../../context/SettingsContext';

export const GeneralSettings = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">General Settings</h3>
    <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Default Landing Page</p>
      <select className="w-full p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm mb-4">
        <option>Dashboard Overview</option>
        <option>Analytics</option>
        <option>Profile</option>
      </select>
    </div>
  </div>
);

export const AccountSettings = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Account Configurations</h3>
    <p className="text-gray-600 dark:text-gray-400">Control account-level behaviors.</p>
  </div>
);

export const ThemeSettings = () => {
  const { animationsEnabled, toggleAnimations, sidebarCollapsed, toggleSidebar } = useSettings();

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Theme & Appearance</h3>
      
      <div className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-800">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">UI Animations</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Enable Framer Motion page transitions.</p>
          </div>
          <button 
            onClick={toggleAnimations}
            className={`w-12 h-6 rounded-full transition-colors relative ${animationsEnabled ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${animationsEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-800">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Sidebar State</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Collapse sidebar by default.</p>
          </div>
          <button 
            onClick={toggleSidebar}
            className={`w-12 h-6 rounded-full transition-colors relative ${sidebarCollapsed ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${sidebarCollapsed ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const PrivacySettings = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Privacy Options</h3>
    <p className="text-gray-600 dark:text-gray-400">Manage data sharing and visibility.</p>
  </div>
);

export const NotificationSettings = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Notification Preferences</h3>
    <p className="text-gray-600 dark:text-gray-400">Control email and push notifications.</p>
  </div>
);
