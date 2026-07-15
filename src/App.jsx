import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { useTheme } from './hooks/useTheme';
import Toast from './components/Common/Toast';
import OfflineBanner from './components/Common/OfflineBanner';
import KeyboardShortcuts from './components/Common/KeyboardShortcuts';

const App = () => {
  return (
    <>
      <OfflineBanner />
      <KeyboardShortcuts />
      <Toast />
      <AppRoutes />
    </>
  );
}

export default App;
