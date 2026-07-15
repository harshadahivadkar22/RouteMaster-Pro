import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb';

const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 transition-colors">
      <Navbar />
      <main className="flex-1 flex flex-col pt-4">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <Breadcrumb />
        </div>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
