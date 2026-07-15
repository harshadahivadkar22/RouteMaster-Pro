import React from 'react';
import WelcomeBanner from '../../components/Dashboard/WelcomeBanner';
import StatisticsCards from '../../components/Dashboard/StatisticsCards';
import QuickActions from '../../components/Dashboard/QuickActions';
import CurrentRouteCard from '../../components/Dashboard/CurrentRouteCard';
import FeatureCards from '../../components/Dashboard/FeatureCards';
import SystemHealthCard from '../../components/Health/SystemHealthCard';

const Overview = () => {
  return (
    <div className="w-full space-y-8">
      <WelcomeBanner />
      <StatisticsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <QuickActions />
          <SystemHealthCard />
        </div>
        <div className="lg:col-span-1">
          <CurrentRouteCard />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Explore React Router</h3>
        <FeatureCards />
      </div>
    </div>
  );
};

export default Overview;
