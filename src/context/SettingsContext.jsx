import React, { createContext, useState, useContext } from 'react';

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  const toggleSidebar = () => setSidebarCollapsed(prev => !prev);
  const toggleAnimations = () => setAnimationsEnabled(prev => !prev);
  const resetPreferences = () => {
    setSidebarCollapsed(false);
    setAnimationsEnabled(true);
  };

  return (
    <SettingsContext.Provider value={{
      sidebarCollapsed,
      toggleSidebar,
      setSidebarCollapsed,
      animationsEnabled,
      toggleAnimations,
      resetPreferences
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
