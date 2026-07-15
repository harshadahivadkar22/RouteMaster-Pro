import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import Sidebar from '../Sidebar/Sidebar';
import Breadcrumb from '../Breadcrumb/Breadcrumb';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50/50 dark:bg-gray-950 transition-colors">
      <Navbar />
      <div className="flex flex-1 max-w-[1920px] mx-auto w-full relative">
        <Sidebar />
        <main className="flex-1 px-4 md:px-8 py-6 flex flex-col overflow-x-hidden max-w-7xl mx-auto w-full min-h-[calc(100vh-73px)]">
          <Breadcrumb />
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
