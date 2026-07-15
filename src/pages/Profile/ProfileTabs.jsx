import React from 'react';

export const Account = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Account Information</h3>
    <p className="text-gray-600 dark:text-gray-400">View and update your personal details here.</p>
  </div>
);

export const Security = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Security Settings</h3>
    <p className="text-gray-600 dark:text-gray-400">Manage your passwords and 2FA settings.</p>
  </div>
);

export const Preferences = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">User Preferences</h3>
    <p className="text-gray-600 dark:text-gray-400">Customize your application experience.</p>
  </div>
);

export const Activity = () => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
    <p className="text-gray-600 dark:text-gray-400">View your login history and audit logs.</p>
  </div>
);
