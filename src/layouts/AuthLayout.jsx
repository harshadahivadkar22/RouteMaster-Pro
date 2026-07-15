import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const AuthLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AuthLayout;
